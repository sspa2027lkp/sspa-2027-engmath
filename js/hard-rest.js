/**
 * Harder original stories for the families not built in hard-items.js.
 * Every answer is computed in the same function that writes the question.
 */

import { divCeil, gcd, hcf, lcm, roundOff } from "./maths.js";
import { catalogueSpec, countSpec } from "./answer-units.js";
import { goods, person, pick, plain, withSteps, word } from "./hard-items.js";

export function fracAnswer(num, den, steps, stepsZh, lowest = false) {
  const answer = `${num}/${den}`;
  const answerZh = `${den} 分之 ${num}`;
  return {
    answer,
    answer_zh: answerZh,
    expect: { type: "fraction", num, den, lowest },
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answerZh}。`,
    solution: steps,
    solution_zh: stepsZh,
  };
}

export function mixedAnswer(num, den, steps, stepsZh) {
  const w = Math.floor(num / den);
  const r = num % den;
  const answer = r === 0 ? String(w) : w === 0 ? `${r}/${den}` : `${w} ${r}/${den}`;
  const answerZh = r === 0 ? String(w) : w === 0 ? `${den} 分之 ${r}` : `${w} 又 ${den} 分之 ${r}`;
  const expect = r === 0
    ? { type: "number", value: w }
    : { type: "fraction", num, den, lowest: false };
  return {
    answer,
    answer_zh: answerZh,
    expect,
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answerZh}。`,
    solution: steps,
    solution_zh: stepsZh,
  };
}

export function percentAnswer(value, steps, stepsZh) {
  return {
    answer: `${value}%`,
    answer_zh: `${value}%`,
    expect: { type: "percent", value },
    statement: `The answer is ${value}%.`,
    statement_zh: `答案係 ${value}%。`,
    solution: steps,
    solution_zh: stepsZh,
  };
}

export function yesno(value, steps, stepsZh) {
  const answer = value ? "Yes" : "No";
  const answerZh = value ? "係" : "唔係";
  return {
    answer,
    answer_zh: answerZh,
    expect: { type: "yesno", value },
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answerZh}。`,
    solution: steps,
    solution_zh: stepsZh,
  };
}

export function twoPart(n1, spec1, n2, spec2, steps, stepsZh) {
  const answer = `${n1} ${spec1.displayEn}, ${n2} ${spec2.displayEn}`;
  const answerZh = `${n1} ${spec1.displayZh}，${n2} ${spec2.displayZh}`;
  return {
    answer,
    answer_zh: answerZh,
    expect: {
      type: "sequence",
      numbers: [n1, n2],
      units: [spec1, spec2],
    },
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answerZh}。`,
    solution: steps,
    solution_zh: stepsZh,
  };
}

function pair(unit, key, maxA, maxB) {
  const a = pick(unit, `${key}a`, 2, maxA);
  const b = pick(unit, `${key}b`, 2, maxB);
  return [a, b, a * b];
}

function mulRange(unit) {
  if (unit.id === "P2-03") return [9, 9];
  if (unit.id === "P3-02") return [20, 9];
  if (unit.id === "P4-01") return [30, 12];
  return null;
}

function divRange(unit) {
  if (unit.id === "P2-06") return [9, 9];
  if (unit.id === "P3-03") return [12, 9];
  if (unit.id === "P4-02") return [24, 12];
  return null;
}

function exactDiv(unit, key, maxQ, maxD) {
  const q = pick(unit, `${key}q`, 2, maxQ);
  const d = pick(unit, `${key}d`, 2, maxD);
  return { q, d, total: q * d };
}

function remDiv(unit, key, maxQ, maxD) {
  const q = pick(unit, `${key}q`, 2, maxQ);
  const d = pick(unit, `${key}d`, 3, maxD);
  const r = pick(unit, `${key}r`, 1, d - 1);
  return { q, d, r, total: q * d + r };
}

