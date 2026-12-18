/**
 * Harder original stories for measures, shape and space, algebra, and data.
 * Every answer is computed from the same values that appear in the question.
 */

import { divCeil, roundOff, triangleArea, trapArea } from "./maths.js";
import { catalogueSpec, countSpec } from "./answer-units.js";
import { goods, person, pick, plain, withSteps, word } from "./hard-items.js";
import { yesno, twoPart } from "./hard-rest.js";

const LEADS = [
  ["At the class shop", "喺班房小賣部"],
  ["During the art lesson", "喺美勞課"],
  ["On the measuring table", "喺量度檯"],
  ["Beside the reading corner", "喺閱讀角旁邊"],
  ["In the school hall", "喺學校禮堂"],
  ["On the sports field", "喺操場"],
  ["At the picnic mat", "喺野餐墊"],
  ["In the science tray", "喺科學盤"],
  ["By the room door", "喺課室門口"],
  ["On the library shelf", "喺圖書館書架"],
  ["At the game booth", "喺遊戲攤位"],
  ["In the lunch line", "喺午餐隊伍"],
  ["On the display board", "喺展覽板"],
  ["Inside the project box", "喺專題盒"],
  ["At the garden bench", "喺花園長椅"],
  ["On the music stand", "喺譜架"],
  ["By the fish tank", "喺魚缸旁邊"],
  ["At the badge table", "喺徽章檯"],
  ["In the cloakroom", "喺衣帽間"],
  ["On the window ledge", "喺窗台"],
  ["At the puzzle table", "喺拼圖檯"],
  ["In the spare tray", "喺後備盤"],
];

const ZH_HOUR = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

function takeCount(unit) {
  if (unit.grade <= 1) return 16;
  if (unit.grade === 2) return 18;
  return 22;
}

function builders(unit, make) {
  const n = takeCount(unit);
  return Array.from({ length: n }, (_, k) => (u) => {
    const item = make(u, k);
    if (!item || !item.q) throw new Error(`${u.id} story ${k} is empty`);
    return item;
  });
}

function told(k, body, bodyZh, interview, interviewZh, packed) {
  const [lead, leadZh] = LEADS[k];
  return {
    q: `${lead}, ${body}`,
    q_zh: `${leadZh}，${bodyZh}`,
    interview,
    interview_zh: interviewZh,
    ...packed,
  };
}

function withChart(packed, diagramId, params) {
  return { ...packed, diagramId, params, cpa: "pictorial" };
}

