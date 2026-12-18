import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { PRACTICE, itemsForUnit } from "../js/bank.js";
import { extraQuota } from "../js/hard-items.js";
import { UNITS } from "../js/units.js";
import { DICTIONARY, TOPIC_FAMILIES, STRAND_META } from "../js/meta.js";
import { ELITE_PROBLEMS } from "../js/elite.js";
import { diagramSelfTest, DIAGRAM_HELPERS, clockAngles, angDist, quarterGeometry, travelLayout, lShapeGeometry } from "../js/diagrams.js";
import { mark } from "../js/mark.js";
import { faceHtml } from "../js/render.js";
import { teachHtml, termStrand } from "../js/terms.js";
import { ANSWER_LINE, unitExportBlocks } from "../js/export-unit.js";
import { buildDocx } from "../js/docx.js";
import {
  circumference, circleArea, triangleArea, packCubes, lShapePerimeter, lShapeArea,
  roundOff, percentOf, increasedBy, decreasedBy, evalMath,
} from "../js/maths.js";

const errors = [];
const check = (name, cond, msg) => { if (!cond) errors.push(`${name}: ${msg}`); };

diagramSelfTest().forEach((e) => errors.push(e));

check("units", UNITS.length === 105, `count ${UNITS.length}`);
check("families", TOPIC_FAMILIES.length === 31, `families ${TOPIC_FAMILIES.length}`);
check("practice", PRACTICE.length >= 2300 && PRACTICE.length <= 2500, `practice ${PRACTICE.length}`);

const DATA_UNITS = ["P2-14", "P3-12", "P4-12", "P5-13", "P6-11", "P6-12", "P6-13", "P6-14"];
const chartWords = /棒形圖|象形圖|折線圖|圓形圖|bar chart|pictogram|tally|pie chart|broken line/i;
for (const id of DATA_UNITS) {
  const items = itemsForUnit(id);
  const drawn = items.filter((item) => item.diagramId);
  check(id + "-diagrams", drawn.length === items.length, `${drawn.length}/${items.length} have a diagram`);
  for (const item of items) {
    const helper = DIAGRAM_HELPERS[item.diagramId];
    check(item.id, typeof helper === "function", `missing helper ${item.diagramId}`);
    if (typeof helper !== "function") continue;
    try {
      const svg = helper(item.params);
      check(item.id + "-svg", String(svg).includes("<svg"), "diagram did not return svg");
    } catch (error) {
      check(item.id, false, error.message);
    }
  }
}
const p3q1 = itemsForUnit("P3-12").find((item) => item.id === "P3-12-Q1");
const p3svg = DIAGRAM_HELPERS[p3q1.diagramId](p3q1.params);
check("P3-12-Q1-scale", p3svg.includes("1 square = 2") && p3svg.includes('data-squares="4"') && p3svg.includes('data-bar="Red"'), "3D1 bar is not 4 squares of 2 books");
for (const item of PRACTICE) {
  if (DATA_UNITS.some((id) => item.id.startsWith(id)) || item.grade >= 7) continue;
  const blob = `${item.q || ""} ${item.q_zh || ""}`;
  if (chartWords.test(blob)) check(item.id + "-chart", Boolean(item.diagramId), "mentions a chart without a diagram");
}
for (const unit of UNITS) {
  const n = itemsForUnit(unit.id).length;
  const minQuota = unit.grade >= 7 ? 15 : 5 + extraQuota(unit.grade);
  check(unit.id, n >= minQuota, `only ${n} items`);
  check(unit.id + "-grades", Array.isArray(unit.cpa) || typeof unit.cpa === "string", "cpa");
}
for (const entry of DICTIONARY) {
  check(entry.en, Array.isArray(entry.grades) && entry.grades.every((g) => Number.isInteger(g)), "grades array");
}

