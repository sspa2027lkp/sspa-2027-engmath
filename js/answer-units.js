/** Attach required units to official answers, workings, and 答句. */

import { hasUnit, mark, soleCatalogueUnit } from "./mark.js";

export const UNIT_DISPLAY = {
  cm: ["cm", "厘米"],
  mm: ["mm", "毫米"],
  m: ["m", "米"],
  km: ["km", "公里"],
  cm2: ["cm²", "平方厘米"],
  m2: ["m²", "平方米"],
  km2: ["km²", "平方公里"],
  cm3: ["cm³", "立方厘米"],
  m3: ["m³", "立方米"],
  g: ["g", "克"],
  kg: ["kg", "千克"],
  L: ["L", "升"],
  mL: ["mL", "毫升"],
  h: ["hours", "小時"],
  min: ["minutes", "分鐘"],
  s: ["seconds", "秒"],
  kmh: ["km/h", "公里/小時"],
  ms: ["m/s", "米/秒"],
  dollar: ["", ""],
};

const CONVERT_TO = {
  cm: "cm",
  m: "m",
  km: "km",
  mm: "mm",
  g: "g",
  kg: "kg",
  L: "L",
  mL: "mL",
  seconds: "s",
  minutes: "min",
  "cm²": "cm2",
  "m²": "m2",
};

const MEASURE_OP = {
  ruler: "cm",
  perimeter: "cm",
  perimeterMissing: "cm",
  diameter: "cm",
  circ: "cm",
  areaRect: "cm2",
  areaTri: "cm2",
  areaPara: "cm2",
  areaTrap: "cm2",
  circArea: "cm2",
  sector: "cm2",
  volume: "cm3",
  displace: "mL",
  interval: "min",
  hours: "h",
  speed: "kmh",
  speedRest: "kmh",
  kmhMs: "ms",
};

export function catalogueSpec(id) {
  const shown = UNIT_DISPLAY[id];
  if (!shown) throw new Error(`unknown unit ${id}`);
  return {
    unit: id,
    displayEn: shown[0],
    displayZh: shown[1],
    unitZh: shown[1] ? [shown[1]] : [],
  };
}

export function countSpec(en, zh, extras = {}) {
  const bare = String(zh || "").replace(/^(個|張|本|粒|隻|條|塊|份|架|枝|杯|包|盒)/, "");
  return {
    unit: en,
    unitAlso: [...new Set(extras.also || [])],
    unitZh: [...new Set([zh, bare, ...(extras.zh || [])].filter(Boolean))],
    displayEn: extras.displayEn || en,
    displayZh: extras.displayZh || zh,
  };
}

function appendUnit(text, display, expect) {
  const value = String(text ?? "");
  if (!display) return value;
  if (hasUnit(value, expect)) return value;
  return `${value} ${display}`.replace(/\s+/g, " ").trim();
}

function lineHasUnits(text, expect) {
  if (expect.units) return expect.units.every((part) => hasUnit(text, part));
  if (expect.unit) return hasUnit(text, expect);
  if (expect.type === "money") return hasUnit(text, { unit: "dollar" });
  return true;
}

function ensureWorkings(item) {
  const expect = item.expect;
  if (!expect) return;
  if (!item.solution) item.solution = [];
  if (!item.solution_zh) item.solution_zh = [];
  if (expect.units || (expect.unit && (expect.displayEn || expect.displayZh)) || expect.type === "money") {
    if (!item.solution.length || !item.solution.some((line) => lineHasUnits(line, expect))) {
      if (expect.displayEn && item.solution.length && !expect.units) {
        const last = item.solution.length - 1;
        item.solution[last] = appendUnit(item.solution[last], expect.displayEn, expect);
      } else item.solution.push(item.answer);
    }
    if (!item.solution_zh.length || !item.solution_zh.some((line) => lineHasUnits(line, expect))) {
      if (expect.displayZh && item.solution_zh.length && !expect.units) {
        const last = item.solution_zh.length - 1;
        item.solution_zh[last] = appendUnit(item.solution_zh[last], expect.displayZh, expect);
      } else item.solution_zh.push(item.answer_zh);
    }
  }
}

