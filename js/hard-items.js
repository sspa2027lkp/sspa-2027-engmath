/**
 * Extra original practice: twisty word problems inside each unit.
 * Answers are computed here. A unit is required whenever the question names one.
 */

import {
  divCeil,
  hcf,
  lcm,
  needsBorrow,
  needsCarry,
  roundOff,
  triangleArea,
  trapArea,
} from "./maths.js";
import { mark } from "./mark.js";
import { catalogueSpec, countSpec, presentQuantity, shownUnit } from "./answer-units.js";
import { factorStories, muldivStories } from "./hard-rest.js";
import { fracStories, mixedStories } from "./hard-number3.js";
import { decStories, pctStories } from "./hard-late.js";
import {
  algStories,
  areaStories,
  circleStories,
  dataStories,
  dirStories,
  lenStories,
  lineStories,
  moneyStories,
  shape2dStories,
  shape3dStories,
  symStories,
  timeStories,
  volStories,
  wtStories,
} from "./hard-world.js";

export function extraQuota(grade) {
  if (grade <= 1) return 16;
  if (grade === 2) return 18;
  return 22;
}

const CAST = [
  ["Mei", "美美"], ["Pak", "柏柏"], ["Wing", "穎穎"], ["Nok", "諾諾"],
  ["Sze", "思思"], ["Kit", "傑傑"], ["Yuet", "月月"], ["Bo", "寶寶"],
  ["Lam", "霖霖"], ["On", "安安"], ["Chi", "芝芝"], ["Man", "文文"],
];

const GOODS = [
  ["badges", "個徽章"],
  ["shells", "個貝殼"],
  ["stamps", "個郵票"],
  ["seedlings", "棵苗"],
  ["cranes", "隻紙鶴"],
  ["tickets", "張票"],
  ["tiles", "塊磚"],
  ["bottles", "枝水"],
  ["ribbons", "條絲帶"],
  ["bookmarks", "張書籤"],
  ["cards", "張卡"],
  ["buns", "個包"],
];

export function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function pick(unit, key, lo, hi) {
  if (hi < lo) throw new Error(`${unit.id} ${key} has an empty range ${lo}..${hi}`);
  return lo + (hash(`${unit.id}:${key}`) % (hi - lo + 1));
}

export function person(unit, i) {
  const [who, whoZh] = CAST[(hash(`${unit.id}:who`) + i) % CAST.length];
  return { who, whoZh };
}

export function goods(unit, i) {
  const [en, zh] = GOODS[(hash(`${unit.id}:good`) + i) % GOODS.length];
  return countSpec(en, zh);
}

function slotId(unit, index) {
  return `${unit.id}-W${String(index + 1).padStart(2, "0")}`;
}