const counts = { 1: 12, 2: 14, 3: 12, 4: 12, 5: 13, 6: 14, 7: 14, 8: 14 };
for (const [grade, n] of Object.entries(counts)) {
  check("grade" + grade, UNITS.filter((u) => u.grade === Number(grade)).length === n, "unit count");
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".git" || name === "assets") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}
const files = walk(new URL("..", import.meta.url).pathname);
const blob = files.filter((f) => !f.includes("/tools/verify.mjs")).map((f) => readFileSync(f, "utf8")).join("\n");
check("isolation", !/sspa-2027-34/.test(blob), "cross-site reference");
check("key", !/AIza[0-9A-Za-z_-]{20,}/.test(blob), "hardcoded key");
check("storage", !/localStorage\.(get|set|remove)Item\(\s*["'](?!engmath_)/.test(blob), "foreign localStorage key");

const hidden = faceHtml(PRACTICE[0], { revealed: false });
check("hidden", !hidden.includes(PRACTICE[0].interview.slice(0, 40)), "answer visible before submit");
check("no-peek", !/show answer|peek|toggle mark/i.test(hidden), "peek control");
check("stem-plain", !hidden.includes('class="term"'), "colour in the question");
const shown = faceHtml(PRACTICE[0], { revealed: true, attempt: { submitted: true, ok: true, studentAnswer: "1" } });
const shownText = shown.replace(/<[^>]+>/g, "");
check("shown", shownText.includes(PRACTICE[0].interview.slice(0, 40)), "answer missing after submit");
const beforeOfficial = shown.slice(0, shown.indexOf('<div class="official">'));
check("stem-still-plain", !beforeOfficial.includes('class="term"'), "colour leaked into the question");
check("interview-colour", shown.includes('class="term'), "teaching terms not coloured");
check("term-perimeter", termStrand("周界") === "Measures" && termStrand("perimeter") === "Measures", "perimeter colour");
check("term-area", termStrand("面積") === "Measures" && termStrand("area") === "Measures", "area colour");
check("term-add", termStrand("add") === "Number", "operation colour");
check("term-rect", termStrand("rectangle") === "Shape & Space", "shape colour");
const same = teachHtml("The 周界 and the area.");
check("term-same", same.includes("term-measures") && same.split("term-measures").length === 3, "周界 and area share a colour");
check("blurb", !blob.includes("A teaching and practice book for the 2017 Hong Kong primary mathematics curriculum. Work the question first."), "intro blurb");

const p3Unit = UNITS.find((unit) => unit.id === "P3-12");
const p3Items = itemsForUnit("P3-12");
const p3Blocks = unitExportBlocks(p3Unit, p3Items, { bilingual: true, mode: "student" });
const p3Cut = p3Blocks.findIndex((block) => block.marker === "worksheet");
check("p3-lesson-svg", p3Blocks.slice(0, p3Cut).some((block) => block.type === "svg" && String(block.svg).includes("<svg")), "3D1 lesson diagram missing from notes");
check("p3-sheet-svg", p3Blocks.slice(p3Cut + 1).filter((block) => block.type === "svg").length === p3Items.length, "3D1 worksheet is missing a chart");
check("p3-sheet-clean", !p3Blocks.slice(p3Cut + 1).some((block) => /Official answer|The answer is|答案係/.test(block.text || "")), "answers on the 3D1 worksheet");

const exportUnit = UNITS.find((unit) => unit.id === "P1-01");
const exportItems = itemsForUnit("P1-01");
const exportBlocks = unitExportBlocks(exportUnit, exportItems, { bilingual: true, mode: "student" });
const cut = exportBlocks.findIndex((block) => block.marker === "worksheet");
const worksheetText = exportBlocks.slice(cut + 1).map((block) => block.text || "").join("\n");
const notesText = exportBlocks.slice(0, cut).map((block) => block.text || "").join("\n");
check("export-blank", worksheetText.split(ANSWER_LINE).length === exportItems.length + 1, "equal blanks");
check("export-hidden", !worksheetText.includes(exportItems[0].interview.slice(0, 40)), "worksheet has the interview");
check("export-notes", notesText.includes(exportUnit.teach.ideaEn.slice(0, 24)), "notes missing");
check("export-no-key", !worksheetText.includes("Official answer") && !notesText.includes(exportItems[0].interview.slice(0, 24)), "answers in the student file");
check("export-no-statement", !worksheetText.includes("The answer is") && !worksheetText.includes("答案係"), "answer statement on the worksheet");
const keyBlocks = unitExportBlocks(exportUnit, exportItems, { bilingual: true, mode: "key" });
const keyText = keyBlocks.map((block) => block.text || "").join("\n");
check("export-key-statement", keyText.includes("Answer statement:"), "teacher key has the answer statement");
const docx = buildDocx(exportBlocks.filter((block) => block.type !== "svg"));
check("docx", docx[0] === 0x50 && docx[1] === 0x4b, "docx zip");
const docxText = new TextDecoder().decode(docx);
check("docx-question", docxText.includes(exportItems[0].q.slice(0, 24)), "question missing from docx");
check("docx-interview", !docxText.includes(exportItems[0].interview.slice(0, 40)), "interview stored in the student docx");

const markCases = [
  [{ type: "number", value: 7 }, "7 cm", true],
  [{ type: "number", value: 7 }, "七厘米", true],
  [{ type: "number", value: 7, unit: "cm" }, "7", false],
  [{ type: "number", value: 7, unit: "cm" }, "7 cm", true],
  [{ type: "number", value: 56, unit: "cm2" }, "56", false],
  [{ type: "number", value: 56, unit: "cm2" }, "56 cm²", true],
  [{ type: "number", value: 56, unit: "cm2" }, "56cm2", true],
  [{ type: "number", value: 56, unit: "cm2" }, "56 sq cm", true],
  [{ type: "number", value: 56, unit: "cm2" }, "56 cm", false],
  [{ type: "money", value: 10 }, "$10.00", true],
  [{ type: "money", value: 10 }, "$10", true],
  [{ type: "money", value: 10 }, "10 dollars", true],
  [{ type: "money", value: 10 }, "10蚊", true],
  [{ type: "money", value: 10 }, "10", false],
  [{ type: "money", value: 3 }, "$4", false],
  [{ type: "fraction", num: 7, den: 20, lowest: true }, "7/20", true],
  [{ type: "fraction", num: 7, den: 20, lowest: true }, "35/100", false],
  [{ type: "fraction", num: 1, den: 2, lowest: false }, "2/4", true],
  [{ type: "fraction", num: 20, den: 3, lowest: false }, "6 2/3", true],
  [{ type: "percent", value: 20 }, "20%", true],
  [{ type: "percent", value: 20 }, "百分之二十", true],
  [{ type: "time", h24: 15, minute: 45 }, "3:45 p.m.", true],
  [{ type: "time", h24: 15, minute: 45 }, "3:45 a.m.", false],
  [{ type: "time", h24: 16, minute: 20 }, "4:20", true],
  [{ type: "yesno", value: false }, "cannot buy", true],
  [{ type: "yesno", value: false }, "yes", false],
  [{ type: "sequence", numbers: [8, 3] }, "8 full, 3 left", true],
  [{ type: "sequence", numbers: [8, 3] }, "3 full, 8 left", false],
  [{ type: "labelled", pairs: [{ value: 2, near: ["east"] }, { value: 2, near: ["north"] }] }, "2 squares east and 2 squares north", true],
  [{ type: "labelled", pairs: [{ value: 2, near: ["east"] }, { value: 2, near: ["north"] }] }, "3 squares east and 2 squares north", false],
];
for (const [expect, raw, ok] of markCases) {
  check("mark " + raw, mark(expect, raw).ok === ok, `expected ${ok}`);
}

check("empty", mark({ type: "number", value: 1 }, "  ").empty === true, "blank");

check("circ", circumference(14) === 88, "88");
check("area", circleArea(14) === 616, "616");
check("quarter", circleArea(14) / 4 === 154, "154");
check("square", 14 * 14 === 196, "196");
check("segment", circleArea(14) / 4 - triangleArea(14, 14) === 56, "56");
check("not112", circleArea(14) / 4 - triangleArea(14, 14) !== 112, "segment is not 112");
const peri = lShapePerimeter(10, 8, 4, 3);
check("peri", peri.sum === 36 && peri.sum === peri.rectangle, "36");
check("larea", lShapeArea(10, 8, 4, 3) === 68, "68");
check("tri", triangleArea(9, 10) === 45 && 160 - 45 === 115, "triangle");
const pack = packCubes(20, 15, 12, 4);
check("pack", pack.count === 45 && pack.wasted === 720 && Math.floor(3600 / 64) !== 45, "packing");
check("round", roundOff(86, 10) === 90 && roundOff(54, 10) === 50 && roundOff(95, 10) === 100, "bars");
check("pct", percentOf(30, 50) === 60 && increasedBy(50, 10) === 55 && decreasedBy(24, 10) === 21.6, "percent");
check("expr", evalMath("4+6*3") === 22 && evalMath("(18+6)/3-2") === 6, "order");

const e1 = ELITE_PROBLEMS.find((p) => p.id === "P6-E1");
check("e1a", e1.parts[0].answer.includes("88") && e1.parts[0].answer.includes("22"), "locked a");
check("e1b", e1.parts[1].answer.includes("154") && e1.parts[1].answer.includes("196"), "locked b");
check("e1c", e1.parts[2].answer.includes("56") && !e1.parts[2].answer.includes("112"), "locked c");
check("e1interview", e1.parts[2].interview.includes("112") && e1.parts[2].interview.includes("56"), "warns and locks");
const qsvg = DIAGRAM_HELPERS.drawQuarterSegment({ side: 14 });
check("qsvg", qsvg.includes(String(quarterGeometry({ side: 14 }).r)) && !qsvg.includes("112") && !qsvg.includes(">56<"), "figure");
const hand = clockAngles(3, 45);
check("345", angDist(hand.hour, 120) < angDist(hand.hour, 90), "hour drift");
const travel = travelLayout({
  x0: [10, 0], x1: [13, 0], y0: 0, y1: 60,
  points: [["10:00", 0], ["11:00", 18], ["11:30", 18], ["13:00", 54]],
});
check("rest", travel.pts[1].y === travel.pts[2].y && travel.pts[1].dist === 18 && travel.pts[3].dist === 54, "travel");
const lsvg = DIAGRAM_HELPERS.drawLShape({ w: 10, h: 8, cutW: 4, cutH: 3 });
check("l-infer", !lsvg.includes(">6 cm<") && !lsvg.includes(">5 cm<"), "inferred sides hidden");
check("l-given", lsvg.includes(">10 cm<") && lsvg.includes(">8 cm<"), "given sides shown");

const p1 = ELITE_PROBLEMS.find((p) => p.id === "P1-E1");
check("coins", p1.parts[0].answer.includes("10") && p1.parts[1].answer.includes("7") && p1.parts[2].answer.includes("3"), "P1-E1");
const coinSvg = DIAGRAM_HELPERS.drawCoins(p1.params);
check("coin-total", !/total|altogether|\$10\.00/i.test(coinSvg), "coin total hidden");
check("coin-given", coinSvg.includes("$5") && coinSvg.includes("was $4.00 yesterday"), "board");

for (const item of PRACTICE) {
  const q = `${item.q} ${item.q_zh}`;
  if (item.grade < 6) check(item.id, !/%|百分數|百分之/.test(q), "percent before P6");
  if (item.grade < 6 && item.unitId !== "P5-06") check(item.id + "pi", !/22\/7|圓周率公式/.test(q), "pi early");
  if (item.grade === 1) check(item.id + "change", !/找贖/.test(q), "change in P1");
  check(item.id + "term", !/周長|trapezoid|最大公約數|平面展開圖/.test(q), "non-HK term");
}

const p6e1face = faceHtml({ ...e1.parts[2], q: e1.parts[2].q, q_zh: e1.parts[2].q_zh, interview: e1.parts[2].interview, answer: e1.parts[2].answer, answer_zh: e1.parts[2].answer_zh, solution: e1.parts[2].solution, solution_zh: e1.parts[2].solution_zh }, { revealed: false });
check("elite-hidden", !p6e1face.includes("56 cm") && !p6e1face.includes("112"), "elite answer hidden");
const word = PRACTICE.find((item) => item.grade >= 4 && item.id.endsWith("-W01") && item.statement && item.expect?.unit);
const wordHidden = faceHtml(word, { revealed: false });
const wordShown = faceHtml(word, { revealed: true, attempt: { submitted: true, ok: false, studentAnswer: String(word.expect.value) } });
check("word-hidden", !wordHidden.includes("<h4>Answer statement") && !wordHidden.includes("<h4>Working"), "working visible before submit");
check("word-shown", wordShown.includes("<h4>Answer statement") && wordShown.includes("<h4>Working") && wordShown.includes(word.answer), "statement missing after submit");
check("placeholder", wordHidden.includes('placeholder="Write the answer. Include the unit when the question has one."') && wordShown.includes('placeholder="Write the answer. Include the unit when the question has one."') === false, "placeholder");
for (const item of PRACTICE) {
  check(item.id + "-statement", Boolean(item.statement && item.statement_zh), "missing answer statement");
  if (!mark(item.expect, item.answer).ok) check(item.id + "-official", false, item.answer);
  const exp = item.expect;
  if (exp && (exp.unit || exp.units || exp.type === "money")) {
    const probe = exp.type === "sequence" && exp.numbers ? exp.numbers.join(" ") : exp.value != null ? String(exp.value) : "";
    if (probe) check(item.id + "-bare", !mark(exp, probe).ok, "bare number marked correct");
  }
}

check("strands", Object.values(STRAND_META).every((s) => /^#[0-9a-f]{6}$/i.test(s.token)), "tokens");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK ${PRACTICE.length} practice items, ${ELITE_PROBLEMS.length} high-challenge problems, ${UNITS.length} units`);