function lineScale(values) {
  const peak = Math.max(...values, 0);
  const step = 2;
  const yMax = Math.max(step, Math.ceil(peak / step) * step);
  return { yMin: 0, yMax, yStep: step };
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function nWords(n, one, many) {
  return `${n} ${n === 1 ? one : many}`;
}

function dollars() {
  return { ...catalogueSpec("dollar"), displayEn: "dollars", displayZh: "蚊", unitZh: ["蚊", "元"] };
}

function clips() {
  return countSpec("paper clips", "個萬字夾", { also: ["paper clip", "clip", "clips"], zh: ["萬字夾"] });
}

function spans() {
  return countSpec("hand spans", "拃", { also: ["hand span", "span", "spans"], zh: ["手拃"] });
}

function cubes() {
  return countSpec("cubes", "粒方塊", { also: ["cube"], zh: ["方塊"] });
}

function facesSpec() {
  return countSpec("faces", "個面", { also: ["face"], zh: ["面"] });
}

function edgesSpec() {
  return countSpec("edges", "條棱", { also: ["edge"], zh: ["棱"] });
}

function verticesSpec() {
  return countSpec("vertices", "個頂點", { also: ["vertex"], zh: ["頂點"] });
}

function linesSpec() {
  return countSpec("lines of symmetry", "條對稱軸", { also: ["line of symmetry", "line", "lines"], zh: ["對稱軸"] });
}

function coinSpec() {
  return countSpec("coins", "個硬幣", { also: ["coin"], zh: ["硬幣"] });
}

function noteSpec() {
  return countSpec("notes", "張紙幣", { also: ["note"], zh: ["紙幣"] });
}

function peopleSpec() {
  return countSpec("people", "人", { also: ["person"] });
}

function pupilSpec() {
  return countSpec("pupils", "個學生", { also: ["pupil"], zh: ["學生"] });
}

function bookSpec() {
  return countSpec("books", "本書", { also: ["book"], zh: ["書"] });
}

function voteSpec() {
  return countSpec("votes", "票", { also: ["vote"] });
}

function vanSpec() {
  return countSpec("vans", "架車", { also: ["van"], zh: ["架"] });
}

function clock(h, m) {
  return `${h}:${String(m).padStart(2, "0")}`;
}

function noBorrow(big, small) {
  if (!Number.isInteger(big) || !Number.isInteger(small) || small < 0 || big < small) {
    throw new Error(`bad marks ${big} ${small}`);
  }
  const A = String(big);
  const B = String(small).padStart(A.length, "0");
  for (let i = 0; i < A.length; i++) {
    if (Number(A[i]) < Number(B[i])) throw new Error(`borrow ${big}-${small}`);
  }
}

function gapMarks(unit, k, prefix) {
  const sO = pick(unit, `${k}${prefix}so`, 0, 4);
  const sT = pick(unit, `${k}${prefix}st`, 1, 3);
  const dO = pick(unit, `${k}${prefix}do`, 0, 5);
  const dT = pick(unit, `${k}${prefix}dt`, 1, 4);
  const start = sT * 10 + sO;
  const len = dT * 10 + dO;
  const end = start + len;
  noBorrow(end, start);
  return { start, end, len };
}

function circleLen(r) {
  const raw = 2 * 22 * r;
  if (raw % 7 !== 0) throw new Error(`circumference ${r}`);
  return raw / 7;
}

function circleAreaOf(r) {
  const raw = 22 * r * r;
  if (raw % 7 !== 0) throw new Error(`circle area ${r}`);
  const area = raw / 7;
  if (area === 112) throw new Error("area 112");
  return area;
}

function sayWord(en, zh, extra, why, whyZh) {
  const accept = [en, zh, ...(extra || [])];
  return word(en, zh, accept, [why], [whyZh]);
}

/* ------------------------------ length ------------------------------ */

function lenImprovised(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 6;
  if (kind === 0) {
    const spec = clips();
    const a = pick(u, `${k}a`, 6, 12);
    const b = pick(u, `${k}b`, 2, a - 1);
    let decoy = pick(u, `${k}d`, 1, 4);
    const diff = a - b;
    if (decoy === diff) decoy = diff === 4 ? 1 : diff + 1;
    return told(
      k,
      `${who} measures a ribbon as ${a} paper clips and a straw as ${b} paper clips. The straw is also ${nWords(decoy, "hand span", "hand spans")}, which is a different unit. How many paper clips longer is the ribbon?`,
      `${whoZh}用 ${a} 個萬字夾度絲帶，用 ${b} 個萬字夾度飲管。飲管亦都係 ${decoy} 拃，嗰個係另一個單位。絲帶長幾多個萬字夾？`,
      `Hand spans are not paper clips, so ${decoy} is left out. ${a} − ${b} = ${diff} paper clips.`,
      `拃唔係萬字夾，所以 ${decoy} 唔用。${a} 減 ${b} 等於 ${diff} 個萬字夾。`,
      withSteps(diff, spec, [`${a} − ${b} = ${diff}`], [`${a} 減 ${b} 等於 ${diff}`]),
    );
  }
  if (kind === 1) {
    const spec = spans();
    const a = pick(u, `${k}a`, 5, 9);
    const b = pick(u, `${k}b`, 2, a - 1);
    const decoy = pick(u, `${k}d`, 3, 8);
    const diff = a - b;
    return told(
      k,
      `${who} finds the desk is ${a} hand spans and the bench is ${b} hand spans. A cube count of ${decoy} was written for a different object. How many hand spans longer is the desk?`,
      `${whoZh}度到書桌 ${a} 拃，長椅 ${b} 拃。${decoy} 粒方塊係另一件物件。書桌長幾多拃？`,
      `The cube count belongs to another object. ${a} − ${b} = ${diff} hand spans.`,
      `方塊數係另一件物件。${a} 減 ${b} 等於 ${diff} 拃。`,
      withSteps(diff, spec, [`${a} − ${b} = ${diff}`], [`${a} 減 ${b} 等於 ${diff}`]),
    );
  }
  if (kind === 2) {
    const spec = cubes();
    const a = pick(u, `${k}a`, 7, 12);
    const b = pick(u, `${k}b`, 2, a - 1);
    const used = a - b;
    return told(
      k,
      `A cube train was ${a} cubes long. ${who} removes ${b} cubes from the end. A pile of paper clips nearby is not part of the train. How many cubes long is the train now?`,
      `一列方塊原本長 ${a} 粒。${whoZh}喺尾端拿走 ${b} 粒。旁邊一堆萬字夾唔屬於呢列。而家長幾多粒方塊？`,
      `Only the cubes that stay are counted. ${a} − ${b} = ${used} cubes.`,
      `只計留低嘅方塊。${a} 減 ${b} 等於 ${used} 粒方塊。`,
      withSteps(used, spec, [`${a} − ${b} = ${used}`], [`${a} 減 ${b} 等於 ${used}`]),
    );
  }
  if (kind === 3) {
    const spec = clips();
    const a = pick(u, `${k}a`, 6, 11);
    const b = pick(u, `${k}b`, 2, a - 1);
    return told(
      k,
      `${who} has two strings, ${a} paper clips and ${b} paper clips. The question asks for the longer string only. Adding the strings would mix two lengths. How many paper clips is the longer string?`,
      `${whoZh}有兩條繩，分別係 ${a} 個萬字夾同 ${b} 個萬字夾。題目只問較長嗰條。兩條加埋會撈亂兩段長度。較長嗰條係幾多個萬字夾？`,
      `The longer count is ${a}, and ${b} is not added. The answer is ${a} paper clips.`,
      `較長嘅數係 ${a}，${b} 唔加。答案係 ${a} 個萬字夾。`,
      withSteps(a, spec, [`longer = ${a}`], [`較長係 ${a}`]),
    );
  }
  if (kind === 4) {
    const spec = spans();
    const b = pick(u, `${k}b`, 2, 5);
    const diff = pick(u, `${k}d`, 2, 4);
    const a = b + diff;
    return told(
      k,
      `The short scarf is ${b} hand spans. ${who} says the long scarf is ${diff} hand spans longer. A cube measure of the table is not the scarf. How many hand spans is the long scarf?`,
      `短圍巾長 ${b} 拃。${whoZh}話長圍巾再長 ${diff} 拃。用方塊度檯唔係度圍巾。長圍巾係幾多拃？`,
      `Undo the comparison by adding. ${b} + ${diff} = ${a} hand spans.`,
      `用加法還原。${b} 加 ${diff} 等於 ${a} 拃。`,
      withSteps(a, spec, [`${b} + ${diff} = ${a}`], [`${b} 加 ${diff} 等於 ${a}`]),
    );
  }
  const spec = cubes();
  const a = pick(u, `${k}a`, 3, 6);
  const b = pick(u, `${k}b`, 2, 5);
  const spare = pick(u, `${k}s`, 1, 4);
  const total = a + b;
  return told(
    k,
    `${who} places a ${a}-cube stick and a ${b}-cube stick in one line. A spare stick of ${spare} cubes is left in the box. How many cubes long is the line?`,
    `${whoZh}將 ${a} 粒方塊同 ${b} 粒方塊排成一行。${spare} 粒嘅後備棒留喺盒入面。呢一行長幾多粒方塊？`,
    `The spare stick is not in the line. ${a} + ${b} = ${total} cubes.`,
    `後備棒唔喺行入面。${a} 加 ${b} 等於 ${total} 粒方塊。`,
    withSteps(total, spec, [`${a} + ${b} = ${total}`], [`${a} 加 ${b} 等於 ${total}`]),
  );
}

function lenCm(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm");
  const kind = k % 5;
  if (kind === 0) {
    const { start, end, len } = gapMarks(u, k, "g");
    return told(
      k,
      `${who} lines a pencil up from the ${start} cm mark to the ${end} cm mark. The pencil does not start at 0. Someone reads only the end mark ${end}. How long is the pencil?`,
      `${whoZh}將鉛筆由 ${start} 厘米刻度放到 ${end} 厘米刻度。鉛筆唔由 0 開始。有人只讀終點 ${end}。鉛筆有幾長？`,
      `Subtract the two marks. ${end} − ${start} = ${len} cm. The end mark alone is not the length.`,
      `兩個刻度相減。${end} 減 ${start} 等於 ${len} 厘米。終點刻度本身唔係長度。`,
      withSteps(len, spec, [`${end} − ${start} = ${len}`], [`${end} 減 ${start} 等於 ${len}`]),
    );
  }
  if (kind === 1) {
    const smallO = pick(u, `${k}so`, 0, 3);
    const smallT = pick(u, `${k}st`, 1, 2);
    const bigO = pick(u, `${k}bo`, smallO, 5);
    const bigT = pick(u, `${k}bt`, smallT + 1, 4);
    const smallLen = smallT * 10 + smallO;
    const bigLen = bigT * 10 + bigO;
    const diff = bigLen - smallLen;
    noBorrow(bigLen, smallLen);
    const startA = pick(u, `${k}sa`, 1, 2) * 10;
    const startB = pick(u, `${k}sb`, 1, 2) * 10;
    const endA = startA + smallLen;
    const endB = startB + bigLen;
    noBorrow(endA, startA);
    noBorrow(endB, startB);
    return told(
      k,
      `One ribbon runs from ${startA} cm to ${endA} cm. Another runs from ${startB} cm to ${endB} cm. Neither starts at 0. How many centimetres longer is the longer ribbon?`,
      `一條絲帶由 ${startA} 厘米到 ${endA} 厘米。另一條由 ${startB} 厘米到 ${endB} 厘米。兩條都唔由 0 開始。較長嗰條長幾多厘米？`,
      `The lengths are ${endA} − ${startA} = ${smallLen} cm and ${endB} − ${startB} = ${bigLen} cm. The difference is ${bigLen} − ${smallLen} = ${diff} cm.`,
      `兩條長度係 ${endA} 減 ${startA} 等於 ${smallLen} 厘米，同 ${endB} 減 ${startB} 等於 ${bigLen} 厘米。相差係 ${bigLen} 減 ${smallLen}，等於 ${diff} 厘米。`,
      withSteps(diff, spec, [`${endA} − ${startA} = ${smallLen}`, `${endB} − ${startB} = ${bigLen}`, `${bigLen} − ${smallLen} = ${diff}`], [`${endA} 減 ${startA} 等於 ${smallLen}`, `${endB} 減 ${startB} 等於 ${bigLen}`, `${bigLen} 減 ${smallLen} 等於 ${diff}`]),
    );
  }
  if (kind === 2) {
    const { start, end, len } = gapMarks(u, k, "c");
    const wrong = start + end;
    return told(
      k,
      `${who} sees marks at ${start} cm and ${end} cm on one crayon. A friend adds the marks and gets ${wrong}. The crayon still does not start at 0. What is the length?`,
      `${whoZh}見到一枝蠟筆嘅刻度係 ${start} 厘米同 ${end} 厘米。朋友將兩個刻度相加，得到 ${wrong}。蠟筆仍然唔由 0 開始。長度係幾多？`,
      `Adding the marks is the wrong operation. ${end} − ${start} = ${len} cm.`,
      `將刻度相加係錯嘅運算。${end} 減 ${start} 等於 ${len} 厘米。`,
      withSteps(len, spec, [`${end} − ${start} = ${len}`], [`${end} 減 ${start} 等於 ${len}`]),
    );
  }
  if (kind === 3) {
    const start = pick(u, `${k}s`, 1, 3) * 10 + pick(u, `${k}o`, 0, 3);
    const len = pick(u, `${k}l`, 2, 6);
    const end = start + len;
    noBorrow(end, start);
    return told(
      k,
      `A strip starts at the ${start} cm mark and is ${len} cm long. ${who} thinks the end mark is ${start}. What is the end mark?`,
      `一條紙帶由 ${start} 厘米刻度開始，長 ${len} 厘米。${whoZh}以為終點仍然係 ${start}。終點刻度係幾多？`,
      `The end mark is the start plus the length. ${start} + ${len} = ${end} cm. That sum does not need a trade of ten.`,
      `終點刻度係起點加長度。${start} 加 ${len} 等於 ${end} 厘米。呢個加數唔使進十。`,
      withSteps(end, spec, [`${start} + ${len} = ${end}`], [`${start} 加 ${len} 等於 ${end}`]),
    );
  }
  const a = gapMarks(u, k, "p");
  const b = gapMarks(u, k, "q");
  const longer = Math.max(a.len, b.len);
  return told(
    k,
    `Stick A goes from ${a.start} cm to ${a.end} cm. Stick B goes from ${b.start} cm to ${b.end} cm. Which length is greater? Write that length.`,
    `棒 A 由 ${a.start} 厘米到 ${a.end} 厘米。棒 B 由 ${b.start} 厘米到 ${b.end} 厘米。邊段長度較大？寫出嗰段長度。`,
    `A is ${a.len} cm and B is ${b.len} cm. The greater length is ${longer} cm.`,
    `A 係 ${a.len} 厘米，B 係 ${b.len} 厘米。較大嘅長度係 ${longer} 厘米。`,
    withSteps(longer, spec, [`${a.len} and ${b.len}`, `greater = ${longer}`], [`${a.len} 同 ${b.len}`, `較大係 ${longer}`]),
  );
}

function lenMetre(u, k) {
  const { who, whoZh } = person(u, k);
  const cm = catalogueSpec("cm");
  const m = catalogueSpec("m");
  const kind = k % 6;
  if (kind === 0) {
    const metres = pick(u, `${k}m`, 2, 8);
    const value = metres * 100;
    const decoy = metres * 10;
    return told(
      k,
      `${who} has a rope of ${metres} m. A label uses 10 instead of 100 and says ${decoy}. How many centimetres is the rope?`,
      `${whoZh}有一條 ${metres} 米嘅繩。標籤用 10 代替 100，寫成 ${decoy}。條繩係幾多厘米？`,
      `1 m = 100 cm, so ${metres} × 100 = ${value} cm. ${decoy} is ten times too small.`,
      `1 米等於 100 厘米，所以 ${metres} 乘 100 等於 ${value} 厘米。${decoy} 少咗十倍。`,
      withSteps(value, cm, [`${metres} × 100 = ${value}`], [`${metres} 乘 100 等於 ${value}`]),
    );
  }
  if (kind === 1) {
    const metres = pick(u, `${k}m`, 2, 6);
    const part = pick(u, `${k}c`, 5, 95);
    const total = metres * 100 + part;
    return told(
      k,
      `A path is ${metres} m ${part} cm. ${who} forgets the ${part} cm and keeps only the metres. How many centimetres is the whole path?`,
      `一段路長 ${metres} 米 ${part} 厘米。${whoZh}唔記得 ${part} 厘米，只留米數。整段路係幾多厘米？`,
      `Convert, then add the leftover centimetres. ${metres} × 100 + ${part} = ${total} cm.`,
      `先換算，再加返剩餘嘅厘米。${metres} 乘 100 加 ${part} 等於 ${total} 厘米。`,
      withSteps(total, cm, [`${metres} × 100 + ${part} = ${total}`], [`${metres} 乘 100 加 ${part} 等於 ${total}`]),
    );
  }
  if (kind === 2) {
    const metres = pick(u, `${k}m`, 1, 6);
    const part = pick(u, `${k}c`, 10, 90);
    const total = metres * 100 + part;
    return told(
      k,
      `${total} cm of tape is on one roll. Splitting by 10 would give the wrong metres. How many metres and centimetres is the tape?`,
      `一捲膠紙長 ${total} 厘米。如果除以 10，米數會錯。膠紙係幾多米幾多厘米？`,
      `${total} = ${metres} × 100 + ${part}, so the tape is ${metres} m and ${part} cm.`,
      `${total} 等於 ${metres} 乘 100 加 ${part}，所以係 ${metres} 米 ${part} 厘米。`,
      twoPart(metres, m, part, cm, [`${total} cm = ${metres} m and ${part} cm`], [`${total} 厘米等於 ${metres} 米同 ${part} 厘米`]),
    );
  }
  if (kind === 3) {
    const metres = pick(u, `${k}m`, 2, 5);
    let other = pick(u, `${k}c`, 80, 240);
    if (other === metres * 100) other += 15;
    const big = Math.max(metres * 100, other);
    const small = Math.min(metres * 100, other);
    const diff = big - small;
    return told(
      k,
      `${who} compares ${metres} m with ${other} cm. The two units are not the same yet. How many centimetres longer is the longer length?`,
      `${whoZh}比較 ${metres} 米同 ${other} 厘米。兩個單位而家仲未一樣。較長嗰邊長幾多厘米？`,
      `${metres} m = ${metres * 100} cm. The difference is ${big} − ${small} = ${diff} cm.`,
      `${metres} 米等於 ${metres * 100} 厘米。相差係 ${big} 減 ${small}，等於 ${diff} 厘米。`,
      withSteps(diff, cm, [`${metres} × 100 = ${metres * 100}`, `${big} − ${small} = ${diff}`], [`${metres} 乘 100 等於 ${metres * 100}`, `${big} 減 ${small} 等於 ${diff}`]),
    );
  }
  if (kind === 4) {
    const metres = pick(u, `${k}m`, 2, 6);
    const extra = pick(u, `${k}e`, 20, 80);
    const total = metres * 100 + extra;
    const wrong = metres + extra;
    return told(
      k,
      `${who} joins ${metres} m of string to ${extra} cm more. Adding ${metres} and ${extra} as ${wrong} ignores the unit. How many centimetres are joined?`,
      `${whoZh}將 ${metres} 米繩再接 ${extra} 厘米。如果將 ${metres} 同 ${extra} 加成 ${wrong}，就冇理單位。接埋之後係幾多厘米？`,
      `Convert the metres first. ${metres} × 100 + ${extra} = ${total} cm.`,
      `先將米換成厘米。${metres} 乘 100 加 ${extra} 等於 ${total} 厘米。`,
      withSteps(total, cm, [`${metres} × 100 + ${extra} = ${total}`], [`${metres} 乘 100 加 ${extra} 等於 ${total}`]),
    );
  }
  const cmOnly = pick(u, `${k}c`, 150, 450);
  const metres = Math.floor(cmOnly / 100);
  const part = cmOnly % 100;
  if (part === 0) {
    return told(
      k,
      `${who} cuts ${cmOnly} cm from a roll. How many metres is that exact length? A nearby scrap of 10 cm is not included.`,
      `${whoZh}由一捲度剪出 ${cmOnly} 厘米。呢段剛好係幾多米？旁邊 10 厘米碎料唔計。`,
      `${cmOnly} ÷ 100 = ${metres} m. The scrap is not added.`,
      `${cmOnly} 除以 100 等於 ${metres} 米。碎料唔加。`,
      withSteps(metres, m, [`${cmOnly} ÷ 100 = ${metres}`], [`${cmOnly} 除以 100 等於 ${metres}`]),
    );
  }
  return told(
    k,
    `A plank is ${cmOnly} cm. ${who} wants the length in metres and centimetres. Dividing by 10 is not the metre rule. What is the length?`,
    `一塊木板長 ${cmOnly} 厘米。${whoZh}想寫成米同厘米。除以 10 唔係米嘅換算。長度係幾多？`,
    `${cmOnly} = ${metres} × 100 + ${part}. That is ${metres} m and ${part} cm.`,
    `${cmOnly} 等於 ${metres} 乘 100 加 ${part}，即係 ${metres} 米 ${part} 厘米。`,
    twoPart(metres, m, part, cm, [`${cmOnly} cm = ${metres} m and ${part} cm`], [`${cmOnly} 厘米等於 ${metres} 米同 ${part} 厘米`]),
  );
}

function lenKm(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 6;
  if (kind === 0) {
    const km = pick(u, `${k}km`, 2, 7);
    const value = km * 1000;
    const decoy = km * 100;
    return told(
      k,
      `${who} walks ${km} km. A note multiplies by 100 and gets ${decoy}. How many metres is the walk?`,
      `${whoZh}行咗 ${km} 公里。字條乘 100，得到 ${decoy}。呢段路係幾多米？`,
      `1 km = 1000 m. ${km} × 1000 = ${value} m.`,
      `1 公里等於 1000 米。${km} 乘 1000 等於 ${value} 米。`,
      withSteps(value, catalogueSpec("m"), [`${km} × 1000 = ${value}`], [`${km} 乘 1000 等於 ${value}`]),
    );
  }
  if (kind === 1) {
    const metres = pick(u, `${k}m`, 2, 6);
    const value = metres * 1000;
    const decoy = metres * 100;
    return told(
      k,
      `A wire is ${metres} m long. ${who} writes ${decoy} mm by using 100. How many millimetres is the wire?`,
      `一條金屬線長 ${metres} 米。${whoZh}用 100，寫成 ${decoy} 毫米。金屬線係幾多毫米？`,
      `1 m = 1000 mm. ${metres} × 1000 = ${value} mm.`,
      `1 米等於 1000 毫米。${metres} 乘 1000 等於 ${value} 毫米。`,
      withSteps(value, catalogueSpec("mm"), [`${metres} × 1000 = ${value}`], [`${metres} 乘 1000 等於 ${value}`]),
    );
  }
  if (kind === 2) {
    const km = pick(u, `${k}km`, 2, 5);
    const other = pick(u, `${k}o`, 200, 900);
    const diff = km * 1000 - other;
    return told(
      k,
      `${who} compares a ${km} km road with a ${other} m lane. The lane looks larger before conversion. How many metres longer is the road?`,
      `${whoZh}比較 ${km} 公里嘅路同 ${other} 米嘅小巷。換算之前，小巷嘅數睇落更大。條路長幾多米？`,
      `${km} km = ${km * 1000} m. ${km * 1000} − ${other} = ${diff} m.`,
      `${km} 公里等於 ${km * 1000} 米。${km * 1000} 減 ${other} 等於 ${diff} 米。`,
      withSteps(diff, catalogueSpec("m"), [`${km} × 1000 − ${other} = ${diff}`], [`${km} 乘 1000 減 ${other} 等於 ${diff}`]),
    );
  }
  if (kind === 3) {
    const metres = pick(u, `${k}m`, 2, 4);
    let mm = pick(u, `${k}mm`, 500, 2500);
    if (mm === metres * 1000) mm += 80;
    const big = Math.max(metres * 1000, mm);
    const small = Math.min(metres * 1000, mm);
    const diff = big - small;
    return told(
      k,
      `One pin is ${metres} m of thread and another mark is ${mm} mm. Compare them in millimetres. How many millimetres longer is the longer one?`,
      `一個針線長度係 ${metres} 米，另一個記號係 ${mm} 毫米。用毫米比較。較長嗰邊長幾多毫米？`,
      `${metres} m = ${metres * 1000} mm. The difference is ${big} − ${small} = ${diff} mm.`,
      `${metres} 米等於 ${metres * 1000} 毫米。相差係 ${big} 減 ${small}，等於 ${diff} 毫米。`,
      withSteps(diff, catalogueSpec("mm"), [`${metres} × 1000 = ${metres * 1000}`, `${big} − ${small} = ${diff}`], [`${metres} 乘 1000 等於 ${metres * 1000}`, `${big} 減 ${small} 等於 ${diff}`]),
    );
  }
  if (kind === 4) {
    const km = pick(u, `${k}km`, 1, 4);
    const more = pick(u, `${k}more`, 100, 800);
    const total = km * 1000 + more;
    return told(
      k,
      `${who} travels ${km} km and then ${more} m more. Adding ${km} to ${more} without converting is too small. How many metres is the whole trip?`,
      `${whoZh}先走 ${km} 公里，再走 ${more} 米。如果唔換算就將 ${km} 加 ${more}，個數會太細。全程係幾多米？`,
      `${km} × 1000 + ${more} = ${total} m.`,
      `${km} 乘 1000 加 ${more} 等於 ${total} 米。`,
      withSteps(total, catalogueSpec("m"), [`${km} × 1000 + ${more} = ${total}`], [`${km} 乘 1000 加 ${more} 等於 ${total}`]),
    );
  }
  const mm = pick(u, `${k}mm`, 2, 6) * 1000;
  const metres = mm / 1000;
  const decoy = mm / 100;
  return told(
    k,
    `A model bridge uses ${mm} mm of rail. ${who} divides by 100 and gets ${decoy}. How many metres of rail are used?`,
    `模型橋用咗 ${mm} 毫米軌道。${whoZh}除以 100，得到 ${decoy}。用咗幾多米軌道？`,
    `${mm} ÷ 1000 = ${metres} m. Dividing by 100 is the wrong step.`,
    `${mm} 除以 1000 等於 ${metres} 米。除以 100 係錯嘅一步。`,
    withSteps(metres, catalogueSpec("m"), [`${mm} ÷ 1000 = ${metres}`], [`${mm} 除以 1000 等於 ${metres}`]),
  );
}

function lenPerimeter(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm");
  const kind = k % 5;
  if (kind === 0) {
    const length = pick(u, `${k}l`, 6, 16);
    const width = pick(u, `${k}w`, 3, length - 1);
    const peri = 2 * (length + width);
    const once = length + width;
    return told(
      k,
      `${who} has a rectangle ${length} cm by ${width} cm. Adding the two sides once gives ${once}, which is only halfway around. What is the perimeter?`,
      `${whoZh}有一個 ${length} 厘米乘 ${width} 厘米嘅長方形。兩邊加一次係 ${once}，只係行到一半。周界係幾多？`,
      `Perimeter is twice the sum of length and width. 2 × (${length} + ${width}) = ${peri} cm.`,
      `周界係長加闊嘅兩倍。2 乘（${length} 加 ${width}）等於 ${peri} 厘米。`,
      withSteps(peri, spec, [`2 × (${length} + ${width}) = ${peri}`], [`2 乘（${length} 加 ${width}）等於 ${peri}`]),
    );
  }
  if (kind === 1) {
    const side = pick(u, `${k}s`, 4, 14);
    const peri = 4 * side;
    const area = side * side;
    return told(
      k,
      `A square tile has side ${side} cm. ${who} multiplies the side by itself and gets ${area}, which is the area. What is the perimeter of the tile?`,
      `一塊正方形磚邊長 ${side} 厘米。${whoZh}將邊長自乘，得到 ${area}，嗰個係面積。磚嘅周界係幾多？`,
      `A square has four equal sides. 4 × ${side} = ${peri} cm. The area is not the perimeter.`,
      `正方形有四條一樣長嘅邊。4 乘 ${side} 等於 ${peri} 厘米。面積唔係周界。`,
      withSteps(peri, spec, [`4 × ${side} = ${peri}`], [`4 乘 ${side} 等於 ${peri}`]),
    );
  }
  if (kind === 2) {
    const length = pick(u, `${k}l`, 8, 18);
    const width = pick(u, `${k}w`, 3, 8);
    const peri = 2 * (length + width);
    const wrong = peri - length;
    return told(
      k,
      `The perimeter of a rectangle is ${peri} cm and one side is ${length} cm. ${who} subtracts that side from the whole perimeter and gets ${wrong}. What is an adjacent side?`,
      `一個長方形周界係 ${peri} 厘米，其中一條邊係 ${length} 厘米。${whoZh}用成個周界減呢條邊，得到 ${wrong}。鄰邊係幾長？`,
      `Half the perimeter is ${peri / 2} cm. The unknown side is ${peri / 2} − ${length} = ${width} cm.`,
      `周界嘅一半係 ${peri / 2} 厘米。未知邊係 ${peri / 2} 減 ${length}，等於 ${width} 厘米。`,
      withSteps(width, spec, [`${peri} ÷ 2 − ${length} = ${width}`], [`${peri} 除以 2 再減 ${length} 等於 ${width}`]),
    );
  }
  if (kind === 3) {
    const side = pick(u, `${k}s`, 5, 15);
    const peri = side * 4;
    const half = peri / 2;
    return told(
      k,
      `A square frame has perimeter ${peri} cm. ${who} divides by 2 and gets ${half}. What is the side of the square?`,
      `一個正方形框嘅周界係 ${peri} 厘米。${whoZh}除以 2，得到 ${half}。正方形嘅邊長係幾多？`,
      `Four equal sides make the perimeter, so divide by 4. ${peri} ÷ 4 = ${side} cm.`,
      `周界係四條一樣長嘅邊，所以除以 4。${peri} 除以 4 等於 ${side} 厘米。`,
      withSteps(side, spec, [`${peri} ÷ 4 = ${side}`], [`${peri} 除以 4 等於 ${side}`]),
    );
  }
  const length = pick(u, `${k}l`, 7, 15);
  const width = pick(u, `${k}w`, 3, 6);
  const peri = 2 * (length + width);
  const other = pick(u, `${k}o`, width + 1, width + 4);
  return told(
    k,
    `${who} measures a rectangle ${length} cm by ${width} cm. A second card is ${other} cm wide and is not the rectangle being traced. What is the perimeter of the traced rectangle?`,
    `${whoZh}度一個 ${length} 厘米乘 ${width} 厘米嘅長方形。另一張卡闊 ${other} 厘米，唔係而家描嘅長方形。描緊嗰個周界係幾多？`,
    `Use only ${length} and ${width}. 2 × (${length} + ${width}) = ${peri} cm.`,
    `只用 ${length} 同 ${width}。2 乘（${length} 加 ${width}）等於 ${peri} 厘米。`,
    withSteps(peri, spec, [`2 × (${length} + ${width}) = ${peri}`], [`2 乘（${length} 加 ${width}）等於 ${peri}`]),
  );
}

function lenCircle(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm");
  const kind = k % 5;
  const radii = [7, 14, 21];
  if (kind === 0) {
    const r = radii[k % 3];
    const circ = circleLen(r);
    return told(
      k,
      `${who} draws a circle with radius ${r} cm. Use 22/7. The diameter ${r * 2} cm is the same circle, not a second circle. What is the circumference?`,
      `${whoZh}畫一個半徑 ${r} 厘米嘅圓。用 22/7。直徑 ${r * 2} 厘米係同一個圓，唔係第二個圓。圓周係幾多？`,
      `Circumference is 2 × 22/7 × radius. 2 × 22/7 × ${r} = ${circ} cm.`,
      `圓周係 2 乘 22/7 乘半徑。2 乘 22/7 乘 ${r} 等於 ${circ} 厘米。`,
      withSteps(circ, spec, [`2 × 22/7 × ${r} = ${circ}`], [`2 乘 22/7 乘 ${r} 等於 ${circ}`]),
    );
  }
  if (kind === 1) {
    const r = radii[k % 3];
    const circ = circleLen(r);
    const quarter = circ / 4;
    return told(
      k,
      `A circle has radius ${r} cm. ${who} needs one quarter of the circumference, not a general angle rule. Use 22/7. How long is that quarter arc?`,
      `一個圓半徑 ${r} 厘米。${whoZh}需要圓周嘅四分之一，唔係一條一般嘅角度公式。用 22/7。呢段四分之一弧有幾長？`,
      `The full circumference is ${circ} cm. One quarter is ${circ} ÷ 4 = ${quarter} cm.`,
      `成條圓周係 ${circ} 厘米。四分之一係 ${circ} 除以 4，等於 ${quarter} 厘米。`,
      withSteps(quarter, spec, [`2 × 22/7 × ${r} = ${circ}`, `${circ} ÷ 4 = ${quarter}`], [`2 乘 22/7 乘 ${r} 等於 ${circ}`, `${circ} 除以 4 等於 ${quarter}`]),
    );
  }
  if (kind === 2) {
    const d = radii[k % 3] * 2;
    const r = d / 2;
    const circ = circleLen(r);
    return told(
      k,
      `The diameter is ${d} cm. ${who} puts the diameter into the radius place. Use 22/7 with the radius. What is the circumference?`,
      `直徑係 ${d} 厘米。${whoZh}將直徑放進半徑嘅位置。請用半徑同 22/7。圓周係幾多？`,
      `The radius is ${d} ÷ 2 = ${r} cm. 2 × 22/7 × ${r} = ${circ} cm. Using ${d} as the radius would not be this circle.`,
      `半徑係 ${d} 除以 2，等於 ${r} 厘米。2 乘 22/7 乘 ${r} 等於 ${circ} 厘米。如果將 ${d} 當成半徑，就唔係呢個圓。`,
      withSteps(circ, spec, [`${d} ÷ 2 = ${r}`, `2 × 22/7 × ${r} = ${circ}`], [`${d} 除以 2 等於 ${r}`, `2 乘 22/7 乘 ${r} 等於 ${circ}`]),
    );
  }
  if (kind === 3) {
    const length = pick(u, `${k}l`, 6, 15);
    const width = pick(u, `${k}w`, 3, 8);
    const peri = 2 * (length + width);
    const r = 7;
    return told(
      k,
      `A rectangle is ${length} cm by ${width} cm. A circle of radius ${r} cm is drawn beside it and is not part of the polygon. What is the perimeter of the rectangle?`,
      `一個長方形係 ${length} 厘米乘 ${width} 厘米。旁邊有一個半徑 ${r} 厘米嘅圓，唔屬於呢個多邊形。長方形嘅周界係幾多？`,
      `The circle is a different figure. The rectangle perimeter is 2 × (${length} + ${width}) = ${peri} cm.`,
      `圓係另一個圖形。長方形周界係 2 乘（${length} 加 ${width}），等於 ${peri} 厘米。`,
      withSteps(peri, spec, [`2 × (${length} + ${width}) = ${peri}`], [`2 乘（${length} 加 ${width}）等於 ${peri}`]),
    );
  }
  const r = radii[k % 3];
  const circ = circleLen(r);
  const half = circ / 2;
  return told(
    k,
    `${who} knows the circumference uses 22/7 and the radius is ${r} cm. Only half of that circumference is painted. How long is the painted part?`,
    `${whoZh}知道圓周用 22/7，半徑係 ${r} 厘米。只油漆咗圓周嘅一半。油漆嗰段有幾長？`,
    `The full circumference is ${circ} cm. Half of it is ${circ} ÷ 2 = ${half} cm.`,
    `成條圓周係 ${circ} 厘米。一半係 ${circ} 除以 2，等於 ${half} 厘米。`,
    withSteps(half, spec, [`2 × 22/7 × ${r} = ${circ}`, `${circ} ÷ 2 = ${half}`], [`2 乘 22/7 乘 ${r} 等於 ${circ}`, `${circ} 除以 2 等於 ${half}`]),
  );
}

export function lenStories(unit) {
  switch (unit.id) {
    case "P1-09": return builders(unit, lenImprovised);
    case "P1-11": return builders(unit, lenCm);
    case "P2-11": return builders(unit, lenMetre);
    case "P3-08": return builders(unit, lenKm);
    case "P4-10": return builders(unit, lenPerimeter);
    case "P6-07": return builders(unit, lenCircle);
    default: throw new Error(`len ${unit.id}`);
  }
}

/* ------------------------------ money ------------------------------ */

function moneyCoins(u, k) {
  const { who, whoZh } = person(u, k);
  const money = dollars();
  const kind = k % 5;
  if (kind === 0 || kind === 1) {
    const n2 = pick(u, `${k}n2`, 1, 3);
    const n5 = pick(u, `${k}n5`, 0, n2 <= 2 ? 1 : 0);
    const room = 10 - n2 * 2 - n5 * 5;
    const n1 = pick(u, `${k}n1`, kind === 0 ? 1 : 0, room);
    const total = n1 * 1 + n2 * 2 + n5 * 5;
    let board = pick(u, `${k}bd`, 1, 10);
    if (board === total) board = total === 10 ? 1 : total + 1;
    const fiveText = n5 ? ` and ${n5} coin of $5` : "";
    const fiveZh = n5 ? `，同 ${n5} 個 5 蚊硬幣` : "";
    return told(
      k,
      `${who} has ${n1} coin${n1 === 1 ? "" : "s"} of $1, ${n2} coin${n2 === 1 ? "" : "s"} of $2${fiveText}. A board shows the price $${board}, and that price is not money in the purse. How much money is in the purse?`,
      `${whoZh}有 ${n1} 個 1 蚊硬幣、${n2} 個 2 蚊硬幣${fiveZh}。牌子寫住價錢 $${board}，嗰個價錢唔係銀包入面嘅錢。銀包入面有幾多錢？`,
      `Add the coins only. ${n1} + ${n2} × 2 + ${n5} × 5 = ${total} dollars. The board price is not in the purse.`,
      `只加硬幣。${n1} 加 ${n2} 乘 2 加 ${n5} 乘 5 等於 ${total} 蚊。牌子上嘅價錢唔喺銀包。`,
      withSteps(total, money, [`${n1} + ${n2} × 2 + ${n5} × 5 = ${total}`], [`${n1} 加 ${n2} 乘 2 加 ${n5} 乘 5 等於 ${total}`]),
    );
  }
  if (kind === 2 || kind === 3) {
    const pairs = [[1, 5], [1, 10], [2, 10], [5, 10], [1, 2]];
    const [small, big] = pairs[k % pairs.length];
    const count = big / small;
    return told(
      k,
      `${who} exchanges one $${big} coin for $${small} coins only. A picture of a $${small === 1 ? 2 : 1} coin on a poster is not part of the exchange. How many $${small} coins does ${who} get?`,
      `${whoZh}將一個 ${big} 蚊硬幣兌換成 ${small} 蚊硬幣。海報上一個 ${small === 1 ? 2 : 1} 蚊硬幣嘅圖唔計。${whoZh}得到幾多個 ${small} 蚊硬幣？`,
      `Stay inside this coin family. ${big} ÷ ${small} = ${count} coins.`,
      `兌換留喺同一組硬幣。${big} 除以 ${small} 等於 ${count} 個硬幣。`,
      withSteps(count, coinSpec(), [`${big} ÷ ${small} = ${count}`], [`${big} 除以 ${small} 等於 ${count}`]),
    );
  }
  const kept = pick(u, `${k}k`, 1, 3);
  const poster = pick(u, `${k}p`, 1, 4);
  const total = kept * 2;
  return told(
    k,
    `${who} holds ${kept} coin${kept === 1 ? "" : "s"} of $2. A poster coin of $${poster} is printed on paper and cannot be spent. How much money can ${who} spend from these coins?`,
    `${whoZh}攞住 ${kept} 個 2 蚊硬幣。海報上嘅 ${poster} 蚊係印喺紙上，唔可以花。呢啲硬幣可以花幾多錢？`,
    `The poster is not a coin in the hand. ${kept} × 2 = ${total} dollars.`,
    `海報唔係手上面嘅硬幣。${kept} 乘 2 等於 ${total} 蚊。`,
    withSteps(total, money, [`${kept} × 2 = ${total}`], [`${kept} 乘 2 等於 ${total}`]),
  );
}

function moneyNotes(u, k) {
  const { who, whoZh } = person(u, k);
  const money = dollars();
  const kind = k % 5;
  if (kind === 0 || kind === 1) {
    const a = [50, 100, 100, 500][pick(u, `${k}ia`, 0, 3)];
    const b = [20, 50, 100][pick(u, `${k}ib`, 0, 2)];
    const c = [10, 20, 50][pick(u, `${k}ic`, 0, 2)];
    const toy = pick(u, `${k}toy`, 20, 100);
    const total = a + b + c;
    return told(
      k,
      `${who} has notes of $${a}, $${b} and $${c}. A toy note of $${toy} is paper play money and is not added. How much are the real notes altogether?`,
      `${whoZh}有 ${a} 蚊、${b} 蚊同 ${c} 蚊紙幣。一張 ${toy} 蚊玩具紙幣係玩樂用，唔加。真紙幣一共幾多錢？`,
      `Add the three real notes. ${a} + ${b} + ${c} = ${total} dollars. The toy note stays out.`,
      `三張真紙幣相加。${a} 加 ${b} 加 ${c} 等於 ${total} 蚊。玩具紙幣唔計。`,
      withSteps(total, money, [`${a} + ${b} + ${c} = ${total}`], [`${a} 加 ${b} 加 ${c} 等於 ${total}`]),
    );
  }
  const pairs = [[20, 100], [50, 100], [100, 500], [50, 500], [100, 1000], [20, 500], [10, 100], [500, 1000]];
  const [small, big] = pairs[k % pairs.length];
  const count = big / small;
  return told(
    k,
    `${who} exchanges one $${big} note for $${small} notes. The question is the number of notes, not a shop total. How many $${small} notes make $${big}?`,
    `${whoZh}將一張 ${big} 蚊紙幣兌換成 ${small} 蚊紙幣。題目問紙幣張數，唔係商店總數。幾多張 ${small} 蚊等於 ${big} 蚊？`,
    `${big} ÷ ${small} = ${count} notes. This is an exchange of notes.`,
    `${big} 除以 ${small} 等於 ${count} 張紙幣。呢個係紙幣兌換。`,
    withSteps(count, noteSpec(), [`${big} ÷ ${small} = ${count}`], [`${big} 除以 ${small} 等於 ${count}`]),
  );
}

export function moneyStories(unit) {
  switch (unit.id) {
    case "P1-10": return builders(unit, moneyCoins);
    case "P2-13": return builders(unit, moneyNotes);
    default: throw new Error(`money ${unit.id}`);
  }
}

/* ------------------------------ time ------------------------------ */

function timeHour(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("h");
  const kind = k % 4;
  if (kind === 0 || kind === 1) {
    const start = pick(u, `${k}st`, 1, 6);
    const dur = pick(u, `${k}du`, 2, 6);
    const end = start + dur;
    const counted = dur + 1;
    const half = kind === 1;
    const from = half ? `half past ${start}` : `${start} o'clock`;
    const to = half ? `half past ${end}` : `${end} o'clock`;
    const fromZh = half ? `${ZH_HOUR[start]}點半` : `${ZH_HOUR[start]}點正`;
    const toZh = half ? `${ZH_HOUR[end]}點半` : `${ZH_HOUR[end]}點正`;
    return told(
      k,
      `${who} starts at ${from} and stops at ${to}. Counting both named hours gives ${counted}, which includes an endpoint twice. How many hours is the interval?`,
      `${whoZh}由${fromZh}開始，到${toZh}停。如果將兩個鐘點都數入去，會得到 ${counted}，終點數多咗。時段係幾多個鐘？`,
      `Both times are the same kind of clock reading, so the interval is ${end} − ${start} = ${dur} hours. Do not add 1 for the names.`,
      `兩個時間係同一種讀法，所以時段係 ${end} 減 ${start}，等於 ${dur} 小時。唔好因為個名再加 1。`,
      withSteps(dur, spec, [`${end} − ${start} = ${dur}`], [`${end} 減 ${start} 等於 ${dur}`]),
    );
  }
  if (kind === 2) {
    const hour = pick(u, `${k}h`, 1, 10);
    return told(
      k,
      `The minute hand is on 6 and the hour hand is between ${hour} and ${hour + 1}. ${who} says the time is ${hour + 1} o'clock. What time is it?`,
      `分針指住 6，時針喺 ${hour} 同 ${hour + 1} 中間。${whoZh}話而家係${ZH_HOUR[hour + 1]}點正。正確時間係咩？`,
      `The minute hand on 6 means half past ${hour}, not ${hour + 1} o'clock.`,
      `分針指住 6 即係${ZH_HOUR[hour]}點半，唔係${ZH_HOUR[hour + 1]}點正。`,
      sayWord(`half past ${hour}`, `${ZH_HOUR[hour]}點半`, [], `half past ${hour}`, `${ZH_HOUR[hour]}點半`),
    );
  }
  const hour = pick(u, `${k}h`, 1, 11);
  return told(
    k,
    `The minute hand is on 12 and the hour hand is on ${hour}. ${who} calls it half past ${hour}. What time is shown?`,
    `分針指住 12，時針指住 ${hour}。${whoZh}叫佢做${ZH_HOUR[hour]}點半。個鐘顯示咩時間？`,
    `The minute hand on 12 means ${hour} o'clock. Half past would put the minute hand on 6.`,
    `分針指住 12 即係${ZH_HOUR[hour]}點正。如果係半點，分針會指住 6。`,
    sayWord(`${hour} o'clock`, `${ZH_HOUR[hour]}點正`, [], `${hour} o'clock`, `${ZH_HOUR[hour]}點正`),
  );
}

function timeMinute(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("min");
  const kind = k % 4;
  if (kind === 0 || kind === 1) {
    const h = pick(u, `${k}h`, 1, 9);
    const m1 = pick(u, `${k}m1`, 0, 10) * 5;
    const add = pick(u, `${k}add`, 1, 12) * 5;
    const totalMin = h * 60 + m1 + add;
    const h2 = Math.floor(totalMin / 60);
    const m2 = totalMin % 60;
    const hand = m2 === 0 ? 12 : m2 / 5;
    return told(
      k,
      `${who} looks from ${clock(h, m1)} to ${clock(h2, m2)}. At the end, the minute hand is on ${hand}, and ${hand} is not the length of the interval. How many minutes pass?`,
      `${whoZh}由 ${clock(h, m1)} 看到 ${clock(h2, m2)}。結束時分針指住 ${hand}，${hand} 唔係時段嘅長度。過咗幾多分鐘？`,
      `The interval is ${add} minutes. The number under the minute hand is a clock position, not the whole interval.`,
      `時段係 ${add} 分鐘。分針指住嘅數字係鐘面位置，唔係成段時間。`,
      withSteps(add, spec, [`${clock(h2, m2)} − ${clock(h, m1)} = ${add}`], [`${clock(h2, m2)} 減 ${clock(h, m1)} 等於 ${add}`]),
    );
  }
  if (kind === 2) {
    const n = pick(u, `${k}n`, 1, 11);
    const mins = n * 5;
    const hour = pick(u, `${k}h`, 1, 10);
    return told(
      k,
      `The minute hand points at ${n}, so each clock number stands for 5 minutes. The hour hand has moved away from ${hour}, and ${hour} is not the minutes. How many minutes past the hour is it?`,
      `分針指住 ${n}，鐘面每個數字係 5 分鐘。時針已經離開 ${hour}，${hour} 唔係分鐘。而家係個鐘之後幾多分鐘？`,
      `${n} × 5 = ${mins} minutes past the hour. The hour ${hour} is not added.`,
      `${n} 乘 5 等於 ${mins} 分鐘。個鐘數 ${hour} 唔加。`,
      withSteps(mins, spec, [`${n} × 5 = ${mins}`], [`${n} 乘 5 等於 ${mins}`]),
    );
  }
  const startM = pick(u, `${k}s`, 1, 8) * 5;
  const endM = startM + pick(u, `${k}a`, 1, Math.floor((60 - startM) / 5)) * 5;
  const diff = endM - startM;
  const closed = pick(u, `${k}c`, 1, 4);
  return told(
    k,
    `a shop timer runs from ${clock(2, startM)} to ${clock(2, endM)} in the same hour. A closing note of ${nWords(closed, "minute", "minutes")} is about another day. How many minutes does this timer run?`,
    `商店計時器由 ${clock(2, startM)} 到 ${clock(2, endM)}，都係同一個鐘。另一日嘅結束字條寫 ${closed} 分鐘。呢個計時器行咗幾多分鐘？`,
    `Same hour, so subtract the minutes. ${endM} − ${startM} = ${diff} minutes. The other day's note is not used.`,
    `同一個鐘，所以將分鐘相減。${endM} 減 ${startM} 等於 ${diff} 分鐘。另一日嘅字條唔用。`,
    withSteps(diff, spec, [`${endM} − ${startM} = ${diff}`], [`${endM} 減 ${startM} 等於 ${diff}`]),
  );
}

function timeSecond(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("s");
  const kind = k % 4;
  if (kind === 0) {
    const mins = pick(u, `${k}m`, 2, 5);
    const value = mins * 60;
    const wrong = mins * 100;
    return told(
      k,
      `${who} times a race as ${mins} minutes. A friend uses 100 and gets ${wrong}. How many seconds is the race?`,
      `${whoZh}將比賽計成 ${mins} 分鐘。朋友用 100，得到 ${wrong}。比賽係幾多秒？`,
      `1 minute = 60 seconds. ${mins} × 60 = ${value} seconds.`,
      `1 分鐘等於 60 秒。${mins} 乘 60 等於 ${value} 秒。`,
      withSteps(value, spec, [`${mins} × 60 = ${value}`], [`${mins} 乘 60 等於 ${value}`]),
    );
  }
  if (kind === 1) {
    const mins = pick(u, `${k}m`, 1, 3);
    const extra = pick(u, `${k}s`, 5, 50);
    const value = mins * 60 + extra;
    const clockHour = pick(u, `${k}h`, 1, 8);
    return told(
      k,
      `a timer shows ${nWords(mins, "minute", "minutes")} ${extra} seconds. A wall clock shows ${clock(clockHour, extra)} and is a time of day, not the timer. How many seconds are on the timer?`,
      `計時器顯示 ${mins} 分鐘 ${extra} 秒。牆上個鐘顯示 ${clock(clockHour, extra)}，嗰個係一日入面嘅時間，唔係計時器。計時器係幾多秒？`,
      `${mins} × 60 + ${extra} = ${value} seconds. The wall clock is not added as an hour.`,
      `${mins} 乘 60 加 ${extra} 等於 ${value} 秒。牆上個鐘唔好當成小時加進去。`,
      withSteps(value, spec, [`${mins} × 60 + ${extra} = ${value}`], [`${mins} 乘 60 加 ${extra} 等於 ${value}`]),
    );
  }
  if (kind === 2) {
    const hour = pick(u, `${k}h`, 13, 18);
    const minute = pick(u, `${k}min`, 0, 11) * 5;
    return told(
      k,
      `A 24-hour clock reads ${clock(hour, minute)}. ${who} says it is still morning because the number looks unfamiliar. Is it morning or afternoon?`,
      `一個 24 小時鐘讀到 ${clock(hour, minute)}。${whoZh}話個數陌生，所以仍然係上午。係上午定下午？`,
      `${hour} is 12 or more, so the reading is afternoon. The question does not ask for a duration.`,
      `${hour} 係 12 或者更大，所以係下午。題目冇問一段時間有幾長。`,
      sayWord("afternoon", "下午", ["p.m."], `${clock(hour, minute)} is afternoon`, `${clock(hour, minute)} 係下午`),
    );
  }
  const hour = pick(u, `${k}h`, 7, 11);
  const minute = pick(u, `${k}min`, 0, 11) * 5;
  return told(
    k,
    `The 24-hour time ${clock(hour, minute)} is on the notice. ${who} reads the hour ${hour} as if it were after 12. Is this notice morning or afternoon?`,
    `告示上嘅 24 小時時間係 ${clock(hour, minute)}。${whoZh}將 ${hour} 讀成好似 12 點之後。呢張告示係上午定下午？`,
    `${hour} is before 12, so it is morning. Do not turn the two numbers into a duration.`,
    `${hour} 喺 12 之前，所以係上午。唔好將兩個數變成一段時長。`,
    sayWord("morning", "上午", ["a.m."], `${clock(hour, minute)} is morning`, `${clock(hour, minute)} 係上午`),
  );
}

function timeSpeed(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 5;
  if (kind === 0) {
    const time = pick(u, `${k}t`, 2, 6);
    const speed = pick(u, `${k}s`, 4, 12);
    const dist = time * speed;
    const wrong = dist + time;
    return told(
      k,
      `${who} travels ${dist} km in ${time} hours. Adding the distance and the time gives ${wrong}, which mixes two units. What is the speed?`,
      `${whoZh}用 ${time} 小時行 ${dist} 公里。將距離同時間相加得到 ${wrong}，兩個單位撈埋。速度係幾多？`,
      `Speed is distance divided by time. ${dist} ÷ ${time} = ${speed} km/h.`,
      `速度係距離除以時間。${dist} 除以 ${time} 等於 ${speed} 公里/小時。`,
      withSteps(speed, catalogueSpec("kmh"), [`${dist} ÷ ${time} = ${speed}`], [`${dist} 除以 ${time} 等於 ${speed}`]),
    );
  }
  if (kind === 1) {
    const move = pick(u, `${k}mv`, 2, 4);
    const rest = pick(u, `${k}rs`, 1, 3);
    const avg = pick(u, `${k}av`, 4, 12);
    const totalT = move + rest;
    const dist = avg * totalT;
    return told(
      k,
      `a bus covers ${dist} km. It moves for ${nWords(move, "hour", "hours")} and rests for ${nWords(rest, "hour", "hours")}, and the rest counts in the average speed. Dividing by ${move} only leaves the rest out. What is the average speed?`,
      `一架巴士行 ${dist} 公里。行車 ${move} 小時，休息 ${rest} 小時，休息要計入平均速度。如果只除以 ${move}，就漏咗休息。平均速度係幾多？`,
      `Total time is ${move} + ${rest} = ${totalT} hours. ${dist} ÷ ${totalT} = ${avg} km/h.`,
      `總時間係 ${move} 加 ${rest}，等於 ${totalT} 小時。${dist} 除以 ${totalT} 等於 ${avg} 公里/小時。`,
      withSteps(avg, catalogueSpec("kmh"), [`${move} + ${rest} = ${totalT}`, `${dist} ÷ ${totalT} = ${avg}`], [`${move} 加 ${rest} 等於 ${totalT}`, `${dist} 除以 ${totalT} 等於 ${avg}`]),
    );
  }
  if (kind === 2) {
    const kmh = [18, 36, 54, 72][k % 4];
    const ms = kmh * 5 / 18;
    return told(
      k,
      `${who} reads a speed of ${kmh} km/h. Use 1 km/h = 5/18 m/s. Leaving the number as ${kmh} keeps the wrong unit. What is the speed in m/s?`,
      `${whoZh}讀到速度 ${kmh} 公里/小時。用 1 公里/小時等於 5/18 米/秒。如果個數仍然寫 ${kmh}，單位就錯。速度係幾多米/秒？`,
      `${kmh} × 5/18 = ${ms} m/s.`,
      `${kmh} 乘 5/18 等於 ${ms} 米/秒。`,
      withSteps(ms, catalogueSpec("ms"), [`${kmh} × 5/18 = ${ms}`], [`${kmh} 乘 5/18 等於 ${ms}`]),
    );
  }
  if (kind === 3) {
    const start = pick(u, `${k}sh`, 6, 12);
    const dur = pick(u, `${k}du`, 2, 5);
    const end = start + dur;
    const speed = pick(u, `${k}sp`, 5, 12);
    const dist = speed * dur;
    return told(
      k,
      `a train leaves at ${clock(start, 0)} and arrives at ${clock(end, 0)}. The distance is ${dist} km. A poster says the trip takes ${nWords(dur + 1, "hour", "hours")}. What is the speed?`,
      `火車 ${clock(start, 0)} 開出，${clock(end, 0)} 到達。路程 ${dist} 公里。海報話行程要 ${dur + 1} 小時。速度係幾多？`,
      `The clocks differ by ${end} − ${start} = ${dur} hours. ${dist} ÷ ${dur} = ${speed} km/h.`,
      `兩個鐘相差 ${end} 減 ${start}，等於 ${dur} 小時。${dist} 除以 ${dur} 等於 ${speed} 公里/小時。`,
      withSteps(speed, catalogueSpec("kmh"), [`${end} − ${start} = ${dur}`, `${dist} ÷ ${dur} = ${speed}`], [`${end} 減 ${start} 等於 ${dur}`, `${dist} 除以 ${dur} 等於 ${speed}`]),
    );
  }
  const time = pick(u, `${k}t`, 2, 5);
  const speed = pick(u, `${k}s`, 6, 14);
  const dist = speed * time;
  const rest = pick(u, `${k}r`, 1, 2);
  return told(
    k,
    `${who} cycles ${dist} km in ${nWords(time, "hour", "hours")} of moving. A later rest of ${nWords(rest, "hour", "hours")} is not part of this speed. What is the cycling speed?`,
    `${whoZh}踩單車 ${dist} 公里，行車時間 ${time} 小時。之後休息 ${rest} 小時，唔計入呢個速度。踩單車嘅速度係幾多？`,
    `The rest is excluded because the question says it is not part of this speed. ${dist} ÷ ${time} = ${speed} km/h.`,
    `題目話休息唔計入呢個速度，所以唔加。${dist} 除以 ${time} 等於 ${speed} 公里/小時。`,
    withSteps(speed, catalogueSpec("kmh"), [`${dist} ÷ ${time} = ${speed}`], [`${dist} 除以 ${time} 等於 ${speed}`]),
  );
}

export function timeStories(unit) {
  switch (unit.id) {
    case "P1-12": return builders(unit, timeHour);
    case "P2-12": return builders(unit, timeMinute);
    case "P3-09": return builders(unit, timeSecond);
    case "P6-08": return builders(unit, timeSpeed);
    default: throw new Error(`time ${unit.id}`);
  }
}

/* ------------------------------ area ------------------------------ */

function areaRect(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm2");
  if (k === 3) {
    const rugL = pick(u, `${k}rl`, 20, 40);
    const rugW = pick(u, `${k}rw`, 15, 30);
    const value = 100 * 100;
    return told(
      k,
      `1 m is 100 cm. ${who} wants the area of a square whose side is 1 m. A rug of ${rugL} cm by ${rugW} cm lies on that square and is not the question. How many square centimetres is 1 square metre?`,
      `1 米等於 100 厘米。${whoZh}想知邊長 1 米嘅正方形面積。一塊 ${rugL} 厘米乘 ${rugW} 厘米嘅地氈放喺上面，唔係題目。1 平方米係幾多平方厘米？`,
      `The square metre is 100 cm by 100 cm. 100 × 100 = ${value} cm². The rug is not measured.`,
      `1 平方米係 100 厘米乘 100 厘米。100 乘 100 等於 ${value} 平方厘米。地氈唔使度。`,
      withSteps(value, spec, [`100 × 100 = ${value}`], [`100 乘 100 等於 ${value}`]),
    );
  }
  const kind = k % 4;
  if (kind === 0) {
    const length = pick(u, `${k}l`, 5, 14);
    const width = pick(u, `${k}w`, 3, 9);
    const area = length * width;
    const peri = 2 * (length + width);
    return told(
      k,
      `${who} has a rectangle ${length} cm by ${width} cm. The distance around it is ${peri} cm, and that is not the area. What is the area?`,
      `${whoZh}有一個 ${length} 厘米乘 ${width} 厘米嘅長方形。周圍一圈係 ${peri} 厘米，嗰個唔係面積。面積係幾多？`,
      `Area is length times width. ${length} × ${width} = ${area} cm². The perimeter is a different measure.`,
      `面積係長乘闊。${length} 乘 ${width} 等於 ${area} 平方厘米。周界係另一種度量。`,
      withSteps(area, spec, [`${length} × ${width} = ${area}`], [`${length} 乘 ${width} 等於 ${area}`]),
    );
  }
  if (kind === 1) {
    const side = pick(u, `${k}s`, 4, 12);
    const area = side * side;
    const around = 4 * side;
    return told(
      k,
      `A square card has side ${side} cm. ${who} multiplies by 4 and gets ${around}, the distance around the card. What is the area of the card?`,
      `一張正方形卡邊長 ${side} 厘米。${whoZh}乘 4，得到 ${around}，嗰個係卡嘅一圈。卡嘅面積係幾多？`,
      `Square area is side times side. ${side} × ${side} = ${area} cm².`,
      `正方形面積係邊長乘邊長。${side} 乘 ${side} 等於 ${area} 平方厘米。`,
      withSteps(area, spec, [`${side} × ${side} = ${area}`], [`${side} 乘 ${side} 等於 ${area}`]),
    );
  }
  if (kind === 2) {
    const length = pick(u, `${k}l`, 7, 12);
    const width = pick(u, `${k}w`, 6, 10);
    const cutL = pick(u, `${k}cl`, 1, length - 2);
    const cutW = pick(u, `${k}cw`, 1, width - 2);
    const area = length * width - cutL * cutW;
    return told(
      k,
      `A rectangle is ${length} cm by ${width} cm. A ${cutL} cm by ${cutW} cm corner is cut out and not put back. ${who} still wants the whole rectangle. What area is left?`,
      `一個長方形係 ${length} 厘米乘 ${width} 厘米。一角剪走 ${cutL} 厘米乘 ${cutW} 厘米，冇貼返。${whoZh}仍然想要成個長方形。剩下幾多面積？`,
      `Subtract the cut-out. ${length} × ${width} − ${cutL} × ${cutW} = ${area} cm².`,
      `減走剪走嘅部分。${length} 乘 ${width} 減 ${cutL} 乘 ${cutW} 等於 ${area} 平方厘米。`,
      withSteps(area, spec, [`${length} × ${width} − ${cutL} × ${cutW} = ${area}`], [`${length} 乘 ${width} 減 ${cutL} 乘 ${cutW} 等於 ${area}`]),
    );
  }
  const length = pick(u, `${k}l`, 4, 9);
  const width = pick(u, `${k}w`, 3, 8);
  const area = length * width;
  const otherL = length + pick(u, `${k}x`, 2, 4);
  return told(
    k,
    `${who} paints a rectangle ${length} cm by ${width} cm. A second rectangle is ${otherL} cm long and is not painted. What is the painted area?`,
    `${whoZh}油漆一個 ${length} 厘米乘 ${width} 厘米嘅長方形。另一個長方形長 ${otherL} 厘米，冇油漆。油漆咗嘅面積係幾多？`,
    `Only the painted rectangle counts. ${length} × ${width} = ${area} cm².`,
    `只計油漆咗嘅長方形。${length} 乘 ${width} 等於 ${area} 平方厘米。`,
    withSteps(area, spec, [`${length} × ${width} = ${area}`], [`${length} 乘 ${width} 等於 ${area}`]),
  );
}

function areaShapes(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm2");
  const kind = k % 5;
  if (kind === 0 || kind === 3) {
    const base = pick(u, `${k}b`, 2, 8) * 2;
    const height = pick(u, `${k}h`, 3, 10);
    const slant = height + pick(u, `${k}s`, 2, 6);
    const area = triangleArea(base, height);
    const full = base * height;
    const forgetHalf = kind === 3;
    return told(
      k,
      forgetHalf
        ? `${who} sees a triangle with base ${base} cm and perpendicular height ${height} cm. The slanted side is ${slant} cm. Someone uses the whole rectangle ${full} and forgets the half. What is the triangle area?`
        : `A triangle has base ${base} cm and perpendicular height ${height} cm. The slanted side of ${slant} cm is not the height. What is the area?`,
      forgetHalf
        ? `${whoZh}見到一個三角形，底 ${base} 厘米，垂直高 ${height} 厘米。斜邊 ${slant} 厘米。有人用成個長方形 ${full}，唔記得取一半。三角形面積係幾多？`
        : `一個三角形底 ${base} 厘米，垂直高 ${height} 厘米。斜邊 ${slant} 厘米唔係高。面積係幾多？`,
      `Triangle area is base times perpendicular height, then half. ${base} × ${height} ÷ 2 = ${area} cm². The side ${slant} cm is not used.`,
      `三角形面積係底乘垂直高再取一半。${base} 乘 ${height} 除以 2 等於 ${area} 平方厘米。${slant} 厘米嗰條邊唔用。`,
      withSteps(area, spec, [`${base} × ${height} ÷ 2 = ${area}`], [`${base} 乘 ${height} 除以 2 等於 ${area}`]),
    );
  }
  if (kind === 1) {
    const base = pick(u, `${k}b`, 4, 12);
    const height = pick(u, `${k}h`, 3, 9);
    const slant = height + pick(u, `${k}s`, 2, 5);
    const area = base * height;
    const half = triangleArea(base % 2 === 0 ? base : base + 1, height);
    return told(
      k,
      `A parallelogram has base ${base} cm and perpendicular height ${height} cm. The slanted side is ${slant} cm. ${who} takes half, as if it were a triangle, and gets a smaller number near ${half}. What is the parallelogram area?`,
      `一個平行四邊形底 ${base} 厘米，垂直高 ${height} 厘米。斜邊 ${slant} 厘米。${whoZh}當成三角形取一半，得到一個接近 ${half} 嘅較細數。平行四邊形面積係幾多？`,
      `Do not take half. ${base} × ${height} = ${area} cm². The slanted side is not the height.`,
      `唔好取一半。${base} 乘 ${height} 等於 ${area} 平方厘米。斜邊唔係高。`,
      withSteps(area, spec, [`${base} × ${height} = ${area}`], [`${base} 乘 ${height} 等於 ${area}`]),
    );
  }
  const a = pick(u, `${k}a`, 4, 10);
  const b = a + pick(u, `${k}gap`, 1, 4) * 2;
  const h = pick(u, `${k}h`, 2, 8);
  const slant = h + pick(u, `${k}s`, 2, 5);
  const area = trapArea(a, b, h);
  const oneBase = a * h;
  return told(
    k,
    `A trapezium has parallel sides ${a} cm and ${b} cm, and perpendicular height ${h} cm. The slanted side is ${slant} cm. Using only the side ${a} cm gives ${oneBase}, which drops a parallel side. What is the area?`,
    `一個梯形有平行邊 ${a} 厘米同 ${b} 厘米，垂直高 ${h} 厘米。斜邊 ${slant} 厘米。如果只用 ${a} 厘米嗰條邊，會得到 ${oneBase}，少咗另一條平行邊。面積係幾多？`,
    `Trapezium area is (${a} + ${b}) ÷ 2 × ${h} = ${area} cm². The slanted side is not the height.`,
    `梯形面積係（${a} 加 ${b}）除以 2 再乘 ${h}，等於 ${area} 平方厘米。斜邊唔係高。`,
    withSteps(area, spec, [`(${a} + ${b}) ÷ 2 × ${h} = ${area}`], [`（${a} 加 ${b}）除以 2 乘 ${h} 等於 ${area}`]),
  );
}

function areaCircle(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm2");
  const kind = k % 4;
  if (kind === 0) {
    const r = Math.floor(k / 4) % 2 === 0 ? 7 : 14;
    const area = circleAreaOf(r);
    const d = r * 2;
    return told(
      k,
      `${who} studies a circle of radius ${r} cm. Use 22/7. The diameter is ${d} cm, and squaring the diameter is the wrong radius. What is the area?`,
      `${whoZh}研究一個半徑 ${r} 厘米嘅圓。用 22/7。直徑係 ${d} 厘米，將直徑自乘就用錯半徑。面積係幾多？`,
      `Area is 22/7 × radius × radius. 22/7 × ${r} × ${r} = ${area} cm².`,
      `面積係 22/7 乘半徑乘半徑。22/7 乘 ${r} 乘 ${r} 等於 ${area} 平方厘米。`,
      withSteps(area, spec, [`22/7 × ${r} × ${r} = ${area}`], [`22/7 乘 ${r} 乘 ${r} 等於 ${area}`]),
    );
  }
  if (kind === 1) {
    const r = Math.floor(k / 4) % 2 === 0 ? 7 : 14;
    const full = circleAreaOf(r);
    const half = full / 2;
    return told(
      k,
      `A circle has radius ${r} cm. Use 22/7. Only half of the circle is shaded. ${who} shades a square of side ${r} cm as well, and that square is not the shaded half. What is the shaded area?`,
      `一個圓半徑 ${r} 厘米。用 22/7。只有半個圓塗咗色。${whoZh}另外塗咗一個邊長 ${r} 厘米嘅正方形，嗰個正方形唔係塗色嘅半圓。塗色面積係幾多？`,
      `The full area is ${full} cm². Half is ${full} ÷ 2 = ${half} cm². The square is a different shape.`,
      `成個圓面積係 ${full} 平方厘米。一半係 ${full} 除以 2，等於 ${half} 平方厘米。正方形係另一個形。`,
      withSteps(half, spec, [`22/7 × ${r} × ${r} = ${full}`, `${full} ÷ 2 = ${half}`], [`22/7 乘 ${r} 乘 ${r} 等於 ${full}`, `${full} 除以 2 等於 ${half}`]),
    );
  }
  if (kind === 2) {
    const r = 14;
    const full = circleAreaOf(r);
    const quarter = full / 4;
    return told(
      k,
      `The radius is ${r} cm. Use 22/7. ${who} needs one quarter of the circle area, not a mix of two quarter-circles and a square. What is that quarter area?`,
      `半徑係 ${r} 厘米。用 22/7。${whoZh}需要圓面積嘅四分之一，唔係兩個四分之一圓同一正方形撈埋。呢個四分之一面積係幾多？`,
      `The full area is ${full} cm². One quarter is ${full} ÷ 4 = ${quarter} cm².`,
      `成個圓面積係 ${full} 平方厘米。四分之一係 ${full} 除以 4，等於 ${quarter} 平方厘米。`,
      withSteps(quarter, spec, [`22/7 × ${r} × ${r} = ${full}`, `${full} ÷ 4 = ${quarter}`], [`22/7 乘 ${r} 乘 ${r} 等於 ${full}`, `${full} 除以 4 等於 ${quarter}`]),
    );
  }
  const r = 7;
  const area = circleAreaOf(r);
  const d = 14;
  return told(
    k,
    `A diameter of ${d} cm is labelled on the circle. ${who} uses ${d} as the radius. The true radius is ${r} cm. Use 22/7. What is the area?`,
    `個圓標住直徑 ${d} 厘米。${whoZh}將 ${d} 當成半徑。真正半徑係 ${r} 厘米。用 22/7。面積係幾多？`,
    `Use the radius ${r}, not the diameter. 22/7 × ${r} × ${r} = ${area} cm².`,
    `用半徑 ${r}，唔用直徑。22/7 乘 ${r} 乘 ${r} 等於 ${area} 平方厘米。`,
    withSteps(area, spec, [`${d} ÷ 2 = ${r}`, `22/7 × ${r} × ${r} = ${area}`], [`${d} 除以 2 等於 ${r}`, `22/7 乘 ${r} 乘 ${r} 等於 ${area}`]),
  );
}

export function areaStories(unit) {
  switch (unit.id) {
    case "P4-11": return builders(unit, areaRect);
    case "P5-09": return builders(unit, areaShapes);
    case "P6-09": return builders(unit, areaCircle);
    default: throw new Error(`area ${unit.id}`);
  }
}

/* ------------------------------ volume and weight ------------------------------ */

function volCapacity(u, k) {
  const { who, whoZh } = person(u, k);
  const ml = catalogueSpec("mL");
  const litre = catalogueSpec("L");
  const kind = k % 4;
  if (kind === 0) {
    const litres = pick(u, `${k}L`, 2, 6);
    const value = litres * 1000;
    const cup = pick(u, `${k}c`, 100, 400);
    const wrong = litres * 100;
    return told(
      k,
      `${who} fills a bottle of ${litres} L. A cup beside it holds ${cup} mL and is not the bottle. Using 100 instead of 1000 gives ${wrong}. How many millilitres does the bottle hold?`,
      `${whoZh}装满 ${litres} 升嘅瓶。旁邊一杯有 ${cup} 毫升，唔係個瓶。如果用 100 代替 1000，會得到 ${wrong}。個瓶有幾多毫升？`,
      `1 L = 1000 mL. ${litres} × 1000 = ${value} mL. The cup is a different container.`,
      `1 升等於 1000 毫升。${litres} 乘 1000 等於 ${value} 毫升。杯子係另一個容器。`,
      withSteps(value, ml, [`${litres} × 1000 = ${value}`], [`${litres} 乘 1000 等於 ${value}`]),
    );
  }
  if (kind === 1) {
    const litres = pick(u, `${k}L`, 2, 5);
    const out = pick(u, `${k}o`, 200, 800);
    const left = litres * 1000 - out;
    const wrong = litres - out;
    return told(
      k,
      `A jug holds ${litres} L. ${who} pours out ${out} mL. Subtracting ${out} from ${litres} gives ${wrong}, which mixes the units. How many millilitres remain?`,
      `一個壺有 ${litres} 升。${whoZh}倒出 ${out} 毫升。如果用 ${litres} 減 ${out}，得到 ${wrong}，單位撈咗。仲剩幾多毫升？`,
      `Convert first. ${litres} × 1000 − ${out} = ${left} mL.`,
      `先換算。${litres} 乘 1000 減 ${out} 等於 ${left} 毫升。`,
      withSteps(left, ml, [`${litres} × 1000 − ${out} = ${left}`], [`${litres} 乘 1000 減 ${out} 等於 ${left}`]),
    );
  }
  if (kind === 2) {
    const litres = pick(u, `${k}L`, 2, 4);
    let other = pick(u, `${k}o`, 500, 1500);
    if (other === litres * 1000) other += 100;
    const big = Math.max(litres * 1000, other);
    const small = Math.min(litres * 1000, other);
    const diff = big - small;
    return told(
      k,
      `${who} compares ${litres} L with ${other} mL. The millilitre number can look larger before conversion. How many millilitres more is the larger amount?`,
      `${whoZh}比較 ${litres} 升同 ${other} 毫升。換算之前，毫升嗰個數可以睇落更大。較多嗰邊多幾多毫升？`,
      `${litres} L = ${litres * 1000} mL. The difference is ${big} − ${small} = ${diff} mL.`,
      `${litres} 升等於 ${litres * 1000} 毫升。相差係 ${big} 減 ${small}，等於 ${diff} 毫升。`,
      withSteps(diff, ml, [`${litres} × 1000 = ${litres * 1000}`, `${big} − ${small} = ${diff}`], [`${litres} 乘 1000 等於 ${litres * 1000}`, `${big} 減 ${small} 等於 ${diff}`]),
    );
  }
  const mlAmount = pick(u, `${k}m`, 2, 6) * 1000;
  const litres = mlAmount / 1000;
  return told(
    k,
    `${mlAmount} mL of juice is in one jug. A second jug of 250 mL is not poured in. How many litres is the first jug?`,
    `一個壺有 ${mlAmount} 毫升果汁。另一個 250 毫升嘅壺冇倒入去。第一個壺係幾多升？`,
    `${mlAmount} ÷ 1000 = ${litres} L. The second jug is not added.`,
    `${mlAmount} 除以 1000 等於 ${litres} 升。第二個壺唔加。`,
    withSteps(litres, litre, [`${mlAmount} ÷ 1000 = ${litres}`], [`${mlAmount} 除以 1000 等於 ${litres}`]),
  );
}

function volCuboid(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm3");
  const kind = k % 2;
  if (kind === 0) {
    const l = pick(u, `${k}l`, 3, 9);
    const w = pick(u, `${k}w`, 3, 8);
    const h = pick(u, `${k}h`, 2, 6);
    const slant = l + w;
    const vol = l * w * h;
    return told(
      k,
      `${who} has a cuboid ${l} cm by ${w} cm by ${h} cm. A string across the top is ${slant} cm and is not an edge. What is the volume?`,
      `${whoZh}有一個 ${l} 厘米乘 ${w} 厘米乘 ${h} 厘米嘅長方體。頂面斜跨嘅繩長 ${slant} 厘米，唔係一條棱。體積係幾多？`,
      `Volume is length times width times height. ${l} × ${w} × ${h} = ${vol} cm³. The string is not an edge.`,
      `體積係長乘闊乘高。${l} 乘 ${w} 乘 ${h} 等於 ${vol} 立方厘米。條繩唔係棱。`,
      withSteps(vol, spec, [`${l} × ${w} × ${h} = ${vol}`], [`${l} 乘 ${w} 乘 ${h} 等於 ${vol}`]),
    );
  }
  const side = [2, 3, 4][k % 3];
  const nL = pick(u, `${k}nl`, 2, 5);
  const nW = pick(u, `${k}nw`, 2, 4);
  const nH = pick(u, `${k}nh`, 1, 3);
  const gL = pick(u, `${k}gl`, 1, side - 1);
  const gW = pick(u, `${k}gw`, 0, side - 1);
  const gH = pick(u, `${k}gh`, 0, side - 1);
  const L = side * nL + gL;
  const W = side * nW + gW;
  const H = side * nH + gH;
  const count = Math.floor(L / side) * Math.floor(W / side) * Math.floor(H / side);
  const box = L * W * H;
  const cubeSpec = countSpec("cubes", "粒方塊", { also: ["cube"], zh: ["方塊"] });
  return told(
    k,
    `A box is ${L} cm by ${W} cm by ${H} cm. ${who} packs cubes of side ${side} cm. The leftover gap on an edge cannot be turned to make another cube. Multiplying the edges gives ${box}, which is not a count of cubes. How many whole cubes fit?`,
    `一個盒係 ${L} 厘米乘 ${W} 厘米乘 ${H} 厘米。${whoZh}放入邊長 ${side} 厘米嘅方塊。邊上剩低嘅空隙唔可以轉成另一粒方塊。三條邊相乘得到 ${box}，唔係方塊粒數。可以放入幾多粒完整方塊？`,
    `Along the edges: ${L} ÷ ${side} gives ${Math.floor(L / side)}, ${W} ÷ ${side} gives ${Math.floor(W / side)}, ${H} ÷ ${side} gives ${Math.floor(H / side)}. The product is ${count} cubes.`,
    `沿邊：${L} 除以 ${side} 得 ${Math.floor(L / side)}，${W} 除以 ${side} 得 ${Math.floor(W / side)}，${H} 除以 ${side} 得 ${Math.floor(H / side)}。乘埋係 ${count} 粒方塊。`,
    withSteps(count, cubeSpec, [`${Math.floor(L / side)} × ${Math.floor(W / side)} × ${Math.floor(H / side)} = ${count}`], [`${Math.floor(L / side)} 乘 ${Math.floor(W / side)} 乘 ${Math.floor(H / side)} 等於 ${count}`]),
  );
}

function volDisplace(u, k) {
  const { who, whoZh } = person(u, k);
  const ml = catalogueSpec("mL");
  const kind = k % 2;
  const l = pick(u, `${k}l`, 3, 8);
  const w = pick(u, `${k}w`, 2, 6);
  const h = pick(u, `${k}h`, 2, 5);
  const vol = l * w * h;
  const start = pick(u, `${k}st`, 100, 300);
  const reading = start + vol;
  if (kind === 0) {
    return told(
      k,
      `A jug already holds ${start} mL. ${who} lowers a ${l} cm by ${w} cm by ${h} cm solid fully under the water. 1 cm³ = 1 mL. The new reading is ${reading} mL. How many millilitres does the solid displace?`,
      `一個壺原本有 ${start} 毫升。${whoZh}將一個 ${l} 厘米乘 ${w} 厘米乘 ${h} 厘米嘅實心完全放入水。1 立方厘米等於 1 毫升。新讀數係 ${reading} 毫升。個實心排開幾多毫升？`,
      `Displacement is the volume of the solid, not the new reading. ${l} × ${w} × ${h} = ${vol} mL.`,
      `排水量係實心嘅體積，唔係新讀數。${l} 乘 ${w} 乘 ${h} 等於 ${vol} 毫升。`,
      withSteps(vol, ml, [`${l} × ${w} × ${h} = ${vol}`], [`${l} 乘 ${w} 乘 ${h} 等於 ${vol}`]),
    );
  }
  const dry = pick(u, `${k}dry`, 2, 4);
  const dryVol = dry * dry * dry;
  return told(
    k,
    `${who} submerges a ${l} cm by ${w} cm by ${h} cm block. A ${dry} cm cube, volume ${dryVol} cm³, stays dry on the table. 1 cm³ = 1 mL. How many millilitres does the submerged block displace?`,
    `${whoZh}將 ${l} 厘米乘 ${w} 厘米乘 ${h} 厘米嘅積木完全入水。一個 ${dry} 厘米嘅立方體，體積 ${dryVol} 立方厘米，留喺檯面係乾的。1 立方厘米等於 1 毫升。入水嗰塊排開幾多毫升？`,
    `Only the submerged block counts. ${l} × ${w} × ${h} = ${vol} mL. The dry cube is not in the water.`,
    `只計入水嗰塊。${l} 乘 ${w} 乘 ${h} 等於 ${vol} 毫升。乾嘅立方體唔喺水入面。`,
    withSteps(vol, ml, [`${l} × ${w} × ${h} = ${vol}`], [`${l} 乘 ${w} 乘 ${h} 等於 ${vol}`]),
  );
}

export function volStories(unit) {
  switch (unit.id) {
    case "P3-10": return builders(unit, volCapacity);
    case "P5-10": return builders(unit, volCuboid);
    case "P6-06": return builders(unit, volDisplace);
    default: throw new Error(`vol ${unit.id}`);
  }
}

function weightMake(u, k) {
  const { who, whoZh } = person(u, k);
  const g = catalogueSpec("g");
  const kg = catalogueSpec("kg");
  const kind = k % 5;
  if (kind === 0) {
    const amount = pick(u, `${k}kg`, 2, 6);
    const value = amount * 1000;
    const wrong = amount * 100;
    const bag = pick(u, `${k}b`, 50, 200);
    return told(
      k,
      `${who} has a ${amount} kg bag of rice. A small packet of ${bag} g is not inside the bag. Multiplying by 100 gives ${wrong}. How many grams is the bag?`,
      `${whoZh}有一袋 ${amount} 千克米。一包 ${bag} 克嘅小包裝唔喺袋入面。如果乘 100，會得到 ${wrong}。呢袋係幾多克？`,
      `1 kg = 1000 g. ${amount} × 1000 = ${value} g.`,
      `1 千克等於 1000 克。${amount} 乘 1000 等於 ${value} 克。`,
      withSteps(value, g, [`${amount} × 1000 = ${value}`], [`${amount} 乘 1000 等於 ${value}`]),
    );
  }
  if (kind === 1) {
    const amount = pick(u, `${k}kg`, 2, 4);
    const other = pick(u, `${k}g`, 200, 900);
    const diff = amount * 1000 - other;
    return told(
      k,
      `${who} compares ${amount} kg of flour with ${other} g of sugar. The sugar's number can look bigger before both are grams. How many grams heavier is the flour?`,
      `${whoZh}比較 ${amount} 千克麵粉同 ${other} 克糖。兩樣都未變成克之前，糖嘅數可以睇落更大。麵粉重幾多克？`,
      `${amount} kg = ${amount * 1000} g. ${amount * 1000} − ${other} = ${diff} g.`,
      `${amount} 千克等於 ${amount * 1000} 克。${amount * 1000} 減 ${other} 等於 ${diff} 克。`,
      withSteps(diff, g, [`${amount} × 1000 − ${other} = ${diff}`], [`${amount} 乘 1000 減 ${other} 等於 ${diff}`]),
    );
  }
  if (kind === 2) {
    const amount = pick(u, `${k}kg`, 1, 3);
    const extra = pick(u, `${k}g`, 100, 800);
    const total = amount * 1000 + extra;
    const wrong = amount + extra;
    return told(
      k,
      `${who} puts ${amount} kg of clay with ${extra} g more. Adding ${amount} and ${extra} as ${wrong} skips the unit. How many grams are there altogether?`,
      `${whoZh}將 ${amount} 千克泥膠再加 ${extra} 克。如果將 ${amount} 同 ${extra} 加成 ${wrong}，就跳過咗單位。一共幾多克？`,
      `${amount} × 1000 + ${extra} = ${total} g.`,
      `${amount} 乘 1000 加 ${extra} 等於 ${total} 克。`,
      withSteps(total, g, [`${amount} × 1000 + ${extra} = ${total}`], [`${amount} 乘 1000 加 ${extra} 等於 ${total}`]),
    );
  }
  if (kind === 3) {
    const grams = pick(u, `${k}g`, 2, 6) * 1000;
    const value = grams / 1000;
    const parcel = pick(u, `${k}p`, 100, 400);
    return told(
      k,
      `A parcel is ${grams} g. Another parcel of ${parcel} g is not on the scale. How many kilograms is the first parcel?`,
      `一個包裹 ${grams} 克。另一個 ${parcel} 克嘅包裹唔喺磅上。第一個包裹係幾多千克？`,
      `${grams} ÷ 1000 = ${value} kg. The other parcel is not added.`,
      `${grams} 除以 1000 等於 ${value} 千克。另一個包裹唔加。`,
      withSteps(value, kg, [`${grams} ÷ 1000 = ${value}`], [`${grams} 除以 1000 等於 ${value}`]),
    );
  }
  const heavy = pick(u, `${k}a`, 3, 5) * 1000;
  const light = pick(u, `${k}b`, 1, 2) * 1000;
  const gap = heavy - light;
  const diff = gap / 1000;
  return told(
    k,
    `One side of a balance holds ${heavy} g and the other holds ${light} g. ${who} compares them in kilograms. How many kilograms heavier is the heavier side?`,
    `天平一邊係 ${heavy} 克，另一邊係 ${light} 克。${whoZh}用千克比較。較重嗰邊重幾多千克？`,
    `The difference is ${gap} g, which is ${diff} kg.`,
    `相差係 ${gap} 克，即係 ${diff} 千克。`,
    withSteps(diff, kg, [`${heavy} − ${light} = ${gap}`, `${gap} ÷ 1000 = ${diff}`], [`${heavy} 減 ${light} 等於 ${gap}`, `${gap} 除以 1000 等於 ${diff}`]),
  );
}

export function wtStories(unit) {
  if (unit.id !== "P3-11") throw new Error(`wt ${unit.id}`);
  return builders(unit, weightMake);
}

/* ------------------------------ plane shapes ------------------------------ */

const SIDE_SPEC = () => countSpec("straight sides", "條直邊", { also: ["straight side", "side", "sides"], zh: ["直邊"] });
const CORNER_SPEC = () => countSpec("corners", "個角", { also: ["corner"], zh: ["角"] });

function shapePlane(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 6;
  if (kind === 0) {
    return told(
      k,
      `${who} draws a triangle and a circle on the same page. The circle has a curved edge. How many straight sides does the triangle have?`,
      `${whoZh}喺同一頁畫一個三角形同一個圓形。圓形有彎邊。三角形有幾多條直邊？`,
      `A triangle has 3 straight sides. The circle does not add a straight side.`,
      `三角形有 3 條直邊。圓形唔會多一條直邊。`,
      withSteps(3, SIDE_SPEC(), ["3 straight sides"], ["3 條直邊"]),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `${who} sees a shape with 4 equal straight sides and 4 corners. A longer window beside it is a rectangle. What is the name of the equal-sided shape?`,
      `${whoZh}見到一個形有 4 條一樣長嘅直邊同 4 個角。旁邊一扇較長嘅窗係長方形。四邊一樣長嗰個叫咩？`,
      `Four equal sides and four square corners make a square. The window is a different shape.`,
      `四邊一樣長又有四個方角，就係正方形。窗戶係另一個形。`,
      sayWord("square", "正方形", [], "square", "正方形"),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `A clock face is a circle. ${who} counts a corner where the hand meets the middle, but that point is not a corner of the shape. How many corners does the circle have?`,
      `鐘面係一個圓形。${whoZh}將指針同中心相交嗰點當成角，但嗰點唔係個形嘅角。圓形有幾多个角？`,
      `A circle has a curved boundary and no corner. The answer is 0 corners.`,
      `圓形係彎曲嘅邊界，冇角。答案係 0 個角。`,
      withSteps(0, CORNER_SPEC(), ["0 corners"], ["0 個角"]),
    );
  }
  if (kind === 3) {
    return told(
      k,
      `${who} looks at a rectangle and a circle. The circle is curved. How many straight sides does the rectangle have?`,
      `${whoZh}睇一個長方形同一個圓形。圓形係彎的。長方形有幾多條直邊？`,
      `A rectangle has 4 straight sides. Do not count the circle as an extra side.`,
      `長方形有 4 條直邊。唔好將圓形再當一條邊。`,
      withSteps(4, SIDE_SPEC(), ["4 straight sides"], ["4 條直邊"]),
    );
  }
  if (kind === 4) {
    return told(
      k,
      `${who} holds a round plate. A friend says the plate is a rectangle because it can sit on a table. What shape is the plate?`,
      `${whoZh}攞住一個圓碟。朋友話碟可以放喺檯上，所以係長方形。個碟係咩形？`,
      `A round plate is a circle. Sitting on a table does not give it straight sides.`,
      `圓碟係圓形。放得上檯唔代表佢有直邊。`,
      sayWord("circle", "圓形", [], "circle", "圓形"),
    );
  }
  return told(
    k,
    `A card is longer than it is tall and has 4 straight sides. ${who} calls it a square. What is the better name?`,
    `一張卡長過高，有 4 條直邊。${whoZh}叫佢做正方形。較好嘅名係咩？`,
    `A four-sided shape that is longer than it is tall is a rectangle, not a square.`,
    `四條直邊而且長過高，係長方形，唔係正方形。`,
    sayWord("rectangle", "長方形", [], "rectangle", "長方形"),
  );
}

function shapeRect(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm");
  const kind = k % 4;
  if (kind === 0) {
    const length = pick(u, `${k}l`, 8, 16);
    const width = pick(u, `${k}w`, 3, 6);
    return told(
      k,
      `A rectangle is ${length} cm long and ${width} cm wide. ${who} copies ${length} cm onto the short side. What is the other long side?`,
      `一個長方形長 ${length} 厘米、闊 ${width} 厘米。${whoZh}將 ${length} 厘米抄到短邊。另一條長邊係幾長？`,
      `Opposite sides of a rectangle are equal. The other long side is ${length} cm, not the short side.`,
      `長方形對邊相等。另一條長邊係 ${length} 厘米，唔係短邊。`,
      withSteps(length, spec, [`opposite length = ${length}`], [`對邊長度係 ${length}`]),
    );
  }
  if (kind === 1) {
    const length = pick(u, `${k}l`, 9, 15);
    const width = pick(u, `${k}w`, 4, 7);
    return told(
      k,
      `${who} knows one side of a rectangle is ${length} cm and the neighbouring side is ${width} cm. Copying ${length} onto that neighbour would make a square. What is the neighbouring side?`,
      `${whoZh}知道長方形一條邊係 ${length} 厘米，鄰邊係 ${width} 厘米。如果將 ${length} 抄去鄰邊，就會變成正方形。鄰邊係幾長？`,
      `The neighbouring side stays ${width} cm. Only a square would copy the side onto its neighbour.`,
      `鄰邊仍然係 ${width} 厘米。只有正方形先會將邊長抄去鄰邊。`,
      withSteps(width, spec, [`neighbouring side = ${width}`], [`鄰邊係 ${width}`]),
    );
  }
  if (kind === 2) {
    const side = pick(u, `${k}s`, 4, 12);
    return told(
      k,
      `This shape is a square. One side is ${side} cm. ${who} thinks the next side must be shorter, as on a rectangle that is not a square. How long is the next side?`,
      `呢個形係正方形。一條邊係 ${side} 厘米。${whoZh}以為下一條邊一定較短，好似唔係正方形嘅長方形。下一條邊有幾長？`,
      `Every side of a square is equal. The next side is also ${side} cm.`,
      `正方形每條邊都相等。下一條邊都係 ${side} 厘米。`,
      withSteps(side, spec, [`next side = ${side}`], [`下一條邊係 ${side}`]),
    );
  }
  const length = pick(u, `${k}l`, 8, 14);
  const width = pick(u, `${k}w`, 3, 6);
  return told(
    k,
    `A four-sided shape has opposite sides equal. The neighbours are ${length} cm and ${width} cm, so they are not equal. ${who} calls it a square. What is its name?`,
    `一個四邊形對邊相等。鄰邊係 ${length} 厘米同 ${width} 厘米，所以唔相等。${whoZh}叫佢做正方形。佢嘅名係咩？`,
    `Unequal neighbouring sides mean it is a rectangle, not a square.`,
    `鄰邊唔相等，所以係長方形，唔係正方形。`,
    sayWord("rectangle", "長方形", [], "rectangle", "長方形"),
  );
}

function shapeQuad(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 5;
  if (kind === 0) {
    return told(
      k,
      `${who} draws two lines that meet in a square corner. A classmate says the lines are parallel. What is the correct word?`,
      `${whoZh}畫兩條線，相交成一個方角。同學話兩條線平行。正確嘅詞係咩？`,
      `Lines that meet in a square corner are perpendicular, not parallel.`,
      `相交成方角嘅線係垂直，唔係平行。`,
      sayWord("perpendicular", "垂直", [], "perpendicular", "垂直"),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `Two lines stay the same distance apart and do not meet. ${who} says they make a square corner. What word describes the lines?`,
      `兩條線保持一樣距離，而且唔相交。${whoZh}話佢哋構成一個方角。呢兩條線用邊個詞？`,
      `Lines that do not meet and stay equally apart are parallel.`,
      `唔相交又保持一樣距離嘅線係平行。`,
      sayWord("parallel", "平行", [], "parallel", "平行"),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `A road sign has exactly one pair of parallel sides. The other pair would meet if extended. ${who} calls it a parallelogram. What is the sign?`,
      `一塊路牌只有一組對邊平行。另一組如果延長會相交。${whoZh}叫佢做平行四邊形。塊牌係咩形？`,
      `Exactly one pair of parallel sides makes a trapezium.`,
      `只有一組對邊平行，就係梯形。`,
      sayWord("trapezium", "梯形", [], "trapezium", "梯形"),
    );
  }
  if (kind === 3) {
    return told(
      k,
      `${who} sees two pairs of parallel sides. Not all four sides are equal, so it is not a rhombus. What is the quadrilateral?`,
      `${whoZh}見到兩組對邊平行。四條邊唔係全部相等，所以唔係菱形。呢個四邊形係咩？`,
      `Two pairs of parallel sides give a parallelogram.`,
      `兩組對邊平行，就係平行四邊形。`,
      sayWord("parallelogram", "平行四邊形", [], "parallelogram", "平行四邊形"),
    );
  }
  return told(
    k,
    `All four sides are equal and there are two pairs of parallel sides. One angle is more open than a square corner, so the shape is not a square. What is it?`,
    `四條邊都相等，而且有兩組對邊平行。有一個角比方角更開，所以唔係正方形。佢係咩形？`,
    `All sides equal, without a square corner, still makes a rhombus.`,
    `四邊相等，即使冇方角，都係菱形。`,
    sayWord("rhombus", "菱形", [], "rhombus", "菱形"),
  );
}

function shapeTri(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 6;
  const bank = [
    [
      `${who} looks at a triangle with all three sides equal. A friend stops after noticing two equal sides and says it is only isosceles. What is the triangle called from its sides?`,
      `${whoZh}睇一個三條邊都相等嘅三角形。朋友見到兩條邊相等就停低，話佢只係等腰。按邊嚟分，呢個三角形叫咩？`,
      "equilateral triangle",
      "等邊三角形",
      [],
      "All three sides are equal, so the triangle is equilateral.",
      "三條邊都相等，所以係等邊三角形。",
    ],
    [
      `A triangle has exactly two equal sides, and the third side is different. ${who} says all three sides match. What is its name by the sides?`,
      `一個三角形剛好有兩條邊相等，第三條唔同。${whoZh}話三條邊都一樣。按邊嚟分，佢叫咩？`,
      "isosceles triangle",
      "等腰三角形",
      [],
      "Exactly two equal sides make an isosceles triangle.",
      "剛好兩條邊相等，就係等腰三角形。",
    ],
    [
      `All three sides of this triangle are different lengths. ${who} pairs two of them and calls it isosceles. What is the correct side name?`,
      `呢個三角形三條邊長度都不同。${whoZh}將其中兩條配成一對，叫佢等腰。按邊嚟分，正確嘅名係咩？`,
      "scalene triangle",
      "不等邊三角形",
      [],
      "No two sides are equal, so the triangle is scalene.",
      "冇兩邊相等，所以係不等邊三角形。",
    ],
    [
      `One corner of the triangle is a square corner. ${who} also notices two equal sides and wants the angle name, not the side name. What is the triangle by its angles?`,
      `三角形有一個方角。${whoZh}亦都見到兩條邊相等，但想要嘅係角嘅名，唔係邊嘅名。按角嚟分，佢係咩三角形？`,
      "right-angled triangle",
      "直角三角形",
      [],
      "A square corner means a right-angled triangle.",
      "有一個方角，就係直角三角形。",
    ],
    [
      `One angle of the triangle is more open than a square corner. The other angles are sharper. ${who} calls the open angle acute. What is the triangle by its angles?`,
      `三角形有一個角比方角更開。其他角較尖。${whoZh}叫嗰個開角做銳角。按角嚟分，呢個三角形係咩？`,
      "obtuse triangle",
      "鈍角三角形",
      [],
      "An angle more open than a square corner makes an obtuse triangle.",
      "有一個角比方角更開，就係鈍角三角形。",
    ],
    [
      `Every angle of the triangle is sharper than a square corner. ${who} sees the longest side and calls the triangle obtuse. What is it by its angles?`,
      `三角形每個角都比方角更尖。${whoZh}見到最長嗰條邊，就叫佢鈍角三角形。按角嚟分，佢係咩？`,
      "acute triangle",
      "銳角三角形",
      ["鈅角三角形"],
      "All angles sharper than a square corner make an acute triangle.",
      "所有角都比方角更尖，就係銳角三角形。",
    ],
  ];
  const row = bank[kind];
  return told(
    k,
    row[0],
    row[1],
    `${row[5]} No degree number is needed.`,
    `${row[6]} 唔使度數。`,
    sayWord(row[2], row[3], row[4], row[2], row[3]),
  );
}

function shapeInclude(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 8;
  const rows = [
    [
      `${who} says every square is a rectangle. A classmate says four equal sides stop it being a rectangle. Is ${who} right?`,
      `${whoZh}話每一個正方形都係長方形。同學話四邊相等就唔可以係長方形。${whoZh}啱唔啱？`,
      true,
      "Every square is a rectangle. Equal sides do not take that away.",
      "每一個正方形都係長方形。邊相等唔會取消呢件事。",
    ],
    [
      `${who} says every rectangle is a square because both have four sides. Is that true?`,
      `${whoZh}話每一個長方形都係正方形，因為兩者都有四條邊。呢句係唔係真？`,
      false,
      "A rectangle can have unequal neighbouring sides, so it is not always a square.",
      "長方形可以有不相等嘅鄰邊，所以唔一定係正方形。",
    ],
    [
      `A square tile is on the table. ${who} asks whether a square is a special rhombus. Is it?`,
      `檯上有一塊正方形磚。${whoZh}問正方形係唔係一種特別嘅菱形。係唔係？`,
      true,
      "A square is a special rhombus because all of its sides are equal.",
      "正方形四邊相等，所以係一種特別嘅菱形。",
    ],
    [
      `${who} sees a rhombus with an angle more open than a square corner and says every rhombus is a square. Is that true?`,
      `${whoZh}見到一塊菱形，有一個角比方角更開，就話每一塊菱形都係正方形。呢句係唔係真？`,
      false,
      "A rhombus is a square only when it also has square corners. This one does not.",
      "菱形要同時有方角先至係正方形。呢塊冇。",
    ],
    [
      `A trapezium is drawn with exactly one pair of parallel sides. ${who} says that is the correct description. Is ${who} right?`,
      `一個梯形畫成只有一組對邊平行。${whoZh}話呢個描述正確。${whoZh}啱唔啱？`,
      true,
      "A trapezium has exactly one pair of parallel sides.",
      "梯形只有一組對邊平行。",
    ],
    [
      `${who} calls a parallelogram a trapezium because it has parallel sides. The parallelogram has two pairs. Is that name right?`,
      `${whoZh}因為平行四邊形有平行邊，就叫佢做梯形。呢個平行四邊形有兩組平行邊。個名啱唔啱？`,
      false,
      "A trapezium has exactly one pair of parallel sides, not two.",
      "梯形只有一組對邊平行，唔係兩組。",
    ],
    [
      `Is a square a special rectangle? ${who} thinks the equal sides put it outside the rectangle family.`,
      `正方形係唔係一種特別嘅長方形？${whoZh}以為邊相等就會走出長方形家族。`,
      true,
      "A square is a special rectangle. It stays inside that family.",
      "正方形係一種特別嘅長方形，仍然屬於呢個家族。",
    ],
    [
      `${who} says a shape with two pairs of parallel sides must be a square. The shape has no square corner. Is ${who} right?`,
      `${whoZh}話有兩組對邊平行嘅形一定係正方形。呢個形冇方角。${whoZh}啱唔啱？`,
      false,
      "Two pairs of parallel sides make a parallelogram. A square also needs equal sides and square corners.",
      "兩組對邊平行係平行四邊形。正方形仲要四邊相等同有方角。",
    ],
  ];
  const row = rows[kind];
  return told(k, row[0], row[1], row[3], row[4], yesno(row[2], [row[3]], [row[4]]));
}

function shapeDissect(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm2");
  const length = pick(u, `${k}l`, 6, 12);
  const width = pick(u, `${k}w`, 3, 8);
  const area = length * width;
  const kind = k % 3;
  if (kind === 0) {
    const doubled = area * 2;
    return told(
      k,
      `${who} cuts a ${length} cm by ${width} cm rectangle into two pieces and joins them again with no overlap and no gap. Adding the original area on top of the pieces gives ${doubled}. What is the area of the new figure?`,
      `${whoZh}將 ${length} 厘米乘 ${width} 厘米嘅長方形剪成兩塊，再拼返，冇重疊、冇空隙。如果將原來面積再加一次，會得到 ${doubled}。新圖面積係幾多？`,
      `The pieces replace the original. The area stays ${length} × ${width} = ${area} cm². Do not count the paper twice.`,
      `碎塊代替原來嘅形。面積仍然係 ${length} 乘 ${width}，等於 ${area} 平方厘米。唔好將同一張紙計兩次。`,
      withSteps(area, spec, [`${length} × ${width} = ${area}`], [`${length} 乘 ${width} 等於 ${area}`]),
    );
  }
  if (kind === 1) {
    const half = length % 2 === 0 ? (length * width) / 2 : ((length + 1) * width) / 2;
    return told(
      k,
      `Two matching triangles are put together to form a ${length} cm by ${width} cm rectangle. There is no overlap and no gap. ${who} reports only half, about ${half}. What is the area of the figure they form?`,
      `兩個一樣嘅三角形拼成一個 ${length} 厘米乘 ${width} 厘米嘅長方形。冇重疊、冇空隙。${whoZh}只報一半，大約 ${half}。拼出嚟嘅圖面積係幾多？`,
      `The formed rectangle has area ${length} × ${width} = ${area} cm². Half would leave out one triangle.`,
      `拼成嘅長方形面積係 ${length} 乘 ${width}，等於 ${area} 平方厘米。只取一半就漏咗一個三角形。`,
      withSteps(area, spec, [`${length} × ${width} = ${area}`], [`${length} 乘 ${width} 等於 ${area}`]),
    );
  }
  const cut = pick(u, `${k}c`, 2, Math.min(4, width - 1));
  const moved = length * cut;
  return told(
    k,
    `A ${length} cm by ${width} cm rectangle is cut, and a ${length} cm by ${cut} cm piece is moved to another edge. The piece does not overlap and leaves no gap. ${who} adds ${moved} again. What is the area after the move?`,
    `一個 ${length} 厘米乘 ${width} 厘米嘅長方形被剪開，一塊 ${length} 厘米乘 ${cut} 厘米嘅部分搬去另一條邊。冇重疊，亦都冇空隙。${whoZh}再加一次 ${moved}。搬完之後面積係幾多？`,
    `Moving a piece does not change the area when there is no overlap and no gap. The area is still ${area} cm².`,
    `冇重疊又冇空隙，搬一塊唔會改變面積。面積仍然係 ${area} 平方厘米。`,
    withSteps(area, spec, [`${length} × ${width} = ${area}`], [`${length} 乘 ${width} 等於 ${area}`]),
  );
}

export function shape2dStories(unit) {
  switch (unit.id) {
    case "P1-06": return builders(unit, shapePlane);
    case "P2-10": return builders(unit, shapeRect);
    case "P3-06": return builders(unit, shapeQuad);
    case "P3-07": return builders(unit, shapeTri);
    case "P4-08": return builders(unit, shapeInclude);
    case "P4-09": return builders(unit, shapeDissect);
    default: throw new Error(`2d ${unit.id}`);
  }
}

/* ------------------------------ solids ------------------------------ */

function solidSort(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 4;
  if (kind === 0) {
    return told(
      k,
      `${who} rolls a tin. It has two flat ends and also slides. A friend says it is a cone because it rolls. What solid is the tin?`,
      `${whoZh}滾一個罐頭。佢有兩個平面，亦都可以滑。朋友話佢會滾，所以係圓錐。罐頭係咩立體？`,
      `A tin rolls and has two flat ends, so it is a cylinder. A cone comes to a point.`,
      `罐頭可以滾，又有兩個平面，所以係圓柱。圓錐會收到一個尖。`,
      sayWord("cylinder", "圓柱", [], "cylinder", "圓柱"),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `A dice stacks and slides, and it does not roll. ${who} says anything with flat faces is a cylinder. What solid is the dice?`,
      `一粒骰仔可以疊、可以滑，而且唔會滾。${whoZh}話有平面嘅都係圓柱。骰仔係咩立體？`,
      `A dice stacks and does not roll, so it is a cube.`,
      `骰仔可以疊又唔會滾，所以係立方體。`,
      sayWord("cube", "立方體", [], "cube", "立方體"),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `A party hat rolls and comes to a point. It has one flat face. ${who} calls it a cylinder because it rolls. What solid is the hat?`,
      `一頂派對帽可以滾，而且收到一個尖。佢有一個平面。${whoZh}因為佢會滾，叫佢做圓柱。頂帽係咩立體？`,
      `A shape that rolls and comes to a point is a cone.`,
      `可以滾又收到一個尖，就係圓錐。`,
      sayWord("cone", "圓錐", [], "cone", "圓錐"),
    );
  }
  return told(
    k,
    `A marble rolls and is curved all over. It has no flat face and no point. ${who} says the point is hidden inside. What solid is the marble?`,
    `一粒彈珠可以滾，成個表面都係彎的。佢冇平面，亦都冇尖。${whoZh}話個尖藏喺入面。彈珠係咩立體？`,
    `A solid curved all over, with no flat face and no point, is a sphere.`,
    `成個表面都係彎、冇平面又冇尖，就係球。`,
    sayWord("sphere", "球", [], "sphere", "球"),
  );
}

function solidPrism(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 4;
  if (kind === 0) {
    return told(
      k,
      `${who} builds a solid with two matching square ends and rectangles between them. A classmate sees the squares and calls it a square pyramid. What is it?`,
      `${whoZh}砌一個立體，有兩個一樣嘅正方形底，中間係長方形。同學見到正方形，叫佢做方錐體。佢係咩？`,
      `Two matching square ends make a square prism. A pyramid has one base and a point.`,
      `兩個一樣嘅正方形底係方柱體。錐體只有一個底同一個尖。`,
      sayWord("square prism", "方柱體", [], "square prism", "方柱體"),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `A model has one square base, and the other faces meet at a point. ${who} says two bases are hidden. What solid is it?`,
      `一個模型有一個正方形底，其他面收到一個尖。${whoZh}話仲有兩個底藏住。佢係咩立體？`,
      `One square base meeting at a point is a square pyramid.`,
      `一個正方形底收到一個尖，就係方錐體。`,
      sayWord("square pyramid", "方錐體", [], "square pyramid", "方錐體"),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `The solid has two matching triangular ends and rectangles along the sides. ${who} sees the triangles and calls it a cone. What is it?`,
      `呢個立體有兩個一樣嘅三角形底，側面係長方形。${whoZh}見到三角形，叫佢做圓錐。佢係咩？`,
      `Two triangular ends make a triangular prism. A cone has a circular base and a point.`,
      `兩個三角形底係三角柱體。圓錐有圓形底同一個尖。`,
      sayWord("triangular prism", "三角柱體", [], "triangular prism", "三角柱體"),
    );
  }
  return told(
    k,
    `A solid has a circular base and comes to a point. ${who} says the circle makes it a cylinder. What is it?`,
    `一個立體有圓形底，而且收到一個尖。${whoZh}話有圓形就係圓柱。佢係咩？`,
    `A circular base and a point make a cone, not a cylinder.`,
    `圓形底加一個尖係圓錐，唔係圓柱。`,
    sayWord("cone", "圓錐", [], "cone", "圓錐"),
  );
}

function solidCount(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 6;
  if (kind === 0) {
    return told(
      k,
      `A cube's 摺紙圖樣 shows 6 squares. ${who} counts the lid again after it is already one of the six. How many faces does the cube have?`,
      `立方體嘅摺紙圖樣有 6 個正方形。${whoZh}喺六個入面已經計過個蓋，再計多次。立方體有幾多个面？`,
      `A cube has 6 faces. The lid is already included.`,
      `立方體有 6 個面。個蓋已經計咗。`,
      withSteps(6, facesSpec(), ["6 faces"], ["6 個面"]),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `${who} counts the edges of a cube but stops after the 6 faces. A square pyramid nearby has a different number of edges. How many edges does the cube have?`,
      `${whoZh}數立方體嘅棱，但數完 6 個面就停。旁邊嘅方錐體棱數不同。立方體有幾多條棱？`,
      `A cube has 12 edges. The faces and the pyramid are not the edge count.`,
      `立方體有 12 條棱。面數同方錐體都唔係呢個棱數。`,
      withSteps(12, edgesSpec(), ["12 edges"], ["12 條棱"]),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `A cube has corners where three faces meet. ${who} thinks there is one corner on each face only. How many vertices does the cube have?`,
      `立方體嘅角係三個面相遇嘅地方。${whoZh}以為每個面只有一個角。立方體有幾多个頂點？`,
      `A cube has 8 vertices.`,
      `立方體有 8 個頂點。`,
      withSteps(8, verticesSpec(), ["8 vertices"], ["8 個頂點"]),
    );
  }
  if (kind === 3) {
    return told(
      k,
      `A square pyramid has 4 triangular faces and 1 square face. ${who} adds the apex as an extra face. How many faces does it have?`,
      `方錐體有 4 個三角形面同 1 個正方形面。${whoZh}將個尖再當一個面。佢有幾多个面？`,
      `4 + 1 = 5 faces. The apex is a vertex, not another face.`,
      `4 加 1 等於 5 個面。個尖係頂點，唔係多一個面。`,
      withSteps(5, facesSpec(), ["4 + 1 = 5"], ["4 加 1 等於 5"]),
    );
  }
  if (kind === 4) {
    return told(
      k,
      `A square pyramid has 4 base edges and 4 edges up to the apex. ${who} counts only the base. How many edges are there?`,
      `方錐體有 4 條底邊，同 4 條去到尖嘅邊。${whoZh}只數底。一共有幾多條棱？`,
      `4 + 4 = 8 edges.`,
      `4 加 4 等於 8 條棱。`,
      withSteps(8, edgesSpec(), ["4 + 4 = 8"], ["4 加 4 等於 8"]),
    );
  }
  return told(
    k,
    `A ball is a sphere. ${who} counts the curved surface as one flat face. How many flat faces does the sphere have?`,
    `一個波係球。${whoZh}將彎曲面當成一個平面。球有幾多个平面？`,
    `A sphere has no flat face. The curved surface is not a face, so the count is 0 faces.`,
    `球冇平面。彎曲面唔算一個面，所以係 0 個面。`,
    withSteps(0, facesSpec(), ["0 flat faces"], ["0 個平面"]),
  );
}

export function shape3dStories(unit) {
  switch (unit.id) {
    case "P1-05": return builders(unit, solidSort);
    case "P2-07": return builders(unit, solidPrism);
    case "P5-07": return builders(unit, solidCount);
    default: throw new Error(`3d ${unit.id}`);
  }
}

/* ------------------------------ directions ------------------------------ */

const D4 = [["north", "北"], ["east", "東"], ["south", "南"], ["west", "西"]];
const D8 = [
  ["north", "北"], ["northeast", "東北"], ["east", "東"], ["southeast", "東南"],
  ["south", "南"], ["southwest", "西南"], ["west", "西"], ["northwest", "西北"],
];

function dirPos(u, k) {
  const me = person(u, k);
  const leftP = person(u, k + 4);
  const midP = person(u, k + 8);
  const kind = k % 8;
  if (kind === 0) {
    return told(
      k,
      `From our view, the pencil is to the left of the book. ${me.who} faces us and calls that side the right. Which word is correct from our view?`,
      `由我哋嘅方向睇，筆喺書嘅左面。${me.whoZh}面向我哋，叫呢邊做右。由我哋嘅方向睇，正確係邊個詞？`,
      `The question names our view, so the pencil is on the left.`,
      `題目講我哋嘅方向，所以筆喺左面。`,
      sayWord("left", "左", [], "left", "左"),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `From our view, the cup is to the right of the plate. ${me.who} faces us, so that side is ${me.who}'s left. Which word names the cup from our view?`,
      `由我哋嘅方向睇，杯喺碟嘅右面。${me.whoZh}面向我哋，所以呢邊係${me.whoZh}嘅左面。由我哋嘅方向睇，杯喺邊？`,
      `Our view is the one asked for. The cup is on the right.`,
      `題目問我哋嘅方向。杯喺右面。`,
      sayWord("right", "右", [], "right", "右"),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `The bag is on our right. ${me.who} faces us. From ${me.who}'s view, which side is the bag on?`,
      `袋喺我哋嘅右面。${me.whoZh}面向我哋。由${me.whoZh}嘅方向睇，袋喺邊一面？`,
      `Someone facing us has the opposite left and right. Our right is ${me.who}'s left.`,
      `面向我哋嘅人，左右會相反。我哋嘅右係${me.whoZh}嘅左。`,
      sayWord("left", "左", [], "left from the facing person", "面向我哋嗰個人嘅左"),
    );
  }
  if (kind === 3) {
    return told(
      k,
      `The clock is above the board. A sticker below the board is not the clock. From our view, where is the clock?`,
      `個鐘喺黑板上面。黑板下面嘅貼紙唔係個鐘。由我哋嘅方向睇，個鐘喺邊？`,
      `Above means higher than the board. The sticker is the decoy.`,
      `上面即係高過黑板。貼紙係干擾。`,
      sayWord("above", "上面", [], "above", "上面"),
    );
  }
  if (kind === 4) {
    return told(
      k,
      `The mat is below the desk. The lamp above the desk is not the mat. From our view, where is the mat?`,
      `地墊喺書桌下面。書桌上邊嘅燈唔係地墊。由我哋嘅方向睇，地墊喺邊？`,
      `Below means under the desk. The lamp is above, so it is not the answer.`,
      `下面即係喺書桌下。燈喺上面，所以唔係答案。`,
      sayWord("below", "下面", [], "below", "下面"),
    );
  }
  if (kind === 5) {
    return told(
      k,
      `From our left the row is ${leftP.who}, ${midP.who}, ${me.who}. ${midP.who} is in the middle. A chair behind the row is not the answer. Which word describes ${midP.who}'s place?`,
      `由我哋左邊數，次序係${leftP.whoZh}、${midP.whoZh}、${me.whoZh}。${midP.whoZh}喺中間。行後面嘅椅唔係答案。邊個詞描述${midP.whoZh}嘅位置？`,
      `${midP.who} is between the other two. The chair is behind the row.`,
      `${midP.whoZh}喺另外兩個人中間。張椅喺行後面。`,
      sayWord("between", "中間", [], "between", "中間"),
    );
  }
  if (kind === 6) {
    return told(
      k,
      `From our view, the bag is closer to us than the chair. The box is farther than the chair. Where is the bag?`,
      `由我哋嘅方向睇，袋比張椅更近我哋。盒比張椅更遠。袋喺邊？`,
      `Closer to us is in front. The farther box is behind.`,
      `更近我哋就係前面。更遠嘅盒喺後面。`,
      sayWord("in front", "前面", [], "in front", "前面"),
    );
  }
  return told(
    k,
    `From our view, the box is farther than the chair. The bag in front of the chair is closer to us. Where is the box?`,
    `由我哋嘅方向睇，盒比張椅更遠。椅前面嘅袋更近我哋。盒喺邊？`,
    `Farther from us is behind. The bag is the nearer object.`,
    `離我哋更遠就係後面。袋係較近嗰件。`,
    sayWord("behind", "後面", [], "behind", "後面"),
  );
}

function dirFour(u, k) {
  const { who, whoZh } = person(u, k);
  if (k % 4 === 0) {
    const start = Math.floor(k / 4) % 4;
    const end = (start + 2) % 4;
    const wrong = (start + 1) % 4;
    return told(
      k,
      `${who} faces ${D4[start][0]}. The opposite direction is not ${D4[wrong][0]}. Which direction is opposite ${D4[start][0]}?`,
      `${whoZh}面向${D4[start][1]}。對面唔係${D4[wrong][1]}。${D4[start][1]}嘅對面係邊個方向？`,
      `Opposite of ${D4[start][0]} is ${D4[end][0]}. A neighbouring direction is not the opposite.`,
      `${D4[start][1]}嘅對面係${D4[end][1]}。隔離嘅方向唔係對面。`,
      sayWord(D4[end][0], D4[end][1], [], D4[end][0], D4[end][1]),
    );
  }
  const start = k % 4;
  const steps = (k % 3) + 1;
  const left = k % 2 === 0;
  const end = mod(start + (left ? -steps : steps), 4);
  const way = left ? "left" : "right";
  const wayZh = left ? "左" : "右";
  return told(
    k,
    `${who} faces ${D4[start][0]}, then makes ${steps} right-angle ${way} turn${steps === 1 ? "" : "s"}. A direction between the four main ones is not allowed. Which way does ${who} face?`,
    `${whoZh}面向${D4[start][1]}，再向${wayZh}轉 ${steps} 個直角。四個主要方向中間嘅方向唔可以用。${whoZh}面向邊？`,
    `${steps} right-angle ${way} turn${steps === 1 ? "" : "s"} from ${D4[start][0]} faces ${D4[end][0]}.`,
    `由${D4[start][1]}向${wayZh}轉 ${steps} 個直角，面向${D4[end][1]}。`,
    sayWord(D4[end][0], D4[end][1], [], D4[end][0], D4[end][1]),
  );
}

function dirEight(u, k) {
  const { who, whoZh } = person(u, k);
  if (k % 5 === 0) {
    const pairs = [[0, 2, 1], [2, 4, 3], [4, 6, 5], [6, 0, 7]];
    const [a, b, mid] = pairs[k % 4];
    return told(
      k,
      `Which direction sits between ${D8[a][0]} and ${D8[b][0]}? ${D8[b][0]} itself is one of the four main directions, not the in-between one.`,
      `邊個方向喺${D8[a][1]}同${D8[b][1]}中間？${D8[b][1]}本身係四個主要方向之一，唔係中間嗰個。`,
      `${D8[mid][0]} is between ${D8[a][0]} and ${D8[b][0]}.`,
      `${D8[mid][1]}喺${D8[a][1]}同${D8[b][1]}中間。`,
      sayWord(D8[mid][0], D8[mid][1], [], D8[mid][0], D8[mid][1]),
    );
  }
  if (k % 5 === 1) {
    const start = k % 8;
    const end = mod(start + 4, 8);
    const wrong = mod(start + 2, 8);
    return told(
      k,
      `The opposite of ${D8[start][0]} is not ${D8[wrong][0]}, which is only one right-angle turn away. What is the opposite direction?`,
      `${D8[start][1]}嘅對面唔係${D8[wrong][1]}，嗰個只係轉一個直角。對面係邊個方向？`,
      `Opposite is four steps on the eight-point compass, which is ${D8[end][0]}.`,
      `喺八個方向上，對面係行四步，即係${D8[end][1]}。`,
      sayWord(D8[end][0], D8[end][1], [], D8[end][0], D8[end][1]),
    );
  }
  const start = k % 8;
  const turns = (k % 3) + 1;
  const left = k % 2 === 0;
  const end = mod(start + (left ? -2 : 2) * turns, 8);
  const way = left ? "left" : "right";
  const wayZh = left ? "左" : "右";
  return told(
    k,
    `${who} faces ${D8[start][0]} and makes ${turns} right-angle ${way} turn${turns === 1 ? "" : "s"}. The turn is not measured with a protractor. Which direction does ${who} face?`,
    `${whoZh}面向${D8[start][1]}，再向${wayZh}轉 ${turns} 個直角。呢個轉角唔用量角器量。${whoZh}面向邊？`,
    `Each right-angle turn moves two places on the eight directions. The new direction is ${D8[end][0]}.`,
    `每個直角喺八個方向上走兩格。新方向係${D8[end][1]}。`,
    sayWord(D8[end][0], D8[end][1], [], D8[end][0], D8[end][1]),
  );
}

export function dirStories(unit) {
  switch (unit.id) {
    case "P1-07": return builders(unit, dirPos);
    case "P2-09": return builders(unit, dirFour);
    case "P5-08": return builders(unit, dirEight);
    default: throw new Error(`dir ${unit.id}`);
  }
}

/* ------------------------------ lines and angles ------------------------------ */

function lineSort(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 5;
  if (kind === 0) {
    return told(
      k,
      `${who} draws a triangle with a ruler and a circle beside it. How many straight sides does the triangle have? Count only straight sides.`,
      `${whoZh}用間尺畫一個三角形，旁邊再畫一個圓。三角形有幾多條直邊？只數直邊。`,
      `The triangle has 3 straight sides. The circle is a curve and is not counted.`,
      `三角形有 3 條直邊。圓係曲線，唔計。`,
      plain(3, ["3 straight sides"], ["3 條直邊"]),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `A square is drawn with a ruler. A curve is added next to it. How many straight sides does the square have?`,
      `用間尺畫一個正方形。旁邊加一條曲線。正方形有幾多條直邊？`,
      `A square has 4 straight sides. The extra curve is not a side of the square.`,
      `正方形有 4 條直邊。額外嘅曲線唔係正方形嘅邊。`,
      plain(4, ["4 straight sides"], ["4 條直邊"]),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `${who} draws one circle and a triangle. The triangle's straight sides are not curves. How many curves are in the circle?`,
      `${whoZh}畫一個圓同一個三角形。三角形嘅直邊唔係曲線。個圓有幾多條曲線？`,
      `The circle is one curve. The three straight sides are a different kind of line.`,
      `圓係一條曲線。三條直邊係另一種線。`,
      plain(1, ["1 curve"], ["1 條曲線"]),
    );
  }
  if (kind === 3) {
    return told(
      k,
      `A triangle's outline meets itself. ${who} also draws a separate line whose ends do not meet, and calls the triangle open. Is the triangle closed or open?`,
      `三角形嘅輪廓接返自己。${whoZh}另外畫一條兩端冇相接嘅線，就叫個三角形開放。三角形係密封定開放？`,
      `The triangle's outline meets, so it is closed. The separate line is the open one.`,
      `三角形嘅輪廓接埋，所以係密封。另外嗰條線先至係開放。`,
      sayWord("closed", "密封", [], "closed", "密封"),
    );
  }
  return told(
    k,
    `A drawn line has two ends that do not meet. ${who} joins a triangle in the same picture and says every line there is closed. Is this line closed or open?`,
    `一條畫出嚟嘅線有兩個冇相接嘅端。${whoZh}喺同一幅圖加一個三角形，就話度度線都密封。呢條線係密封定開放？`,
    `Ends that do not meet make an open line. The triangle is a different drawing.`,
    `兩端冇相接就係開放線。三角形係另一幅圖。`,
    sayWord("open", "開放", [], "open", "開放"),
  );
}

function lineAngle(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 3;
  if (kind === 0) {
    return told(
      k,
      `The corner of ${who}'s book matches a square corner. A sharper fold nearby is a different angle. What kind of angle is the book corner?`,
      `${whoZh}本書嘅角同一個方角一樣。附近一個更尖嘅摺痕係另一個角。書角係咩角？`,
      `A square corner is a right angle. The sharper fold is not the book corner.`,
      `方角就係直角。更尖嘅摺痕唔係書角。`,
      sayWord("right angle", "直角", [], "right angle", "直角"),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `${who} opens a card less than a square corner. A friend says it is obtuse because the card is wide. What kind of angle is the card's opening?`,
      `${whoZh}將一張卡打開，個角細過一個方角。朋友話張卡好闊，所以係鈍角。張卡打開嘅角係咩角？`,
      `An angle sharper than a square corner is acute.`,
      `比方角更尖嘅角係銳角。`,
      sayWord("acute angle", "銳角", ["鈅角"], "acute angle", "銳角"),
    );
  }
  return told(
    k,
    `A folder is opened wider than a square corner, but the two edges do not make a straight line. ${who} calls it acute. What kind of angle is it?`,
    `一個文件夾打開得比方角更闊，但兩條邊未變成一條直線。${whoZh}叫佢做銳角。呢個係咩角？`,
    `An angle more open than a square corner, and not yet a straight line, is obtuse.`,
    `比方角更開、又未變成直線嘅角，係鈍角。`,
    sayWord("obtuse angle", "鈍角", [], "obtuse angle", "鈍角"),
  );
}

function lineDegree(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 4;
  if (kind === 0) {
    let decoy = pick(u, `${k}d`, 70, 110);
    if (decoy === 90) decoy = 100;
    return told(
      k,
      `${who} says a square corner is ${decoy} degrees. A right angle is the square corner on a book. How many degrees is a right angle?`,
      `${whoZh}話一個方角係 ${decoy} 度。直角就係書上嘅方角。直角係幾多度？`,
      `A right angle is 90 degrees. ${decoy} is the wrong guess.`,
      `直角係 90 度。${decoy} 係錯嘅估計。`,
      plain(90, ["right angle = 90"], ["直角係 90"]),
    );
  }
  if (kind === 1) {
    const known = pick(u, `${k}a`, 25, 80);
    const other = 180 - known;
    return told(
      k,
      `Two angles sit on a straight line. One is ${known} degrees. ${who} subtracts from 360 and gets another number. What is the other angle on the straight line?`,
      `兩個角排喺一條直線上。其中一個係 ${known} 度。${whoZh}用 360 去減，得到另一個數。直線上另一個角係幾多度？`,
      `Angles on a straight line sum to 180. 180 − ${known} = ${other}.`,
      `直線上嘅角加起上嚟係 180。180 減 ${known} 等於 ${other}。`,
      plain(other, [`180 − ${known} = ${other}`], [`180 減 ${known} 等於 ${other}`]),
    );
  }
  if (kind === 2) {
    const a = pick(u, `${k}a`, 40, 90);
    const b = pick(u, `${k}b`, 40, 90);
    const c = pick(u, `${k}c`, 30, 70);
    const d = 360 - a - b - c;
    return told(
      k,
      `Angles around a point are ${a}, ${b} and ${c} degrees, plus one unknown angle. ${who} uses 180 as the whole turn. What is the unknown angle?`,
      `一個點周圍嘅角有 ${a}、${b}、${c} 度，再加一個未知角。${whoZh}將成圈當成 180。未知角係幾多度？`,
      `Angles around a point sum to 360. 360 − ${a} − ${b} − ${c} = ${d}.`,
      `一個點周圍嘅角加起上嚟係 360。360 減 ${a} 減 ${b} 減 ${c} 等於 ${d}。`,
      plain(d, [`360 − ${a} − ${b} − ${c} = ${d}`], [`360 減 ${a} 減 ${b} 減 ${c} 等於 ${d}`]),
    );
  }
  const small = pick(u, `${k}s`, 30, 140);
  const reflex = 360 - small;
  return told(
    k,
    `The smaller angle is ${small} degrees. ${who} wants the reflex angle, the long way around the point, and almost writes ${small} again. How many degrees is the reflex angle?`,
    `較細嘅角係 ${small} 度。${whoZh}想要反角，即係繞個點較長嗰邊，幾乎又寫 ${small}。反角係幾多度？`,
    `The reflex angle is 360 − ${small} = ${reflex}. It is not the smaller angle.`,
    `反角係 360 減 ${small}，等於 ${reflex}。佢唔係較細嗰個角。`,
    plain(reflex, [`360 − ${small} = ${reflex}`], [`360 減 ${small} 等於 ${reflex}`]),
  );
}

export function lineStories(unit) {
  switch (unit.id) {
    case "P1-08": return builders(unit, lineSort);
    case "P2-08": return builders(unit, lineAngle);
    case "P6-05": return builders(unit, lineDegree);
    default: throw new Error(`lines ${unit.id}`);
  }
}

/* ------------------------------ circles and symmetry ------------------------------ */

function circleMake(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = catalogueSpec("cm");
  const r = pick(u, `${k}r`, 4, 14);
  const d = r * 2;
  let chord = pick(u, `${k}c`, 3, d - 1);
  if (chord === r) chord = r + 1;
  if (chord >= d) chord = r - 1;
  const kind = k % 4;
  if (kind === 0) {
    return told(
      k,
      `${who} draws a radius of ${r} cm. A chord of ${chord} cm is not the width of the circle. All radii are equal, and the diameter is twice a radius. What is the diameter?`,
      `${whoZh}畫一條 ${r} 厘米嘅半徑。一條 ${chord} 厘米嘅弦唔係個圓嘅闊度。所有半徑都相等，直徑係半徑嘅兩倍。直徑係幾多？`,
      `Diameter = 2 × radius. 2 × ${r} = ${d} cm. The chord is not used.`,
      `直徑等於 2 乘半徑。2 乘 ${r} 等於 ${d} 厘米。弦唔用。`,
      withSteps(d, spec, [`2 × ${r} = ${d}`], [`2 乘 ${r} 等於 ${d}`]),
    );
  }
  if (kind === 1) {
    return told(
      k,
      `The diameter is ${d} cm. ${who} thinks the radius is the whole diameter. A chord of ${chord} cm is also drawn. What is the radius?`,
      `直徑係 ${d} 厘米。${whoZh}以為半徑就係成條直徑。圖上亦都有一條 ${chord} 厘米嘅弦。半徑係幾多？`,
      `The radius is half the diameter. ${d} ÷ 2 = ${r} cm.`,
      `半徑係直徑嘅一半。${d} 除以 2 等於 ${r} 厘米。`,
      withSteps(r, spec, [`${d} ÷ 2 = ${r}`], [`${d} 除以 2 等於 ${r}`]),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `One radius is ${r} cm. ${who} draws a second radius and thinks it equals the diameter ${d} cm. A chord is ${chord} cm. How long is the second radius?`,
      `一條半徑係 ${r} 厘米。${whoZh}再畫一條半徑，以為佢等於直徑 ${d} 厘米。弦長 ${chord} 厘米。第二條半徑有幾長？`,
      `All radii are equal, so the second radius is also ${r} cm.`,
      `所有半徑都相等，所以第二條半徑都係 ${r} 厘米。`,
      withSteps(r, spec, [`second radius = ${r}`], [`第二條半徑係 ${r}`]),
    );
  }
  const fromCentre = r;
  return told(
    k,
    `The centre is marked. The distance from the centre to the circle along a straight radius is ${fromCentre} cm. The chord of ${chord} cm does not start at the centre. What is the diameter?`,
    `中心已經標低。由中心沿一條直半徑去到圓邊係 ${fromCentre} 厘米。${chord} 厘米嘅弦唔由中心開始。直徑係幾多？`,
    `That centre-to-circle distance is the radius. The diameter is 2 × ${fromCentre} = ${d} cm.`,
    `由中心到圓周嘅距離係半徑。直徑係 2 乘 ${fromCentre}，等於 ${d} 厘米。`,
    withSteps(d, spec, [`2 × ${fromCentre} = ${d}`], [`2 乘 ${fromCentre} 等於 ${d}`]),
  );
}

export function circleStories(unit) {
  if (unit.id !== "P5-06") throw new Error(`circle ${unit.id}`);
  return builders(unit, circleMake);
}

function symMake(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = linesSpec();
  const kind = k % 6;
  if (kind === 0) {
    const side = pick(u, `${k}s`, 3, 9);
    return told(
      k,
      `A square has sides of ${side} cm. A flower drawn on it is decoration, not part of the shape. ${who} counts only one fold. How many lines of symmetry does the square have?`,
      `一個正方形邊長 ${side} 厘米。上面畫咗一朵花，花係裝飾，唔係個形嘅一部分。${whoZh}只數一條摺痕。正方形有幾多條對稱軸？`,
      `A square has 4 lines of symmetry. The flower is not an extra axis.`,
      `正方形有 4 條對稱軸。朵花唔係多一條軸。`,
      withSteps(4, spec, ["square: 4"], ["正方形有 4 條"]),
    );
  }
  if (kind === 1) {
    const long = pick(u, `${k}l`, 6, 12);
    const short = pick(u, `${k}s`, 2, 4);
    return told(
      k,
      `A rectangle is ${long} cm by ${short} cm, so it is not a square. ${who} gives it 4 lines of symmetry because a square has 4. How many lines of symmetry does this rectangle have?`,
      `一個長方形係 ${long} 厘米乘 ${short} 厘米，所以唔係正方形。${whoZh}因為正方形有 4 條，就俾呢個長方形 4 條對稱軸。呢個長方形有幾多條對稱軸？`,
      `A rectangle that is not a square has 2 lines of symmetry.`,
      `唔係正方形嘅長方形有 2 條對稱軸。`,
      withSteps(2, spec, ["rectangle: 2"], ["長方形有 2 條"]),
    );
  }
  if (kind === 2) {
    return told(
      k,
      `An equilateral triangle has all three sides equal. ${who} folds only from one vertex and says there is 1 line. How many lines of symmetry does it have?`,
      `一個等邊三角形三條邊都相等。${whoZh}只由一個頂點摺，話有 1 條。佢有幾多條對稱軸？`,
      `An equilateral triangle has 3 lines of symmetry, one from each vertex.`,
      `等邊三角形有 3 條對稱軸，每個頂點一條。`,
      withSteps(3, spec, ["equilateral triangle: 3"], ["等邊三角形有 3 條"]),
    );
  }
  if (kind === 3) {
    return told(
      k,
      `A triangle has exactly two equal sides and a different third side. It is not equilateral. ${who} sees three sides and says there are 3 lines of symmetry. How many are there?`,
      `一個三角形剛好兩條邊相等，第三條不同。佢唔係等邊。${whoZh}見到三條邊，就話有 3 條對稱軸。實際有幾多條？`,
      `An isosceles triangle that is not equilateral has 1 line of symmetry.`,
      `唔係等邊嘅等腰三角形有 1 條對稱軸。`,
      withSteps(1, spec, ["isosceles triangle: 1"], ["等腰三角形有 1 條"]),
    );
  }
  if (kind === 4) {
    return told(
      k,
      `A scalene triangle has three different sides. An isosceles triangle beside it does have a line of symmetry. How many lines of symmetry does the scalene triangle have?`,
      `一個不等邊三角形三條邊都不同。旁邊嘅等腰三角形的確有對稱軸。呢個不等邊三角形有幾多條對稱軸？`,
      `A scalene triangle has 0 lines of symmetry. The isosceles neighbour is a different triangle.`,
      `不等邊三角形有 0 條對稱軸。旁邊嘅等腰三角形係另一個三角形。`,
      withSteps(0, spec, ["scalene triangle: 0"], ["不等邊三角形有 0 條"]),
    );
  }
  const yes = Math.floor(k / 6) % 2 === 0;
  if (yes) {
    return told(
      k,
      `Does a square have a line of symmetry? ${who} says the flower sticker on one corner stops every fold.`,
      `正方形有冇對稱軸？${whoZh}話一個角上嘅花貼紙會阻止所有摺法。`,
      `The sticker is decoration. A square does have a line of symmetry, so the answer is yes.`,
      `貼紙係裝飾。正方形有對稱軸，所以答案係。`,
      yesno(true, ["a square has a line of symmetry"], ["正方形有對稱軸"]),
    );
  }
  return told(
    k,
    `Does a scalene triangle have a line of symmetry? ${who} says every triangle has at least one.`,
    `不等邊三角形有冇對稱軸？${whoZh}話每一個三角形都至少有一條。`,
    `A scalene triangle has no line of symmetry. The answer is no.`,
    `不等邊三角形冇對稱軸。答案係唔係。`,
    yesno(false, ["a scalene triangle has no line of symmetry"], ["不等邊三角形冇對稱軸"]),
  );
}

export function symStories(unit) {
  if (unit.id !== "P6-04") throw new Error(`sym ${unit.id}`);
  return builders(unit, symMake);
}

/* ------------------------------ algebra ------------------------------ */

function algExpr(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = goods(u, k);
  const a = pick(u, `${k}a`, 2, 8);
  const c = pick(u, `${k}c`, 2, 6);
  const b = pick(u, `${k}b`, 1, 7);
  const kind = k % 3;
  if (kind === 0) {
    const value = c * a + b;
    const wrong = c + a + b;
    return told(
      k,
      `${c}a means ${c} × a. ${who} has ${c} groups of ${spec.displayEn} and ${b} loose ones. a is ${a}. Adding ${c} + ${a} + ${b} gives ${wrong}. What is the value of ${c}a + ${b}?`,
      `${c}a 即係 ${c} 乘 a。${whoZh}有 ${c} 組${spec.displayZh}，再加 ${b} 個散裝。a 係 ${a}。將 ${c}、${a}、${b} 相加會得到 ${wrong}。${c}a + ${b} 嘅值係幾多？`,
      `Substitute, then multiply before adding. ${c} × ${a} + ${b} = ${value} ${spec.displayEn}.`,
      `代入之後先乘後加。${c} 乘 ${a} 加 ${b} 等於 ${value} ${spec.displayZh}。`,
      withSteps(value, spec, [`${c} × ${a} + ${b} = ${value}`], [`${c} 乘 ${a} 加 ${b} 等於 ${value}`]),
    );
  }
  if (kind === 1) {
    const value = c * a - b;
    const wrong = c * a + b;
    return told(
      k,
      `${c}a means ${c} × a, not ${c} + a. a is ${a} ${spec.displayEn}. Then ${b} are removed. ${who} adds ${b} instead and gets ${wrong}. What is ${c}a − ${b}?`,
      `${c}a 即係 ${c} 乘 a，唔係 ${c} 加 a。a 係 ${a} ${spec.displayZh}。之後拿走 ${b} 個。${whoZh}反而加 ${b}，得到 ${wrong}。${c}a − ${b} 係幾多？`,
      `${c} × ${a} = ${c * a}, then subtract ${b}. The value is ${value} ${spec.displayEn}.`,
      `${c} 乘 ${a} 等於 ${c * a}，再減 ${b}。數值係 ${value} ${spec.displayZh}。`,
      withSteps(value, spec, [`${c} × ${a} − ${b} = ${value}`], [`${c} 乘 ${a} 減 ${b} 等於 ${value}`]),
    );
  }
  const value = c * a;
  const wrong = c + a;
  return told(
    k,
    `The expression is ${c}a, and ${c}a means ${c} × a. a stands for ${a} ${spec.displayEn}. ${who} adds the ${c} and the ${a} to get ${wrong}. What is ${c}a?`,
    `代數式係 ${c}a，${c}a 即係 ${c} 乘 a。a 代表 ${a} ${spec.displayZh}。${whoZh}將 ${c} 同 ${a} 相加，得到 ${wrong}。${c}a 係幾多？`,
    `Multiply. ${c} × ${a} = ${value} ${spec.displayEn}.`,
    `用乘法。${c} 乘 ${a} 等於 ${value} ${spec.displayZh}。`,
    withSteps(value, spec, [`${c} × ${a} = ${value}`], [`${c} 乘 ${a} 等於 ${value}`]),
  );
}

function algSolve(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = goods(u, k);
  const kind = k % 4;
  if (kind === 0) {
    const x = pick(u, `${k}x`, 3, 12);
    const add = pick(u, `${k}a`, 2, 9);
    const total = x + add;
    return told(
      k,
      `${who} had some ${spec.displayEn}, got ${add} more, and then had ${total}. The final ${total} is not the start. How many ${spec.displayEn} were there at the start?`,
      `${whoZh}原本有啲${spec.displayZh}，再得到 ${add} 個，之後有 ${total} 個。最後嘅 ${total} 唔係開始時嘅數。一開始有幾多${spec.displayZh}？`,
      `Undo the addition. ${total} − ${add} = ${x} ${spec.displayEn}. Check: ${x} + ${add} = ${total}.`,
      `用減法還原。${total} 減 ${add} 等於 ${x} ${spec.displayZh}。驗算：${x} 加 ${add} 等於 ${total}。`,
      withSteps(x, spec, [`${total} − ${add} = ${x}`], [`${total} 減 ${add} 等於 ${x}`]),
    );
  }
  if (kind === 1) {
    const x = pick(u, `${k}x`, 6, 16);
    const sub = pick(u, `${k}s`, 2, 5);
    const left = x - sub;
    return told(
      k,
      `A number of ${spec.displayEn} is reduced by ${sub} and ${left} remain. ${who} subtracts ${sub} from ${left} again. What was the original number?`,
      `${spec.displayZh}減少 ${sub} 個之後，剩下 ${left} 個。${whoZh}再由 ${left} 減 ${sub}。原本有幾多${spec.displayZh}？`,
      `Add back what was removed. ${left} + ${sub} = ${x} ${spec.displayEn}. Check: ${x} − ${sub} = ${left}.`,
      `將減走嘅加返。${left} 加 ${sub} 等於 ${x} ${spec.displayZh}。驗算：${x} 減 ${sub} 等於 ${left}。`,
      withSteps(x, spec, [`${left} + ${sub} = ${x}`], [`${left} 加 ${sub} 等於 ${x}`]),
    );
  }
  if (kind === 2) {
    const x = pick(u, `${k}x`, 2, 9);
    const c = pick(u, `${k}c`, 2, 6);
    const rhs = c * x;
    const wrong = rhs - c;
    return told(
      k,
      `${c} equal groups of ${spec.displayEn} make ${rhs}. ${who} subtracts ${c} and gets ${wrong}. How many ${spec.displayEn} are in one group?`,
      `${c} 組一樣多嘅${spec.displayZh}合共 ${rhs} 個。${whoZh}減 ${c}，得到 ${wrong}。一組有幾多${spec.displayZh}？`,
      `Divide the total by the number of groups. ${rhs} ÷ ${c} = ${x} ${spec.displayEn}. Check: ${c} × ${x} = ${rhs}.`,
      `總數除以組數。${rhs} 除以 ${c} 等於 ${x} ${spec.displayZh}。驗算：${c} 乘 ${x} 等於 ${rhs}。`,
      withSteps(x, spec, [`${rhs} ÷ ${c} = ${x}`], [`${rhs} 除以 ${c} 等於 ${x}`]),
    );
  }
  const x = pick(u, `${k}x`, 2, 9);
  const c = pick(u, `${k}c`, 2, 5);
  const b = pick(u, `${k}b`, 1, 8);
  const rhs = c * x + b;
  const stopped = rhs - b;
  return told(
    k,
    `${who} multiplies a number by ${c}, then adds ${b}, and reaches ${rhs} ${spec.displayEn}. Stopping after the subtraction gives ${stopped}, which is still ${c} groups. What is the number?`,
    `${whoZh}將一個數乘 ${c}，再加 ${b}，得到 ${rhs} ${spec.displayZh}。如果減完就停，會得到 ${stopped}，嗰個仍然係 ${c} 組。個數係幾多？`,
    `(${rhs} − ${b}) ÷ ${c} = ${x}. Check: ${c} × ${x} + ${b} = ${rhs}.`,
    `（${rhs} 減 ${b}）除以 ${c} 等於 ${x}。驗算：${c} 乘 ${x} 加 ${b} 等於 ${rhs}。`,
    withSteps(x, spec, [`(${rhs} − ${b}) ÷ ${c} = ${x}`], [`（${rhs} 減 ${b}）除以 ${c} 等於 ${x}`]),
  );
}

function algOriginal(u, k) {
  const { who, whoZh } = person(u, k);
  const spec = goods(u, k);
  const kind = k % 4;
  if (kind === 0) {
    const table = [[10, 10], [20, 5], [25, 4], [50, 2]];
    const [pct, step] = table[Math.floor(k / 4) % table.length];
    const original = pick(u, `${k}o`, 2, 8) * step;
    const after = original * (100 + pct) / 100;
    if (!Number.isInteger(after)) throw new Error(`increase ${after}`);
    return told(
      k,
      `${who} had some ${spec.displayEn}. After an increase of ${pct}%, there are ${after}. The new amount is not the original amount. How many ${spec.displayEn} were there at first?`,
      `${whoZh}原本有啲${spec.displayZh}。增加 ${pct}% 之後有 ${after} 個。新數量唔係原來嘅數量。一開始有幾多${spec.displayZh}？`,
      `${after} is ${100 + pct}% of the original. ${after} × 100 ÷ ${100 + pct} = ${original} ${spec.displayEn}.`,
      `${after} 係原來嘅 ${100 + pct}%。${after} 乘 100 除以 ${100 + pct} 等於 ${original} ${spec.displayZh}。`,
      withSteps(original, spec, [`${after} × 100 ÷ ${100 + pct} = ${original}`], [`${after} 乘 100 除以 ${100 + pct} 等於 ${original}`]),
    );
  }
  if (kind === 1) {
    const table = [[10, 10], [20, 5], [25, 4], [75, 4]];
    const [pct, step] = table[Math.floor(k / 4) % table.length];
    const original = pick(u, `${k}o`, 2, 8) * step;
    const part = original * pct / 100;
    if (!Number.isInteger(part)) throw new Error(`part ${part}`);
    return told(
      k,
      `${pct}% of the original number of ${spec.displayEn} is ${part}. ${who} thinks ${part} is the original. What was the original number?`,
      `原來${spec.displayZh}嘅 ${pct}% 係 ${part} 個。${whoZh}以為 ${part} 就係原來嘅數。原來有幾多${spec.displayZh}？`,
      `${part} × 100 ÷ ${pct} = ${original} ${spec.displayEn}. Check: ${pct}% of ${original} is ${part}.`,
      `${part} 乘 100 除以 ${pct} 等於 ${original} ${spec.displayZh}。驗算：${original} 嘅 ${pct}% 係 ${part}。`,
      withSteps(original, spec, [`${part} × 100 ÷ ${pct} = ${original}`], [`${part} 乘 100 除以 ${pct} 等於 ${original}`]),
    );
  }
  if (kind === 2) {
    const den = [2, 3, 4, 5][Math.floor(k / 4) % 4];
    const stay = den - 1;
    const chunk = pick(u, `${k}c`, 3, 8);
    const left = stay * chunk;
    const original = den * chunk;
    return told(
      k,
      `${who} gave away 1/${den} of the ${spec.displayEn}, and ${left} stayed. The amount given away is not the original. How many ${spec.displayEn} were there at first?`,
      `${whoZh}送走 ${spec.displayZh}嘅 1/${den}，留下 ${left} 個。送走嘅數量唔係原來嘅數。一開始有幾多${spec.displayZh}？`,
      `${left} is ${stay}/${den} of the original. ${left} × ${den} ÷ ${stay} = ${original} ${spec.displayEn}.`,
      `${left} 係原來嘅 ${stay}/${den}。${left} 乘 ${den} 除以 ${stay} 等於 ${original} ${spec.displayZh}。`,
      withSteps(original, spec, [`${left} × ${den} ÷ ${stay} = ${original}`], [`${left} 乘 ${den} 除以 ${stay} 等於 ${original}`]),
    );
  }
  const x = pick(u, `${k}x`, 2, 10);
  const add = pick(u, `${k}a`, 1, 6);
  const coef = pick(u, `${k}c`, 2, 5);
  const rhs = coef * (x + add);
  return told(
    k,
    `The equation is ${coef}(x + ${add}) = ${rhs}. ${who} guesses that x is ${rhs}. What is x?`,
    `方程係 ${coef}(x + ${add}) = ${rhs}。${whoZh}估 x 係 ${rhs}。x 係幾多？`,
    `Divide by ${coef} first: x + ${add} = ${rhs / coef}. Then x = ${rhs / coef} − ${add} = ${x}. Check: ${coef} × (${x} + ${add}) = ${rhs}.`,
    `先除以 ${coef}：x + ${add} 等於 ${rhs / coef}。然後 x 等於 ${rhs / coef} 減 ${add}，即係 ${x}。驗算：${coef} 乘（${x} 加 ${add}）等於 ${rhs}。`,
    plain(x, [`${rhs} ÷ ${coef} − ${add} = ${x}`], [`${rhs} 除以 ${coef} 再減 ${add} 等於 ${x}`]),
  );
}

export function algStories(unit) {
  switch (unit.id) {
    case "P5-11": return builders(unit, algExpr);
    case "P5-12": return builders(unit, algSolve);
    case "P6-10": return builders(unit, algOriginal);
    default: throw new Error(`alg ${unit.id}`);
  }
}

/* ------------------------------ data ------------------------------ */

function dataPicto(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 3;
  const apple = countSpec("apples", "個蘋果", { also: ["apple"], zh: ["蘋果"] });
  if (kind === 0) {
    const a = pick(u, `${k}a`, 4, 9);
    const b = pick(u, `${k}b`, 1, a - 1);
    const diff = a - b;
    return told(
      k,
      `In a pictogram, each picture stands for 1 vote. The apple row has ${a} pictures and the pear row has ${b}. A smudged key saying 2 is wrong. How many more votes does apple have?`,
      `象形圖入面，每個圖代表 1 票。蘋果行有 ${a} 個圖，梨行有 ${b} 個圖。塗花咗、寫住 2 嘅圖例係錯的。蘋果多幾多票？`,
      `Use the real key of 1. ${a} − ${b} = ${diff} votes. Do not double the pictures.`,
      `用真正嘅圖例 1。${a} 減 ${b} 等於 ${diff} 票。唔好將圖加倍。`,
      withChart(withSteps(diff, voteSpec(), [`${a} − ${b} = ${diff}`], [`${a} 減 ${b} 等於 ${diff}`]), "drawPictogram", {
        key: "Each picture stands for 1 vote.",
        rejectedKey: "2 is wrong",
        rows: [{ name: "Apple", count: a }, { name: "Pear", count: b }],
      }),
    );
  }
  if (kind === 1) {
    const a = pick(u, `${k}a`, 3, 8);
    const wrong = a * 2;
    return told(
      k,
      `${who} counts ${a} apple pictures. Each picture is 1 apple. A friend doubles them and gets ${wrong}. How many apples does the row show?`,
      `${whoZh}數到 ${a} 個蘋果圖。每個圖係 1 個蘋果。朋友將佢加倍，得到 ${wrong}。呢一行表示幾多個蘋果？`,
      `The key is 1, so the row shows ${a} apples.`,
      `圖例係 1，所以呢一行表示 ${a} 個蘋果。`,
      withChart(withSteps(a, apple, [`${a} × 1 = ${a}`], [`${a} 乘 1 等於 ${a}`]), "drawPictogram", {
        key: "Each picture stands for 1 apple.",
        rows: [{ name: "Apple", count: a }],
      }),
    );
  }
  const a = pick(u, `${k}a`, 3, 8);
  const b = pick(u, `${k}b`, 2, 7);
  const erased = pick(u, `${k}c`, 1, 3);
  const total = a + b;
  return told(
    k,
    `The apple row has ${a} pictures and the pear row has ${b} pictures. Each picture is 1 vote. A third row of ${erased} pictures was erased and is not counted. How many votes are the two rows together?`,
    `蘋果行有 ${a} 個圖，梨行有 ${b} 個圖。每個圖係 1 票。第三行 ${erased} 個圖已經擦走，唔計。兩行一共幾多票？`,
    `The erased row is gone. ${a} + ${b} = ${total} votes.`,
    `擦走嘅行唔計。${a} 加 ${b} 等於 ${total} 票。`,
    withChart(withSteps(total, voteSpec(), [`${a} + ${b} = ${total}`], [`${a} 加 ${b} 等於 ${total}`]), "drawPictogram", {
      key: "Each picture stands for 1 vote.",
      rows: [
        { name: "Apple", count: a },
        { name: "Pear", count: b },
        { name: "Erased", count: erased, struck: true },
      ],
    }),
  );
}

function dataBar1(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 4;
  if (kind === 0 || kind === 1) {
    const scale = [1, 2, 5][k % 3];
    const squares = pick(u, `${k}sq`, 2, 8);
    const value = squares * scale;
    const tally = 5;
    return told(
      k,
      `On a bar chart, 1 square stands for ${scale} ${scale === 1 ? "book" : "books"}. The bar is ${squares} squares tall. A 正 beside the chart means ${tally}, and it is not the scale. How many books does the bar show?`,
      `棒形圖入面，1 格代表 ${scale} 本書。條柱有 ${squares} 格。圖旁邊一個正字代表 ${tally}，佢唔係比例。條柱表示幾多本書？`,
      `Multiply the squares by the scale. ${squares} × ${scale} = ${value} books. The 正 is not the scale.`,
      `格數乘比例。${squares} 乘 ${scale} 等於 ${value} 本書。正字唔係比例。`,
      withChart(withSteps(value, bookSpec(), [`${squares} × ${scale} = ${value}`], [`${squares} 乘 ${scale} 等於 ${value}`]), kind === 1 ? "drawHorizontalBars" : "drawBarChart", {
        title: "棒形圖",
        scale,
        unit: "books",
        bars: [{ name: "Books", exact: value, display: value }],
        aside: "The 正 beside the chart is 5. It is not the scale.",
      }),
    );
  }
  if (kind === 2) {
    const zheng = pick(u, `${k}z`, 1, 4);
    const extra = pick(u, `${k}e`, 0, 4);
    const total = zheng * 5 + extra;
    const wrong = zheng + extra;
    return told(
      k,
      `${who} reads a tally of ${zheng} 正 and ${extra} extra marks. A 正 is 5, not 1. Counting each 正 as one mark gives ${wrong}. How many marks are there?`,
      `${whoZh}讀到 ${zheng} 個正字同 ${extra} 劃。一個正係 5，唔係 1。如果每個正當一劃，會得到 ${wrong}。一共有幾多劃？`,
      `${zheng} × 5 + ${extra} = ${total} marks.`,
      `${zheng} 乘 5 加 ${extra} 等於 ${total} 劃。`,
      withChart(withSteps(total, countSpec("marks", "劃", { also: ["mark"], zh: ["筆"] }), [`${zheng} × 5 + ${extra} = ${total}`], [`${zheng} 乘 5 加 ${extra} 等於 ${total}`]), "drawTally", {
        title: "Tally",
        groups: zheng,
        extra,
      }),
    );
  }
  const zheng = pick(u, `${k}z`, 1, 3);
  const tu = pick(u, `${k}t`, 1, 2);
  const total = zheng * 5 + tu * 2;
  const wrong = zheng + tu;
  return told(
    k,
    `A tally shows ${zheng} 正 and ${tu} 丅. A 正 is 5 and 丅 is 2. ${who} counts ${wrong} symbols instead of the strokes. How many does the tally show?`,
    `正字記錄有 ${zheng} 個正同 ${tu} 個丅。一個正係 5，丅 係 2。${whoZh}數 ${wrong} 個符號，冇數筆劃。呢個正字記錄表示幾多？`,
    `${zheng} × 5 + ${tu} × 2 = ${total}.`,
    `${zheng} 乘 5 加 ${tu} 乘 2 等於 ${total}。`,
    withChart(withSteps(total, countSpec("marks", "劃", { also: ["mark"], zh: ["筆"] }), [`${zheng} × 5 + ${tu} × 2 = ${total}`], [`${zheng} 乘 5 加 ${tu} 乘 2 等於 ${total}`]), "drawTally", {
      title: "Tally",
      groups: zheng,
      pairs: tu,
    }),
  );
}

function dataBar2(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 3;
  if (kind === 0) {
    const a = pick(u, `${k}a`, 2, 8) * 10 + pick(u, `${k}ar`, 1, 9);
    const b = pick(u, `${k}b`, 2, 8) * 10 + pick(u, `${k}br`, 1, 9);
    const exact = a + b;
    const wrong = roundOff(a, 10) + roundOff(b, 10);
    return told(
      k,
      `The exact numbers of books are ${a} and ${b}. Rounded to the nearest 10 they become ${roundOff(a, 10)} and ${roundOff(b, 10)}, and those rounded values add to ${wrong}. What is the exact total?`,
      `書本嘅準確數係 ${a} 同 ${b}。用四捨五入法去到最接近嘅十，變成 ${roundOff(a, 10)} 同 ${roundOff(b, 10)}，約數相加係 ${wrong}。準確總數係幾多？`,
      `Add the exact figures. ${a} + ${b} = ${exact} books. Do not add the rounded values.`,
      `將準確數相加。${a} 加 ${b} 等於 ${exact} 本書。唔好加約數。`,
      withChart(withSteps(exact, bookSpec(), [`${a} + ${b} = ${exact}`], [`${a} 加 ${b} 等於 ${exact}`]), "drawBarChart", {
        title: "棒形圖（二）",
        scale: 10,
        unit: "books, rounded",
        exact: true,
        bars: [
          { name: "A", exact: a, display: roundOff(a, 10) },
          { name: "B", exact: b, display: roundOff(b, 10) },
        ],
      }),
    );
  }
  if (kind === 1) {
    const scale = [10, 50, 100][Math.floor(k / 3) % 3];
    const squares = pick(u, `${k}sq`, 2, 7);
    const value = squares * scale;
    return told(
      k,
      `1 square on the bar chart stands for ${scale} people. The bar is ${squares} squares high. ${who} counts the squares and stops. How many people does the bar show?`,
      `棒形圖 1 格代表 ${scale} 人。條柱有 ${squares} 格。${whoZh}數完格數就停。條柱表示幾多人？`,
      `${squares} × ${scale} = ${value} people.`,
      `${squares} 乘 ${scale} 等於 ${value} 人。`,
      withChart(withSteps(value, peopleSpec(), [`${squares} × ${scale} = ${value}`], [`${squares} 乘 ${scale} 等於 ${value}`]), "drawBarChart", {
        title: "棒形圖（二）",
        scale,
        unit: "people",
        bars: [{ name: "People", exact: value, display: value }],
      }),
    );
  }
  const each = [10, 20, 25, 50][k % 4];
  const groups = pick(u, `${k}g`, 2, 5);
  const rem = pick(u, `${k}r`, 1, each - 1);
  const pupils = groups * each + rem;
  const vans = divCeil(pupils, each);
  const rounded = roundOff(pupils, 10);
  return told(
    k,
    `${pupils} pupils are going. Each van seats ${each}. The bar shows the rounded figure ${rounded}, which must not be used for the seats. How many vans are needed so that everyone has a seat?`,
    `有 ${pupils} 個學生要去。每架車坐 ${each} 人。棒形圖顯示約數 ${rounded}，座位唔可以用呢個約數。要人人有位，需要幾多架車？`,
    `${pupils} ÷ ${each} is not a whole number of vans. Rounding up gives ${vans} vans.`,
    `${pupils} 除以 ${each} 唔係整數架車。向上取整係 ${vans} 架車。`,
    withChart(withSteps(vans, vanSpec(), [`${pupils} ÷ ${each} → ${vans}`], [`${pupils} 除以 ${each}，向上取整等於 ${vans}`]), "drawBarChart", {
      title: "Rounded bar. Use the exact count for seats.",
      scale: 10,
      unit: "pupils, rounded",
      exact: true,
      bars: [{ name: "Going", exact: pupils, display: roundOff(pupils, 10) }],
    }),
  );
}

function dataBar3(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 3;
  if (kind === 0) {
    const squares = pick(u, `${k}sq`, 2, 8);
    const people = squares * 1000;
    return told(
      k,
      `1 square stands for 1000 people. The bar is ${squares} squares tall. ${who} counts the squares only and says ${squares} people. How many people does the bar show?`,
      `1 格代表 1000 人。條柱有 ${squares} 格。${whoZh}只數格，話有 ${squares} 人。條柱表示幾多人？`,
      `Use the scale. ${squares} × 1000 = ${people} people.`,
      `用比例。${squares} 乘 1000 等於 ${people} 人。`,
      withChart(withSteps(people, peopleSpec(), [`${squares} × 1000 = ${people}`], [`${squares} 乘 1000 等於 ${people}`]), "drawBarChart", {
        title: "棒形圖（三）",
        scale: 1000,
        unit: "people",
        bars: [{ name: "People", exact: people, display: people }],
      }),
    );
  }
  if (kind === 1) {
    const boys = pick(u, `${k}b`, 3, 7);
    const girls = pick(u, `${k}g`, 1, boys - 1);
    const diff = (boys - girls) * 1000;
    return told(
      k,
      `In one group, the boys' bar is ${boys} squares and the girls' bar is ${girls} squares. 1 square is 1000 people. Subtracting the squares only gives ${boys - girls}. How many more people are the boys?`,
      `同一組入面，男生柱有 ${boys} 格，女生柱有 ${girls} 格。1 格係 1000 人。如果只減格數，會得到 ${boys - girls}。男生多幾多人？`,
      `Each square is 1000 people. (${boys} − ${girls}) × 1000 = ${diff} people.`,
      `每格係 1000 人。（${boys} 減 ${girls}）乘 1000 等於 ${diff} 人。`,
      withChart(withSteps(diff, peopleSpec(), [`(${boys} − ${girls}) × 1000 = ${diff}`], [`（${boys} 減 ${girls}）乘 1000 等於 ${diff}`]), "drawCompoundBars", {
        scale: 1000,
        unit: "people",
        series: ["Boys", "Girls"],
        groups: [{ name: "Group", values: [boys * 1000, girls * 1000] }],
      }),
    );
  }
  const squares = pick(u, `${k}sq`, 3, 8);
  const wrong = squares;
  const people = squares * 1000;
  return told(
    k,
    `${who} misreads a bar of ${squares} squares as ${wrong} people. The key says 1 square = 1000 people. What is the correct number of people?`,
    `${whoZh}將 ${squares} 格誤讀成 ${wrong} 人。圖例寫 1 格等於 1000 人。正確人數係幾多？`,
    `The misread number is only the square count. ${squares} × 1000 = ${people} people.`,
    `誤讀嘅數只係格數。${squares} 乘 1000 等於 ${people} 人。`,
    withChart(withSteps(people, peopleSpec(), [`${squares} × 1000 = ${people}`], [`${squares} 乘 1000 等於 ${people}`]), "drawBarChart", {
      title: "棒形圖（三）",
      scale: 1000,
      unit: "people",
      bars: [{ name: "People", exact: people, display: people }],
    }),
  );
}

function dataAverage(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 3;
  if (kind === 0) {
    const base = pick(u, `${k}b`, 6, 12);
    const scores = [base - 2, base, base + 2];
    const sum = scores[0] + scores[1] + scores[2];
    const avg = sum / 3;
    const cancelled = base + 8;
    return told(
      k,
      `${who}'s marks are ${scores[0]}, ${scores[1]} and ${scores[2]}. A mark of ${cancelled} was cancelled and must not be included. What is the average of the marks that count?`,
      `${whoZh}嘅分數係 ${scores[0]}、${scores[1]} 同 ${scores[2]}。${cancelled} 分已經取消，唔可以計入。計得嘅分數平均係幾多？`,
      `The cancelled mark is left out. (${scores[0]} + ${scores[1]} + ${scores[2]}) ÷ 3 = ${avg}.`,
      `取消嘅分數唔計。（${scores[0]} 加 ${scores[1]} 加 ${scores[2]}）除以 3 等於 ${avg}。`,
      withChart(plain(avg, [`${sum} ÷ 3 = ${avg}`], [`${sum} 除以 3 等於 ${avg}`]), "drawTable", {
        title: "Marks. The crossed row does not count.",
        headers: ["Paper", "Mark"],
        rows: [["1", String(scores[0])], ["2", String(scores[1])], ["3", String(scores[2])], ["Cancelled", String(cancelled)]],
        strikeRows: [3],
      }),
    );
  }
  if (kind === 1) {
    const base = pick(u, `${k}b`, 4, 9);
    const scores = [base, base + 1, base + 2, base + 3];
    const sum = scores[0] + scores[1] + scores[2] + scores[3];
    const avg = sum / 4;
    return told(
      k,
      `Four marks are ${scores.join(", ")}. ${who} divides by 3 because one paper looks shorter. What is the average of all four marks?`,
      `四個分數係 ${scores.join("、")}。${whoZh}因為有一份卷睇落較短，就除以 3。四個分數嘅平均係幾多？`,
      `There are four marks, so divide the sum by 4. ${sum} ÷ 4 = ${avg}.`,
      `有四個分數，所以和要除以 4。${sum} 除以 4 等於 ${avg}。`,
      withChart(plain(avg, [`${sum} ÷ 4 = ${avg}`], [`${sum} 除以 4 等於 ${avg}`]), "drawTable", {
        title: "All four marks count",
        headers: ["Paper", "Mark"],
        rows: scores.map((score, index) => [String(index + 1), String(score)]),
      }),
    );
  }
  const base = pick(u, `${k}b`, 4, 10);
  const counts = [base, base + 2, base + 4];
  const sum = counts[0] + counts[1] + counts[2];
  const avg = sum / 3;
  const decoy = base + 9;
  return told(
    k,
    `Three pupils read ${counts[0]}, ${counts[1]} and ${counts[2]} books. A fourth pupil's ${decoy} books were from another class and are excluded. What is the average number of books for the three pupils?`,
    `三個學生睇咗 ${counts[0]}、${counts[1]} 同 ${counts[2]} 本書。第四個學生嘅 ${decoy} 本書係另一班，唔計。三個學生平均睇幾多本書？`,
    `Exclude the other class. ${sum} ÷ 3 = ${avg} books.`,
    `另一班唔計。${sum} 除以 3 等於 ${avg} 本書。`,
    withChart(withSteps(avg, bookSpec(), [`${sum} ÷ 3 = ${avg}`], [`${sum} 除以 3 等於 ${avg}`]), "drawTable", {
      title: "Books read. The crossed row is another class.",
      headers: ["Pupil", "Books"],
      rows: [["1", String(counts[0])], ["2", String(counts[1])], ["3", String(counts[2])], ["Other class", String(decoy)]],
      strikeRows: [3],
    }),
  );
}

function dataLine(u, k) {
  const { who, whoZh } = person(u, k);
  const km = catalogueSpec("km");
  const kind = k % 3;
  const flat = pick(u, `${k}f`, 2, 7) * 2;
  const rise = pick(u, `${k}r`, 1, 4) * 2;
  const top = flat + rise;
  if (kind === 0) {
    return told(
      k,
      `A broken line stays at ${flat} km, then rises to ${top} km. ${who} adds the resting height ${flat} to the top. How many kilometres is the increase on the rising part?`,
      `折線先維持喺 ${flat} 公里，再升到 ${top} 公里。${whoZh}將休息時嘅高度 ${flat} 加到最高點。上升嗰段增加幾多公里？`,
      `The increase is the rise only. ${top} − ${flat} = ${rise} km. The horizontal part is a rest.`,
      `增加只計上升。${top} 減 ${flat} 等於 ${rise} 公里。橫線嗰段係休息。`,
      withChart(withSteps(rise, km, [`${top} − ${flat} = ${rise}`], [`${top} 減 ${flat} 等於 ${rise}`]), "drawValueLine", {
        title: "折線圖",
        yUnit: "km",
        labels: ["Rest", "Still resting", "After the rise"],
        values: [flat, flat, top],
        ...lineScale([flat, top]),
      }),
    );
  }
  if (kind === 1) {
    const later = top + pick(u, `${k}m`, 1, 2) * 2;
    return told(
      k,
      `The line rises from ${flat} km to ${top} km, then a later point at ${later} km is on another day and is not this increase. How many kilometres did this rise increase?`,
      `折線由 ${flat} 公里升到 ${top} 公里。之後另一日嘅 ${later} 公里唔係呢次增加。呢次上升增加幾多公里？`,
      `Use only this rise. ${top} − ${flat} = ${rise} km.`,
      `只用呢次上升。${top} 減 ${flat} 等於 ${rise} 公里。`,
      withChart(withSteps(rise, km, [`${top} − ${flat} = ${rise}`], [`${top} 減 ${flat} 等於 ${rise}`]), "drawValueLine", {
        title: "折線圖",
        yUnit: "km",
        labels: ["Start", "End of this rise", "Another day"],
        values: [flat, top, later],
        notes: { 2: "another day" },
        ...lineScale([flat, top, later]),
      }),
    );
  }
  return told(
    k,
    `From the first mark to the second, the broken line is horizontal at ${flat} km. ${who} reads the height as the increase. How many kilometres does the distance increase on that horizontal part?`,
    `由第一個記號到第二個，折線喺 ${flat} 公里打橫。${whoZh}將高度當成增加。橫線嗰段距離增加幾多公里？`,
    `A horizontal segment is a rest, so the increase is 0 km. ${flat} km is the height, not an increase.`,
    `橫線係休息，所以增加係 0 公里。${flat} 公里係高度，唔係增加。`,
    withChart(withSteps(0, km, ["horizontal increase = 0"], ["橫線增加係 0"]), "drawValueLine", {
      title: "折線圖",
      yUnit: "km",
      labels: ["First mark", "Second mark"],
      values: [flat, flat],
      ...lineScale([flat]),
    }),
  );
}

function dataPie(u, k) {
  const { who, whoZh } = person(u, k);
  const fracs = [[1, 2], [1, 4], [1, 3], [3, 8], [2, 3], [3, 4], [1, 6], [5, 8]];
  const [num, den] = fracs[k % fracs.length];
  const mult = pick(u, `${k}m`, 3, 8);
  const whole = den * mult;
  const part = num * mult;
  const angle = (360 * num) / den;
  const pie = {
    caption: `${whole} pupils. The marked angle is already given.`,
    sectors: [
      { label: `Red ${angle}°`, angle },
      { label: `Other ${360 - angle}°`, angle: 360 - angle },
    ],
  };
  const kind = k % 2;
  if (kind === 0) {
    return told(
      k,
      `A class of ${whole} pupils is the whole pie. The red sector is ${num}/${den} of the circle. The whole circle is 360 degrees, and 360 is not added to the pupils. How many pupils are in the red sector?`,
      `全班 ${whole} 個學生係成個圓形圖。紅色扇形係個圓嘅 ${num}/${den}。成個圓係 360 度，360 唔加落學生人數。紅色扇形有幾多個學生？`,
      `${num}/${den} of ${whole} is ${part} pupils. The 360 degrees are not a number of pupils.`,
      `${whole} 嘅 ${num}/${den} 係 ${part} 個學生。360 度唔係學生人數。`,
      withChart(withSteps(part, pupilSpec(), [`${whole} × ${num} ÷ ${den} = ${part}`], [`${whole} 乘 ${num} 除以 ${den} 等於 ${part}`]), "drawPie", pie),
    );
  }
  const other = whole - part;
  return told(
    k,
    `${num}/${den} of ${whole} pupils chose red. ${who} reports the rest of the class, ${other}, as if that were the red sector. The 360 degree whole is not an extra class. How many pupils chose red?`,
    `${whole} 個學生嘅 ${num}/${den} 揀紅色。${whoZh}將其餘 ${other} 人當成紅色扇形。360 度嘅整體唔係多一班。幾多個學生揀紅色？`,
    `The red sector is the fraction itself. ${whole} × ${num} ÷ ${den} = ${part} pupils.`,
    `紅色扇形就係呢個分數。${whole} 乘 ${num} 除以 ${den} 等於 ${part} 個學生。`,
    withChart(withSteps(part, pupilSpec(), [`${whole} × ${num} ÷ ${den} = ${part}`], [`${whole} 乘 ${num} 除以 ${den} 等於 ${part}`]), "drawPie", pie),
  );
}

function dataAbuse(u, k) {
  const { who, whoZh } = person(u, k);
  const kind = k % 3;
  if (kind === 0) {
    const origin = pick(u, `${k}o`, 5, 10) * 4;
    const low = origin + pick(u, `${k}a`, 2, 4) * 4;
    const extra = pick(u, `${k}e`, 1, 2) * 4;
    const high = low + extra;
    return told(
      k,
      `A bar chart's scale starts at ${origin}, not at 0. The bars show ${low} and ${high}. ${who} subtracts ${origin} from ${high} only. How many more is the taller bar?`,
      `棒形圖嘅刻度由 ${origin} 開始，唔由 0 開始。兩條柱係 ${low} 同 ${high}。${whoZh}只將 ${high} 減 ${origin}。較高嗰條柱多幾多？`,
      `The true difference uses both bar values. ${high} − ${low} = ${extra} people. The axis start is not subtracted again.`,
      `真正相差要用兩個柱值。${high} 減 ${low} 等於 ${extra} 人。刻度起點唔使再減一次。`,
      withChart(withSteps(extra, peopleSpec(), [`${high} − ${low} = ${extra}`], [`${high} 減 ${low} 等於 ${extra}`]), "drawAxisBars", {
        title: "Misleading bar chart",
        yMin: origin,
        yMax: high,
        unit: "people",
        bars: [{ name: "Shorter", value: low }, { name: "Taller", value: high }],
      }),
    );
  }
  if (kind === 1) {
    const origin = pick(u, `${k}o`, 8, 12) * 4;
    const low = origin + pick(u, `${k}a`, 2, 4) * 4;
    const extra = pick(u, `${k}e`, 1, 2) * 4;
    const high = low + extra;
    return told(
      k,
      `The axis starts at ${origin}. One bar is ${low} and the other is ${high}. The taller bar looks much bigger. Is it fair to say the taller bar is double the shorter bar?`,
      `刻度由 ${origin} 開始。一條柱係 ${low}，另一條係 ${high}。較高嗰條睇落大好多。話較高嗰條係較矮嗰條嘅兩倍，公唔公平？`,
      `${high} is not twice ${low}. The broken scale exaggerates the gap, so the answer is no.`,
      `${high} 唔係 ${low} 嘅兩倍。斷開嘅刻度誇大差距，所以答案係唔係。`,
      withChart(yesno(false, [`${high} is not twice ${low}`], [`${high} 唔係 ${low} 嘅兩倍`]), "drawAxisBars", {
        title: "Misleading bar chart",
        yMin: origin,
        yMax: high,
        unit: "people",
        bars: [{ name: "Shorter", value: low }, { name: "Taller", value: high }],
      }),
    );
  }
  const amount = pick(u, `${k}n`, 3, 9);
  const areaTimes = 4;
  return told(
    k,
    `A picture stands for ${amount} pupils. The next picture is twice as tall and twice as wide, while the real amount only doubled. How many times as large is the area of the second picture?`,
    `一幅圖代表 ${amount} 個學生。下一幅圖高一倍又闊一倍，但真正數量只係多一倍。第二幅圖嘅面積係幾多倍？`,
    `Height and width both double, so the area is 2 × 2 = ${areaTimes} times as large. Doubling the amount is a different fact.`,
    `高同闊都變成兩倍，所以面積係 2 乘 2，等於 ${areaTimes} 倍。數量多一倍係另一件事。`,
    withChart(withSteps(areaTimes, countSpec("times", "倍", { also: ["time"] }), ["2 × 2 = 4"], ["2 乘 2 等於 4"]), "drawScaledPictures", {
      amount,
      unit: "pupils",
    }),
  );
}

export function dataStories(unit) {
  switch (unit.id) {
    case "P2-14": return builders(unit, dataPicto);
    case "P3-12": return builders(unit, dataBar1);
    case "P4-12": return builders(unit, dataBar2);
    case "P5-13": return builders(unit, dataBar3);
    case "P6-11": return builders(unit, dataAverage);
    case "P6-12": return builders(unit, dataLine);
    case "P6-13": return builders(unit, dataPie);
    case "P6-14": return builders(unit, dataAbuse);
    default: throw new Error(`data ${unit.id}`);
  }
}