function ensureStatement(item) {
  if (!item.statement) item.statement = `The answer is ${item.answer}.`;
  if (!item.statement_zh) item.statement_zh = `答案係 ${item.answer_zh}。`;
}

function stampDetect(expect, answerText) {
  if (!expect) return;
  if ((expect.type === "number" || expect.type === "sequence" || expect.type === "set") && !expect.unit && !expect.units) {
    const id = soleCatalogueUnit(answerText);
    if (id) {
      const spec = catalogueSpec(id);
      expect.unit = spec.unit;
      expect.displayEn = spec.displayEn;
      expect.displayZh = spec.displayZh;
      if (spec.unitZh.length) expect.unitZh = spec.unitZh;
    }
  }
  if (expect.type === "all" || expect.type === "any") {
    for (const part of expect.of || []) stampDetect(part, answerText);
  }
}

function checkOfficial(item) {
  if (!item.expect) return;
  if (!mark(item.expect, item.answer).ok) {
    throw new Error(`Official answer is not marked correct for ${item.id || item.unitId}: ${item.answer}`);
  }
  if (item.answer_zh && !mark(item.expect, item.answer_zh).ok) {
    throw new Error(`Chinese official answer is not marked correct for ${item.id || item.unitId}: ${item.answer_zh}`);
  }
}

function applySpec(item, spec) {
  if (!spec) return;
  if (spec.rewrite) {
    spec.rewrite(item);
    return;
  }
  const expect = item.expect;
  expect.unit = spec.unit;
  if (spec.unitAlso?.length) expect.unitAlso = spec.unitAlso;
  if (spec.unitZh?.length) expect.unitZh = spec.unitZh;
  expect.displayEn = spec.displayEn;
  expect.displayZh = spec.displayZh;
  item.answer = appendUnit(item.answer, spec.displayEn, expect);
  item.answer_zh = appendUnit(item.answer_zh, spec.displayZh, expect);
}

function measureWord(en) {
  const text = String(en || "");
  if (!text || /\d/.test(text)) return null;
  const found = [
    [/centimetre/i, "cm"],
    [/millimetre/i, "mm"],
    [/kilometre/i, "km"],
    [/\bmetres?\b|\bmeters?\b/i, "m"],
    [/kilogram/i, "kg"],
    [/\bgrams?\b/i, "g"],
    [/millilitre/i, "mL"],
    [/\blitres?\b|\bliters?\b/i, "L"],
    [/\bseconds?\b/i, "s"],
    [/\bminutes?\b/i, "min"],
    [/\bhours?\b/i, "h"],
  ].find(([re]) => re.test(text));
  if (found) return catalogueSpec(found[1]);
  if (/\bdollars?\b/i.test(text)) {
    return { ...catalogueSpec("dollar"), displayEn: "dollars", displayZh: "蚊", unitZh: ["蚊", "元"] };
  }
  return null;
}

function quantitySpec(row, item) {
  const q = `${item.q} ${item.q_zh}`;
  if (/paper clips|萬字夾/.test(q)) {
    return countSpec("paper clips", "個萬字夾", { also: ["paper clip", "clip", "clips"], zh: ["萬字夾"] });
  }
  if (/hand spans|拃/.test(q)) return countSpec("hand spans", "拃", { also: ["hand span", "span"] });
  if (/cubes|方塊/.test(q)) return countSpec("cubes", "粒方塊", { also: ["cube"], zh: ["方塊"] });
  if (/how many people|幾多人|幾多個人/.test(q)) return countSpec("people", "人", { also: ["person"] });
  const measured = measureWord(row.thing);
  if (measured) return measured;
  if (row.thing && /^[a-z]+(?: [a-z]+)?$/i.test(row.thing)) return countSpec(row.thing, row.thingZh);
  return null;
}