export function plain(value, steps, stepsZh) {
  const answer = String(value);
  return {
    answer,
    answer_zh: answer,
    expect: { type: "number", value },
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answer}。`,
    solution: steps,
    solution_zh: stepsZh,
  };
}

export function word(answer, answerZh, accept, steps, stepsZh) {
  return {
    answer,
    answer_zh: answerZh,
    expect: { type: "text", accept },
    statement: `The answer is ${answer}.`,
    statement_zh: `答案係 ${answerZh}。`,
    solution: steps || [answer],
    solution_zh: stepsZh || [answerZh],
  };
}

export function withSteps(value, spec, steps, stepsZh) {
  const shown = presentQuantity(value, spec);
  const solution = steps.slice();
  const solutionZh = stepsZh.slice();
  const probe = shown.expect;
  if (spec.displayEn && !mark(probe, solution[solution.length - 1]).ok) {
    solution[solution.length - 1] = `${solution[solution.length - 1]} ${shownUnit(value, spec.displayEn)}`.trim();
  }
  if (spec.displayZh && solutionZh.length && !mark(probe, solutionZh[solutionZh.length - 1]).ok) {
    solutionZh[solutionZh.length - 1] = `${solutionZh[solutionZh.length - 1]} ${spec.displayZh}`.trim();
  }
  return { ...shown, solution, solution_zh: solutionZh };
}

function vet(unit, item, seen) {
  const blob = `${item.q} ${item.q_zh}`;
  if (unit.grade < 6 && /%|百分|π|圓周率|22\/7/.test(blob)) {
    throw new Error(`${item.id} leaves the syllabus`);
  }
  if (unit.grade === 1 && /找贖|\bchange\b/i.test(blob)) throw new Error(`${item.id} uses change in P.1`);
  if (/周長|trapezoid|\bGCF\b|最大公約數|平面展開圖|折扣|利息|\bdiscount\b|\binterest\b/i.test(blob)) {
    throw new Error(`${item.id} uses a banned term`);
  }
  if (!item.statement || !item.statement_zh || !item.solution?.length || !item.solution_zh?.length) {
    throw new Error(`${item.id} is missing the answer statement or working`);
  }
  if (!mark(item.expect, item.answer).ok) throw new Error(`${item.id} English answer is not accepted: ${item.answer}`);
  if (!mark(item.expect, item.answer_zh).ok) throw new Error(`${item.id} Chinese answer is not accepted: ${item.answer_zh}`);
  if (item.expect.unit || item.expect.units || item.expect.type === "money") {
    const bare = item.expect.type === "sequence"
      ? item.expect.numbers.join(" ")
      : item.expect.value != null ? String(item.expect.value) : "";
    if (bare && mark(item.expect, bare).ok) throw new Error(`${item.id} accepts a bare number`);
  }
  const skeleton = item.q.replace(/\d+(?:\.\d+)?/g, "#").replace(/\s+/g, " ");
  if (seen.has(skeleton)) throw new Error(`${item.id} repeats a stem`);
  seen.add(skeleton);
}

function finish(unit, index, partial, seen) {
  const item = {
    id: slotId(unit, index),
    unitId: unit.id,
    grade: unit.grade,
    tier: 3,
    complexity: 3,
    cpa: "abstract",
    source: "original",
    diagramId: null,
    params: null,
    ...partial,
  };
  vet(unit, item, seen);
  return item;
}

export function take(unit, builders) {
  const need = extraQuota(unit.grade);
  const seen = new Set();
  const made = [];
  for (const build of builders) {
    if (made.length >= need) break;
    const partial = build(unit, made.length);
    if (!partial) continue;
    made.push(finish(unit, made.length, partial, seen));
  }
  if (made.length < need) throw new Error(`${unit.id} ${unit.family} made ${made.length}/${need}`);
  return made;
}

function addsubProfile(unit) {
  if (unit.id === "P1-02") return { cap: 20, digits: 1, sub: true, borrow: true, change: false };
  if (unit.id === "P1-04") return { cap: 99, digits: 2, sub: true, borrow: false, change: false };
  if (unit.id === "P2-02") return { cap: 999, digits: 3, sub: false, borrow: false, change: false };
  if (unit.id === "P2-05") return { cap: 999, digits: 3, sub: true, borrow: true, change: true };
  throw new Error(unit.id);
}

function plus(unit, key, profile) {
  if (profile.cap <= 20) {
    const a = pick(unit, `${key}a`, 2, 12);
    const b = pick(unit, `${key}b`, 1, profile.cap - a);
    return [a, b, a + b];
  }
  for (let k = 0; k < 40; k++) {
    const digits = profile.digits;
    let a = 0;
    let b = 0;
    let place = 1;
    for (let i = 0; i < digits; i++) {
      const ad = pick(unit, `${key}${k}a${i}`, i === digits - 1 ? 1 : 0, i === 0 && profile.cap < 100 ? 9 : 9);
      const bd = pick(unit, `${key}${k}b${i}`, i === digits - 1 ? 1 : 0, 9);
      a += ad * place;
      b += bd * place;
      place *= 10;
    }
    const sum = a + b;
    if (sum <= profile.cap && sum < 10000) return [a, b, sum];
  }
  throw new Error(`plus ${unit.id} ${key}`);
}

function minus(unit, key, profile) {
  if (!profile.sub) return null;
  if (profile.cap <= 20) {
    const a = pick(unit, `${key}a`, 8, 20);
    const b = pick(unit, `${key}b`, 1, a - 1);
    return [a, b, a - b];
  }
  for (let k = 0; k < 50; k++) {
    const digits = profile.digits;
    let a = 0;
    let b = 0;
    let place = 1;
    for (let i = 0; i < digits; i++) {
      const bd = pick(unit, `${key}${k}b${i}`, 0, profile.borrow ? 9 : 8);
      const ad = pick(unit, `${key}${k}a${i}`, profile.borrow ? (i === digits - 1 ? 1 : 0) : Math.max(bd, i === digits - 1 ? 1 : 0), 9);
      a += ad * place;
      b += bd * place;
      place *= 10;
    }
    if (b < 1 || a <= b || a > profile.cap) continue;
    if (!profile.borrow && needsBorrow(a, b)) continue;
    if (profile.borrow && unit.id === "P2-05" && k < 8 && !needsBorrow(a, b)) continue;
    return [a, b, a - b];
  }
  throw new Error(`minus ${unit.id} ${key}`);
}

function addsubStories(unit) {
  const profile = addsubProfile(unit);
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  return [
    (u, i) => {
      const [a, b, sum] = plus(u, "total", profile);
      const spec = g(i);
      const { who, whoZh } = p(i);
      const carry = needsCarry(a, b);
      return {
        q: `${who} keeps ${a} ${spec.displayEn} on the shelf and ${b} more in a tin. How many ${spec.displayEn} are there altogether?`,
        q_zh: `${whoZh}架上有 ${a} ${spec.displayZh}，罐入面仲有 ${b} ${spec.displayZh}。一共有幾多${spec.displayZh}？`,
        interview: `Altogether means add. ${a} + ${b} = ${sum}. ${carry ? "One column makes 10 or more, so there is regrouping." : "No column needs regrouping."} The answer is ${sum} ${spec.displayEn}.`,
        interview_zh: `一共就係加。${a} 加 ${b} 等於 ${sum}。${carry ? "有一位滿十，要進位。" : "唔使進位。"}答案係 ${sum} ${spec.displayZh}。`,
        ...withSteps(sum, spec, [`${a} + ${b} = ${sum}`], [`${a} 加 ${b} 等於 ${sum}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const sub = minus(u, "left", profile);
      if (!sub) {
        const [a, b, sum] = plus(u, "second", profile);
        return {
          q: `${who} had ${a} ${spec.displayEn}. A friend brings another ${b}. How many ${spec.displayEn} are there after the friend arrives?`,
          q_zh: `${whoZh}原本有 ${a} ${spec.displayZh}。朋友再帶 ${b} ${spec.displayZh}嚟。朋友到咗之後一共有幾多${spec.displayZh}？`,
          interview: `The friend adds more, so I add. ${a} + ${b} = ${sum} ${spec.displayEn}.`,
          interview_zh: `朋友帶多啲嚟，所以加。${a} 加 ${b} 等於 ${sum} ${spec.displayZh}。`,
          ...withSteps(sum, spec, [`${a} + ${b} = ${sum}`], [`${a} 加 ${b} 等於 ${sum}`]),
        };
      }
      const [a, b, left] = sub;
      return {
        q: `${who} has ${a} ${spec.displayEn} and uses ${b} of them for a display. How many ${spec.displayEn} are left?`,
        q_zh: `${whoZh}有 ${a} ${spec.displayZh}，佈置用咗 ${b} ${spec.displayZh}。仲剩幾多${spec.displayZh}？`,
        interview: `Left means subtract. ${a} − ${b} = ${left}. ${profile.borrow && needsBorrow(a, b) ? "A column needs regrouping." : "No column needs regrouping."} The answer is ${left} ${spec.displayEn}.`,
        interview_zh: `剩下就係減。${a} 減 ${b} 等於 ${left}。${profile.borrow && needsBorrow(a, b) ? "有一位要退位。" : "唔使退位。"}答案係 ${left} ${spec.displayZh}。`,
        ...withSteps(left, spec, [`${a} − ${b} = ${left}`], [`${a} 減 ${b} 等於 ${left}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [start, got, end] = plus(u, "miss", profile);
      return {
        q: `${who} had some ${spec.displayEn}, then got ${got} more, and ended with ${end}. How many ${spec.displayEn} were there at the start?`,
        q_zh: `${whoZh}原本有啲${spec.displayZh}，再得到 ${got} ${spec.displayZh}，最後有 ${end} ${spec.displayZh}。一開始有幾多${spec.displayZh}？`,
        interview: `I undo the addition. ${end} − ${got} = ${start}. The start was ${start} ${spec.displayEn}.`,
        interview_zh: `我用逆算。${end} 減 ${got} 等於 ${start}。一開始有 ${start} ${spec.displayZh}。`,
        ...withSteps(start, spec, [`${end} − ${got} = ${start}`], [`${end} 減 ${got} 等於 ${start}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [have, need, target] = plus(u, "more", profile);
      return {
        q: `${who} wants ${target} ${spec.displayEn} and already has ${have}. How many more ${spec.displayEn} are needed?`,
        q_zh: `${whoZh}想要 ${target} ${spec.displayZh}，而家已經有 ${have} ${spec.displayZh}。仲差幾多${spec.displayZh}？`,
        interview: `More needed is the target minus what is already there. ${target} − ${have} = ${need} ${spec.displayEn}.`,
        interview_zh: `仲差幾多就係目標減已經有嘅。${target} 減 ${have} 等於 ${need} ${spec.displayZh}。`,
        ...withSteps(need, spec, [`${target} − ${have} = ${need}`], [`${target} 減 ${have} 等於 ${need}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, sum] = plus(u, "today", profile);
      const spare = pick(u, "spare", 1, Math.min(9, profile.cap));
      return {
        q: `Today ${who} collects ${a} ${spec.displayEn} and then ${b} more. A note about yesterday's ${spare} ${spec.displayEn} is crossed out. How many ${spec.displayEn} are collected today?`,
        q_zh: `今日${whoZh}先收 ${a} ${spec.displayZh}，再收 ${b} ${spec.displayZh}。尋日 ${spare} ${spec.displayZh}嗰句劃走咗。今日收咗幾多${spec.displayZh}？`,
        interview: `The crossed-out yesterday number is not used. Today is ${a} + ${b} = ${sum} ${spec.displayEn}.`,
        interview_zh: `劃走咗嘅尋日數目用唔着。今日係 ${a} 加 ${b}，等於 ${sum} ${spec.displayZh}。`,
        ...withSteps(sum, spec, [`${a} + ${b} = ${sum}`], [`${a} 加 ${b} 等於 ${sum}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, mid] = plus(u, "chain1", profile);
      const c = pick(u, "chainc", 1, Math.max(1, Math.min(9, profile.cap - mid)));
      const end = mid + c;
      return {
        q: `${who} starts with ${a} ${spec.displayEn}, gets ${b} more, then gets ${c} more. How many ${spec.displayEn} are there at the end?`,
        q_zh: `${whoZh}一開始有 ${a} ${spec.displayZh}，先加 ${b} ${spec.displayZh}，再加 ${c} ${spec.displayZh}。最後有幾多${spec.displayZh}？`,
        interview: `I add in order. ${a} + ${b} = ${mid}, then ${mid} + ${c} = ${end} ${spec.displayEn}.`,
        interview_zh: `我順序加。${a} 加 ${b} 等於 ${mid}，再加 ${c} 等於 ${end} ${spec.displayZh}。`,
        ...withSteps(end, spec, [`${a} + ${b} = ${mid}`, `${mid} + ${c} = ${end}`], [`${a} 加 ${b} 等於 ${mid}`, `${mid} 加 ${c} 等於 ${end}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const other = person(u, i + 5);
      const gap = minus(u, "gap", profile);
      if (!gap) {
        const [a, b, sum] = plus(u, "bothget", profile);
        return {
          q: `${who} has ${a} ${spec.displayEn} and ${other.who} has ${b}. They put the two piles together. How many ${spec.displayEn} are in the one pile?`,
          q_zh: `${whoZh}有 ${a} ${spec.displayZh}，${other.whoZh}有 ${b} ${spec.displayZh}。兩堆合埋有幾多${spec.displayZh}？`,
          interview: `Putting the piles together is addition. ${a} + ${b} = ${sum} ${spec.displayEn}.`,
          interview_zh: `兩堆合埋就係加。${a} 加 ${b} 等於 ${sum} ${spec.displayZh}。`,
          ...withSteps(sum, spec, [`${a} + ${b} = ${sum}`], [`${a} 加 ${b} 等於 ${sum}`]),
        };
      }
      const [a, b, diff] = gap;
      const same = pick(u, "sameadd", 1, 5);
      return {
        q: `${who} has ${a} ${spec.displayEn} and ${other.who} has ${b}. Each of them is then given ${same} more. How many more ${spec.displayEn} does ${who} still have than ${other.who}?`,
        q_zh: `${whoZh}有 ${a} ${spec.displayZh}，${other.whoZh}有 ${b} ${spec.displayZh}。之後每人再得 ${same} ${spec.displayZh}。${whoZh}仍然多幾多${spec.displayZh}？`,
        interview: `The same amount is added to both, so the difference does not change. ${a} − ${b} = ${diff} ${spec.displayEn}. I do not subtract ${same}.`,
        interview_zh: `兩邊加同一個數，相差唔變。${a} 減 ${b} 等於 ${diff} ${spec.displayZh}。${same} 唔使減。`,
        ...withSteps(diff, spec, [`${a} − ${b} = ${diff}`], [`${a} 減 ${b} 等於 ${diff}`]),
      };
    },
    (u, i) => {
      const spec = countSpec("years", "歲");
      const { who, whoZh } = p(i);
      const younger = pick(u, "age", 3, profile.cap <= 20 ? 9 : 12);
      const olderBy = pick(u, "older", 2, profile.cap <= 20 ? 20 - younger : 30);
      const older = younger + olderBy;
      return {
        q: `${who} is ${younger} years old. An older cousin is ${olderBy} years older. How old is the cousin?`,
        q_zh: `${whoZh}今年 ${younger} 歲。表姐比${whoZh}大 ${olderBy} 歲。表姐幾多歲？`,
        interview: `Older by ${olderBy} means add. ${younger} + ${olderBy} = ${older} years.`,
        interview_zh: `大 ${olderBy} 歲就係加。${younger} 加 ${olderBy} 等於 ${older} 歲。`,
        ...withSteps(older, spec, [`${younger} + ${olderBy} = ${older}`], [`${younger} 加 ${olderBy} 等於 ${older}`]),
      };
    },
    (u, i) => {
      const spec = countSpec("years", "歲");
      const { who, whoZh } = p(i);
      const years = profile.cap <= 20 ? 2 : pick(u, "later", 2, 5);
      const now = pick(u, "now", 4, profile.cap <= 20 ? 7 : 12);
      const minSum = now + years * 2 + 4;
      const maxSum = profile.cap <= 20 ? 20 : now + years * 2 + 28;
      const laterSum = pick(u, "latersum", minSum, maxSum);
      const otherNow = laterSum - years * 2 - now;
      return {
        q: `${who} is ${now} years old. In ${years} years, ${who} and a brother together will be ${laterSum} years old. How old is the brother now?`,
        q_zh: `${whoZh}今年 ${now} 歲。${years} 年後，${whoZh}同哥哥兩個人歲數加埋係 ${laterSum} 歲。哥哥而家幾多歲？`,
        interview: `In ${years} years both ages grow by ${years}, so the two ages together grow by ${years * 2}. Their ages now add up to ${laterSum} − ${years * 2} = ${laterSum - years * 2}. The brother is ${laterSum - years * 2} − ${now} = ${otherNow} years old.`,
        interview_zh: `${years} 年後兩個人都大 ${years} 歲，所以歲數和多 ${years * 2}。而家兩人歲數和係 ${laterSum} 減 ${years * 2}，等於 ${laterSum - years * 2}。哥哥而家係 ${laterSum - years * 2} 減 ${now}，等於 ${otherNow} 歲。`,
        ...withSteps(otherNow, spec, [`${laterSum} − ${years * 2} − ${now} = ${otherNow}`], [`${laterSum} 減 ${years * 2} 再減 ${now} 等於 ${otherNow}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const pair = minus(u, "notred", profile);
      if (!pair) {
        const [red, blue, sum] = plus(u, "twocolours", profile);
        return {
          q: `${red} ${spec.displayEn} are red and ${blue} are blue. How many ${spec.displayEn} are the two colours together?`,
          q_zh: `紅色有 ${red} ${spec.displayZh}，藍色有 ${blue} ${spec.displayZh}。兩種顏色一共幾多${spec.displayZh}？`,
          interview: `The two colours together means add. ${red} + ${blue} = ${sum} ${spec.displayEn}.`,
          interview_zh: `兩種顏色加埋。${red} 加 ${blue} 等於 ${sum} ${spec.displayZh}。`,
          ...withSteps(sum, spec, [`${red} + ${blue} = ${sum}`], [`${red} 加 ${blue} 等於 ${sum}`]),
        };
      }
      const [whole, part, rest] = pair;
      return {
        q: `There are ${whole} ${spec.displayEn}. ${part} of them are red. How many ${spec.displayEn} are not red?`,
        q_zh: `一共有 ${whole} ${spec.displayZh}，紅色有 ${part} ${spec.displayZh}。唔係紅色嘅有幾多${spec.displayZh}？`,
        interview: `Not red means the whole minus the red ones. ${whole} − ${part} = ${rest} ${spec.displayEn}.`,
        interview_zh: `唔係紅色就係總數減紅色。${whole} 減 ${part} 等於 ${rest} ${spec.displayZh}。`,
        ...withSteps(rest, spec, [`${whole} − ${part} = ${rest}`], [`${whole} 減 ${part} 等於 ${rest}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const limit = profile.cap <= 20 ? 20 : profile.cap;
      const have = pick(u, "have", profile.cap <= 20 ? 4 : 12, profile.cap <= 20 ? 12 : Math.min(60, limit - 5));
      const most = limit - have;
      return {
        q: `${who} has ${have} ${spec.displayEn}. The tray holds at most ${limit}. What is the greatest number of ${spec.displayEn} that can still be added?`,
        q_zh: `${whoZh}有 ${have} ${spec.displayZh}。個盤最多放 ${limit} ${spec.displayZh}。最多仲可以加幾多${spec.displayZh}？`,
        interview: `The greatest addition stops at the tray's limit. ${limit} − ${have} = ${most} ${spec.displayEn}.`,
        interview_zh: `最多可以加到個盤嘅上限。${limit} 減 ${have} 等於 ${most} ${spec.displayZh}。`,
        ...withSteps(most, spec, [`${limit} − ${have} = ${most}`], [`${limit} 減 ${have} 等於 ${most}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, first] = plus(u, "jarA", profile);
      const extra = pick(u, "jarC", 1, Math.max(1, Math.min(6, (profile.cap <= 20 ? 20 : profile.cap) - first)));
      const total = first + extra;
      return {
        q: `One jar has ${a} ${spec.displayEn} and another has ${b}. ${who} adds both jars to a box that already holds ${extra}. A third jar labelled "spare" is not poured in. How many ${spec.displayEn} are in the box?`,
        q_zh: `一個罐有 ${a} ${spec.displayZh}，另一個有 ${b} ${spec.displayZh}。${whoZh}將兩罐都倒入一個已經有 ${extra} ${spec.displayZh}嘅盒。寫住「後備」嘅第三罐冇倒。盒入面有幾多${spec.displayZh}？`,
        interview: `The spare jar is not used. ${a} + ${b} = ${first}, then ${first} + ${extra} = ${total} ${spec.displayEn}.`,
        interview_zh: `後備嗰罐用唔着。${a} 加 ${b} 等於 ${first}，再加 ${extra} 等於 ${total} ${spec.displayZh}。`,
        ...withSteps(total, spec, [`${a} + ${b} + ${extra} = ${total}`], [`${a} 加 ${b} 再加 ${extra} 等於 ${total}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      if (profile.change) {
        const pay = pick(u, "pay", 2, 8) * 10;
        const cost = pay - pick(u, "back", 2, 15);
        const back = pay - cost;
        const money = { ...catalogueSpec("dollar"), displayEn: "dollars", displayZh: "蚊", unitZh: ["蚊", "元"] };
        return {
          q: `${who} pays $${pay} for a box that costs $${cost}. How much change (找贖) is there?`,
          q_zh: `${whoZh}俾 $${pay}，盒要 $${cost}。找贖幾多？`,
          interview: `Change is the money paid minus the price. $${pay} − $${cost} = $${back}.`,
          interview_zh: `找贖係俾出嘅錢減價錢。${pay} 減 ${cost} 等於 ${back} 蚊。`,
          ...withSteps(back, money, [`${pay} − ${cost} = ${back}`], [`${pay} 減 ${cost} 等於 ${back}`]),
        };
      }
      const [a, b, sum] = plus(u, "added", profile);
      return {
        q: `${who} ended with ${sum} ${spec.displayEn}. ${b} of them were added today. How many ${spec.displayEn} had been there before today?`,
        q_zh: `${whoZh}最後有 ${sum} ${spec.displayZh}。其中 ${b} ${spec.displayZh}係今日先加嘅。今日之前已經有幾多${spec.displayZh}？`,
        interview: `I undo today's addition. ${sum} − ${b} = ${a} ${spec.displayEn}.`,
        interview_zh: `我減走今日先加嘅。${sum} 減 ${b} 等於 ${a} ${spec.displayZh}。`,
        ...withSteps(a, spec, [`${sum} − ${b} = ${a}`], [`${sum} 減 ${b} 等於 ${a}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const goal = pick(u, "goal", profile.cap <= 20 ? 12 : 30, profile.cap <= 20 ? 20 : Math.min(profile.cap, 120));
      const [a, b] = [pick(u, "tin1", 1, Math.floor(goal / 3)), pick(u, "tin2", 1, Math.floor(goal / 3))];
      const have = a + b;
      const short = goal - have;
      if (short < 1) return null;
      if (profile.sub && !profile.borrow && needsBorrow(goal, have)) return null;
      return {
        q: `${who} needs ${goal} ${spec.displayEn}. One tin holds ${a} and another holds ${b}. How many ${spec.displayEn} are still short?`,
        q_zh: `${whoZh}需要 ${goal} ${spec.displayZh}。一個罐有 ${a} ${spec.displayZh}，另一個有 ${b} ${spec.displayZh}。仲差幾多${spec.displayZh}？`,
        interview: `The two tins together hold ${a} + ${b} = ${have}. The amount still short is ${goal} − ${have} = ${short} ${spec.displayEn}.`,
        interview_zh: `兩罐合共 ${a} 加 ${b} 等於 ${have}。仲差 ${goal} 減 ${have}，等於 ${short} ${spec.displayZh}。`,
        ...withSteps(short, spec, [`${a} + ${b} = ${have}`, `${goal} − ${have} = ${short}`], [`${a} 加 ${b} 等於 ${have}`, `${goal} 減 ${have} 等於 ${short}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const other = person(u, i + 4);
      const [a, b, sum] = plus(u, "join", profile);
      return {
        q: `${who} brings ${a} ${spec.displayEn} to the table and ${other.who} brings ${b}. They join the two groups and do not take any away. How many ${spec.displayEn} are on the table?`,
        q_zh: `${whoZh}帶 ${a} ${spec.displayZh}上檯，${other.whoZh}帶 ${b} ${spec.displayZh}。兩組合埋，冇拎走。檯上有幾多${spec.displayZh}？`,
        interview: `Joining and taking none away means add. ${a} + ${b} = ${sum} ${spec.displayEn}.`,
        interview_zh: `合埋又冇拎走，就係加。${a} 加 ${b} 等於 ${sum} ${spec.displayZh}。`,
        ...withSteps(sum, spec, [`${a} + ${b} = ${sum}`], [`${a} 加 ${b} 等於 ${sum}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const sub = minus(u, "gave", profile);
      if (!sub) {
        const [a, b, sum] = plus(u, "found", profile);
        return {
          q: `${who} finds ${a} ${spec.displayEn} in a drawer and ${b} more under a book. How many ${spec.displayEn} are found?`,
          q_zh: `${whoZh}喺櫃桶搵到 ${a} ${spec.displayZh}，書下面再搵到 ${b} ${spec.displayZh}。一共搵到幾多${spec.displayZh}？`,
          interview: `Both finds are kept, so I add them. ${a} + ${b} = ${sum} ${spec.displayEn}.`,
          interview_zh: `兩處搵到嘅都計。${a} 加 ${b} 等於 ${sum} ${spec.displayZh}。`,
          ...withSteps(sum, spec, [`${a} + ${b} = ${sum}`], [`${a} 加 ${b} 等於 ${sum}`]),
        };
      }
      const [a, b, left] = sub;
      return {
        q: `${who} has ${a} ${spec.displayEn}, gives ${b} away, and does not get any back. How many ${spec.displayEn} remain?`,
        q_zh: `${whoZh}有 ${a} ${spec.displayZh}，送出 ${b} ${spec.displayZh}，冇收回。仲剩幾多${spec.displayZh}？`,
        interview: `Giving away with nothing returned is subtraction. ${a} − ${b} = ${left} ${spec.displayEn}.`,
        interview_zh: `送出又冇收回，就係減。${a} 減 ${b} 等於 ${left} ${spec.displayZh}。`,
        ...withSteps(left, spec, [`${a} − ${b} = ${left}`], [`${a} 減 ${b} 等於 ${left}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const [a, b, sum] = plus(u, "morning", profile);
      const afternoon = pick(u, "aft", 1, Math.max(1, Math.min(8, (profile.cap <= 20 ? 20 : profile.cap) - sum)));
      const end = sum + afternoon;
      return {
        q: `In the morning ${who} counts ${a} ${spec.displayEn} from one box and ${b} from another. In the afternoon ${afternoon} more are added. How many ${spec.displayEn} are there after the afternoon?`,
        q_zh: `上晝${whoZh}一個盒數到 ${a} ${spec.displayZh}，另一個盒數到 ${b} ${spec.displayZh}。下晝再加 ${afternoon} ${spec.displayZh}。下晝之後有幾多${spec.displayZh}？`,
        interview: `Morning first: ${a} + ${b} = ${sum}. Then the afternoon adds ${afternoon}. ${sum} + ${afternoon} = ${end} ${spec.displayEn}.`,
        interview_zh: `上晝先計 ${a} 加 ${b} 等於 ${sum}。下晝再加 ${afternoon}。${sum} 加 ${afternoon} 等於 ${end} ${spec.displayZh}。`,
        ...withSteps(end, spec, [`${a} + ${b} = ${sum}`, `${sum} + ${afternoon} = ${end}`], [`${a} 加 ${b} 等於 ${sum}`, `${sum} 加 ${afternoon} 等於 ${end}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const first = pick(u, "read1", 2, profile.cap <= 20 ? 8 : 20);
      const second = pick(u, "read2", 2, profile.cap <= 20 ? 8 : 20);
      const known = first + second;
      const total = known + pick(u, "read3", 1, profile.cap <= 20 ? 20 - known : 30);
      const third = total - known;
      return {
        q: `${who} read some ${spec.displayEn} over three days: ${first} on Monday and ${second} on Tuesday. The three-day total is ${total}. A poster says the library was closed on Sunday. How many ${spec.displayEn} were read on Wednesday?`,
        q_zh: `${whoZh}三日內睇咗啲${spec.displayZh}：星期一 ${first} ${spec.displayZh}，星期二 ${second} ${spec.displayZh}。三日合計 ${total} ${spec.displayZh}。海報話星期日圖書館休息。星期三睇咗幾多${spec.displayZh}？`,
        interview: `Sunday is not one of the three days, so I ignore it. Wednesday is ${total} − ${first} − ${second} = ${third} ${spec.displayEn}.`,
        interview_zh: `星期日唔係嗰三日，所以唔計。星期三係 ${total} 減 ${first} 再減 ${second}，等於 ${third} ${spec.displayZh}。`,
        ...withSteps(third, spec, [`${total} − ${first} − ${second} = ${third}`], [`${total} 減 ${first} 再減 ${second} 等於 ${third}`]),
      };
    },
  ];
}

function wholeMax(unit) {
  return { "P1-01": 20, "P1-03": 99, "P2-01": 999, "P2-04": 9999, "P3-01": 99999, "P5-01": 999999 }[unit.id];
}

function makeNumber(unit, key, digits, max) {
  for (let k = 0; k < 30; k++) {
    let n = 0;
    let place = 1;
    for (let i = 0; i < digits; i++) {
      const lo = i === digits - 1 ? 1 : 0;
      n += pick(unit, `${key}${k}${i}`, lo, 9) * place;
      place *= 10;
    }
    if (n >= 1 && n <= max) return n;
  }
  return Math.min(max, pick(unit, key, 1, Math.min(max, 20)));
}

function wholeStories(unit) {
  const max = wholeMax(unit);
  const digits = String(max).length;
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  const rounding = unit.id === "P5-01";
  const stories = [];
  if (rounding) {
    stories.push((u, i) => {
      const n = makeNumber(u, "roundn", 5, 99999);
      const place = [10, 100, 1000][i % 3];
      const value = roundOff(n, place);
      const name = { 10: "ten", 100: "hundred", 1000: "thousand" }[place];
      const nameZh = { 10: "十位", 100: "百位", 1000: "千位" }[place];
      return {
        q: `A counter shows ${n}. Round off ${n} to the nearest ${name}. The display also flashes ${n + 3}, which is yesterday's reading. Do not use it.`,
        q_zh: `計數器顯示 ${n}。用四捨五入法取到最接近嘅${nameZh}。畫面閃過 ${n + 3}，嗰個係尋日嘅數，唔好用。`,
        interview: `I look at the digit just below the ${name}s and round off. ${n} becomes ${value}. Yesterday's ${n + 3} is not used.`,
        interview_zh: `我睇${nameZh}下面嗰一位，用四捨五入法。${n} 變成 ${value}。尋日嘅 ${n + 3} 用唔着。`,
        ...plain(value, [`${n} → ${value}`], [`${n} 四捨五入成為 ${value}`]),
      };
    });
    stories.push((u) => {
      const target = pick(u, "rtarget", 20, 90) * 10;
      const smallest = target - 5;
      return {
        q: `What is the smallest whole number that rounds off to ${target} when rounded to the nearest ten?`,
        q_zh: `邊個最小嘅整數，用四捨五入法取到最接近嘅十位，會變成 ${target}？`,
        interview: `Numbers from ${smallest} to ${target + 4} round to ${target}. The smallest is ${smallest}.`,
        interview_zh: `由 ${smallest} 到 ${target + 4} 都會取成 ${target}。最小係 ${smallest}。`,
        ...plain(smallest, [`${target} − 5 = ${smallest}`], [`${target} 減 5 等於 ${smallest}`]),
      };
    });
  }
  stories.push(
    (u, i) => {
      const spec = countSpec("numbers", "個數", { zh: ["個"] });
      const n = pick(u, "below", 1, max - 1);
      const count = max - n;
      return {
        q: `How many whole numbers are greater than ${n} and not greater than ${max}?`,
        q_zh: `大過 ${n} 又唔大過 ${max} 嘅整數有幾多個？`,
        interview: `The numbers are ${n + 1} through ${max}. There are ${max} − ${n} = ${count} numbers.`,
        interview_zh: `呢啲數係 ${n + 1} 至 ${max}。${max} 減 ${n} 等於 ${count} 個。`,
        ...withSteps(count, spec, [`${max} − ${n} = ${count}`], [`${max} 減 ${n} 等於 ${count}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "onesof", 10, max);
      return {
        q: `What is the ones digit of ${n}?`,
        q_zh: `${n} 嘅個位數字係幾多？`,
        interview: `The ones digit is the remainder after grouping into tens. ${n} ends with ${n % 10}.`,
        interview_zh: `個位係分成十之後剩低嘅。${n} 嘅個位係 ${n % 10}。`,
        ...plain(n % 10, [`${n} → ${n % 10}`], [`${n} 嘅個位係 ${n % 10}`]),
      };
    },
    (u, i) => {
      const step = pick(u, "back", 1, Math.min(5, max - 1));
      const n = pick(u, "backfrom", step, max);
      return {
        q: `Count back ${step} from ${n}. What number do you reach?`,
        q_zh: `由 ${n} 倒数 ${step}。落到邊個數？`,
        interview: `Counting back is subtracting the step. ${n} − ${step} = ${n - step}.`,
        interview_zh: `倒数就係減。${n} 減 ${step} 等於 ${n - step}。`,
        ...plain(n - step, [`${n} − ${step} = ${n - step}`], [`${n} 減 ${step} 等於 ${n - step}`]),
      };
    },
    (u, i) => {
      const a = pick(u, "pairA", 1, max - 1);
      const b = pick(u, "pairB", a + 1, max);
      return {
        q: `Which is greater, ${a} or ${b}? Write the greater number.`,
        q_zh: `${a} 同 ${b} 邊個大？寫出較大嗰個。`,
        interview: `${b} is greater than ${a}.`,
        interview_zh: `${b} 大過 ${a}。`,
        ...plain(b, [`${b} > ${a}`], [`${b} 大過 ${a}`]),
      };
    },
    (u, i) => {
      const spec = countSpec("odd numbers", "個單數", { also: ["odd number"], zh: ["單數"] });
      const n = pick(u, "oddto", 3, max);
      const count = Math.ceil(n / 2);
      return {
        q: `How many odd numbers are there from 1 to ${n} inclusive?`,
        q_zh: `由 1 到 ${n}，連 ${n} 在內，有幾多個單數？`,
        interview: `Odd numbers are 1, 3, 5, and so on. From 1 to ${n} there are ${count} odd numbers.`,
        interview_zh: `單數係 1、3、5 咁數。由 1 到 ${n} 有 ${count} 個單數。`,
        ...withSteps(count, spec, [`odd numbers from 1 to ${n}: ${count}`], [`1 至 ${n} 嘅單數有 ${count} 個`]),
      };
    },
    (u, i) => {
      const n = pick(u, "tenmore", 0, Math.max(0, max - 10));
      const step = n + 10 <= max ? 10 : 1;
      return {
        q: `What number is ${step} more than ${n}?`,
        q_zh: `邊個數比 ${n} 大 ${step}？`,
        interview: `${n} + ${step} = ${n + step}.`,
        interview_zh: `${n} 加 ${step} 等於 ${n + step}。`,
        ...plain(n + step, [`${n} + ${step} = ${n + step}`], [`${n} 加 ${step} 等於 ${n + step}`]),
      };
    },
    (u, i) => {
      const { who, whoZh } = p(i);
      const a = makeNumber(u, "cmpA", Math.min(digits, max <= 20 ? 2 : digits), max);
      let b = makeNumber(u, "cmpB", Math.min(digits, max <= 20 ? 2 : digits), max);
      if (b === a) b = a === max ? a - 1 : a + 1;
      const big = Math.max(a, b);
      return {
        q: `${who} reads ${a} and ${b}. A crossed-out label shows ${Math.min(a, b, max)}. Which number is greater? Write that number.`,
        q_zh: `${whoZh}讀到 ${a} 同 ${b}。劃走咗嘅牌寫住 ${Math.min(a, b)}。邊個數大啲？寫出嗰個數。`,
        interview: `I compare from the left. ${big} is greater than ${Math.min(a, b)}. The crossed-out label is not a third number to choose.`,
        interview_zh: `我由左邊開始比較。${big} 大過 ${Math.min(a, b)}。劃走嘅牌唔係第三個選擇。`,
        ...plain(big, [`max(${a}, ${b}) = ${big}`], [`${a} 同 ${b} 入面，大嘅係 ${big}`]),
      };
    },
    (u, i) => {
      const spec = countSpec("tens", "個十", { zh: ["十"] });
      let n = makeNumber(u, "tens", Math.min(digits, 3), Math.min(max, max <= 20 ? 20 : 999));
      if (n < 10) n += 10;
      if (n > max) n = max;
      const tens = Math.floor(n / 10) % (max <= 20 ? 10 : 10);
      const value = max >= 100 && digits >= 3 ? Math.floor(n / 10) : Math.floor(n / 10);
      return {
        q: `How many tens are there in ${n}? Count every group of ten, including tens inside the hundreds when the number has them.`,
        q_zh: `${n} 入面有幾多個十？百位入面嘅十都要計。`,
        interview: `There are ${value} groups of ten in ${n}, because ${value} × 10 = ${value * 10} and the leftover is ${n - value * 10}.`,
        interview_zh: `${n} 入面有 ${value} 個十，因為 ${value} 乘 10 等於 ${value * 10}，餘 ${n - value * 10}。`,
        ...withSteps(value, spec, [`${n} ÷ 10 = ${value} tens`], [`${n} 除以 10 等於 ${value} 個十`]),
      };
    },
    (u, i) => {
      const { who, whoZh } = p(i);
      const tens = pick(u, "bt", max <= 20 ? 1 : 1, max <= 20 ? 1 : Math.min(9, Math.floor(max / 10)));
      const ones = pick(u, "bo", 0, max <= 20 ? Math.min(9, 20 - tens * 10) : 9);
      const n = tens * 10 + ones;
      if (n > max || n < 1) return null;
      return {
        q: `${who} says “${tens} tens and ${ones} ones”. A friend says the number is just ${ones}. What number did ${who} make?`,
        q_zh: `${whoZh}話「${tens} 個十同 ${ones} 個一」。朋友話個數只係 ${ones}。${whoZh}砌出嚟嘅數係幾多？`,
        interview: `The tens must be kept. ${tens} × 10 + ${ones} = ${n}. The number is not ${ones}.`,
        interview_zh: `十位要留低。${tens} 乘 10 加 ${ones} 等於 ${n}。個數唔係 ${ones}。`,
        ...plain(n, [`${tens} × 10 + ${ones} = ${n}`], [`${tens} 乘 10 加 ${ones} 等於 ${n}`]),
      };
    },
    (u, i) => {
      const step = pick(u, "step", 1, max <= 20 ? 4 : 10);
      const n = pick(u, "from", 1, max - step);
      return {
        q: `What number is ${step} more than ${n}? The number ${n + step + 2 > max ? n : n + step + 2} is written beside it but is not the question.`,
        q_zh: `邊個數比 ${n} 大 ${step}？旁邊寫住 ${Math.min(max, n + step + 2)}，但題目唔係問嗰個數。`,
        interview: `More than means add the step only. ${n} + ${step} = ${n + step}.`,
        interview_zh: `大幾多就只加嗰一步。${n} 加 ${step} 等於 ${n + step}。`,
        ...plain(n + step, [`${n} + ${step} = ${n + step}`], [`${n} 加 ${step} 等於 ${n + step}`]),
      };
    },
    (u, i) => {
      const n = pick(u, "before", 2, max);
      return {
        q: `What whole number comes just before ${n}?`,
        q_zh: `${n} 前面一個整數係幾多？`,
        interview: `The number just before is one less. ${n} − 1 = ${n - 1}.`,
        interview_zh: `前面一個就係少 1。${n} 減 1 等於 ${n - 1}。`,
        ...plain(n - 1, [`${n} − 1 = ${n - 1}`], [`${n} 減 1 等於 ${n - 1}`]),
      };
    },
    (u, i) => {
      const spec = countSpec("numbers", "個數", { zh: ["個"] });
      const a = pick(u, "fromA", 1, Math.max(1, max - 5));
      const b = Math.min(max, a + pick(u, "span", 2, Math.min(8, max - a)));
      const count = b - a + 1;
      return {
        q: `How many whole numbers are there from ${a} to ${b} inclusive? Count both ends.`,
        q_zh: `由 ${a} 到 ${b}，連頭連尾，有幾多個整數？`,
        interview: `Both ends are included, so I do not stop at the difference. ${b} − ${a} + 1 = ${count} numbers.`,
        interview_zh: `連頭連尾，唔可以只計相差。${b} 減 ${a} 再加 1 等於 ${count} 個。`,
        ...withSteps(count, spec, [`${b} − ${a} + 1 = ${count}`], [`${b} 減 ${a} 加 1 等於 ${count}`]),
      };
    },
    (u, i) => {
      const { who, whoZh } = p(i);
      const digitsList = [];
      const width = Math.min(digits, max <= 20 ? 2 : 3);
      for (let d = 0; d < width; d++) digitsList.push(pick(u, `dig${i}${d}`, d === 0 ? 1 : 0, max <= 20 && d === 0 ? 1 : 9));
      const largest = [...digitsList].sort((a, b) => b - a);
      let n = 0;
      for (const d of largest) n = n * 10 + d;
      if (n > max) return null;
      return {
        q: `${who} may use each of these digits once: ${digitsList.join(", ")}. What is the largest number ${who} can make?`,
        q_zh: `${whoZh}可以用呢啲數字各一次：${digitsList.join("、")}。最大可以砌到幾多？`,
        interview: `The largest number puts the digits in descending order. That number is ${n}.`,
        interview_zh: `最大嘅數係將數字由大到細排。個數係 ${n}。`,
        ...plain(n, [digitsList.join(", ") + ` → ${n}`], [digitsList.join("、") + ` 變成 ${n}`]),
      };
    },
    (u, i) => {
      const { who, whoZh } = p(i);
      const width = Math.min(digits, max <= 20 ? 2 : 3);
      const digitsList = [];
      for (let d = 0; d < width; d++) digitsList.push(pick(u, `sdig${i}${d}`, d === width - 1 ? 1 : 0, 9));
      const smallest = [...digitsList].sort((a, b) => a - b);
      if (smallest[0] === 0) {
        const swap = smallest.findIndex((d) => d > 0);
        [smallest[0], smallest[swap]] = [smallest[swap], smallest[0]];
      }
      let n = 0;
      for (const d of smallest) n = n * 10 + d;
      if (n > max) return null;
      return {
        q: `${who} uses each digit once: ${digitsList.join(", ")}. The first digit cannot be 0. What is the smallest number?`,
        q_zh: `${whoZh}每個數字用一次：${digitsList.join("、")}。第一位唔可以係 0。最小嘅數係幾多？`,
        interview: `I put the smallest non-zero digit first, then the remaining digits from small to large. The number is ${n}.`,
        interview_zh: `我將最小又唔係零嘅數字放首位，其餘由細到大。個數係 ${n}。`,
        ...plain(n, [digitsList.join(", ") + ` → ${n}`], [digitsList.join("、") + ` 變成 ${n}`]),
      };
    },
    (u, i) => {
      const hundreds = max >= 100 ? pick(u, "hd", 1, Math.min(9, Math.floor(max / 100))) : 0;
      const ones = pick(u, "oz", 1, 9);
      const n = hundreds * 100 + ones;
      if (n > max || n < 10) return null;
      const wrong = hundreds * 10 + ones;
      return {
        q: `A number has ${hundreds} hundreds, 0 tens and ${ones} ones. Someone writes ${wrong}. What is the number?`,
        q_zh: `一個數有 ${hundreds} 個百、0 個十同 ${ones} 個一。有人寫成 ${wrong}。正確嘅數係幾多？`,
        interview: `The zero still holds the tens place. ${hundreds} × 100 + ${ones} = ${n}, not ${wrong}.`,
        interview_zh: `零都要佔住十位。${hundreds} 乘 100 加 ${ones} 等於 ${n}，唔係 ${wrong}。`,
        ...plain(n, [`${hundreds} × 100 + 0 × 10 + ${ones} = ${n}`], [`${hundreds} 乘 100 加 ${ones} 等於 ${n}`]),
      };
    },
    (u, i) => {
      const a = makeNumber(u, "midA", 2, max);
      const b = makeNumber(u, "midB", 2, max);
      const c = makeNumber(u, "midC", 2, max);
      const ordered = [...new Set([a, b, c])].sort((x, y) => x - y);
      if (ordered.length < 3) return null;
      const mid = ordered[1];
      return {
        q: `Write the middle number of ${a}, ${b} and ${c} when they are ordered from smallest to largest.`,
        q_zh: `將 ${a}、${b}、${c} 由細到大排，中間嗰個數係幾多？`,
        interview: `In order they are ${ordered.join(", ")}. The middle number is ${mid}.`,
        interview_zh: `由細到大係 ${ordered.join("、")}。中間係 ${mid}。`,
        ...plain(mid, [ordered.join(", ")], [ordered.join("、")]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const have = pick(u, "hv", 1, Math.max(1, max - 1));
      const next = Math.min(max, have + pick(u, "nx", 1, Math.min(5, max - have)));
      return {
        q: `${who} has numbered ${have} ${spec.displayEn}. The last number to reach is ${next}. How many more ${spec.displayEn} must still be numbered?`,
        q_zh: `${whoZh}已經編咗 ${have} ${spec.displayZh}。要編到 ${next}。仲要再編幾多${spec.displayZh}？`,
        interview: `Still to number is the last number minus the count already done. ${next} − ${have} = ${next - have} ${spec.displayEn}.`,
        interview_zh: `仲要編嘅數目係最後個號減已經編咗嘅。${next} 減 ${have} 等於 ${next - have} ${spec.displayZh}。`,
        ...withSteps(next - have, spec, [`${next} − ${have} = ${next - have}`], [`${next} 減 ${have} 等於 ${next - have}`]),
      };
    },
    (u, i) => {
      const n = makeNumber(u, "exp", Math.min(3, digits), Math.min(max, 999));
      const h = Math.floor(n / 100);
      const t = Math.floor(n / 10) % 10;
      const o = n % 10;
      const words = h ? `${h} × 100 + ${t} × 10 + ${o}` : `${t} × 10 + ${o}`;
      return {
        q: `What number is ${words}?`,
        q_zh: `${words} 係邊個數？`,
        interview: `I multiply each digit by its place and add. ${words} = ${n}.`,
        interview_zh: `我將每位乘位值再加。${words} 等於 ${n}。`,
        ...plain(n, [`${words} = ${n}`], [`${words} 等於 ${n}`]),
      };
    },
    (u, i) => {
      const { who, whoZh } = p(i);
      const a = makeNumber(u, "igA", 2, max);
      const b = makeNumber(u, "igB", 2, max);
      if (a === b) return null;
      const big = Math.max(a, b);
      const decoy = makeNumber(u, "igD", 2, max);
      return {
        q: `${who} compares ${a} and ${b}. ${whoZh === "美美" ? "A" : "The"} spare card shows ${decoy} and must not be used. Which of ${a} and ${b} is greater?`,
        q_zh: `${whoZh}比較 ${a} 同 ${b}。後備卡寫住 ${decoy}，唔好用。${a} 同 ${b} 邊個大？`,
        interview: `Only the two named numbers are compared. ${big} is greater. ${decoy} is spare.`,
        interview_zh: `只比較題目點名嘅兩個數。${big} 比較大。${decoy} 係後備。`,
        ...plain(big, [`max(${a}, ${b}) = ${big}`], [`較大係 ${big}`]),
      };
    },
    (u, i) => {
      const base = pick(u, "base", 10, Math.min(max, max <= 20 ? 20 : 100));
      const add = pick(u, "add10", 1, Math.min(10, max - base));
      return {
        q: `Start at ${base} and count on ${add}. What number do you land on?`,
        q_zh: `由 ${base} 開始再數 ${add}。會落到邊個數？`,
        interview: `Counting on is addition. ${base} + ${add} = ${base + add}.`,
        interview_zh: `再數就係加。${base} 加 ${add} 等於 ${base + add}。`,
        ...plain(base + add, [`${base} + ${add} = ${base + add}`], [`${base} 加 ${add} 等於 ${base + add}`]),
      };
    },
    (u, i) => {
      const n = makeNumber(u, "digitn", Math.min(digits, 4), max);
      const text = String(n);
      const placeIndex = pick(u, "pi", 0, text.length - 1);
      const digit = Number(text[placeIndex]);
      const placeName = ["ones", "tens", "hundreds", "thousands", "ten-thousands", "hundred-thousands"][text.length - 1 - placeIndex];
      const placeZh = ["個位", "十位", "百位", "千位", "萬位", "十萬位"][text.length - 1 - placeIndex];
      return {
        q: `In ${n}, what digit is in the ${placeName} place?`,
        q_zh: `喺 ${n} 入面，${placeZh}嘅數字係幾多？`,
        interview: `I name the place, then read that digit. The ${placeName} digit of ${n} is ${digit}.`,
        interview_zh: `我先認位，再讀嗰個數字。${n} 嘅${placeZh}係 ${digit}。`,
        ...plain(digit, [`${placeName} digit = ${digit}`], [`${placeZh}係 ${digit}`]),
      };
    },
    (u, i) => {
      const n = makeNumber(u, "valn", Math.min(digits, 4), max);
      const text = String(n);
      const placeIndex = pick(u, "pv", 0, text.length - 1);
      const digit = Number(text[placeIndex]);
      const place = 10 ** (text.length - 1 - placeIndex);
      const value = digit * place;
      const placeZh = ["個位", "十位", "百位", "千位", "萬位", "十萬位"][text.length - 1 - placeIndex];
      return {
        q: `In ${n}, what is the value of the digit ${digit} in the ${placeZh === "個位" ? "ones" : ["ones", "tens", "hundreds", "thousands", "ten-thousands", "hundred-thousands"][text.length - 1 - placeIndex]} place?`,
        q_zh: `喺 ${n} 入面，${placeZh}數字 ${digit} 嘅位值係幾多？`,
        interview: `The value is the digit times the place. ${digit} × ${place} = ${value}.`,
        interview_zh: `位值係數字乘個位。${digit} 乘 ${place} 等於 ${value}。`,
        ...plain(value, [`${digit} × ${place} = ${value}`], [`${digit} 乘 ${place} 等於 ${value}`]),
      };
    },
  );
  return stories;
}

const FAMILIES = {
  num_addsub: addsubStories,
  num_whole: wholeStories,
  num_muldiv: muldivStories,
  num_factors: factorStories,
  num_mixed: mixedStories,
  num_frac: fracStories,
  num_dec: decStories,
  num_pct: pctStories,
  mea_len: lenStories,
  mea_money: moneyStories,
  mea_time: timeStories,
  mea_area: areaStories,
  mea_vol: volStories,
  mea_wt: wtStories,
  shp_2d: shape2dStories,
  shp_3d: shape3dStories,
  shp_dir: dirStories,
  shp_lines: lineStories,
  shp_circle: circleStories,
  shp_sym: symStories,
  alg_eq: algStories,
  dat_all: dataStories,
};

export function buildHardItems(units) {
  const out = [];
  for (const unit of units) {
    const builder = FAMILIES[unit.family];
    if (!builder) throw new Error(`No harder stories for ${unit.family}`);
    out.push(...take(unit, builder(unit)));
  }
  return out;
}