function mulStories(unit) {
  const [maxA, maxB] = mulRange(unit);
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  return [
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, total] = pair(u, "pack", maxA, maxB);
      const spare = pick(u, "torn", 1, 8);
      return {
        q: `${who} packs ${a} boxes with ${b} ${spec.displayEn} in every box. A torn box of ${spare} is left out. How many ${spec.displayEn} are packed?`,
        q_zh: `${whoZh}裝 ${a} 盒，每盒 ${b} ${spec.displayZh}。一個爛盒有 ${spare} ${spec.displayZh}，冇裝。裝好嘅有幾多${spec.displayZh}？`,
        interview: `The torn box is not packed. ${a} × ${b} = ${total} ${spec.displayEn}.`,
        interview_zh: `爛盒唔計。${a} 乘 ${b} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${a} × ${b} = ${total}`], [`${a} 乘 ${b} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [groups, size, total] = pair(u, "miss", Math.min(maxA, 12), Math.min(maxB, 9));
      return {
        q: `${who} has ${total} ${spec.displayEn} in equal groups of ${size}. A label saying “${groups + 1} groups” is wrong. How many groups are there?`,
        q_zh: `${whoZh}有 ${total} ${spec.displayZh}，每組 ${size} ${spec.displayZh}。標籤寫「${groups + 1} 組」係錯嘅。實際有幾多組？`,
        interview: `I undo the equal groups. ${total} ÷ ${size} = ${groups} groups. The label is one too many.`,
        interview_zh: `我用除法還原組數。${total} 除以 ${size} 等於 ${groups} 組。標籤多寫咗一組。`,
        ...withSteps(groups, countSpec("groups", "組", { also: ["group"] }), [`${total} ÷ ${size} = ${groups}`], [`${total} 除以 ${size} 等於 ${groups}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const [a, b, p1] = pair(u, "cmp1", Math.min(maxA, 9), Math.min(maxB, 9));
      let [c, d, p2] = pair(u, "cmp2", Math.min(maxA, 9), Math.min(maxB, 9));
      if (p2 === p1) {
        d = Math.min(maxB, d + 1);
        p2 = c * d;
      }
      const big = Math.max(p1, p2);
      const winner = p1 >= p2 ? `${a} × ${b}` : `${c} × ${d}`;
      return {
        q: `One tray holds ${a} rows of ${b} ${spec.displayEn}. Another holds ${c} rows of ${d}. How many ${spec.displayEn} are on the tray that holds more?`,
        q_zh: `一個盤有 ${a} 行，每行 ${b} ${spec.displayZh}。另一個有 ${c} 行，每行 ${d} ${spec.displayZh}。多啲嗰個盤有幾多${spec.displayZh}？`,
        interview: `${a} × ${b} = ${p1} and ${c} × ${d} = ${p2}. The greater total is ${big} ${spec.displayEn}, from ${winner}.`,
        interview_zh: `${a} 乘 ${b} 等於 ${p1}，${c} 乘 ${d} 等於 ${p2}。較多係 ${big} ${spec.displayZh}。`,
        ...withSteps(big, spec, [`${a} × ${b} = ${p1}`, `${c} × ${d} = ${p2}`], [`${a} 乘 ${b} 等於 ${p1}`, `${c} 乘 ${d} 等於 ${p2}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, p1] = pair(u, "gap1", Math.min(maxA, 8), Math.min(maxB, 8));
      const [c, d, p2] = pair(u, "gap2", Math.min(maxA, 8), Math.min(maxB, 8));
      const big = Math.max(p1, p2);
      const small = Math.min(p1, p2);
      return {
        q: `${who} makes ${a} bundles of ${b} ${spec.displayEn} and ${whoZh === "美美" ? "a classmate" : "a classmate"} makes ${c} bundles of ${d}. How many more ${spec.displayEn} does the larger set have?`,
        q_zh: `${whoZh}整 ${a} 扎，每扎 ${b} ${spec.displayZh}。同學整 ${c} 扎，每扎 ${d} ${spec.displayZh}。多嘅嗰邊多幾多${spec.displayZh}？`,
        interview: `The two totals are ${p1} and ${p2}. The difference is ${big} − ${small} = ${big - small} ${spec.displayEn}.`,
        interview_zh: `兩個總數係 ${p1} 同 ${p2}。相差係 ${big} 減 ${small}，等於 ${big - small} ${spec.displayZh}。`,
        ...withSteps(big - small, spec, [`${p1} and ${p2}`, `${big} − ${small} = ${big - small}`], [`${p1} 同 ${p2}`, `${big} 減 ${small} 等於 ${big - small}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const days = pick(u, "days", 2, Math.min(7, maxA));
      const each = pick(u, "eachday", 2, Math.min(9, maxB));
      const closed = pick(u, "closed", 1, 3);
      const total = days * each;
      return {
        q: `A shop is open ${days} days and sells ${each} ${spec.displayEn} each of those days. It is closed for ${closed} other days and sells nothing then. How many ${spec.displayEn} are sold?`,
        q_zh: `商店開 ${days} 日，每日賣 ${each} ${spec.displayZh}。另外休息 ${closed} 日，冇賣。一共賣幾多${spec.displayZh}？`,
        interview: `Closed days sell nothing, so I do not add them. ${days} × ${each} = ${total} ${spec.displayEn}.`,
        interview_zh: `休息日冇賣，所以唔加。${days} 乘 ${each} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${days} × ${each} = ${total}`], [`${days} 乘 ${each} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const rows = pick(u, "rows", 2, Math.min(9, maxA));
      const cols = pick(u, "cols", 2, Math.min(9, maxB));
      const empty = pick(u, "emptyrow", 1, rows - 1);
      const used = rows - empty;
      const total = used * cols;
      return {
        q: `A sheet has ${rows} rows and ${cols} ${spec.displayEn} in each full row. ${empty} row is empty. How many ${spec.displayEn} are on the sheet?`,
        q_zh: `一張紙有 ${rows} 行，滿行每行 ${cols} ${spec.displayZh}。其中 ${empty} 行係空的。紙上有幾多${spec.displayZh}？`,
        interview: `I remove the empty row before multiplying. ${used} × ${cols} = ${total} ${spec.displayEn}.`,
        interview_zh: `先減走空行再乘。${used} 乘 ${cols} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${rows} − ${empty} = ${used}`, `${used} × ${cols} = ${total}`], [`${rows} 減 ${empty} 等於 ${used}`, `${used} 乘 ${cols} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const shown = pick(u, "triple", 2, Math.min(9, maxB));
      const decoy = shown * 2;
      const total = shown * 3;
      return {
        q: `${who} thinks the total is double ${shown}, which is ${decoy}. The question asks for triple ${shown}. How many ${spec.displayEn} is that?`,
        q_zh: `${whoZh}以為總數係 ${shown} 嘅兩倍，即係 ${decoy}。題目其實問 ${shown} 嘅三倍。係幾多${spec.displayZh}？`,
        interview: `Triple means 3 times, not double. ${shown} × 3 = ${total} ${spec.displayEn}.`,
        interview_zh: `三倍係乘 3，唔係兩倍。${shown} 乘 3 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${shown} × 3 = ${total}`], [`${shown} 乘 3 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const boxes = pick(u, "bx", 2, Math.min(6, maxA));
      const bags = pick(u, "bg", 2, Math.min(6, maxB));
      const each = pick(u, "ineach", 2, 5);
      const total = boxes * bags * each;
      return {
        q: `There are ${boxes} cartons. Each carton holds ${bags} bags, and each bag holds ${each} ${spec.displayEn}. How many ${spec.displayEn} are there?`,
        q_zh: `有 ${boxes} 箱。每箱 ${bags} 袋，每袋 ${each} ${spec.displayZh}。一共幾多${spec.displayZh}？`,
        interview: `I multiply the three equal amounts. ${boxes} × ${bags} × ${each} = ${total} ${spec.displayEn}.`,
        interview_zh: `三個一樣多嘅數相乘。${boxes} 乘 ${bags} 乘 ${each} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${boxes} × ${bags} × ${each} = ${total}`], [`${boxes} 乘 ${bags} 乘 ${each} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      let [a, b, kept] = pair(u, "half", Math.min(maxA, 8), 4);
      if (kept % 2 !== 0) {
        b += 1;
        kept = a * b;
      }
      const given = kept / 2;
      return {
        q: `${who} has ${a} packets of ${b} ${spec.displayEn}. Half of them are given away. How many ${spec.displayEn} remain?`,
        q_zh: `${whoZh}有 ${a} 包，每包 ${b} ${spec.displayZh}。送走一半。仲剩幾多${spec.displayZh}？`,
        interview: `The whole amount is ${a} × ${b} = ${kept}. Half remains, so ${kept} ÷ 2 = ${given} ${spec.displayEn}.`,
        interview_zh: `全部係 ${a} 乘 ${b} 等於 ${kept}。剩一半，${kept} 除以 2 等於 ${given} ${spec.displayZh}。`,
        ...withSteps(given, spec, [`${a} × ${b} = ${kept}`, `${kept} ÷ 2 = ${given}`], [`${a} 乘 ${b} 等於 ${kept}`, `${kept} 除以 2 等於 ${given}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, one] = pair(u, "twoA", Math.min(maxA, 9), Math.min(maxB, 9));
      const [c, d, two] = pair(u, "twoB", Math.min(maxA, 9), Math.min(maxB, 9));
      const total = one + two;
      return {
        q: `${who} counts ${a} jars with ${b} ${spec.displayEn} each, then ${c} more jars with ${d} each. How many ${spec.displayEn} are counted?`,
        q_zh: `${whoZh}先數 ${a} 罐，每罐 ${b} ${spec.displayZh}，再數 ${c} 罐，每罐 ${d} ${spec.displayZh}。一共數到幾多${spec.displayZh}？`,
        interview: `Each kind is multiplied, then the two products are added. ${a} × ${b} = ${one}, ${c} × ${d} = ${two}, and ${one} + ${two} = ${total} ${spec.displayEn}.`,
        interview_zh: `每一種先乘，再加兩個積。${a} 乘 ${b} 等於 ${one}，${c} 乘 ${d} 等於 ${two}，${one} 加 ${two} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${a} × ${b} + ${c} × ${d} = ${total}`], [`${a} 乘 ${b} 加 ${c} 乘 ${d} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const per = pick(u, "pertable", 2, Math.min(9, maxB));
      const tables = pick(u, "tables", 2, Math.min(9, maxA));
      const unused = pick(u, "unusedtable", 1, 4);
      const total = tables * per;
      return {
        q: `${who} sets ${per} ${spec.displayEn} on each of ${tables} tables. ${unused} extra tables stay in the cupboard and get none. How many ${spec.displayEn} are set out?`,
        q_zh: `${whoZh}喺 ${tables} 張用緊嘅檯，每張放 ${per} ${spec.displayZh}。櫃入面仲有 ${unused} 張檯，冇放。一共放咗幾多${spec.displayZh}？`,
        interview: `Only the tables in use are multiplied. ${tables} × ${per} = ${total} ${spec.displayEn}.`,
        interview_zh: `只用緊嘅檯先乘。${tables} 乘 ${per} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${tables} × ${per} = ${total}`], [`${tables} 乘 ${per} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const size = pick(u, "sizeone", 2, Math.min(9, maxB));
      const groups = pick(u, "needg", 2, Math.min(9, maxA));
      const have = size * (groups - 1);
      const need = size;
      return {
        q: `Each team needs ${size} ${spec.displayEn}. ${groups} teams are playing. ${have} ${spec.displayEn} are already in the basket. How many more ${spec.displayEn} are needed?`,
        q_zh: `每隊需要 ${size} ${spec.displayZh}。有 ${groups} 隊。籃入面已經有 ${have} ${spec.displayZh}。仲差幾多${spec.displayZh}？`,
        interview: `The teams need ${groups} × ${size} = ${have + need}. They already have ${have}, so they need ${need} more ${spec.displayEn}.`,
        interview_zh: `各隊一共要 ${groups} 乘 ${size}，等於 ${have + need}。已經有 ${have}，所以仲差 ${need} ${spec.displayZh}。`,
        ...withSteps(need, spec, [`${groups} × ${size} − ${have} = ${need}`], [`${groups} 乘 ${size} 減 ${have} 等於 ${need}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const people = pick(u, "peopleN", 2, 4);
      const a = pick(u, "shareA", 2, Math.min(9, maxA));
      const b = people * pick(u, "shareB", 1, Math.max(1, Math.floor(Math.min(9, maxB) / people)));
      const total = a * b;
      const each = total / people;
      const peopleSpec = countSpec("people", "人", { also: ["person"] });
      return {
        q: `${who} prepares ${a} plates of ${b} ${spec.displayEn} and shares that whole amount equally among ${people} people. How many ${spec.displayEn} does each person get?`,
        q_zh: `${whoZh}準備 ${a} 碟，每碟 ${b} ${spec.displayZh}，再平均分畀 ${people} 人。每人有幾多${spec.displayZh}？`,
        interview: `First ${a} × ${b} = ${total}. Then ${total} ÷ ${people} = ${each} ${spec.displayEn}.`,
        interview_zh: `先 ${a} 乘 ${b} 等於 ${total}。再 ${total} 除以 ${people} 等於 ${each} ${spec.displayZh}。`,
        ...withSteps(each, spec, [`${a} × ${b} = ${total}`, `${total} ÷ ${people} = ${each}`], [`${a} 乘 ${b} 等於 ${total}`, `${total} 除以 ${people} 等於 ${each}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const factor = pick(u, "fact", 3, Math.min(9, maxB));
      const times = pick(u, "times", 2, Math.min(9, maxA));
      const product = factor * times;
      const wrong = factor + times;
      return {
        q: `There are ${times} equal groups of ${factor} ${spec.displayEn}. Someone adds ${factor} + ${times} and gets ${wrong}. How many ${spec.displayEn} are there if the groups are multiplied?`,
        q_zh: `有 ${times} 組，每組 ${factor} ${spec.displayZh}。有人將 ${factor} 加 ${times}，得到 ${wrong}。如果用乘法，一共幾多${spec.displayZh}？`,
        interview: `Equal groups are multiplied, not added. ${times} × ${factor} = ${product} ${spec.displayEn}.`,
        interview_zh: `相同嘅組要用乘，唔係加。${times} 乘 ${factor} 等於 ${product} ${spec.displayZh}。`,
        ...withSteps(product, spec, [`${times} × ${factor} = ${product}`], [`${times} 乘 ${factor} 等於 ${product}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const width = pick(u, "stampsW", 2, Math.min(8, maxA));
      const height = pick(u, "stampsH", 2, Math.min(8, maxB));
      const corner = pick(u, "cornergone", 1, 3);
      const total = width * height - corner;
      return {
        q: `${who} has a ${width} by ${height} block of ${spec.displayEn}. ${corner} in one corner are missing. How many ${spec.displayEn} are still there?`,
        q_zh: `${whoZh}有一塊 ${width} 乘 ${height} 嘅${spec.displayZh}。一角缺咗 ${corner} ${spec.displayZh}。仲有幾多${spec.displayZh}？`,
        interview: `The full block is ${width} × ${height} = ${width * height}. Then I subtract the missing corner. ${width * height} − ${corner} = ${total} ${spec.displayEn}.`,
        interview_zh: `成塊係 ${width} 乘 ${height} 等於 ${width * height}。再減缺咗嘅角。${width * height} 減 ${corner} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${width} × ${height} − ${corner} = ${total}`], [`${width} 乘 ${height} 減 ${corner} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const first = pick(u, "week1", 2, Math.min(9, maxB));
      const weeks = pick(u, "weeks", 2, Math.min(6, maxA));
      const extra = pick(u, "weekextra", 1, 5);
      const total = weeks * first + extra;
      return {
        q: `For ${weeks} weeks, ${first} ${spec.displayEn} arrive each week. One extra ${spec.displayEn.slice(0, -1) || spec.displayEn} arrives with the last week, ${extra} in all beyond the weekly amount. How many ${spec.displayEn} arrive?`,
        q_zh: `${weeks} 個星期，每星期到 ${first} ${spec.displayZh}。最後一個星期額外再多 ${extra} ${spec.displayZh}。一共到幾多${spec.displayZh}？`,
        interview: `The weekly amount is ${weeks} × ${first} = ${weeks * first}. The extra ${extra} is added once. The total is ${total} ${spec.displayEn}.`,
        interview_zh: `每星期嘅係 ${weeks} 乘 ${first} 等於 ${weeks * first}。額外 ${extra} 只加一次。總數係 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${weeks} × ${first} + ${extra} = ${total}`], [`${weeks} 乘 ${first} 加 ${extra} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = pick(u, "knownA", 2, Math.min(9, maxA));
      const b = pick(u, "knownB", 2, Math.min(9, maxB));
      const product = a * b;
      return {
        q: `${who} says ${a} groups of ${spec.displayEn} make ${product}. Each group is the same size. A guess of ${a + b} in each group is too big. How many ${spec.displayEn} are in one group?`,
        q_zh: `${whoZh}話 ${a} 組${spec.displayZh}合共 ${product} ${spec.displayZh}。每組一樣多。有人估每組 ${a + b}，太大。每組實際幾多${spec.displayZh}？`,
        interview: `One group is the total divided by the number of groups. ${product} ÷ ${a} = ${b} ${spec.displayEn}.`,
        interview_zh: `每組係總數除以組數。${product} 除以 ${a} 等於 ${b} ${spec.displayZh}。`,
        ...withSteps(b, spec, [`${product} ÷ ${a} = ${b}`], [`${product} 除以 ${a} 等於 ${b}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const seats = pick(u, "seats", 2, Math.min(8, maxB));
      const full = pick(u, "fullrows", 2, Math.min(8, maxA));
      const last = pick(u, "lastrow", 1, seats - 1);
      const total = full * seats + last;
      return {
        q: `${full} rows are full, with ${seats} ${spec.displayEn} in each row. The last row has only ${last}. How many ${spec.displayEn} are seated?`,
        q_zh: `${full} 行坐滿，每行 ${seats} ${spec.displayZh}。最後一行只有 ${last} ${spec.displayZh}。一共坐咗幾多${spec.displayZh}？`,
        interview: `Full rows: ${full} × ${seats} = ${full * seats}. Add the short last row. ${full * seats} + ${last} = ${total} ${spec.displayEn}.`,
        interview_zh: `滿行：${full} 乘 ${seats} 等於 ${full * seats}。再加最後短行。${full * seats} 加 ${last} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${full} × ${seats} + ${last} = ${total}`], [`${full} 乘 ${seats} 加 ${last} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const price = pick(u, "priceN", 2, Math.min(9, maxB));
      const bought = pick(u, "boughtN", 2, Math.min(9, maxA));
      const cost = price * bought;
      const money = { ...catalogueSpec("dollar"), displayEn: "dollars", displayZh: "蚊", unitZh: ["蚊", "元"] };
      return {
        q: `Each item costs $${price}. ${who} buys ${bought} of them and does not buy a $${price + 1} item on the next shelf. What is the cost?`,
        q_zh: `每件 $${price}。${whoZh}買 ${bought} 件，隔籬架 $${price + 1} 嗰件冇買。一共幾多錢？`,
        interview: `Only the items bought are counted. ${bought} × ${price} = ${cost} dollars.`,
        interview_zh: `只計買咗嘅。${bought} 乘 ${price} 等於 ${cost} 蚊。`,
        ...withSteps(cost, money, [`${bought} × ${price} = ${cost}`], [`${bought} 乘 ${price} 等於 ${cost}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const pages = pick(u, "pages", 2, Math.min(9, maxA));
      const lines = pick(u, "lines", 2, Math.min(9, maxB));
      const skip = pick(u, "skipline", 1, lines - 1);
      const total = pages * (lines - skip);
      return {
        q: `A booklet has ${pages} pages. Each page has ${lines} lines, but ${skip} line on every page is a heading and holds no ${spec.displayEn}. How many ${spec.displayEn} lines are there?`,
        q_zh: `小冊子有 ${pages} 頁。每頁 ${lines} 行，但每頁有 ${skip} 行係標題，冇${spec.displayZh}。有幾多行${spec.displayZh}？`,
        interview: `Each page has ${lines} − ${skip} = ${lines - skip} item lines. ${pages} × ${lines - skip} = ${total}.`,
        interview_zh: `每頁有 ${lines} 減 ${skip} 等於 ${lines - skip} 行。${pages} 乘 ${lines - skip} 等於 ${total}。`,
        ...withSteps(total, countSpec("lines", "行", { also: ["line"] }), [`${pages} × ${lines - skip} = ${total}`], [`${pages} 乘 ${lines - skip} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = pick(u, "wallA", 2, Math.min(8, maxA));
      const b = pick(u, "wallB", 2, Math.min(8, maxB));
      const product = a * b;
      const side = pick(u, "wallside", 1, 5);
      return {
        q: `${who} hangs ${a} rows of ${b} ${spec.displayEn} on the front wall. The side wall has ${side}, and the question does not ask about it. How many ${spec.displayEn} are on the front wall?`,
        q_zh: `${whoZh}喺前面牆掛 ${a} 行，每行 ${b} ${spec.displayZh}。側牆有 ${side} ${spec.displayZh}，題目冇問。前面牆有幾多${spec.displayZh}？`,
        interview: `The side wall is not part of the question. ${a} × ${b} = ${product} ${spec.displayEn}.`,
        interview_zh: `側牆唔係題目要計嘅。${a} 乘 ${b} 等於 ${product} ${spec.displayZh}。`,
        ...withSteps(product, spec, [`${a} × ${b} = ${product}`], [`${a} 乘 ${b} 等於 ${product}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const start = pick(u, "grow", 2, Math.min(6, maxB));
      const days = pick(u, "gdays", 2, Math.min(5, maxA));
      const total = start * days;
      return {
        q: `A plant gains ${start} ${spec.displayEn} on each of ${days} days. It gained none on the day before the count started. How many ${spec.displayEn} were gained during those ${days} days?`,
        q_zh: `一棵植物連續 ${days} 日，每日多 ${start} ${spec.displayZh}。開始計之前嗰日冇增加。呢 ${days} 日一共多咗幾多${spec.displayZh}？`,
        interview: `The day before the count is zero. ${days} × ${start} = ${total} ${spec.displayEn}.`,
        interview_zh: `開始之前嗰日係零。${days} 乘 ${start} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${days} × ${start} = ${total}`], [`${days} 乘 ${start} 等於 ${total}`]),
      };
    },
  ];
}

function divStories(unit) {
  const [maxQ, maxD] = divRange(unit);
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  const boxes = () => countSpec("boxes", "盒", { also: ["box"] });
  return [
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, total } = exactDiv(u, "share", maxQ, maxD);
      return {
        q: `${who} shares ${total} ${spec.displayEn} equally among ${d} children. A poster shows ${d + 1}, but that child is absent. How many ${spec.displayEn} does each child who is there get?`,
        q_zh: `${whoZh}將 ${total} ${spec.displayZh}平均分畀 ${d} 個小朋友。海報寫住 ${d + 1}，但嗰個小朋友唔喺度。在場每人有幾多${spec.displayZh}？`,
        interview: `The absent child is not a share. ${total} ÷ ${d} = ${q} ${spec.displayEn}.`,
        interview_zh: `唔喺度嘅小朋友冇份。${total} 除以 ${d} 等於 ${q} ${spec.displayZh}。`,
        ...withSteps(q, spec, [`${total} ÷ ${d} = ${q}`], [`${total} 除以 ${d} 等於 ${q}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "left", maxQ, maxD);
      return {
        q: `${total} ${spec.displayEn} are packed into boxes of ${d}. How many are left over after the full boxes are packed?`,
        q_zh: `${total} ${spec.displayZh}，每盒裝 ${d} ${spec.displayZh}。裝滿之後剩幾多${spec.displayZh}？`,
        interview: `${d} × ${q} = ${d * q}, and ${total} − ${d * q} = ${r} ${spec.displayEn} left over.`,
        interview_zh: `${d} 乘 ${q} 等於 ${d * q}，${total} 減 ${d * q} 等於 ${r} ${spec.displayZh}。`,
        ...withSteps(r, spec, [`${total} = ${d} × ${q} + ${r}`], [`${total} 等於 ${d} 乘 ${q} 加 ${r}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "fullbox", maxQ, maxD);
      return {
        q: `${total} ${spec.displayEn} are put into boxes that hold ${d} each. How many boxes are completely filled?`,
        q_zh: `${total} ${spec.displayZh}放入每盒 ${d} ${spec.displayZh}嘅盒。完全裝滿嘅有幾多盒？`,
        interview: `Only complete boxes count. ${total} = ${d} × ${q} + ${r}, so ${q} boxes are full.`,
        interview_zh: `只計滿盒。${total} 等於 ${d} 乘 ${q} 加 ${r}，所以有 ${q} 盒係滿的。`,
        ...withSteps(q, boxes(), [`${total} = ${d} × ${q} + ${r}`], [`${total} 等於 ${d} 乘 ${q} 加 ${r}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "both", maxQ, maxD);
      return {
        q: `Pack ${total} ${spec.displayEn} with ${d} in a full box. How many full boxes are there, and how many ${spec.displayEn} are left?`,
        q_zh: `將 ${total} ${spec.displayZh}裝盒，每盒裝滿 ${d} ${spec.displayZh}。有幾多滿盒，又剩幾多${spec.displayZh}？`,
        interview: `${total} = ${d} × ${q} + ${r}. That is ${q} full boxes and ${r} ${spec.displayEn} left.`,
        interview_zh: `${total} 等於 ${d} 乘 ${q} 加 ${r}。即係 ${q} 盒裝滿，剩 ${r} ${spec.displayZh}。`,
        ...twoPart(q, boxes(), r, spec, [`${total} = ${d} × ${q} + ${r}`], [`${total} 等於 ${d} 乘 ${q} 加 ${r}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const d = pick(u, "seat", 2, maxD);
      const people = pick(u, "riders", d + 1, d * maxQ + (d - 1));
      const vans = divCeil(people, d);
      return {
        q: `${people} people are going. Each van seats ${d}. ${who} says to ignore the last ${people % d || d} people, but everyone must have a seat. How many vans are needed?`,
        q_zh: `有 ${people} 人。每架車坐 ${d} 人。${whoZh}話唔好理最後 ${people % d || d} 人，但每個人都要有位。需要幾多架車？`,
        interview: `${people} ÷ ${d} is not a whole number of vans if there is a remainder. Rounding up gives ${vans} vans.`,
        interview_zh: `${people} 除以 ${d}，有餘數就唔可以只取商。向上取整係 ${vans} 架車。`,
        ...withSteps(vans, countSpec("vans", "架車", { also: ["van"], zh: ["架"] }), [`${people} ÷ ${d} → ${vans}`], [`${people} 除以 ${d}，向上取整等於 ${vans}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, total } = exactDiv(u, "exactbag", maxQ, maxD);
      return {
        q: `${total} ${spec.displayEn} fill bags of ${d} with none left over. A guess of ${q + 1} bags is one too many. How many bags are used?`,
        q_zh: `${total} ${spec.displayZh}裝入每袋 ${d} ${spec.displayZh}，剛好冇剩。有人估 ${q + 1} 袋，多咗一袋。實際用幾多袋？`,
        interview: `There is no remainder. ${total} ÷ ${d} = ${q} bags.`,
        interview_zh: `冇餘數。${total} 除以 ${d} 等於 ${q} 袋。`,
        ...withSteps(q, countSpec("bags", "袋", { also: ["bag"] }), [`${total} ÷ ${d} = ${q}`], [`${total} 除以 ${d} 等於 ${q}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, total } = exactDiv(u, "undo", maxQ, maxD);
      return {
        q: `${who} made ${q} equal piles and has ${total} ${spec.displayEn} altogether. How many ${spec.displayEn} are in each pile?`,
        q_zh: `${whoZh}分成 ${q} 堆一樣多，一共有 ${total} ${spec.displayZh}。每堆有幾多${spec.displayZh}？`,
        interview: `Each pile is the total divided by the number of piles. ${total} ÷ ${q} = ${d} ${spec.displayEn}.`,
        interview_zh: `每堆係總數除以堆數。${total} 除以 ${q} 等於 ${d} ${spec.displayZh}。`,
        ...withSteps(d, spec, [`${total} ÷ ${q} = ${d}`], [`${total} 除以 ${q} 等於 ${d}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const d = pick(u, "can", 2, maxD);
      const total = pick(u, "candiv", d, d * maxQ);
      const ok = total % d === 0;
      return {
        q: `Can ${total} ${spec.displayEn} be shared equally among ${d} people with none left over? Answer yes or no.`,
        q_zh: `${total} ${spec.displayZh}可唔可以平均分畀 ${d} 人，而且一個都唔剩？答係或者唔係。`,
        interview: ok
          ? `${total} ÷ ${d} = ${total / d}, a whole number, so yes.`
          : `${total} ÷ ${d} leaves remainder ${total % d}, so no.`,
        interview_zh: ok
          ? `${total} 除以 ${d} 等於 ${total / d}，係整數，所以係。`
          : `${total} 除以 ${d} 餘 ${total % d}，所以唔係。`,
        ...yesno(ok, [ok ? `${total} ÷ ${d} = ${total / d}` : `${total} ÷ ${d} leaves ${total % d}`], [ok ? `${total} 除以 ${d} 等於 ${total / d}` : `${total} 除以 ${d} 餘 ${total % d}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, r, total } = remDiv(u, "gave", Math.max(2, maxQ - 1), maxD);
      const give = d;
      const left = total - give;
      return {
        q: `${who} has ${total} ${spec.displayEn}, gives away one full group of ${give}, and does not regroup the rest. How many ${spec.displayEn} stay?`,
        q_zh: `${whoZh}有 ${total} ${spec.displayZh}，送出一整組 ${give} ${spec.displayZh}，其餘冇再分組。仲留低幾多${spec.displayZh}？`,
        interview: `Only one group leaves. ${total} − ${give} = ${left} ${spec.displayEn}. The packing remainder ${r} is not a second subtraction.`,
        interview_zh: `只送走一組。${total} 減 ${give} 等於 ${left} ${spec.displayZh}。裝盒時嘅餘數 ${r} 唔使再減一次。`,
        ...withSteps(left, spec, [`${total} − ${give} = ${left}`], [`${total} 減 ${give} 等於 ${left}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, total } = exactDiv(u, "decoydiv", maxQ, maxD);
      const decoy = pick(u, "decoyd", 1, 9);
      return {
        q: `${total} ${spec.displayEn} are divided by ${d}. The number ${decoy} is the shelf number and is not the divisor. What is the quotient?`,
        q_zh: `${total} ${spec.displayZh}除以 ${d}。${decoy} 係架號，唔係除數。商係幾多？`,
        interview: `The shelf number is ignored. ${total} ÷ ${d} = ${q}.`,
        interview_zh: `架號唔用。${total} 除以 ${d} 等於 ${q}。`,
        ...plain(q, [`${total} ÷ ${d} = ${q}`], [`${total} 除以 ${d} 等於 ${q}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const d = pick(u, "eachgets", 2, maxD);
      const qn = pick(u, "howmany", 2, maxQ);
      const total = d * qn;
      return {
        q: `Each person gets ${d} ${spec.displayEn}, and there are ${qn} people. ${who} first wrote ${d + qn}. How many ${spec.displayEn} are needed so that nobody gets more or less?`,
        q_zh: `每人有 ${d} ${spec.displayZh}，有 ${qn} 人。${whoZh}起初寫 ${d + qn}。要人人一樣多，一共需要幾多${spec.displayZh}？`,
        interview: `The sum ${d + qn} adds the two numbers instead of multiplying. ${qn} × ${d} = ${total} ${spec.displayEn}.`,
        interview_zh: `${d + qn} 係將兩個數相加，唔係相乘。${qn} 乘 ${d} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${qn} × ${d} = ${total}`], [`${qn} 乘 ${d} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "shortbox", maxQ, maxD);
      const gap = d - r;
      return {
        q: `After filling ${q} boxes of ${d} ${spec.displayEn}, ${r} ${spec.displayEn} remain. How many more ${spec.displayEn} would fill one more box?`,
        q_zh: `已經裝滿 ${q} 盒，每盒 ${d} ${spec.displayZh}，仲剩 ${r} ${spec.displayZh}。再有幾多${spec.displayZh}就可以再滿一盒？`,
        interview: `The next box still needs ${d} − ${r} = ${gap} ${spec.displayEn}. The ${q} full boxes are already closed.`,
        interview_zh: `下一盒仲差 ${d} 減 ${r} 等於 ${gap} ${spec.displayZh}。${q} 個滿盒已經封好。`,
        ...withSteps(gap, spec, [`${d} − ${r} = ${gap}`], [`${d} 減 ${r} 等於 ${gap}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, total } = exactDiv(u, "rowsdiv", maxQ, maxD);
      return {
        q: `${who} places ${total} ${spec.displayEn} in ${q} equal rows. How many ${spec.displayEn} are in one row?`,
        q_zh: `${whoZh}將 ${total} ${spec.displayZh}分成 ${q} 行一樣多。一行有幾多${spec.displayZh}？`,
        interview: `${total} ÷ ${q} = ${d} ${spec.displayEn} in one row.`,
        interview_zh: `${total} 除以 ${q} 等於 ${d} ${spec.displayZh}。`,
        ...withSteps(d, spec, [`${total} ÷ ${q} = ${d}`], [`${total} 除以 ${q} 等於 ${d}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const small = pick(u, "smallbag", 2, Math.min(6, maxD));
      const big = small * pick(u, "bigmult", 2, 3);
      const count = pick(u, "bigcount", 2, Math.min(6, maxQ));
      const total = big * count;
      const smallBags = total / small;
      return {
        q: `${count} large bags each hold ${big} ${spec.displayEn}. Those ${spec.displayEn} are repacked into small bags of ${small}, with none left over. How many small bags are used?`,
        q_zh: `${count} 個大袋，每袋 ${big} ${spec.displayZh}。全部改裝入每袋 ${small} ${spec.displayZh}嘅小袋，冇剩。用幾多個小袋？`,
        interview: `The total is ${count} × ${big} = ${total}. Then ${total} ÷ ${small} = ${smallBags} small bags.`,
        interview_zh: `總數係 ${count} 乘 ${big} 等於 ${total}。再 ${total} 除以 ${small} 等於 ${smallBags} 個小袋。`,
        ...withSteps(smallBags, countSpec("small bags", "個小袋", { also: ["small bag", "bags", "bag"], zh: ["小袋", "袋"] }), [`${count} × ${big} = ${total}`, `${total} ÷ ${small} = ${smallBags}`], [`${count} 乘 ${big} 等於 ${total}`, `${total} 除以 ${small} 等於 ${smallBags}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "which", maxQ, maxD);
      return {
        q: `${total} ${spec.displayEn} are grouped by ${d}. Which number is the remainder, not the number of full groups?`,
        q_zh: `${total} ${spec.displayZh}按 ${d} 來分組。餘數係幾多？唔好寫滿組嘅組數。`,
        interview: `Full groups: ${q}. Remainder: ${r} ${spec.displayEn}. The question asks for the remainder.`,
        interview_zh: `滿組有 ${q} 組。餘數係 ${r} ${spec.displayZh}。題目問餘數。`,
        ...withSteps(r, spec, [`${total} = ${d} × ${q} + ${r}`], [`${total} 等於 ${d} 乘 ${q} 加 ${r}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, total } = exactDiv(u, "twice", Math.max(2, Math.floor(maxQ / 2)), maxD);
      const halfPeople = q;
      const each = d;
      const wrong = total / (q * 2);
      return {
        q: `${who} shares ${total} ${spec.displayEn} equally between ${halfPeople} people. A note says “double the people”, but the note is crossed out. How many ${spec.displayEn} does each person get?`,
        q_zh: `${whoZh}將 ${total} ${spec.displayZh}平均分畀 ${halfPeople} 人。字條寫「人數加倍」，但字條劃走咗。每人有幾多${spec.displayZh}？`,
        interview: `The crossed-out note is ignored. ${total} ÷ ${halfPeople} = ${each} ${spec.displayEn}. Doubling the people would have given ${Number.isInteger(wrong) ? wrong : "a different share"}.`,
        interview_zh: `劃走嘅字條唔用。${total} 除以 ${halfPeople} 等於 ${each} ${spec.displayZh}。`,
        ...withSteps(each, spec, [`${total} ÷ ${halfPeople} = ${each}`], [`${total} 除以 ${halfPeople} 等於 ${each}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const d = pick(u, "teamsize", 2, maxD);
      const teams = pick(u, "teamno", 2, maxQ);
      const spare = pick(u, "spareplayer", 1, d - 1);
      const playing = teams * d;
      return {
        q: `${teams} teams each have ${d} players. ${spare} more ${spec.displayEn} wait on the bench and do not join a team. How many players are on the teams?`,
        q_zh: `${teams} 隊，每隊 ${d} 人。另外 ${spare} ${spec.displayZh}喺後備，冇入隊。隊上有幾多人？`,
        interview: `The bench is not on a team. ${teams} × ${d} = ${playing} players.`,
        interview_zh: `後備唔喺隊上。${teams} 乘 ${d} 等於 ${playing} 人。`,
        ...withSteps(playing, countSpec("players", "人", { also: ["player", "people", "person"] }), [`${teams} × ${d} = ${playing}`], [`${teams} 乘 ${d} 等於 ${playing}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "minadd", maxQ, maxD);
      const add = d - r;
      return {
        q: `There are ${total} ${spec.displayEn}. Groups of ${d} leave a remainder. What is the smallest number of ${spec.displayEn} to add so the new total divides exactly by ${d}?`,
        q_zh: `有 ${total} ${spec.displayZh}。按 ${d} 分組會有餘數。最少加幾多${spec.displayZh}，新總數就可以被 ${d} 整除？`,
        interview: `The remainder is ${r}. Adding ${d} − ${r} = ${add} reaches the next multiple of ${d}.`,
        interview_zh: `餘數係 ${r}。加 ${d} 減 ${r} 等於 ${add}，就到下一個 ${d} 嘅倍數。`,
        ...withSteps(add, spec, [`${d} − ${r} = ${add}`], [`${d} 減 ${r} 等於 ${add}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, total } = exactDiv(u, "page", maxQ, maxD);
      const cover = pick(u, "cover", 1, 6);
      return {
        q: `${who} prints ${total} ${spec.displayEn} with ${d} on each page. The cover page is extra and holds ${cover} words, not ${spec.displayEn}. How many pages of ${spec.displayEn} are printed?`,
        q_zh: `${whoZh}印 ${total} ${spec.displayZh}，每頁 ${d} ${spec.displayZh}。封面係額外的，有 ${cover} 個字，冇${spec.displayZh}。印咗幾多頁${spec.displayZh}？`,
        interview: `The cover is not one of the item pages. ${total} ÷ ${d} = ${q} pages.`,
        interview_zh: `封面唔係${spec.displayZh}嗰啲頁。${total} 除以 ${d} 等於 ${q} 頁。`,
        ...withSteps(q, countSpec("pages", "頁", { also: ["page"] }), [`${total} ÷ ${d} = ${q}`], [`${total} 除以 ${d} 等於 ${q}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const first = exactDiv(u, "room1", Math.min(6, maxQ), Math.min(6, maxD));
      const divisors = [];
      for (let d = 2; d <= Math.min(6, first.total); d++) if (first.total % d === 0) divisors.push(d);
      const secondD = divisors[pick(u, "room2d", 0, divisors.length - 1)];
      const second = first.total / secondD;
      return {
        q: `A room first groups ${first.total} ${spec.displayEn} into piles of ${first.d}. The same ${spec.displayEn} are then shared equally among ${secondD} tables instead. How many ${spec.displayEn} does each table get?`,
        q_zh: `房間先將 ${first.total} ${spec.displayZh}分成每堆 ${first.d} ${spec.displayZh}。之後同一批改為平均分到 ${secondD} 張檯。每張檯有幾多${spec.displayZh}？`,
        interview: `The first grouping is replaced. ${first.total} ÷ ${secondD} = ${second} ${spec.displayEn} on each table.`,
        interview_zh: `第一次分組被取代。${first.total} 除以 ${secondD} 等於 ${second} ${spec.displayZh}。`,
        ...withSteps(second, spec, [`${first.total} ÷ ${secondD} = ${second}`], [`${first.total} 除以 ${secondD} 等於 ${second}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { q, d, r, total } = remDiv(u, "notadd", maxQ, maxD);
      const wrong = q + r;
      return {
        q: `${total} ${spec.displayEn} are divided by ${d}. Someone adds the quotient and the remainder and gets ${wrong}. How many full groups are there?`,
        q_zh: `${total} ${spec.displayZh}除以 ${d}。有人將商同餘數相加，得到 ${wrong}。滿組有幾多組？`,
        interview: `The quotient and the remainder are different kinds of number. The number of full groups is ${q}, not ${wrong}.`,
        interview_zh: `商同餘數係兩種唔同嘅數。滿組有 ${q} 組，唔係 ${wrong}。`,
        ...withSteps(q, countSpec("groups", "組", { also: ["group"] }), [`${total} = ${d} × ${q} + ${r}`], [`${total} 等於 ${d} 乘 ${q} 加 ${r}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const { q, d, total } = exactDiv(u, "check", maxQ, maxD);
      const guess = q + 1;
      return {
        q: `${who} divides ${total} ${spec.displayEn} by ${d} and guesses ${guess}. What is the correct quotient?`,
        q_zh: `${whoZh}將 ${total} ${spec.displayZh}除以 ${d}，估係 ${guess}。正確嘅商係幾多？`,
        interview: `${d} × ${q} = ${total}, so the quotient is ${q}, not ${guess}.`,
        interview_zh: `${d} 乘 ${q} 等於 ${total}，所以商係 ${q}，唔係 ${guess}。`,
        ...plain(q, [`${total} ÷ ${d} = ${q}`], [`${total} 除以 ${d} 等於 ${q}`]),
      };
    },
  ];
}

export function muldivStories(unit) {
  if (mulRange(unit)) return mulStories(unit);
  if (divRange(unit)) return divStories(unit);
  throw new Error(unit.id);
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function factorCount(n) {
  let c = 0;
  for (let i = 1; i <= n; i++) if (n % i === 0) c += 1;
  return c;
}

function factorsOf(n) {
  const out = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
  return out;
}

export function factorStories(unit) {
  const hcfUnit = unit.id === "P4-04";
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  const factorSpec = countSpec("factors", "個因數", { also: ["factor"], zh: ["因數"] });
  const cm = catalogueSpec("cm");
  const stories = [];
  if (hcfUnit) {
    stories.push(
      (u, i) => {
        const a = pick(u, "h1", 12, 48);
        const b = pick(u, "h2", 8, 36);
        const value = hcf(a, b);
        return {
          q: `What is the H.C.F. of ${a} and ${b}? Do not multiply the two numbers.`,
          q_zh: `${a} 同 ${b} 嘅最大公因數係幾多？唔好將兩個數相乘。`,
          interview: `The greatest shared factor is ${value}. The product ${a * b} is not the H.C.F.`,
          interview_zh: `最大嘅公因數係 ${value}。積 ${a * b} 唔係最大公因數。`,
          ...plain(value, [`H.C.F. = ${value}`], [`最大公因數係 ${value}`]),
        };
      },
      (u, i) => {
        const a = pick(u, "l1", 4, 12);
        const b = pick(u, "l2", 6, 15);
        const value = lcm(a, b);
        return {
          q: `What is the L.C.M. of ${a} and ${b}? If they share a factor, do not stop at the product.`,
          q_zh: `${a} 同 ${b} 嘅最小公倍數係幾多？如果有公因數，唔好停喺兩個數嘅積。`,
          interview: `The least common multiple is ${value}. The product is ${a * b}${value === a * b ? ", which matches only because the numbers share no factor other than 1" : `, which is larger than ${value}`}.`,
          interview_zh: `最小公倍數係 ${value}。兩個數嘅積係 ${a * b}。`,
          ...plain(value, [`L.C.M. = ${value}`], [`最小公倍數係 ${value}`]),
        };
      },
      (u, i) => {
        const a = pick(u, "ribA", 3, 8) * 6;
        const b = pick(u, "ribB", 2, 6) * 6;
        const piece = hcf(a, b);
        return {
          q: `Two ribbons are ${a} cm and ${b} cm. They are cut into the longest equal pieces that use both ribbons completely. How long is each piece?`,
          q_zh: `兩條絲帶長 ${a} 厘米同 ${b} 厘米。要剪成最長嘅一樣長小段，而且兩條都用晒。每段幾長？`,
          interview: `The longest equal length is the H.C.F. of ${a} and ${b}, which is ${piece} cm.`,
          interview_zh: `最長嘅相同長度係 ${a} 同 ${b} 嘅最大公因數，即係 ${piece} 厘米。`,
          ...withSteps(piece, cm, [`H.C.F. of ${a} and ${b} = ${piece}`], [`${a} 同 ${b} 嘅最大公因數係 ${piece}`]),
        };
      },
      (u, i) => {
        const a = pick(u, "bellA", 2, 6);
        const b = pick(u, "bellB", a + 1, 9);
        const first = lcm(a, b);
        const minSpec = catalogueSpec("min");
        return {
          q: `One bell rings every ${a} minutes and another every ${b} minutes. They ring together now. After how many minutes do they next ring together?`,
          q_zh: `一個鐘每 ${a} 分鐘響一次，另一個每 ${b} 分鐘響一次。而家一齊響。幾多分鐘後再一齊響？`,
          interview: `The next shared time is the L.C.M. of ${a} and ${b}, which is ${first} minutes.`,
          interview_zh: `下一次一齊響係 ${a} 同 ${b} 嘅最小公倍數，即係 ${first} 分鐘。`,
          ...withSteps(first, minSpec, [`L.C.M. of ${a} and ${b} = ${first}`], [`${a} 同 ${b} 嘅最小公倍數係 ${first}`]),
        };
      },
    );
  }
  stories.push(
    (u, i) => {
      let n = pick(u, "primeN", 10, 40);
      const wantPrime = pick(u, "wantp", 0, 1) === 1;
      let guard = 0;
      while (isPrime(n) !== wantPrime && guard < 20) {
        n += 1;
        guard += 1;
      }
      return {
        q: `Is ${n} a prime number? 1 is not prime. Answer yes or no.`,
        q_zh: `${n} 係唔係質數？1 唔係質數。答係或者唔係。`,
        interview: wantPrime
          ? `${n} has exactly two different factors, 1 and itself, so it is prime.`
          : `${n} is ${n === 1 ? "1, which has only one factor" : "divisible by a number other than 1 and itself"}, so it is not prime.`,
        interview_zh: wantPrime
          ? `${n} 剛好有兩個不同因數，1 同佢自己，所以係質數。`
          : `${n} 唔係質數。`,
        ...yesno(isPrime(n), [`${n}: ${isPrime(n) ? "prime" : "not prime"}`], [`${n}${isPrime(n) ? "係質數" : "唔係質數"}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "fc", 12, 36);
      const count = factorCount(n);
      return {
        q: `How many different factors does ${n} have? Count 1 and ${n} as well.`,
        q_zh: `${n} 有幾多個不同嘅因數？1 同 ${n} 都要計。`,
        interview: `The factors are ${factorsOf(n).join(", ")}. There are ${count} factors.`,
        interview_zh: `因數係 ${factorsOf(n).join("、")}。一共 ${count} 個。`,
        ...withSteps(count, factorSpec, [factorsOf(n).join(", ")], [factorsOf(n).join("、")]),
      };
    },
    (u, i) => {
      const base = pick(u, "multb", 3, 9);
      const k = pick(u, "multk", 4, 9);
      const value = base * k;
      const decoy = base * (k - 1);
      return {
        q: `What is the ${k}th multiple of ${base}? The ${k - 1}th multiple, ${decoy}, is the one just before it.`,
        q_zh: `${base} 嘅第 ${k} 個倍數係幾多？第 ${k - 1} 個倍數係 ${decoy}，即係前一個。`,
        interview: `The ${k}th multiple is ${base} × ${k} = ${value}.`,
        interview_zh: `第 ${k} 個倍數係 ${base} 乘 ${k}，等於 ${value}。`,
        ...plain(value, [`${base} × ${k} = ${value}`], [`${base} 乘 ${k} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "comp", 8, 30);
      const value = !isPrime(n) && n !== 1;
      return {
        q: `Is ${n} a composite number? Answer yes or no.`,
        q_zh: `${n} 係唔係合成數？答係或者唔係。`,
        interview: value
          ? `${n} has a factor other than 1 and itself, so it is composite.`
          : `${n} is not composite.`,
        interview_zh: value ? `${n} 有 1 同自己以外嘅因數，所以係合成數。` : `${n} 唔係合成數。`,
        ...yesno(value, [`${n}: ${value ? "composite" : "not composite"}`], [`${n}${value ? "係合成數" : "唔係合成數"}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const per = pick(u, "bagf", 4, 9);
      const bags = pick(u, "bagc", 3, 8);
      const total = per * bags;
      return {
        q: `${who} puts ${spec.displayEn} into bags of ${per}. After ${bags} bags, the ${spec.displayEn} are used up. How many ${spec.displayEn} were there?`,
        q_zh: `${whoZh}每袋裝 ${per} ${spec.displayZh}，裝完 ${bags} 袋就用晒。原本有幾多${spec.displayZh}？`,
        interview: `A multiple of ${per} that is exactly ${bags} groups is ${per} × ${bags} = ${total} ${spec.displayEn}.`,
        interview_zh: `${per} 嘅倍數，剛好 ${bags} 組，係 ${per} 乘 ${bags} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${per} × ${bags} = ${total}`], [`${per} 乘 ${bags} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "notf", 20, 40);
      let f = pick(u, "testf", 2, 9);
      if (n % f === 0) f = f === 9 ? 8 : f + (n % (f + 1) === 0 ? 2 : 1);
      const yes = n % f === 0;
      return {
        q: `Is ${f} a factor of ${n}? Answer yes or no.`,
        q_zh: `${f} 係唔係 ${n} 嘅因數？答係或者唔係。`,
        interview: yes ? `${n} ÷ ${f} = ${n / f}, so yes.` : `${n} ÷ ${f} is not a whole number, so no.`,
        interview_zh: yes ? `${n} 除以 ${f} 等於 ${n / f}，所以係。` : `${n} 除以 ${f} 唔係整數，所以唔係。`,
        ...yesno(yes, [`${n} ÷ ${f}`], [`${n} 除以 ${f}`]),
      };
    },
    (u, i) => {
      const start = pick(u, "mstart", 2, 6);
      const step = pick(u, "mstep", 3, 8);
      const which = pick(u, "mwhich", 4, 7);
      const value = start + (which - 1) * step;
      return {
        q: `A list of multiples begins ${start}, ${start + step}, ${start + 2 * step}, and so on. What is the ${which}th number in this list?`,
        q_zh: `一列倍數由 ${start}、${start + step}、${start + 2 * step} 開始。第 ${which} 個數係幾多？`,
        interview: `The first term is ${start} and each step adds ${step}. The ${which}th term is ${start} + ${which - 1} × ${step} = ${value}.`,
        interview_zh: `首項係 ${start}，每次加 ${step}。第 ${which} 個係 ${start} 加 ${which - 1} 乘 ${step}，等於 ${value}。`,
        ...plain(value, [`${start} + ${which - 1} × ${step} = ${value}`], [`${start} 加 ${which - 1} 乘 ${step} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const group = pick(u, "bothg", 3, 8);
      const a = group * pick(u, "botha", 2, 5);
      const b = group * pick(u, "bothb", 2, 5);
      if (!hcfUnit) {
        const shared = factorsOf(a).filter((f) => b % f === 0).length;
        return {
          q: `${a} and ${b} are the sizes of two piles of ${spec.displayEn}. How many common factors do ${a} and ${b} have?`,
          q_zh: `兩堆${spec.displayZh}分別有 ${a} 同 ${b}。${a} 同 ${b} 有幾多個公因數？`,
          interview: `List the factors of each number and count the ones that appear in both lists. There are ${shared} common factors.`,
          interview_zh: `列出兩個數嘅因數，再數兩邊都有嘅。有 ${shared} 個公因數。`,
          ...withSteps(shared, factorSpec, [`common factors: ${shared}`], [`公因數有 ${shared} 個`]),
        };
      }
      return {
        q: `${a} ${spec.displayEn} and ${b} ${spec.displayEn} are two piles. What is the greatest number of ${spec.displayEn} that can be in each equal group if both piles are grouped with none left over?`,
        q_zh: `一堆有 ${a} ${spec.displayZh}，另一堆有 ${b} ${spec.displayZh}。兩堆都要分到冇剩，每組最多可以有幾多${spec.displayZh}？`,
        interview: hcfUnit
          ? `That greatest group size is the H.C.F. of ${a} and ${b}, which is ${hcf(a, b)} ${spec.displayEn}.`
          : `The greatest common group size is ${hcf(a, b)} ${spec.displayEn}.`,
        interview_zh: `最大嘅相同組數係 ${hcf(a, b)} ${spec.displayZh}。`,
        ...withSteps(hcf(a, b), spec, [`greatest common group = ${hcf(a, b)}`], [`最大相同組係 ${hcf(a, b)}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "sumf", 12, 28);
      const list = factorsOf(n);
      const total = list.reduce((s, x) => s + x, 0);
      return {
        q: `Add all the factors of ${n}, including 1 and ${n}. A friend added only the factor ${list[1]}. What is the sum of every factor?`,
        q_zh: `將 ${n} 所有因數相加，包括 1 同 ${n}。朋友只加咗因數 ${list[1]}。所有因數嘅和係幾多？`,
        interview: `The factors are ${list.join(", ")}. Their sum is ${total}.`,
        interview_zh: `因數係 ${list.join("、")}。和係 ${total}。`,
        ...plain(total, [list.join(" + ") + ` = ${total}`], [list.join(" 加 ") + ` 等於 ${total}`]),
      };
    },
    (u, i) => {
      const a = pick(u, "cm1", 2, 9);
      const b = pick(u, "cm2", 2, 9);
      const value = lcm(a, b);
      const product = a * b;
      if (!hcfUnit) {
        const k = pick(u, "multhere", 5, 9);
        let decoy = b * (k - 1);
        if (decoy % a === 0) decoy += 1;
        return {
          q: `Which of ${a * k} and ${decoy} is a multiple of ${a}? Write that multiple.`,
          q_zh: `${a * k} 同 ${decoy} 邊個係 ${a} 嘅倍數？寫出嗰個倍數。`,
          interview: `${a * k} = ${a} × ${k}, so it is a multiple of ${a}. ${b * (k - 1)} is only a decoy unless it happens to match.`,
          interview_zh: `${a * k} 等於 ${a} 乘 ${k}，所以係 ${a} 嘅倍數。`,
          ...plain(a * k, [`${a} × ${k} = ${a * k}`], [`${a} 乘 ${k} 等於 ${a * k}`]),
        };
      }
      return {
        q: `What is the least common multiple of ${a} and ${b}? The product ${product} is shown beside the question and may be too large.`,
        q_zh: `${a} 同 ${b} 嘅最小公倍數係幾多？旁邊寫住積 ${product}，可能太大。`,
        interview: `The least common multiple is ${value}.`,
        interview_zh: `最小公倍數係 ${value}。`,
        ...plain(value, [`L.C.M. = ${value}`], [`最小公倍數係 ${value}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "oddprime", 11, 31);
      const nearest = isPrime(n) ? n : (isPrime(n - 1) ? n - 1 : n + (isPrime(n + 1) ? 1 : 2));
      let value = n;
      while (!isPrime(value)) value += 1;
      return {
        q: `What is the smallest prime number that is not smaller than ${n}?`,
        q_zh: `唔細過 ${n} 嘅最小質數係幾多？`,
        interview: `${value} is prime, and no prime sits between ${n} and ${value}.`,
        interview_zh: `${value} 係質數，${n} 同 ${value} 之間冇更細嘅質數。`,
        ...plain(value, [`${value} is prime`], [`${value} 係質數`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const width = pick(u, "rectw", 3, 9);
      const height = pick(u, "recth", 2, 8);
      const ways = factorCount(width * height);
      return {
        q: `A rectangle is built from ${width * height} ${spec.displayEn}. How many different factors does ${width * height} have? Each factor could be the number of rows.`,
        q_zh: `用 ${width * height} ${spec.displayZh}砌一個長方形。${width * height} 有幾多個不同因數？每個因數都可以係行數。`,
        interview: `The factors of ${width * height} are ${factorsOf(width * height).join(", ")}. There are ${ways} of them. One possible rectangle is ${width} by ${height}.`,
        interview_zh: `${width * height} 嘅因數係 ${factorsOf(width * height).join("、")}，有 ${ways} 個。其中一種係 ${width} 乘 ${height}。`,
        ...withSteps(ways, factorSpec, [factorsOf(width * height).join(", ")], [factorsOf(width * height).join("、")]),
      };
    },
    (u, i) => {
      const a = pick(u, "shareA", 2, 8);
      const b = pick(u, "shareB", 2, 8);
      const value = hcf(a * 6, b * 6);
      if (!hcfUnit) {
        const candidate = pick(u, "cand", 2, 9);
        const yes = (a * 6) % candidate === 0;
        return {
          q: `Does ${candidate} divide ${a * 6} exactly? The other class has ${b * 6} pupils, and that size is not the question. Answer yes or no.`,
          q_zh: `${candidate} 可唔可以整除 ${a * 6}？另一班有 ${b * 6} 人，嗰個人數唔係題目。答係或者唔係。`,
          interview: yes ? `${a * 6} ÷ ${candidate} = ${(a * 6) / candidate}, so yes.` : `${a * 6} is not a multiple of ${candidate}, so no.`,
          interview_zh: yes ? `${a * 6} 除以 ${candidate} 等於 ${(a * 6) / candidate}，所以係。` : `${a * 6} 唔係 ${candidate} 嘅倍數，所以唔係。`,
          ...yesno(yes, [`${a * 6} ÷ ${candidate}`], [`${a * 6} 除以 ${candidate}`]),
        };
      }
      return {
        q: `${a * 6} and ${b * 6} are two class sizes. What is the greatest number that divides both sizes exactly?`,
        q_zh: `${a * 6} 同 ${b * 6} 係兩個班嘅人數。邊個最大嘅數可以同時整除兩個人數？`,
        interview: `That number is the H.C.F., ${value}.`,
        interview_zh: `呢個數係最大公因數 ${value}。`,
        ...plain(value, [`H.C.F. = ${value}`], [`最大公因數係 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const step = pick(u, "stepm", 4, 9);
      const from = step * pick(u, "fromm", 2, 4);
      const to = from + step * pick(u, "spanm", 2, 4);
      const count = (to - from) / step + 1;
      return {
        q: `How many multiples of ${step} are there from ${from} to ${to} inclusive?`,
        q_zh: `由 ${from} 到 ${to}，連兩端在內，有幾多個 ${step} 嘅倍數？`,
        interview: `Both ends are multiples, so I add 1 after dividing the gap. (${to} − ${from}) ÷ ${step} + 1 = ${count}.`,
        interview_zh: `兩端都係倍數，所以相差除完之後要加 1。(${to} 減 ${from}) 除以 ${step} 再加 1 等於 ${count}。`,
        ...withSteps(count, countSpec("multiples", "個倍數", { also: ["multiple"], zh: ["倍數"] }), [`(${to} − ${from}) ÷ ${step} + 1 = ${count}`], [`(${to} 減 ${from}) 除以 ${step} 加 1 等於 ${count}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "pairf", 16, 36);
      const list = factorsOf(n);
      const target = list[Math.min(2, list.length - 1)];
      return {
        q: `${n} has the factor ${target}. What is the other factor that pairs with ${target} so the product is ${n}?`,
        q_zh: `${n} 有因數 ${target}。同 ${target} 配對、乘積等於 ${n} 嘅另一個因數係幾多？`,
        interview: `The paired factor is ${n} ÷ ${target} = ${n / target}.`,
        interview_zh: `配對嘅因數係 ${n} 除以 ${target}，等於 ${n / target}。`,
        ...plain(n / target, [`${n} ÷ ${target} = ${n / target}`], [`${n} 除以 ${target} 等於 ${n / target}`]),
      };
    },
    (u, i) => {
      const a = pick(u, "meetA", 3, 6);
      const b = pick(u, "meetB", 4, 8);
      const value = lcm(a, b);
      const spec = countSpec("days", "日", { also: ["day"] });
      if (!hcfUnit) {
        const day = a * pick(u, "whichday", 2, 6);
        return {
          q: `Pak visits every ${a} days, starting today as day 0. Is day ${day} a visit day? The other friend visits every ${b} days, which is not asked. Answer yes or no.`,
          q_zh: `柏柏每 ${a} 日來一次，今日係第 0 日。第 ${day} 日佢會唔會來？另一個朋友每 ${b} 日來一次，題目冇問。答係或者唔係。`,
          interview: `${day} ÷ ${a} = ${day / a}, so yes, day ${day} is one of Pak's visit days.`,
          interview_zh: `${day} 除以 ${a} 等於 ${day / a}，所以第 ${day} 日係柏柏嘅到訪日。`,
          ...yesno(true, [`${day} is a multiple of ${a}`], [`${day} 係 ${a} 嘅倍數`]),
        };
      }
      return {
        q: `Pak visits every ${a} days and Wing visits every ${b} days. They both visit today. After how many days do they next visit on the same day?`,
        q_zh: `柏柏每 ${a} 日來一次，穎穎每 ${b} 日來一次。今日兩個人都來。幾多日後再同一日來？`,
        interview: `The next shared day is the L.C.M. of ${a} and ${b}, which is ${value} days.`,
        interview_zh: `下一次同一日係 ${a} 同 ${b} 嘅最小公倍數，即係 ${value} 日。`,
        ...withSteps(value, spec, [`L.C.M. = ${value}`], [`最小公倍數係 ${value}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "onef", 2, 30);
      return {
        q: `How many factors does 1 have? Use that fact when you decide whether ${n} is prime, but answer only the number of factors of 1.`,
        q_zh: `1 有幾多個因數？判斷 ${n} 係唔係質數時會用到，但答案只寫 1 嘅因數個數。`,
        interview: `1 has only one factor, itself. A prime must have two different factors, so 1 is not prime. ${n} is only a decoy in this question.`,
        interview_zh: `1 只有一個因數，就係佢自己。質數要有兩個不同因數，所以 1 唔係質數。${n} 只係干擾。`,
        ...withSteps(1, factorSpec, ["1 has 1 factor"], ["1 有 1 個因數"]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const each = pick(u, "piece", 3, 8);
      const pieces = pick(u, "pieces", 4, 9);
      const length = each * pieces;
      return {
        q: `A strip of ${spec.displayEn} is cut into ${pieces} equal pieces of ${each} cm, with nothing left over. How long was the strip?`,
        q_zh: `一條${spec.displayZh}剪成 ${pieces} 段一樣長，每段 ${each} 厘米，冇剩。原本條帶幾長？`,
        interview: `${pieces} × ${each} = ${length} cm.`,
        interview_zh: `${pieces} 乘 ${each} 等於 ${length} 厘米。`,
        ...withSteps(length, cm, [`${pieces} × ${each} = ${length}`], [`${pieces} 乘 ${each} 等於 ${length}`]),
      };
    },
    (u, i) => {
      const a = pick(u, "threeA", 2, 6);
      const b = pick(u, "threeB", 3, 7);
      const c = pick(u, "threeC", 2, 5);
      const ab = lcm(a, b);
      const value = lcm(ab, c);
      if (!hcfUnit) {
        const n = a * b;
        const count = factorCount(n);
        return {
          q: `The product ${a} × ${b} is ${n}. The number ${c} is written in the margin and is not part of the product. How many factors does ${n} have?`,
          q_zh: `${a} 乘 ${b} 等於 ${n}。頁邊寫住 ${c}，唔係個積嘅一部分。${n} 有幾多個因數？`,
          interview: `Ignore ${c}. The factors of ${n} are ${factorsOf(n).join(", ")}, so there are ${count}.`,
          interview_zh: `唔理 ${c}。${n} 嘅因數係 ${factorsOf(n).join("、")}，有 ${count} 個。`,
          ...withSteps(count, factorSpec, [factorsOf(n).join(", ")], [factorsOf(n).join("、")]),
        };
      }
      return {
        q: `What is the least common multiple of ${a}, ${b} and ${c}? Find a common multiple of the first pair before bringing in the third number.`,
        q_zh: `${a}、${b} 同 ${c} 嘅最小公倍數係幾多？先搵前兩個嘅公倍數，再加入第三個數。`,
        interview: `L.C.M. of ${a} and ${b} is ${ab}. L.C.M. of ${ab} and ${c} is ${value}.`,
        interview_zh: `${a} 同 ${b} 嘅最小公倍數係 ${ab}。再同 ${c} 求最小公倍數，係 ${value}。`,
        ...plain(value, [`L.C.M. = ${value}`], [`最小公倍數係 ${value}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "proper", 18, 36);
      const list = factorsOf(n).filter((f) => f !== n);
      const count = list.length;
      return {
        q: `How many factors of ${n} are smaller than ${n} itself?`,
        q_zh: `${n} 有幾多個因數係細過 ${n} 自己？`,
        interview: `All factors except ${n} are ${list.join(", ")}. There are ${count} of them.`,
        interview_zh: `除 ${n} 以外嘅因數係 ${list.join("、")}，有 ${count} 個。`,
        ...withSteps(count, factorSpec, [list.join(", ")], [list.join("、")]),
      };
    },
    (u, i) => {
      const base = pick(u, "between", 4, 9);
      const low = base * 3;
      const high = base * 6;
      const count = 6 - 3 + 1;
      return {
        q: `How many multiples of ${base} lie from ${low} to ${high}, including both ends? The number ${base * 2} is before the range and is not counted.`,
        q_zh: `由 ${low} 到 ${high}，連兩端，有幾多個 ${base} 嘅倍數？${base * 2} 喺範圍之前，唔計。`,
        interview: `The multiples are ${base} × 3 up to ${base} × 6. That is ${count} multiples.`,
        interview_zh: `倍數由 ${base} 乘 3 到 ${base} 乘 6，有 ${count} 個。`,
        ...withSteps(count, countSpec("multiples", "個倍數", { also: ["multiple"], zh: ["倍數"] }), [`6 − 3 + 1 = ${count}`], [`6 減 3 加 1 等於 ${count}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = pick(u, "lastA", 6, 12);
      const b = pick(u, "lastB", 4, 10);
      const value = hcf(a, b);
      if (!hcfUnit) {
        const list = factorsOf(a);
        const small = list[1] || 1;
        return {
          q: `${who} lists the factors of ${a}. ${b} is the number of pencils in a cup and is not a factor to test. What is the smallest factor of ${a} that is greater than 1?`,
          q_zh: `${whoZh}列出 ${a} 嘅因數。杯入面有 ${b} 枝筆，唔使試呢個數。${a} 大過 1 嘅最小因數係幾多？`,
          interview: `The factors start 1, ${small}, ... The smallest factor greater than 1 is ${small}.`,
          interview_zh: `因數由 1、${small} 開始。大過 1 嘅最小因數係 ${small}。`,
          ...plain(small, [`${small}`], [`${small}`]),
        };
      }
      return {
        q: `${who} splits ${a} ${spec.displayEn} and ${b} ${spec.displayEn} into the greatest equal groups with none left in either pile. How many ${spec.displayEn} are in one group?`,
        q_zh: `${whoZh}將 ${a} ${spec.displayZh}同 ${b} ${spec.displayZh}分成最大嘅相同組，兩堆都冇剩。每組有幾多${spec.displayZh}？`,
        interview: `The group size is the H.C.F. of ${a} and ${b}, which is ${value} ${spec.displayEn}.`,
        interview_zh: `每組數量係 ${a} 同 ${b} 嘅最大公因數，即係 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`H.C.F. = ${value}`], [`最大公因數係 ${value}`]),
      };
    },
  );
  return stories;
}