function policy(row, item) {
  if (MEASURE_OP[row.op]) return catalogueSpec(MEASURE_OP[row.op]);
  if (row.op === "convert") {
    const id = CONVERT_TO[row.to];
    if (!id) throw new Error(`No unit for convert target ${row.to}`);
    return catalogueSpec(id);
  }
  if (row.op === "coins" || row.op === "change") return catalogueSpec("dollar");
  if (["add", "sub", "chain", "mul", "divExact"].includes(row.op)) {
    return quantitySpec(row, item);
  }
  if (row.op === "divCeil") return countSpec("vehicles", "架車", { also: ["vehicle"], zh: ["架"] });
  if (row.op === "exchange") return countSpec("coins", "個硬幣", { also: ["coin"], zh: ["硬幣"] });
  if (row.op === "divFloor") {
    const thing = row.thing || "pieces";
    const thingZh = row.thingZh || "個";
    return {
      rewrite(target) {
        const [full, left] = target.expect.numbers;
        target.answer = `${full} bags, ${left} ${thing} left`;
        target.answer_zh = `裝滿 ${full} 袋，剩 ${left} ${thingZh}`;
        target.expect.units = [
          { unit: "bags", unitAlso: ["bag"], unitZh: ["袋"] },
          countSpec(thing, thingZh),
        ];
      },
    };
  }
  if (row.op === "count") return countSpec("counters", "粒", { also: ["counter"] });
  if (row.op === "pie" && row.thing) return countSpec(row.thing, row.thingZh);
  if (row.op === "faces") {
    const table = {
      faces: countSpec("faces", "個面", { also: ["face"] }),
      edges: countSpec("edges", "條棱", { also: ["edge"], zh: ["棱"] }),
      vertices: countSpec("vertices", "個頂點", { also: ["vertex"], zh: ["頂點"] }),
    };
    return table[row.part] || null;
  }
  const blob = `${item.q} ${item.q_zh}`;
  if (row.op === "bars") {
    if (/dogs|狗/.test(blob)) return countSpec("dogs", "隻狗", { also: ["dog"], zh: ["狗"] });
    if (/books|書/.test(blob)) return countSpec("books", "本書", { also: ["book"], zh: ["書"] });
  }
  if (row.op === "pictogram") {
    if (/votes|票/.test(blob)) return countSpec("votes", "票", { also: ["vote"] });
    if (/pupils|學生/.test(blob)) return countSpec("pupils", "個學生", { also: ["pupil"], zh: ["學生"] });
  }
  return null;
}

export function polishFactoryItem(row, item) {
  applySpec(item, policy(row, item));
  stampDetect(item.expect, `${item.answer} ${item.answer_zh || ""}`);
  ensureWorkings(item);
  ensureStatement(item);
  checkOfficial(item);
  return item;
}

export function polishStandalone(item) {
  stampDetect(item.expect, `${item.answer || ""} ${item.answer_zh || ""}`);
  ensureWorkings(item);
  ensureStatement(item);
  checkOfficial(item);
  return item;
}

export function shownUnit(value, display) {
  if (!display || Number(value) !== 1 || !/^[a-z]/i.test(display)) return display || "";
  if (/^people$/i.test(display)) return "person";
  if (/(ses|xes|zes|ches|shes)$/i.test(display)) return display.slice(0, -2);
  if (/s$/i.test(display) && !/ss$/i.test(display) && display.length > 3) return display.slice(0, -1);
  return display;
}

export function presentQuantity(value, spec, opts = {}) {
  const display = shownUnit(value, spec.displayEn || spec.unit);
  const displayZh = spec.displayZh || "";
  const answer = `${formatShown(value)} ${display}`.trim();
  const answerZh = `${formatShown(value, true)} ${displayZh}`.trim();
  const expect = {
    type: "number",
    value,
    tolerance: opts.tolerance ?? (Number.isInteger(value) ? 0 : 0.001),
    unit: spec.unit,
    displayEn: display,
    displayZh,
  };
  if (spec.unitAlso?.length) expect.unitAlso = spec.unitAlso;
  if (spec.unitZh?.length) expect.unitZh = spec.unitZh;
  return {
    answer,
    answer_zh: answerZh,
    expect,
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answerZh}。`,
  };
}

function formatShown(value, zh = false) {
  if (!zh || !Number.isInteger(value)) {
    if (Number.isInteger(value)) return String(value);
    return String(Math.round(value * 1000) / 1000);
  }
  return String(value);
}
