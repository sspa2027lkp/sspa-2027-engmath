/**
 * Builds attempt-first items from compact rows.
 * Answers are computed. The row supplies the story, not the result.
 */

import {
  average,
  circleArea,
  circumference,
  decAdd,
  decDiv,
  decMul,
  decSub,
  decreasedBy,
  divCeil,
  divFloor,
  evalMath,
  factorsOf,
  findPercent,
  formatFrac,
  formatNum,
  fracAdd,
  fracDiv,
  fracMul,
  fracSub,
  hcf,
  increasedBy,
  isPrime,
  kmhToMsFraction,
  lcm,
  minutesBetween,
  needsBorrow,
  needsCarry,
  originalFromPercent,
  packCubes,
  percentOf,
  reduce,
  roundOff,
  smallestRoundingTo,
  solveLinear,
  trapArea,
  triangleArea,
  zhNum,
} from "./maths.js";
import { polishFactoryItem } from "./answer-units.js";
import { clockAngles, angDist } from "./diagrams.js";

function nz(n) {
  if (typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= 9999) return zhNum(n);
  return formatNum(n);
}

function moneyText(cents) {
  const dollars = cents / 100;
  if (cents % 100 === 0) return `$${dollars.toFixed(2)}`;
  return `$${dollars.toFixed(2)}`;
}

function fail(unit, row, msg) {
  throw new Error(`${unit.id} ${row.slot} (${row.op}): ${msg}`);
}

function decoyBits(row) {
  if (!row.decoy && !row.decoyZh) return { en: "", zh: "" };
  return {
    en: ` A crossed-out note says “${row.decoy}”. Do not use that note.`,
    zh: `有句劃走咗嘅字寫住「${row.decoyZh || row.decoy}」，呢句唔好用。`,
  };
}

function decoyTalk(row) {
  if (!row.decoy && !row.decoyZh) return { en: "", zh: "" };
  return {
    en: ` I do not use the crossed-out note “${row.decoy}”, because the question does not ask for it.`,
    zh: `劃走咗嘅「${row.decoyZh || row.decoy}」呢題用唔着，我唔會計入去。`,
  };
}

function storyWho(row) {
  const who = row.who || "Yan";
  const whoZh = row.whoZh || "欣欣";
  const thing = row.thing || "counters";
  const thingZh = row.thingZh || "個counters";
  return { who, whoZh, thing, thingZh };
}

export function makeItem(unit, row) {
  const built = build(unit, row);
  guard(unit, row, built);
  const slotTier = row.slot === "Q1" ? 1 : row.slot === "Q2" ? 2 : 3;
  const item = {
    id: row.id || `${unit.id}-${row.slot}`,
    unitId: unit.id,
    grade: unit.grade,
    tier: row.tier || slotTier,
    complexity: row.complexity || (row.slot === "Q1" ? 1 : row.slot === "Q2" ? 2 : Number(String(row.slot).replace(/\D/g, "")) || 2),
    cpa: row.cpa || built.cpa || "abstract",
    q: built.q,
    q_zh: built.q_zh,
    answer: built.answer,
    answer_zh: built.answer_zh,
    expect: built.expect,
    interview: built.interview,
    interview_zh: built.interview_zh,
    solution: built.solution,
    solution_zh: built.solution_zh,
    diagramId: row.diagramId || built.diagramId || null,
    params: row.params || built.params || null,
    source: row.source || "original",
    op: row.op,
  };
  return polishFactoryItem(row, item);
}

function guard(unit, row, built) {
  const blob = `${built.q} ${built.q_zh}`;
  if (unit.grade < 6 && /\bpi\b|圓周率|3\.14|22\/7/.test(blob) && !/not|唔|未/.test(blob)) {
    fail(unit, row, "pi before P.6");
  }
  if (unit.grade < 6 && /%|百分數|百分之|百分比|percentage/i.test(blob)) fail(unit, row, "percentage before P.6");
  if (unit.grade < 5 && /[a-zA-Z]\s*=|let |方程|代數式/.test(built.q) && row.op !== "choice") {
    // choice stems may mention shapes. Algebra words checked by op instead.
  }
  if (["equation", "equationFrac", "substitute", "originalPct"].includes(row.op) && unit.grade < 5) {
    fail(unit, row, "algebra before P.5");
  }
  if (row.op === "originalPct" && unit.id !== "P6-10") fail(unit, row, "original amount belongs in P6-10");
  if (["percentOf", "findPercent", "percentInc", "percentDec"].includes(row.op) && unit.grade < 6) {
    fail(unit, row, "percentage application before P.6");
  }
  if (["percentOf", "findPercent", "percentInc", "percentDec"].includes(row.op) && unit.id === "P6-02") {
    fail(unit, row, "6N3 is conversion, not a 6N4 application");
  }
  if (["circ", "circArea", "sector"].includes(row.op) && unit.grade < 6) fail(unit, row, "circle formula before P.6");
  if (row.op === "fracDiv" && unit.grade < 5) fail(unit, row, "fraction division before P.5");
  if (row.op === "fracUnlike" && unit.grade < 5) fail(unit, row, "unlike denominators before P.5");
  if (row.op === "change" && unit.id !== "P2-05") fail(unit, row, "找贖 only in P2-05");
  if (unit.grade === 1 && row.op === "change") fail(unit, row, "no 找贖 in P.1");
  if (unit.id === "P1-04" && row.op === "sub" && needsBorrow(row.a, row.b)) fail(unit, row, "P.1 column subtraction borrows");
  if (unit.id === "P1-04" && row.op === "chain") {
    let v = row.start;
    for (const step of row.steps) {
      if (step.op === "sub" && needsBorrow(v, step.n)) fail(unit, row, "chain borrows in P.1");
      v = step.op === "add" ? v + step.n : v - step.n;
      if (v >= 100) fail(unit, row, "P.1 sum reaches 100");
    }
  }
  if (unit.id === "P1-02") {
    const nums = [row.a, row.b, row.c, row.start, built.value].filter((n) => typeof n === "number");
    if (nums.some((n) => n > 20)) fail(unit, row, "P1-02 stays within 20");
  }
  if ((unit.id === "P1-10" || unit.id === "P1-01") && row.cents) {
    const sum = row.cents.reduce((s, n) => s + n, 0);
    if (sum > 1000) fail(unit, row, "P.1 money above $10");
  }
  if (row.op === "interval") {
    const mins = minutesBetween(row.h1, row.m1, row.h2, row.m2);
    if (mins <= 0) fail(unit, row, "non-positive interval");
    if (unit.grade <= 2 && mins > 60) fail(unit, row, "P.2 interval over 60 minutes");
    if (unit.grade <= 3 && (row.h1 >= 13 || row.h2 >= 13)) fail(unit, row, "24-hour duration before P.6");
  }
  if (typeof built.value === "number" && built.value < 0) fail(unit, row, "negative answer");
  const banned = [/周長/, /trapezoid/i, /\bGCF\b/, /最大公約數/, /平面展開圖/, /折扣/, /利息/, /\bdiscount\b/i, /\binterest\b/i];
  for (const re of banned) {
    if (re.test(blob)) fail(unit, row, `banned wording ${re}`);
  }
  if (unit.grade === 1 && /找贖|change/.test(blob)) fail(unit, row, "change wording in P.1");
}

function build(unit, row) {
  const d = decoyBits(row);
  const t = decoyTalk(row);
  const s = storyWho(row);
  switch (row.op) {
    case "add": {
      const sum = row.a + row.b;
      if (unit.grade === 1 && sum >= 100) fail(unit, row, "sum not under 100");
      const carry = needsCarry(row.a, row.b);
      return pack(row, {
        value: sum,
        q: `${s.who} has ${row.a} ${s.thing}. ${s.who} gets ${row.b} more. How many ${s.thing} does ${s.who} have now?${d.en}`,
        q_zh: `${s.whoZh}有 ${row.a} ${s.thingZh}，再得到 ${row.b} ${s.thingZh}。${s.whoZh}而家有幾多${s.thingZh}？${d.zh}`,
        answer: formatNum(sum),
        answer_zh: nz(sum),
        expect: { type: "number", value: sum },
        interview: `The question asks how many there are now. I add ${row.a} and ${row.b}. ${carry ? "The ones make 10 or more, so I regroup." : "No column needs regrouping."} ${row.a} + ${row.b} = ${sum}.${t.en}`,
        interview_zh: `呢題問而家一共有幾多。我計 ${nz(row.a)} 加 ${nz(row.b)}。${carry ? "個位滿十，要進位。" : "唔使進位。"} ${nz(row.a)} 加 ${nz(row.b)} 等於 ${nz(sum)}。${t.zh}`,
        solution: [`${row.a} + ${row.b} = ${sum}`],
        solution_zh: [`${row.a} 加 ${row.b} 等於 ${sum}`],
        cpa: unit.grade <= 2 ? "concrete" : "abstract",
      });
    }
    case "sub": {
      const diff = row.a - row.b;
      if (diff < 0) fail(unit, row, "negative difference");
      const borrow = needsBorrow(row.a, row.b);
      if (unit.grade === 1 && unit.id !== "P1-02" && borrow) fail(unit, row, "borrow");
      const borrowEn =
        unit.id === "P1-02"
          ? "This is a basic fact within 20."
          : borrow
            ? "A column needs regrouping, which this grade has learned."
            : "No column needs borrowing.";
      const borrowZh =
        unit.id === "P1-02"
          ? "呢個係 20 以內嘅基本減法。"
          : borrow
            ? "有一位要退位，呢個年級已經學過。"
            : "唔使退位。";
      return pack(row, {
        value: diff,
        q: `${s.who} has ${row.a} ${s.thing} and uses ${row.b} of them. How many are left?${d.en}`,
        q_zh: `${s.whoZh}有 ${row.a} ${s.thingZh}，用咗 ${row.b} ${s.thingZh}。仲剩幾多${s.thingZh}？${d.zh}`,
        answer: formatNum(diff),
        answer_zh: nz(diff),
        expect: { type: "number", value: diff },
        interview: `The question asks how many are left. I subtract ${row.b} from ${row.a}. ${borrowEn} ${row.a} − ${row.b} = ${diff}.${t.en}`,
        interview_zh: `呢題問剩下幾多。我用 ${nz(row.a)} 減 ${nz(row.b)}。${borrowZh} ${nz(row.a)} 減 ${nz(row.b)} 等於 ${nz(diff)}。${t.zh}`,
        solution: [`${row.a} − ${row.b} = ${diff}`],
        solution_zh: [`${row.a} 減 ${row.b} 等於 ${diff}`],
        cpa: unit.grade <= 2 ? "concrete" : "abstract",
      });
    }
    case "chain": {
      let v = row.start;
      const stepsEn = [];
      const stepsZh = [];
      for (const step of row.steps) {
        const before = v;
        if (step.op === "add") v += step.n;
        else if (step.op === "sub") v -= step.n;
        else fail(unit, row, "chain op");
        if (v < 0) fail(unit, row, "chain went negative");
        stepsEn.push(`${before} ${step.op === "add" ? "+" : "−"} ${step.n} = ${v}`);
        stepsZh.push(`${before} ${step.op === "add" ? "加" : "減"} ${step.n} 等於 ${v}`);
      }
      const clauses = row.steps
        .map((step) => (step.op === "add" ? `gets ${step.n} more` : `gives away ${step.n}`))
        .join(", then ");
      const clausesZh = row.steps
        .map((step) => (step.op === "add" ? `再得到 ${step.n} ${s.thingZh}` : `送出 ${step.n} ${s.thingZh}`))
        .join("，然後");
      return pack(row, {
        value: v,
        q: `${s.who} starts with ${row.start} ${s.thing}, then ${clauses}. How many ${s.thing} are there at the end?${d.en}`,
        q_zh: `${s.whoZh}一開始有 ${row.start} ${s.thingZh}，然後${clausesZh}。最後有幾多${s.thingZh}？${d.zh}`,
        answer: formatNum(v),
        answer_zh: nz(v),
        expect: { type: "number", value: v },
        interview: `I follow the story in order, and I do not skip a step. ${stepsEn.join(". ")}. The final amount is ${v}.${t.en}`,
        interview_zh: `我跟故事嘅次序計，唔好跳步。${stepsZh.join("。")}。最後係 ${nz(v)}。${t.zh}`,
        solution: stepsEn,
        solution_zh: stepsZh,
        cpa: "abstract",
      });
    }
    case "mul": {
      const prod = row.a * row.b;
      return pack(row, {
        value: prod,
        q: `There are ${row.a} equal groups, with ${row.b} ${s.thing} in each group. How many ${s.thing} are there altogether?${d.en}`,
        q_zh: `有 ${row.a} 組，每組有 ${row.b} ${s.thingZh}。一共有幾多${s.thingZh}？${d.zh}`,
        answer: formatNum(prod),
        answer_zh: nz(prod),
        expect: { type: "number", value: prod },
        interview: `The question asks for the total in equal groups. ${row.a} groups of ${row.b} is ${row.a} × ${row.b} = ${prod}.${t.en}`,
        interview_zh: `呢題問一樣多嘅組一共有幾多。${nz(row.a)} 組，每組 ${nz(row.b)}，即係 ${nz(row.a)} 乘 ${nz(row.b)}，等於 ${nz(prod)}。${t.zh}`,
        solution: [`${row.a} × ${row.b} = ${prod}`],
        solution_zh: [`${row.a} 乘 ${row.b} 等於 ${prod}`],
      });
    }
    case "divExact": {
      if (row.a % row.b !== 0) fail(unit, row, "not exact");
      const q = row.a / row.b;
      return pack(row, {
        value: q,
        q: `${row.a} ${s.thing} are shared equally into ${row.b} groups. How many are in each group?${d.en}`,
        q_zh: `${row.a} ${s.thingZh}平均分成 ${row.b} 組。每組有幾多${s.thingZh}？${d.zh}`,
        answer: formatNum(q),
        answer_zh: nz(q),
        expect: { type: "number", value: q },
        interview: `They are shared equally and nothing is left over. ${row.a} ÷ ${row.b} = ${q}.${t.en}`,
        interview_zh: `係平均分，而且冇剩。${nz(row.a)} 除以 ${nz(row.b)} 等於 ${nz(q)}。${t.zh}`,
        solution: [`${row.a} ÷ ${row.b} = ${q}`],
        solution_zh: [`${row.a} 除以 ${row.b} 等於 ${q}`],
      });
    }
    case "divFloor": {
      const { full, left } = divFloor(row.a, row.b);
      return pack(row, {
        value: full,
        q: `${row.a} ${s.thing} are packed ${row.b} to a full bag. How many full bags can be packed, and how many ${s.thing} are left over? Write the full bags first.${d.en}`,
        q_zh: `${row.a} ${s.thingZh}，每袋裝滿 ${row.b} ${s.thingZh}。可以裝滿幾多袋？剩幾多${s.thingZh}？先寫裝滿嘅袋數。${d.zh}`,
        answer: `${full} full, ${left} left`,
        answer_zh: `裝滿 ${nz(full)} 袋，剩 ${nz(left)}`,
        expect: { type: "sequence", numbers: [full, left] },
        interview: `I want full bags only, so I do not round up. ${row.b} × ${full} = ${row.b * full}, and ${row.a} − ${row.b * full} = ${left}. So there are ${full} full bags and ${left} left over. Rounding up would be for seats or vehicles, not for full bags.${t.en}`,
        interview_zh: `呢題只問裝滿嘅袋，所以唔好向上取整。${nz(row.b)} 乘 ${nz(full)} 等於 ${nz(row.b * full)}，${nz(row.a)} 減 ${nz(row.b * full)} 等於 ${nz(left)}。所以裝滿 ${nz(full)} 袋，剩 ${nz(left)}。如果係問車位先至向上取整，裝滿袋就唔係。${t.zh}`,
        solution: [`${row.b} × ${full} = ${row.b * full}`, `${row.a} − ${row.b * full} = ${left}`],
        solution_zh: [`${row.b} 乘 ${full} 等於 ${row.b * full}`, `${row.a} 減 ${row.b * full} 等於 ${left}`],
        cpa: "abstract",
      });
    }
    case "divCeil": {
      const need = divCeil(row.a, row.b);
      const full = Math.floor(row.a / row.b);
      const left = row.a % row.b;
      return pack(row, {
        value: need,
        q: `${row.a} ${s.thing} each need a seat. One vehicle seats ${row.b}. How many vehicles are needed so that everyone has a seat?${d.en}`,
        q_zh: `${row.a} ${s.thingZh}每人要一個位。每架車有 ${row.b} 個位。要幾多架車先至人人有位？${d.zh}`,
        answer: formatNum(need),
        answer_zh: nz(need),
        expect: { type: "number", value: need },
        interview: left === 0
          ? `${row.b} × ${need} = ${row.a} exactly, so ${need} vehicles give everyone a seat and none are left over.${t.en}`
          : `${row.b} × ${full} = ${row.b * full}, so ${full} vehicles leave ${left} still needing a seat. Those leftover people need one more vehicle. ${need} vehicles are needed. I must not stop at ${full}.${t.en}`,
        interview_zh: left === 0
          ? `${nz(row.b)} 乘 ${nz(need)} 剛剛等於 ${nz(row.a)}，所以 ${nz(need)} 架車人人有位，冇剩。${t.zh}`
          : `${nz(row.b)} 乘 ${nz(full)} 等於 ${nz(row.b * full)}，${nz(full)} 架車仲有 ${nz(left)} 未有位。呢啲人要多一架車。所以要 ${nz(need)} 架。唔可以只答 ${nz(full)}。${t.zh}`,
        solution: [`${row.a} ÷ ${row.b} = ${full} remainder ${left}`, `${need} vehicles`],
        solution_zh: [`${row.a} 除以 ${row.b} 等於 ${full} 餘 ${left}`, `要 ${need} 架車`],
      });
    }
    case "expr": {
      const value = evalMath(row.expr);
      return pack(row, {
        value,
        q: `Find the value of ${row.expr}.${d.en}`,
        q_zh: `計 ${row.expr} 嘅值。${d.zh}`,
        answer: formatNum(value),
        answer_zh: formatNum(value),
        expect: { type: "number", value, tolerance: 0.001 },
        interview: `I do brackets first, then multiplication and division from left to right, then addition and subtraction from left to right. ${row.expr} = ${formatNum(value)}.${t.en}`,
        interview_zh: `我先計括號，再由左至右計乘同除，最後先至加減。${row.expr} 等於 ${formatNum(value)}。${t.zh}`,
        solution: [`${row.expr} = ${formatNum(value)}`],
        solution_zh: [`${row.expr} 等於 ${formatNum(value)}`],
      });
    }
    case "coins": {
      const cents = row.cents.reduce((s, n) => s + n, 0);
      const text = moneyText(cents);
      return pack(row, {
        value: cents / 100,
        q: `Count the coins in the picture. How much money is there altogether?${d.en}`,
        q_zh: `數一數圖入面嘅硬幣，一共有幾多錢？${d.zh}`,
        answer: text,
        answer_zh: text,
        expect: { type: "money", value: cents / 100 },
        interview: `I add only the coins, not the prices on a board. The coins are ${row.cents.map((c) => moneyText(c)).join(" + ")} = ${text}.${t.en}`,
        interview_zh: `我只加硬幣，唔加牌上面嘅價錢。硬幣係 ${row.cents.map((c) => moneyText(c)).join(" 加 ")}，合共 ${text}。${t.zh}`,
        solution: [row.cents.map((c) => moneyText(c)).join(" + ") + " = " + text],
        solution_zh: [row.cents.map((c) => moneyText(c)).join(" 加 ") + " 等於 " + text],
        cpa: "concrete",
        diagramId: "drawCoins",
        params: row.params || {
          coins: Object.entries(
            row.cents.reduce((m, c) => {
              m[c] = (m[c] || 0) + 1;
              return m;
            }, {}),
          ).map(([denom, count]) => ({ denom: Number(denom) / 100, count })),
          board: row.board || [],
        },
      });
    }
    case "enough": {
      const have = row.haveCents;
      const price = row.priceCents;
      const ok = have >= price;
      return pack(row, {
        value: ok ? 1 : 0,
        q: `${s.who} has ${moneyText(have)}. The item costs ${moneyText(price)}. Can ${s.who} pay for it?${d.en}`,
        q_zh: `${s.whoZh}有 ${moneyText(have)}。件貨要 ${moneyText(price)}。${s.whoZh}夠唔夠錢買？${d.zh}`,
        answer: ok ? `Yes. ${moneyText(have)} is enough for ${moneyText(price)}.` : `No. ${moneyText(have)} is not enough for ${moneyText(price)}.`,
        answer_zh: ok ? `夠。${moneyText(have)} 夠俾 ${moneyText(price)}。` : `唔夠。${moneyText(have)} 唔夠俾 ${moneyText(price)}。`,
        expect: { type: "yesno", value: ok },
        interview: `I compare the money in hand with the price. ${moneyText(have)} ${ok ? "is at least" : "is less than"} ${moneyText(price)}, so the answer is ${ok ? "yes" : "no"}.${t.en}`,
        interview_zh: `我將手持嘅錢同價錢比較。${moneyText(have)} ${ok ? "夠" : "少過"} ${moneyText(price)}，所以答案係${ok ? "夠" : "唔夠"}。${t.zh}`,
        solution: [`${moneyText(have)} ? ${moneyText(price)}`],
        solution_zh: [`比較 ${moneyText(have)} 同 ${moneyText(price)}`],
        cpa: "concrete",
      });
    }
    case "exchange": {
      if (row.from % row.into !== 0) fail(unit, row, "exchange does not divide");
      const n = row.from / row.into;
      return pack(row, {
        value: n,
        q: `How many ${moneyText(row.into)} coins make ${moneyText(row.from)} exactly?${d.en}`,
        q_zh: `${moneyText(row.from)} 可以換成幾多個 ${moneyText(row.into)}？${d.zh}`,
        answer: formatNum(n),
        answer_zh: nz(n),
        expect: { type: "number", value: n },
        interview: `This is an exchange inside one coin family, not giving change after a purchase. ${moneyText(row.from)} ÷ ${moneyText(row.into)} = ${n}.${t.en}`,
        interview_zh: `呢題係同一組硬幣嘅兌換，唔係買完之後找贖。${moneyText(row.from)} 除以 ${moneyText(row.into)} 等於 ${nz(n)}。${t.zh}`,
        solution: [`${row.from} ÷ ${row.into} = ${n}`],
        solution_zh: [`${row.from} 除以 ${row.into} 等於 ${n}`],
        cpa: "concrete",
      });
    }
    case "change": {
      const back = row.payCents - row.costCents;
      if (back < 0) fail(unit, row, "change negative");
      return pack(row, {
        value: back / 100,
        q: `${s.who} pays ${moneyText(row.payCents)} for something that costs ${moneyText(row.costCents)}. How much change (找贖) is there?${d.en}`,
        q_zh: `${s.whoZh}俾 ${moneyText(row.payCents)}，件貨要 ${moneyText(row.costCents)}。找贖幾多？${d.zh}`,
        answer: moneyText(back),
        answer_zh: moneyText(back),
        expect: { type: "money", value: back / 100 },
        interview: `Giving change is subtraction of the price from the money paid. ${moneyText(row.payCents)} − ${moneyText(row.costCents)} = ${moneyText(back)}.${t.en}`,
        interview_zh: `找贖就係用俾出嘅錢減價錢。${moneyText(row.payCents)} 減 ${moneyText(row.costCents)} 等於 ${moneyText(back)}。${t.zh}`,
        solution: [`${moneyText(row.payCents)} − ${moneyText(row.costCents)} = ${moneyText(back)}`],
        solution_zh: [`${moneyText(row.payCents)} 減 ${moneyText(row.costCents)} 等於 ${moneyText(back)}`],
      });
    }
    case "compare": {
      const big = Math.max(row.a, row.b);
      const small = Math.min(row.a, row.b);
      return pack(row, {
        value: big,
        q: `Which number is greater, ${row.a} or ${row.b}? Write that number.${d.en}`,
        q_zh: `${row.a} 同 ${row.b}，邊個數大啲？寫出嗰個數。${d.zh}`,
        answer: formatNum(big),
        answer_zh: nz(big),
        expect: { type: "number", value: big },
        interview: `I compare the place values from the left. ${big} is greater than ${small}. The greater number is ${big}.${t.en}`,
        interview_zh: `我由左邊嘅數位開始比較。${nz(big)} 大過 ${nz(small)}。較大嘅數係 ${nz(big)}。${t.zh}`,
        solution: [`max(${row.a}, ${row.b}) = ${big}`],
        solution_zh: [`${row.a} 同 ${row.b} 入面，大嘅係 ${big}`],
        cpa: "abstract",
      });
    }
    case "order": {
      const sorted = [...row.nums].sort((a, b) => a - b);
      const shown = row.nums.join(", ");
      return pack(row, {
        value: sorted[0],
        q: `Write these numbers from smallest to largest: ${shown}.${d.en}`,
        q_zh: `由細到大排列：${shown}。${d.zh}`,
        answer: sorted.join(", "),
        answer_zh: sorted.map(nz).join("、"),
        expect: { type: "sequence", numbers: sorted },
        interview: `I order them by size, not by the order they were written. From smallest to largest they are ${sorted.join(", ")}.${t.en}`,
        interview_zh: `我按大細排，唔好跟題目寫出嚟嘅次序。由細到大係 ${sorted.map(nz).join("、")}。${t.zh}`,
        solution: [sorted.join(", ")],
        solution_zh: [sorted.join("、")],
      });
    }
    case "place": {
      const parts = row.parts;
      const value = parts.reduce((s, p) => s + p.digit * p.value, 0);
      const words = parts.map((p) => `${p.digit} × ${p.value}`).join(" + ");
      return pack(row, {
        value,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `I multiply each digit by its place value, including a zero place, then add. ${words} = ${value}. A zero still holds its place.${t.en}`,
        interview_zh: `我將每位數字乘佢嘅位值，零都要佔住個位，再加埋。${words} 等於 ${value}。${t.zh}`,
        solution: [`${words} = ${value}`],
        solution_zh: [`${words} 等於 ${value}`],
        diagramId: row.diagramId || "drawPlaceValue",
        params: row.params,
        cpa: "pictorial",
      });
    }
    case "next": {
      const value = row.n + row.step;
      return pack(row, {
        value,
        q: `What number is ${row.step} more than ${row.n}?${d.en}`,
        q_zh: `邊個數比 ${row.n} 大 ${row.step}？${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `I count on ${row.step} from ${row.n}. ${row.n} + ${row.step} = ${value}.${t.en}`,
        interview_zh: `我由 ${nz(row.n)} 再數 ${nz(row.step)}。${nz(row.n)} 加 ${nz(row.step)} 等於 ${nz(value)}。${t.zh}`,
        solution: [`${row.n} + ${row.step} = ${value}`],
        solution_zh: [`${row.n} 加 ${row.step} 等於 ${value}`],
      });
    }
    case "clock": {
      const { hour, minute } = row;
      const ang = clockAngles(hour, minute);
      const h12 = hour % 12 === 0 ? 12 : hour % 12;
      const next = h12 === 12 ? 1 : h12 + 1;
      let hand = `The minute hand is at the ${minute}-minute mark.`;
      if (minute === 0) hand = `The minute hand is on 12, so it is exactly ${h12} o'clock. The hour hand is on ${h12}.`;
      else if (minute === 30) hand = `The minute hand is on 6, which is 30 minutes. The hour hand is halfway between ${h12} and ${next}.`;
      else if (minute > 30) hand = `The minute hand shows ${minute} minutes. The hour hand has moved more than halfway from ${h12} toward ${next}, so it is closer to ${next}.`;
      else hand = `The minute hand shows ${minute} minutes. The hour hand has left ${h12} and is still closer to ${h12} than to ${next}.`;
      const h24 = row.h24 ?? hour;
      return pack(row, {
        value: h24 * 60 + minute,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: row.answer || `${h12}:${String(minute).padStart(2, "0")}${h24 >= 12 ? " p.m." : " a.m."}`,
        answer_zh: row.answer_zh || `${h24 >= 12 ? "下午" : "上午"}${h12}點${minute === 0 ? "正" : minute === 30 ? "半" : `${nz(minute)}分`}`,
        expect: { type: "time", h24, minute },
        interview: `I read the two hands separately. ${hand} The time is ${h12}:${String(minute).padStart(2, "0")}${h24 >= 12 ? " p.m." : " a.m."}. The hour-hand angle from 12 is ((${hour % 12}) + ${minute}/60) × 30 = ${formatNum(ang.hour)} degrees.${t.en}`,
        interview_zh: `我分開讀兩支針。分針表示 ${nz(minute)} 分，時針已經由 ${nz(h12)} 向住下一個鐘移動。時間係${h24 >= 12 ? "下午" : "上午"}${nz(h12)}點${minute === 0 ? "正" : minute === 30 ? "半" : `${nz(minute)}分`}。時針由 12 起計嘅角度係 ((${hour % 12}) + ${minute}/60) × 30。${t.zh}`,
        solution: [`hour angle ${formatNum(ang.hour)}°`, `${h12}:${String(minute).padStart(2, "0")}`],
        solution_zh: [`時針角度 ${formatNum(ang.hour)} 度`, `${h12}:${String(minute).padStart(2, "0")}`],
        cpa: "pictorial",
        diagramId: "drawClock",
        params: { hour, minute, label: row.label || "" },
      });
    }
    case "interval": {
      const mins = minutesBetween(row.h1, row.m1, row.h2, row.m2);
      return pack(row, {
        value: mins,
        q: row.stemEn || `How many minutes are there from ${row.h1}:${String(row.m1).padStart(2, "0")} to ${row.h2}:${String(row.m2).padStart(2, "0")}?`,
        q_zh: row.stemZh || `由 ${row.h1}:${String(row.m1).padStart(2, "0")} 到 ${row.h2}:${String(row.m2).padStart(2, "0")}，有幾多分鐘？`,
        answer: `${mins} minutes`,
        answer_zh: `${nz(mins)} 分鐘`,
        expect: { type: "number", value: mins },
        interview: `I can split the interval at the next hour if that helps. From ${row.h1}:${String(row.m1).padStart(2, "0")} to ${row.h2}:${String(row.m2).padStart(2, "0")} is ${mins} minutes.${unit.grade <= 2 ? " This is not more than 60 minutes." : ""}${t.en}`,
        interview_zh: `如果跨過正點，我可以分開兩段嚟加。由 ${row.h1}:${String(row.m1).padStart(2, "0")} 到 ${row.h2}:${String(row.m2).padStart(2, "0")} 係 ${nz(mins)} 分鐘。${unit.grade <= 2 ? "呢段時間冇超過 60 分鐘。" : ""}${t.zh}`,
        solution: [`${mins} minutes`],
        solution_zh: [`${mins} 分鐘`],
        cpa: "abstract",
      });
    }
    case "hours": {
      const h = row.h2 - row.h1;
      if (h <= 0 || h > 12) fail(unit, row, "hour interval");
      return pack(row, {
        value: h,
        q: `A film starts at ${row.h1} o'clock and ends at ${row.h2} o'clock in the same morning. How many hours is that?${d.en}`,
        q_zh: `一套戲喺朝早 ${row.h1} 點開始，${row.h2} 點完。用咗幾多個鐘？${d.zh}`,
        answer: `${h} hours`,
        answer_zh: `${nz(h)} 個鐘`,
        expect: { type: "number", value: h },
        interview: `Both times are o'clock in the same part of the day. I subtract the hours: ${row.h2} − ${row.h1} = ${h}. The interval is in whole hours and is not more than 12 hours.${t.en}`,
        interview_zh: `兩個時間都係正點，而且喺同一個上晝。${nz(row.h2)} 減 ${nz(row.h1)} 等於 ${nz(h)} 個鐘。呢個年級用整數小時計，而且唔超過 12 個鐘。${t.zh}`,
        solution: [`${row.h2} − ${row.h1} = ${h}`],
        solution_zh: [`${row.h2} 減 ${row.h1} 等於 ${h}`],
      });
    }
    case "ruler": {
      const len = row.to - row.from;
      if (len <= 0) fail(unit, row, "ruler length");
      if (unit.grade === 1 && needsBorrow(row.to, row.from)) fail(unit, row, "ruler borrow");
      return pack(row, {
        value: len,
        q: row.stemEn || `The object starts at the ${row.from} cm mark and ends at the ${row.to} cm mark. How long is it?`,
        q_zh: row.stemZh || `件物件由 ${row.from} cm 刻度開始，去到 ${row.to} cm 刻度。佢有幾長？`,
        answer: `${len} cm`,
        answer_zh: `${nz(len)} 厘米`,
        expect: { type: "number", value: len },
        interview: `The object does not start at 0, so I must not read the end mark as the length. The length is ${row.to} − ${row.from} = ${len} cm.${t.en}`,
        interview_zh: `件物件唔係由 0 開始，所以唔可以將末端刻度當成長度。長度係 ${nz(row.to)} 減 ${nz(row.from)}，等於 ${nz(len)} 厘米。${t.zh}`,
        solution: [`${row.to} − ${row.from} = ${len}`],
        solution_zh: [`${row.to} 減 ${row.from} 等於 ${len}`],
        cpa: "concrete",
        diagramId: "drawRuler",
        params: {
          max: Math.max(20, row.to + 1),
          ribbons: [{ name: row.label || "object", from: row.from, to: row.to }],
        },
      });
    }
    case "convert": {
      const value = row.n * row.factor;
      return pack(row, {
        value,
        q: `Convert ${row.n} ${row.from} into ${row.to}.${d.en}`,
        q_zh: `將 ${row.n} ${row.fromZh} 化成 ${row.toZh}。${d.zh}`,
        answer: `${formatNum(value)} ${row.to}`,
        answer_zh: `${formatNum(value)} ${row.toZh}`,
        expect: { type: "number", value },
        interview: `I use the relation 1 ${row.from} = ${row.factor} ${row.to}. ${row.n} × ${row.factor} = ${formatNum(value)}.${t.en}`,
        interview_zh: `我用 1 ${row.fromZh} 等於 ${row.factor} ${row.toZh}。${nz(row.n)} 乘 ${row.factor} 等於 ${formatNum(value)}。${t.zh}`,
        solution: [`${row.n} × ${row.factor} = ${formatNum(value)}`],
        solution_zh: [`${row.n} 乘 ${row.factor} 等於 ${formatNum(value)}`],
      });
    }
    case "perimeter": {
      const value = 2 * (row.l + row.w);
      return pack(row, {
        value,
        q: `A rectangle is ${row.l} cm long and ${row.w} cm wide. Find its perimeter (周界).${d.en}`,
        q_zh: `一個長方形長 ${row.l} cm，闊 ${row.w} cm。求佢嘅周界。${d.zh}`,
        answer: `${value} cm`,
        answer_zh: `${nz(value)} 厘米`,
        expect: { type: "number", value },
        interview: `The 周界 is the total length of the boundary. A rectangle has two lengths and two widths, so the 周界 is 2 × (${row.l} + ${row.w}) = ${value} cm. The Hong Kong term is 周界.${t.en}`,
        interview_zh: `周界係邊界嘅總長度。長方形有兩條長同兩條闊，所以周界係 2 乘（${nz(row.l)} 加 ${nz(row.w)}），等於 ${nz(value)} 厘米。香港課程用「周界」。${t.zh}`,
        solution: [`2 × (${row.l} + ${row.w}) = ${value}`],
        solution_zh: [`2 乘（${row.l} 加 ${row.w}）等於 ${value}`],
      });
    }
    case "perimeterMissing": {
      const width = row.perimeter / 2 - row.l;
      if (!Number.isInteger(width) || width <= 0) fail(unit, row, "width");
      return pack(row, {
        value: width,
        q: `The 周界 of a rectangle is ${row.perimeter} cm. The length is ${row.l} cm. Find the width.${d.en}`,
        q_zh: `一個長方形嘅周界係 ${row.perimeter} cm，長係 ${row.l} cm。求闊。${d.zh}`,
        answer: `${width} cm`,
        answer_zh: `${nz(width)} 厘米`,
        expect: { type: "number", value: width },
        interview: `Half of the 周界 is one length plus one width. ${row.perimeter} ÷ 2 = ${row.perimeter / 2}. Then ${row.perimeter / 2} − ${row.l} = ${width} cm. I do not use a letter as an unknown; I undo the steps.${t.en}`,
        interview_zh: `周界嘅一半係一條長加一條闊。${nz(row.perimeter)} 除以 2 等於 ${nz(row.perimeter / 2)}。再減 ${nz(row.l)}，闊係 ${nz(width)} 厘米。呢度我用逆算，未用字母代表未知數。${t.zh}`,
        solution: [`${row.perimeter} ÷ 2 − ${row.l} = ${width}`],
        solution_zh: [`${row.perimeter} 除以 2 再減 ${row.l} 等於 ${width}`],
      });
    }
    case "areaRect": {
      const value = row.l * row.w;
      return pack(row, {
        value,
        q: `A rectangle is ${row.l} cm by ${row.w} cm. Find its area.${d.en}`,
        q_zh: `一個長方形係 ${row.l} cm 乘 ${row.w} cm。求面積。${d.zh}`,
        answer: `${value} cm²`,
        answer_zh: `${nz(value)} 平方厘米`,
        expect: { type: "number", value },
        interview: `The area of a rectangle is length times width. ${row.l} × ${row.w} = ${value} square centimetres.${t.en}`,
        interview_zh: `長方形面積係長乘闊。${nz(row.l)} 乘 ${nz(row.w)} 等於 ${nz(value)} 平方厘米。${t.zh}`,
        solution: [`${row.l} × ${row.w} = ${value}`],
        solution_zh: [`${row.l} 乘 ${row.w} 等於 ${value}`],
      });
    }
    case "areaTri": {
      const value = triangleArea(row.base, row.height);
      return pack(row, {
        value,
        q: `A triangle has base ${row.base} cm. The perpendicular height to that base is ${row.height} cm.${row.slant ? ` Another side is ${row.slant} cm.` : ""} Find the area.${d.en}`,
        q_zh: `一個三角形底係 ${row.base} cm，對應嘅垂直高係 ${row.height} cm。${row.slant ? `另外一條邊係 ${row.slant} cm。` : ""}求面積。${d.zh}`,
        answer: `${value} cm²`,
        answer_zh: `${nz(value)} 平方厘米`,
        expect: { type: "number", value },
        interview: `The area is 1/2 × base × perpendicular height. 1/2 × ${row.base} × ${row.height} = ${value} cm². ${row.slant ? `The side of ${row.slant} cm is slanted, so I do not use it as the height.` : ""}${t.en}`,
        interview_zh: `三角形面積係二分之一乘底乘垂直高。二分之一乘 ${nz(row.base)} 乘 ${nz(row.height)} 等於 ${nz(value)} 平方厘米。${row.slant ? `${nz(row.slant)} 厘米嗰條係斜邊，唔可以當高。` : ""}${t.zh}`,
        solution: [`1/2 × ${row.base} × ${row.height} = ${value}`],
        solution_zh: [`二分之一乘 ${row.base} 乘 ${row.height} 等於 ${value}`],
        cpa: "pictorial",
      });
    }
    case "areaPara": {
      const value = row.base * row.height;
      return pack(row, {
        value,
        q: `A parallelogram has base ${row.base} cm and perpendicular height ${row.height} cm.${row.slant ? ` The slanted side is ${row.slant} cm.` : ""} Find the area.${d.en}`,
        q_zh: `一個平行四邊形底係 ${row.base} cm，垂直高係 ${row.height} cm。${row.slant ? `斜邊係 ${row.slant} cm。` : ""}求面積。${d.zh}`,
        answer: `${value} cm²`,
        answer_zh: `${nz(value)} 平方厘米`,
        expect: { type: "number", value },
        interview: `The area is base times the perpendicular height, not the slanted side. ${row.base} × ${row.height} = ${value} cm².${row.slant ? ` I do not multiply by ${row.slant}.` : ""}${t.en}`,
        interview_zh: `面積係底乘垂直高，唔係乘斜邊。${nz(row.base)} 乘 ${nz(row.height)} 等於 ${nz(value)} 平方厘米。${row.slant ? `我唔會乘 ${nz(row.slant)}。` : ""}${t.zh}`,
        solution: [`${row.base} × ${row.height} = ${value}`],
        solution_zh: [`${row.base} 乘 ${row.height} 等於 ${value}`],
      });
    }
    case "areaTrap": {
      const value = trapArea(row.a, row.b, row.h);
      return pack(row, {
        value,
        q: `A trapezium has parallel sides ${row.a} cm and ${row.b} cm. The perpendicular height is ${row.h} cm. Find the area.${d.en}`,
        q_zh: `一個梯形嘅兩條平行邊係 ${row.a} cm 同 ${row.b} cm，垂直高係 ${row.h} cm。求面積。${d.zh}`,
        answer: `${value} cm²`,
        answer_zh: `${nz(value)} 平方厘米`,
        expect: { type: "number", value },
        interview: `The Hong Kong name is trapezium (梯形), a quadrilateral with one pair of parallel sides. The area is (${row.a} + ${row.b}) ÷ 2 × ${row.h} = ${value} cm².${t.en}`,
        interview_zh: `香港叫 trapezium 做梯形，即係只有一組對邊平行嘅四邊形。面積係（${nz(row.a)} 加 ${nz(row.b)}）除以 2，再乘 ${nz(row.h)}，等於 ${nz(value)} 平方厘米。${t.zh}`,
        solution: [`(${row.a} + ${row.b}) / 2 × ${row.h} = ${value}`],
        solution_zh: [`（${row.a} 加 ${row.b}）除以 2 再乘 ${row.h} 等於 ${value}`],
      });
    }
    case "volume": {
      const value = row.l * row.w * row.h;
      return pack(row, {
        value,
        q: `A cuboid is ${row.l} cm by ${row.w} cm by ${row.h} cm. Find its volume.${d.en}`,
        q_zh: `一個長方體係 ${row.l} cm、${row.w} cm、${row.h} cm。求體積。${d.zh}`,
        answer: `${value} cm³`,
        answer_zh: `${nz(value)} 立方厘米`,
        expect: { type: "number", value },
        interview: `The volume of a cuboid is length × width × height. ${row.l} × ${row.w} × ${row.h} = ${value} cubic centimetres.${t.en}`,
        interview_zh: `長方體體積係長乘闊乘高。${nz(row.l)} 乘 ${nz(row.w)} 乘 ${nz(row.h)} 等於 ${nz(value)} 立方厘米。${t.zh}`,
        solution: [`${row.l} × ${row.w} × ${row.h} = ${value}`],
        solution_zh: [`${row.l} 乘 ${row.w} 乘 ${row.h} 等於 ${value}`],
        cpa: "concrete",
      });
    }
    case "displace": {
      const value = row.l * row.w * row.h;
      return pack(row, {
        value,
        q: `A solid ${row.l} cm by ${row.w} cm by ${row.h} cm is fully pushed under water. How many millilitres of water does it displace? Use 1 cm³ = 1 mL.${d.en}`,
        q_zh: `一件 ${row.l} cm、${row.w} cm、${row.h} cm 嘅實心物件完全浸入水中。用排水法，佢排開幾多毫升水？用 1 cm³ = 1 mL。${d.zh}`,
        answer: `${value} mL`,
        answer_zh: `${nz(value)} 毫升`,
        expect: { type: "number", value },
        interview: `The volume is ${row.l} × ${row.w} × ${row.h} = ${value} cm³. At this grade, 1 cm³ = 1 mL, so the displaced water is ${value} mL.${t.en}`,
        interview_zh: `體積係 ${nz(row.l)} 乘 ${nz(row.w)} 乘 ${nz(row.h)}，等於 ${nz(value)} 立方厘米。呢個年級用 1 立方厘米等於 1 毫升，所以排水 ${nz(value)} 毫升。${t.zh}`,
        solution: [`${row.l} × ${row.w} × ${row.h} = ${value} cm³ = ${value} mL`],
        solution_zh: [`${row.l} 乘 ${row.w} 乘 ${row.h} 等於 ${value} 立方厘米，即 ${value} 毫升`],
      });
    }
    case "average": {
      const value = average(row.nums);
      if (!Number.isInteger(value * 2) && !Number.isInteger(value)) {
        // allow .5
      }
      if (Math.round(value * 1000) !== value * 1000 && !Number.isInteger(value)) {
        if (Math.abs(value * 2 - Math.round(value * 2)) > 1e-9 && Math.abs(value * 10 - Math.round(value * 10)) > 1e-6) {
          fail(unit, row, "messy average");
        }
      }
      return pack(row, {
        value,
        q: `Find the average of these numbers: ${row.nums.join(", ")}.${d.en}`,
        q_zh: `求呢啲數嘅平均數：${row.nums.join("、")}。${d.zh}`,
        answer: formatNum(value),
        answer_zh: formatNum(value),
        expect: { type: "number", value, tolerance: 0.001 },
        interview: `The average is the total divided by how many numbers there are. There are ${row.nums.length} numbers. Their sum is ${row.nums.reduce((a, b) => a + b, 0)}. Divided by ${row.nums.length} the average is ${formatNum(value)}.${t.en}`,
        interview_zh: `平均數係總和除以個數。一共 ${nz(row.nums.length)} 個數，總和係 ${nz(row.nums.reduce((a, b) => a + b, 0))}。除以 ${nz(row.nums.length)}，平均數係 ${formatNum(value)}。${t.zh}`,
        solution: [`sum ${row.nums.reduce((a, b) => a + b, 0)} ÷ ${row.nums.length} = ${formatNum(value)}`],
        solution_zh: [`總和 ${row.nums.reduce((a, b) => a + b, 0)} 除以 ${row.nums.length} 等於 ${formatNum(value)}`],
      });
    }
    case "averageMissing": {
      const known = row.nums.reduce((a, b) => a + b, 0);
      const total = row.average * row.count;
      const missing = total - known;
      if (missing < 0) fail(unit, row, "negative missing");
      return pack(row, {
        value: missing,
        q: `The average of ${row.count} numbers is ${row.average}. ${row.nums.length} of them are ${row.nums.join(", ")}. Find the missing number.${d.en}`,
        q_zh: `${row.count} 個數嘅平均數係 ${row.average}。其中 ${row.nums.join("、")} 已經知道。求剩低嗰個數。${d.zh}`,
        answer: formatNum(missing),
        answer_zh: formatNum(missing),
        expect: { type: "number", value: missing },
        interview: `If the average is ${row.average} and there are ${row.count} numbers, the total is ${row.average} × ${row.count} = ${total}. The known numbers add up to ${known}. The missing number is ${total} − ${known} = ${missing}.${t.en}`,
        interview_zh: `平均數係 ${row.average}，有 ${nz(row.count)} 個數，總和就係 ${row.average} 乘 ${row.count}，等於 ${total}。已知嘅數加埋係 ${known}。剩低嗰個數係 ${total} 減 ${known}，等於 ${missing}。${t.zh}`,
        solution: [`${row.average} × ${row.count} − ${known} = ${missing}`],
        solution_zh: [`${row.average} 乘 ${row.count} 減 ${known} 等於 ${missing}`],
      });
    }
    case "speed": {
      const value = row.distance / row.hours;
      if (!Number.isFinite(value) || value < 0) fail(unit, row, "speed");
      if (Math.abs(value - Math.round(value * 100) / 100) > 1e-9) fail(unit, row, "messy speed");
      const shown = Math.round(value * 100) / 100;
      return pack(row, {
        value: shown,
        q: `A boat travels ${row.distance} km in ${row.hours} hours, moving the whole time. What is its speed in km/h?${d.en}`,
        q_zh: `一艘船行 ${row.distance} km，用咗 ${row.hours} 小時，期間冇停。速率係每小時幾多公里？${d.zh}`,
        answer: `${formatNum(shown)} km/h`,
        answer_zh: `每小時 ${formatNum(shown)} 公里`,
        expect: { type: "number", value: shown, tolerance: 0.001 },
        interview: `Speed is distance divided by time. ${row.distance} ÷ ${row.hours} = ${formatNum(shown)} km/h.${t.en}`,
        interview_zh: `速率係距離除以時間。${row.distance} 除以 ${row.hours} 等於每小時 ${formatNum(shown)} 公里。${t.zh}`,
        solution: [`${row.distance} ÷ ${row.hours} = ${formatNum(shown)}`],
        solution_zh: [`${row.distance} 除以 ${row.hours} 等於 ${formatNum(shown)}`],
      });
    }
    case "speedRest": {
      const totalH = row.moveHours + row.restHours;
      const value = row.distance / totalH;
      return pack(row, {
        value,
        q: `A walker covers ${row.distance} km. The walking takes ${row.moveHours} hours and a rest takes ${row.restHours} hour. Find the average speed for the whole time, including the rest.${d.en}`,
        q_zh: `有人行咗 ${row.distance} km。行路用 ${row.moveHours} 小時，休息用 ${row.restHours} 小時。求包括休息在內嘅平均速率。${d.zh}`,
        answer: `${formatNum(value)} km/h`,
        answer_zh: `每小時 ${formatNum(value)} 公里`,
        expect: { type: "number", value, tolerance: 0.001 },
        interview: `The question says including the rest, so the time is ${row.moveHours} + ${row.restHours} = ${totalH} hours. Average speed is ${row.distance} ÷ ${totalH} = ${formatNum(value)} km/h. I must not divide by the moving time only.${t.en}`,
        interview_zh: `題目話包括休息，所以時間係 ${row.moveHours} 加 ${row.restHours}，等於 ${totalH} 小時。平均速率係 ${row.distance} 除以 ${totalH}，等於每小時 ${formatNum(value)} 公里。唔可以只用行路嗰段時間。${t.zh}`,
        solution: [`${row.distance} ÷ ${totalH} = ${formatNum(value)}`],
        solution_zh: [`${row.distance} 除以 ${totalH} 等於 ${formatNum(value)}`],
      });
    }
    case "kmhMs": {
      const fr = kmhToMsFraction(row.kmh);
      return pack(row, {
        value: fr[0] / fr[1],
        q: `Convert ${row.kmh} km/h into m/s.${d.en}`,
        q_zh: `將每小時 ${row.kmh} 公里化成每秒幾多米。${d.zh}`,
        answer: `${formatFrac(fr, false)} m/s`,
        answer_zh: `每秒 ${formatFrac(fr, false)} 米`,
        expect: {
          type: "any",
          of: [
            { type: "fraction", num: fr[0], den: fr[1], lowest: false },
            { type: "number", value: fr[0] / fr[1], tolerance: 0.01 },
          ],
        },
        interview: `1 km/h = 1000/3600 m/s = 5/18 m/s. So ${row.kmh} km/h = ${row.kmh} × 5/18 = ${formatFrac(fr, false)} m/s.${t.en}`,
        interview_zh: `每小時 1 公里等於 1000/3600 米每秒，即係 5/18 米每秒。所以每小時 ${row.kmh} 公里等於 ${row.kmh} 乘 5/18，即係每秒 ${formatFrac(fr, false)} 米。${t.zh}`,
        solution: [`${row.kmh} × 5/18 = ${formatFrac(fr, false)}`],
        solution_zh: [`${row.kmh} 乘 5/18 等於 ${formatFrac(fr, false)}`],
      });
    }
    case "round": {
      const value = roundOff(row.n, row.place);
      const placeName = { 10: "ten", 100: "hundred", 1000: "thousand", 10000: "ten thousand" }[row.place];
      const placeZh = { 10: "十位", 100: "百位", 1000: "千位", 10000: "萬位" }[row.place];
      return pack(row, {
        value,
        q: `Round off ${row.n} to the nearest ${placeName}.${d.en}`,
        q_zh: `用四捨五入法，將 ${row.n} 取到最接近嘅${placeZh}。${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `I look at the digit just below the ${placeName}s. Rounding off ${row.n} to the nearest ${placeName} gives ${value}.${t.en}`,
        interview_zh: `我睇${placeZh}下面嗰一位，用四捨五入法。${row.n} 取到最接近嘅${placeZh}係 ${nz(value)}。${t.zh}`,
        solution: [`${row.n} → ${value}`],
        solution_zh: [`${row.n} 四捨五入成為 ${value}`],
      });
    }
    case "roundSmallest": {
      const value = smallestRoundingTo(row.target, row.place);
      return pack(row, {
        value,
        q: `What is the smallest whole number that rounds off to ${row.target} when rounded to the nearest ${row.place === 1000 ? "thousand" : "hundred"}?${d.en}`,
        q_zh: `邊個係最小嘅整數，用四捨五入法取到最接近嘅${row.place === 1000 ? "千位" : "百位"}之後會變成 ${row.target}？${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `Halfway rounds up. The smallest whole number that rounds to ${row.target} is ${row.target} minus half of ${row.place}, which is ${value}. One less, ${value - 1}, rounds the other way.${t.en}`,
        interview_zh: `剛好一半會向上入。最小那個整數係 ${nz(row.target)} 減 ${nz(row.place / 2)}，即係 ${nz(value)}。再細 1 嘅 ${nz(value - 1)} 會去另一邊。${t.zh}`,
        solution: [`${row.target} − ${row.place / 2} = ${value}`],
        solution_zh: [`${row.target} 減 ${row.place / 2} 等於 ${value}`],
      });
    }
    case "hcf": {
      const value = hcf(row.a, row.b);
      return pack(row, {
        value,
        q: `Find the HCF (highest common factor, 最大公因數) of ${row.a} and ${row.b}.${d.en}`,
        q_zh: `求 ${row.a} 同 ${row.b} 嘅最大公因數（HCF）。${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `The HCF is the greatest whole number that is a factor of both. The HCF of ${row.a} and ${row.b} is ${value}. The Hong Kong term is 最大公因數, not 最大公約數.${t.en}`,
        interview_zh: `最大公因數係同時可以整除兩個數嘅最大整數。${nz(row.a)} 同 ${nz(row.b)} 嘅最大公因數係 ${nz(value)}。香港用「最大公因數」。${t.zh}`,
        solution: [`HCF(${row.a}, ${row.b}) = ${value}`],
        solution_zh: [`最大公因數係 ${value}`],
      });
    }
    case "lcm": {
      const value = lcm(row.a, row.b);
      return pack(row, {
        value,
        q: `Find the LCM (least common multiple, 最小公倍數) of ${row.a} and ${row.b}.${d.en}`,
        q_zh: `求 ${row.a} 同 ${row.b} 嘅最小公倍數。${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `The least common multiple is the smallest positive common multiple. LCM of ${row.a} and ${row.b} is ${value}. I do not multiply them and stop if they share a factor.${t.en}`,
        interview_zh: `最小公倍數係最小嘅正公倍數。${nz(row.a)} 同 ${nz(row.b)} 嘅最小公倍數係 ${nz(value)}。如果兩個數有公因數，唔好直接將佢哋相乘就當答案。${t.zh}`,
        solution: [`LCM(${row.a}, ${row.b}) = ${value}`],
        solution_zh: [`最小公倍數係 ${value}`],
      });
    }
    case "prime": {
      const yes = isPrime(row.n);
      return pack(row, {
        value: yes ? 1 : 0,
        q: `Is ${row.n} a prime number? Answer yes or no.${d.en}`,
        q_zh: `${row.n} 係唔係質數？答係或者唔係。${d.zh}`,
        answer: yes ? "Yes" : "No",
        answer_zh: yes ? "係" : "唔係",
        expect: { type: "yesno", value: yes },
        interview: yes
          ? `${row.n} has exactly two different factors, 1 and itself, so it is prime.${t.en}`
          : `${row.n} is not prime. 1 is not prime, and a composite number has a factor other than 1 and itself.${t.en} Factors of ${row.n}: ${factorsOf(row.n).join(", ")}.`,
        interview_zh: yes
          ? `${nz(row.n)} 的因數只有 1 同佢自己，所以係質數。${t.zh}`
          : `${nz(row.n)} 唔係質數。1 唔係質數；合成數仲有其他因數。${nz(row.n)} 嘅因數有 ${factorsOf(row.n).join("、")}。${t.zh}`,
        solution: [`factors: ${factorsOf(row.n).join(", ")}`],
        solution_zh: [`因數：${factorsOf(row.n).join("、")}`],
      });
    }
    case "decimalAdd":
    case "decimalSub":
    case "decimalMul":
    case "decimalDiv": {
      const value =
        row.op === "decimalAdd" ? decAdd(row.a, row.b) :
        row.op === "decimalSub" ? decSub(row.a, row.b) :
        row.op === "decimalMul" ? decMul(row.a, row.b) :
        decDiv(row.a, row.b);
      if (value < 0) fail(unit, row, "negative decimal");
      const sign = { decimalAdd: "+", decimalSub: "−", decimalMul: "×", decimalDiv: "÷" }[row.op];
      const signZh = { decimalAdd: "加", decimalSub: "減", decimalMul: "乘", decimalDiv: "除以" }[row.op];
      return pack(row, {
        value,
        q: `Calculate ${row.a} ${sign} ${row.b}.${row.round ? ` Give the answer to the nearest ${row.round}.` : ""}${d.en}`,
        q_zh: `計 ${row.a} ${signZh} ${row.b}。${d.zh}`,
        answer: formatNum(value),
        answer_zh: formatNum(value),
        expect: { type: "number", value, tolerance: 0.001 },
        interview: `I keep the decimal points lined up when I add or subtract, and I count decimal places when I multiply. ${row.a} ${sign} ${row.b} = ${formatNum(value)}. A long division may be rounded; the term 循環小數 is not required.${t.en}`,
        interview_zh: `加減要對齊小數點，乘法要數小數位。${row.a} ${signZh} ${row.b} 等於 ${formatNum(value)}。長除法可以四捨五入，課程唔要求「循環小數」呢個名詞。${t.zh}`,
        solution: [`${row.a} ${sign} ${row.b} = ${formatNum(value)}`],
        solution_zh: [`${row.a} ${signZh} ${row.b} 等於 ${formatNum(value)}`],
      });
    }
    case "fracSame": {
      const fr = row.minus ? fracSub(row.parts[0], row.parts[1]) : fracAdd(row.parts);
      if (fr[0] < 0) fail(unit, row, "negative fraction");
      if (unit.grade === 3 && fr[0] > fr[1]) fail(unit, row, "P.3 fraction greater than 1");
      const text = formatFrac(fr, true);
      const shown = row.parts.map((p) => `${p[0]}/${p[1]}`).join(row.minus ? " − " : " + ");
      return pack(row, {
        value: fr[0] / fr[1],
        q: `Calculate ${shown}. The denominators are the same.${d.en}`,
        q_zh: `計 ${shown}。分母相同。${d.zh}`,
        answer: text,
        answer_zh: text,
        expect: { type: "fraction", num: fr[0], den: fr[1], lowest: false },
        interview: `The denominators are the same, so I add or subtract the numerators and keep the denominator. ${shown} = ${text}.${unit.grade === 3 ? " The result is not greater than 1." : ""}${t.en}`,
        interview_zh: `分母相同，所以分子相加或者相減，分母不變。${shown} 等於 ${text}。${unit.grade === 3 ? "結果唔大於 1。" : ""}${t.zh}`,
        solution: [`${shown} = ${text}`],
        solution_zh: [`${shown} 等於 ${text}`],
        cpa: unit.grade === 3 ? "pictorial" : "abstract",
      });
    }
    case "fracUnlike": {
      const fr = fracAdd(row.parts);
      const text = formatFrac(fr, true);
      const shown = row.parts.map((p) => `${p[0]}/${p[1]}`).join(" + ");
      return pack(row, {
        value: fr[0] / fr[1],
        q: `Calculate ${shown}.${d.en}`,
        q_zh: `計 ${shown}。${d.zh}`,
        answer: text,
        answer_zh: text,
        expect: { type: "fraction", num: fr[0], den: fr[1], lowest: false },
        interview: `The denominators are different, so I first write equivalent fractions with a common denominator, then add. ${shown} = ${text}.${t.en}`,
        interview_zh: `分母不同，我先寫成同分母嘅等值分數，再相加。${shown} 等於 ${text}。${t.zh}`,
        solution: [`${shown} = ${text}`],
        solution_zh: [`${shown} 等於 ${text}`],
      });
    }
    case "fracMul": {
      const fr = fracMul(row.a, row.b);
      const text = formatFrac(fr, true);
      return pack(row, {
        value: fr[0] / fr[1],
        q: `Calculate ${row.a[0]}/${row.a[1]} × ${row.b[0] === 1 && row.whole ? row.whole : `${row.b[0]}/${row.b[1]}`}.${d.en}`,
        q_zh: `計 ${row.a[0]}/${row.a[1]} 乘 ${row.b[0] === 1 && row.whole ? row.whole : `${row.b[0]}/${row.b[1]}`}。${d.zh}`,
        answer: text,
        answer_zh: text,
        expect: { type: "fraction", num: fr[0], den: fr[1], lowest: false },
        interview: `I multiply the numerators and multiply the denominators, then simplify if needed. The value is ${text}.${t.en}`,
        interview_zh: `分子乘分子，分母乘分母，有需要先約簡。答案係 ${text}。${t.zh}`,
        solution: [`${text}`],
        solution_zh: [`${text}`],
      });
    }
    case "fracOf": {
      const fr = fracMul([row.num, row.den], [row.whole, 1]);
      if (fr[1] !== 1) fail(unit, row, "fraction of a whole not integer");
      return pack(row, {
        value: fr[0],
        q: `Find ${row.num}/${row.den} of ${row.whole} ${s.thing}.${d.en}`,
        q_zh: `求 ${row.whole} ${s.thingZh}嘅 ${row.num}/${row.den}。${d.zh}`,
        answer: formatNum(fr[0]),
        answer_zh: nz(fr[0]),
        expect: { type: "number", value: fr[0] },
        interview: `${row.num}/${row.den} of ${row.whole} is ${row.whole} ÷ ${row.den} × ${row.num} = ${fr[0]}.${t.en}`,
        interview_zh: `${row.whole} 嘅 ${row.num}/${row.den} 等於 ${row.whole} 除以 ${row.den} 再乘 ${row.num}，等於 ${nz(fr[0])}。${t.zh}`,
        solution: [`${row.whole} ÷ ${row.den} × ${row.num} = ${fr[0]}`],
        solution_zh: [`${row.whole} 除以 ${row.den} 乘 ${row.num} 等於 ${fr[0]}`],
      });
    }
    case "fracDiv": {
      const fr = fracDiv(row.a, row.b);
      const text = formatFrac(fr, true);
      return pack(row, {
        value: fr[0] / fr[1],
        q: `Calculate ${row.a[0]}/${row.a[1]} ÷ ${row.b[0]}/${row.b[1]}.${d.en}`,
        q_zh: `計 ${row.a[0]}/${row.a[1]} 除以 ${row.b[0]}/${row.b[1]}。${d.zh}`,
        answer: text,
        answer_zh: text,
        expect: { type: "fraction", num: fr[0], den: fr[1], lowest: false },
        interview: `To divide by a fraction I multiply by its reciprocal. ${row.a[0]}/${row.a[1]} ÷ ${row.b[0]}/${row.b[1]} = ${text}.${t.en}`,
        interview_zh: `除以一個分數，等於乘佢嘅倒數。${row.a[0]}/${row.a[1]} 除以 ${row.b[0]}/${row.b[1]} 等於 ${text}。${t.zh}`,
        solution: [text],
        solution_zh: [text],
      });
    }
    case "percentConvert": {
      return pack(row, {
        value: row.kind === "toPercent" ? row.decimal * 100 : row.percent,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: row.answer,
        answer_zh: row.answer_zh,
        expect: row.expect,
        interview: row.interview,
        interview_zh: row.interview_zh,
        solution: row.solution,
        solution_zh: row.solution_zh,
      });
    }
    case "percentOf": {
      const value = percentOf(row.part, row.whole);
      if (!Number.isInteger(value)) fail(unit, row, "percent not whole");
      return pack(row, {
        value,
        q: `${row.part} ${s.thing} out of ${row.whole} are red. What percentage are red?${d.en}`,
        q_zh: `${row.whole} ${s.thingZh}入面有 ${row.part} 個係紅色。紅色佔百分之幾？${d.zh}`,
        answer: `${value}%`,
        answer_zh: `百分之${nz(value)}`,
        expect: { type: "percent", value },
        interview: `This is the allowed question “what percentage of ${row.whole} is ${row.part}”. ${row.part}/${row.whole} = ${value}/100, so the answer is ${value}%.${t.en}`,
        interview_zh: `呢題係課程容許嘅「${nz(row.part)} 是 ${nz(row.whole)} 的百分之幾」。${row.part}/${row.whole} 等於 ${value}/100，所以係 ${value}%。${t.zh}`,
        solution: [`${row.part}/${row.whole} = ${value}%`],
        solution_zh: [`${row.part}/${row.whole} 等於 ${value}%`],
      });
    }
    case "findPercent": {
      const value = findPercent(row.pct, row.whole);
      return pack(row, {
        value,
        q: `Find ${row.pct}% of ${row.whole}.${d.en}`,
        q_zh: `求 ${row.whole} 嘅 ${row.pct}%。${d.zh}`,
        answer: formatNum(value),
        answer_zh: formatNum(value),
        expect: { type: "number", value, tolerance: 0.001 },
        interview: `${row.pct}% of ${row.whole} is ${row.whole} × ${row.pct}/100 = ${formatNum(value)}. This is an allowed 6N4 question.${t.en}`,
        interview_zh: `${row.whole} 嘅 ${row.pct}% 等於 ${row.whole} 乘 ${row.pct}/100，即係 ${formatNum(value)}。呢類係百分數（二）容許嘅題目。${t.zh}`,
        solution: [`${row.whole} × ${row.pct}/100 = ${formatNum(value)}`],
        solution_zh: [`${row.whole} 乘 ${row.pct}/100 等於 ${formatNum(value)}`],
      });
    }
    case "percentInc":
    case "percentDec": {
      const value = row.op === "percentInc" ? increasedBy(row.base, row.pct) : decreasedBy(row.base, row.pct);
      const word = row.op === "percentInc" ? "increased" : "decreased";
      const wordZh = row.op === "percentInc" ? "增加了" : "減少了";
      return pack(row, {
        value,
        q: `${row.base} is ${word} by ${row.pct}%. What is the new amount?${d.en}`,
        q_zh: `${row.base} ${wordZh} ${row.pct}% 之後係幾多？${d.zh}`,
        answer: formatNum(value),
        answer_zh: formatNum(value),
        expect: { type: "number", value, tolerance: 0.001 },
        interview: `${row.pct}% of ${row.base} is ${formatNum(Math.abs(value - row.base))}. I ${word === "increased" ? "add" : "subtract"} that. The new amount is ${formatNum(value)}. This is “${word} by ${row.pct}%”, not “${word} by what percent”.${t.en}`,
        interview_zh: `${row.base} 嘅 ${row.pct}% 係 ${formatNum(Math.abs(value - row.base))}。我${word === "increased" ? "加上" : "減去"}佢。新數係 ${formatNum(value)}。呢題係「${wordZh} ${row.pct}%」，唔係「${wordZh}百分之幾」。${t.zh}`,
        solution: [`${formatNum(value)}`],
        solution_zh: [`${formatNum(value)}`],
      });
    }
    case "originalPct": {
      const value = originalFromPercent(row.pct, row.part);
      return pack(row, {
        value,
        q: `${row.pct}% of a number is ${row.part}. Find the number.${d.en}`,
        q_zh: `一個數嘅 ${row.pct}% 係 ${row.part}。求嗰個數。${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `Finding the original amount is an equation of the 6A1 type, not a 6N4 discount. ${row.pct}% of the number is ${row.part}, so the number is ${row.part} ÷ ${row.pct}% = ${value}. There is no discount and no interest in this question.${t.en}`,
        interview_zh: `由百分數求原數屬簡易方程（二），唔係折扣。個數嘅 ${row.pct}% 係 ${row.part}，所以個數係 ${row.part} 除以 ${row.pct}%，等於 ${nz(value)}。呢題冇折扣，亦都冇利息。${t.zh}`,
        solution: [`${row.part} × 100 ÷ ${row.pct} = ${value}`],
        solution_zh: [`${row.part} 乘 100 除以 ${row.pct} 等於 ${value}`],
      });
    }
    case "substitute": {
      const value = row.coef * row.x + (row.add || 0);
      const expr = row.add ? `${row.coef}${row.letter} + ${row.add}` : `${row.coef}${row.letter}`;
      return pack(row, {
        value,
        q: `If ${row.letter} = ${row.x}, find the value of ${expr}.${d.en}`,
        q_zh: `如果 ${row.letter} 等於 ${row.x}，求 ${expr} 嘅值。${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `I replace ${row.letter} with ${row.x}. ${expr} = ${row.coef} × ${row.x}${row.add ? ` + ${row.add}` : ""} = ${value}.${t.en}`,
        interview_zh: `我將 ${row.letter} 換成 ${row.x}。${expr} 等於 ${row.coef} 乘 ${row.x}${row.add ? ` 加 ${row.add}` : ""}，等於 ${nz(value)}。${t.zh}`,
        solution: [`${value}`],
        solution_zh: [`${value}`],
      });
    }
    case "equation": {
      const value = solveLinear(row.p, row.q, row.r);
      return pack(row, {
        value,
        q: `Solve ${row.p === 1 ? "x" : `${row.p}x`} + ${row.q} = ${row.r}.${d.en}`,
        q_zh: `解方程 ${row.p === 1 ? "x" : `${row.p}x`} + ${row.q} = ${row.r}。${d.zh}`,
        answer: `x = ${value}`,
        answer_zh: `x 等於 ${nz(value)}`,
        expect: { type: "number", value },
        interview: `I undo the steps. Subtract ${row.q}, then divide by ${row.p}. x = ${value}. Check: ${row.p} × ${value} + ${row.q} = ${row.r}.${t.en}`,
        interview_zh: `我逐步逆算。先減 ${nz(row.q)}，再除以 ${nz(row.p)}。x 等於 ${nz(value)}。驗算：${row.p} 乘 ${value} 加 ${row.q} 等於 ${row.r}。${t.zh}`,
        solution: [`x = ${value}`],
        solution_zh: [`x 等於 ${value}`],
      });
    }
    case "circ": {
      const value = circumference(row.r, row.piNum || 22, row.piDen || 7);
      const pi = `${row.piNum || 22}/${row.piDen || 7}`;
      return pack(row, {
        value,
        q: `The radius of a circle is ${row.r} cm. Take π = ${pi}. Find the circumference (圓周).${d.en}`,
        q_zh: `一個圓嘅半徑係 ${row.r} cm。圓周率用 ${pi}。求圓周。${d.zh}`,
        answer: `${value} cm`,
        answer_zh: `${nz(value)} 厘米`,
        expect: { type: "number", value },
        interview: `The circumference is 2 × π × radius. 2 × ${pi} × ${row.r} = ${value} cm. I use the radius, not the diameter, in 2πr.${t.en}`,
        interview_zh: `圓周係 2 乘圓周率乘半徑。2 乘 ${pi} 乘 ${row.r} 等於 ${nz(value)} 厘米。公式入面用半徑，唔好用直徑。${t.zh}`,
        solution: [`2 × ${pi} × ${row.r} = ${value}`],
        solution_zh: [`2 乘 ${pi} 乘 ${row.r} 等於 ${value}`],
      });
    }
    case "circArea": {
      const value = circleArea(row.r, row.piNum || 22, row.piDen || 7);
      const pi = `${row.piNum || 22}/${row.piDen || 7}`;
      return pack(row, {
        value,
        q: `The radius of a circle is ${row.r} cm. Take π = ${pi}. Find the area.${d.en}`,
        q_zh: `一個圓嘅半徑係 ${row.r} cm。圓周率用 ${pi}。求面積。${d.zh}`,
        answer: `${value} cm²`,
        answer_zh: `${nz(value)} 平方厘米`,
        expect: { type: "number", value },
        interview: `The area is π × radius × radius. ${pi} × ${row.r} × ${row.r} = ${value} cm².${t.en}`,
        interview_zh: `圓面積係圓周率乘半徑乘半徑。${pi} 乘 ${row.r} 乘 ${row.r} 等於 ${nz(value)} 平方厘米。${t.zh}`,
        solution: [`${pi} × ${row.r} × ${row.r} = ${value}`],
        solution_zh: [`${pi} 乘 ${row.r} 乘 ${row.r} 等於 ${value}`],
      });
    }
    case "sector": {
      const full = row.kind === "area" ? circleArea(row.r) : circumference(row.r);
      if (full % row.parts !== 0) fail(unit, row, "sector not exact");
      const value = full / row.parts;
      const name = row.kind === "area" ? "area" : "arc length";
      const nameZh = row.kind === "area" ? "面積" : "弧長";
      return pack(row, {
        value,
        q: `A circle has radius ${row.r} cm. Take π = 22/7. Find the ${name} of a ${row.parts === 4 ? "quarter" : "half"} of the circle.${d.en}`,
        q_zh: `圓嘅半徑係 ${row.r} cm，圓周率用 22/7。求${row.parts === 4 ? "四分之一" : "一半"}圓嘅${nameZh}。${d.zh}`,
        answer: `${value} ${row.kind === "area" ? "cm²" : "cm"}`,
        answer_zh: `${nz(value)} ${row.kind === "area" ? "平方厘米" : "厘米"}`,
        expect: { type: "number", value },
        interview: `I find the full ${name} first, then take 1/${row.parts} of it. The full amount is ${full}, so the part is ${value}. This is a simple fraction of the circle, not a junior-secondary arc formula.${t.en}`,
        interview_zh: `我先求成個圓嘅${nameZh}，再取 ${row.parts} 份之 1。成個係 ${full}，所以呢部分係 ${nz(value)}。呢個只係圓嘅簡單分數，唔係中學嘅弧長公式。${t.zh}`,
        solution: [`${full} ÷ ${row.parts} = ${value}`],
        solution_zh: [`${full} 除以 ${row.parts} 等於 ${value}`],
      });
    }
    case "choice": {
      return pack(row, {
        value: 0,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: row.answer,
        answer_zh: row.answer_zh,
        expect: row.expect,
        interview: row.interview,
        interview_zh: row.interview_zh,
        solution: row.solution || [row.answer],
        solution_zh: row.solution_zh || [row.answer_zh],
        cpa: row.cpa || "pictorial",
        diagramId: row.diagramId,
        params: row.params,
      });
    }
    case "bars": {
      const bar = row.bars[row.ask];
      const read = bar.exact;
      return pack(row, {
        value: read,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: formatNum(read),
        answer_zh: nz(read),
        expect: { type: "number", value: read },
        interview: row.interview || `I use the scale. The bar I need stands for ${read}.`,
        interview_zh: row.interview_zh || `我用比例嚟讀。需要嗰條柱代表 ${nz(read)}。`,
        solution: [`${read}`],
        solution_zh: [`${read}`],
        cpa: "pictorial",
        diagramId: row.compound ? "drawCompoundBars" : "drawBarChart",
        params: row.params,
      });
    }
    case "pie": {
      if (row.angle % 15 !== 0) fail(unit, row, "pie angle");
      if (row.angle % 30 !== 0 && row.angle % 45 !== 0) fail(unit, row, "pie angle not 30 or 45 multiple");
      const value = (row.total * row.angle) / 360;
      if (!Number.isInteger(value)) fail(unit, row, "pie not integer");
      return pack(row, {
        value,
        q: `The pie chart stands for ${row.total} ${s.thing}. One sector is marked ${row.angle}°. How many ${s.thing} does that sector stand for? Do not measure the angle; it is already marked.${d.en}`,
        q_zh: `個圓形圖代表 ${row.total} ${s.thingZh}。其中一個扇形已經標明 ${row.angle}°。呢個扇形代表幾多${s.thingZh}？角度已經標咗，唔使再量。${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `${row.angle}° is ${row.angle}/360 of the circle. ${row.total} × ${row.angle}/360 = ${value}. I use the marked angle. I do not measure it myself.${t.en}`,
        interview_zh: `${row.angle}° 係成個圓嘅 ${row.angle}/360。${row.total} 乘 ${row.angle}/360 等於 ${nz(value)}。我用圖上已經標咗嘅角度，自己唔使量。${t.zh}`,
        solution: [`${row.total} × ${row.angle}/360 = ${value}`],
        solution_zh: [`${row.total} 乘 ${row.angle}/360 等於 ${value}`],
        cpa: "pictorial",
        diagramId: "drawPie",
        params: {
          sectors: [
            { label: `${row.angle}°`, angle: row.angle },
            { label: `${360 - row.angle}°`, angle: 360 - row.angle },
          ],
        },
      });
    }
    case "axes": {
      const known = { square: 4, rectangle: 2, equilateral: 3, isosceles: 1, rhombus: 2, circle: "infinite", scalene: 0 };
      const value = known[row.shape];
      if (value == null) fail(unit, row, "shape");
      const numeric = typeof value === "number";
      return pack(row, {
        value: numeric ? value : 0,
        q: `How many axes of symmetry does this ${row.shape} have? Judge the shape itself, not a pattern drawn on it.${row.shape === "circle" ? " If there is no limit, write infinite." : ""}${d.en}`,
        q_zh: `呢個${{ square: "正方形", rectangle: "長方形", equilateral: "等邊三角形", isosceles: "等腰三角形", rhombus: "菱形", circle: "圓", scalene: "不等邊三角形" }[row.shape]}有幾多條對稱軸？睇個形狀本身，唔好看上面嘅花紋。${row.shape === "circle" ? "如果無限，寫 infinite 或者無數。" : ""}${d.zh}`,
        answer: numeric ? formatNum(value) : "infinitely many",
        answer_zh: numeric ? nz(value) : "無數",
        expect: numeric
          ? { type: "number", value }
          : { type: "text", accept: ["infinite", "infinitely many", "infinity", "無數", "無限"] },
        interview: numeric
          ? `I fold the shape so that the two halves coincide. This ${row.shape} has ${value} axis${value === 1 ? "" : "es"} of symmetry.${t.en}`
          : `Every diameter of a circle is an axis of symmetry, so there are infinitely many. I do not give a finite number.${t.en}`,
        interview_zh: numeric
          ? `我將個形對摺，兩邊重疊。呢個形有 ${nz(value)} 條對稱軸。${t.zh}`
          : `圓嘅每一條直徑都係對稱軸，所以有無數條。我唔會寫一個有限嘅數。${t.zh}`,
        solution: [numeric ? String(value) : "infinite"],
        solution_zh: [numeric ? String(value) : "無數"],
        cpa: "pictorial",
        diagramId: "drawSymmetryShape",
        params: { shape: row.shape },
      });
    }
    case "reflex": {
      const reflex = 360 - row.small;
      if (row.small <= 0 || row.small >= 180 || reflex <= 180 || reflex >= 360) fail(unit, row, "reflex range");
      return pack(row, {
        value: reflex,
        q: `The protractor is already placed. The smaller angle PQR reads ${row.small}°. What is the reflex angle PQR? Do not measure 0° or 360°.${d.en}`,
        q_zh: `量角器已經放好。較細嘅角 PQR 讀到 ${row.small}°。反角 PQR 係幾多度？唔使量 0° 或者 360°。${d.zh}`,
        answer: `${reflex}°`,
        answer_zh: `${nz(reflex)} 度`,
        expect: { type: "number", value: reflex },
        interview: `A reflex angle is greater than a straight angle and smaller than a round angle. The smaller angle is drawn at ${row.small}°, so the reflex angle is 360 − ${row.small} = ${reflex}°. I do not report 0° or 360°.${t.en}`,
        interview_zh: `反角大過平角，細過周角。較細嗰個角畫成 ${row.small}°，所以反角係 360 減 ${row.small}，等於 ${nz(reflex)} 度。我唔會答 0 度或者 360 度。${t.zh}`,
        solution: [`360 − ${row.small} = ${reflex}`],
        solution_zh: [`360 減 ${row.small} 等於 ${reflex}`],
        cpa: "pictorial",
        diagramId: "drawProtractor",
        params: { smallAngle: row.small },
      });
    }
    case "pack": {
      const p = packCubes(row.l, row.w, row.h, row.side);
      return pack(row, {
        value: p.count,
        q: `A box is ${row.l} cm by ${row.w} cm by ${row.h} cm. Cubes of side ${row.side} cm are packed inside without cutting. How many cubes fit?${d.en}`,
        q_zh: `一個盒係 ${row.l} cm、${row.w} cm、${row.h} cm。邊長 ${row.side} cm 嘅立方體唔切開，可以裝幾多個？${d.zh}`,
        answer: formatNum(p.count),
        answer_zh: nz(p.count),
        expect: { type: "number", value: p.count },
        interview: `I pack along each edge. ${row.l} ÷ ${row.side} gives ${p.along[0].n}, ${row.w} ÷ ${row.side} gives ${p.along[1].n}, ${row.h} ÷ ${row.side} gives ${p.along[2].n}. The product is ${p.count}. I do not divide the whole volume by the cube volume when an edge leaves a gap.${t.en}`,
        interview_zh: `我逐條邊嚟排。${row.l} 除以 ${row.side} 得 ${p.along[0].n}，${row.w} 除以 ${row.side} 得 ${p.along[1].n}，${row.h} 除以 ${row.side} 得 ${p.along[2].n}。乘埋係 ${nz(p.count)} 個。如果有邊剩低空隙，唔好用整體積除以立方體體積。${t.zh}`,
        solution: [`${p.along.map((a) => a.n).join(" × ")} = ${p.count}`],
        solution_zh: [`${p.along.map((a) => a.n).join(" 乘 ")} 等於 ${p.count}`],
        cpa: "concrete",
      });
    }
    case "count": {
      const value = row.total - (row.crossed || 0);
      return pack(row, {
        value,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `I count each counter once, and I skip any counter with a cross. ${row.total} are drawn and ${row.crossed || 0} are crossed out, so I count ${value}.${t.en}`,
        interview_zh: `每粒數一次，劃咗交叉嘅唔計。圖有 ${nz(row.total)} 粒，劃走 ${nz(row.crossed || 0)} 粒，所以數 ${nz(value)}。${t.zh}`,
        solution: [`${row.total} − ${row.crossed || 0} = ${value}`],
        solution_zh: [`${row.total} 減 ${row.crossed || 0} 等於 ${value}`],
        cpa: "concrete",
        diagramId: "drawCounters",
        params: { total: row.total, crossed: row.crossed || 0, cols: row.cols || 5 },
      });
    }
    case "pictogram": {
      const rowA = row.rows[row.ask];
      const value = row.compare != null ? row.rows[row.ask].count - row.rows[row.compare].count : rowA.count;
      if (value < 0) fail(unit, row, "negative pictogram");
      return pack(row, {
        value,
        q: row.stemEn,
        q_zh: row.stemZh,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `Each picture stands for 1, not for 2 or 5. I count the pictures. The answer is ${value}.${t.en}`,
        interview_zh: `每個圖代表 1，唔係代表 2 或者 5。我數個圖。答案係 ${nz(value)}。${t.zh}`,
        solution: [`${value}`],
        solution_zh: [`${value}`],
        cpa: "pictorial",
        diagramId: "drawPictogram",
        params: { key: "Each picture stands for 1. 每個圖代表 1。", rows: row.rows },
      });
    }
    case "tell24": {
      const h24 = row.h24;
      const minute = row.minute;
      const pm = h24 >= 12;
      let h12 = h24 % 12;
      if (h12 === 0) h12 = 12;
      return pack(row, {
        value: h24,
        q: `The 24-hour clock shows ${h24}:${String(minute).padStart(2, "0")}. What time is that in a.m. / p.m. time? This question only asks you to read the clock.${d.en}`,
        q_zh: `二十四小時鐘顯示 ${h24}:${String(minute).padStart(2, "0")}。用上午／下午嘅講法，係幾點？呢題只係讀鐘，唔使計一段時間。${d.zh}`,
        answer: `${h12}:${String(minute).padStart(2, "0")} ${pm ? "p.m." : "a.m."}`,
        answer_zh: `${pm ? "下午" : "上午"}${h12}點${minute === 0 ? "正" : `${minute}分`}`,
        expect: { type: "time", h24, minute },
        interview: `I am only telling the time, not finding how long something takes. ${h24}:${String(minute).padStart(2, "0")} is ${h12}:${String(minute).padStart(2, "0")} ${pm ? "p.m." : "a.m."}.${t.en}`,
        interview_zh: `我只係讀個時間，唔係計用咗幾耐。${h24}:${String(minute).padStart(2, "0")} 即係${pm ? "下午" : "上午"}${h12}點${minute === 0 ? "正" : `${minute}分`}。${t.zh}`,
        solution: [`${h12}:${String(minute).padStart(2, "0")} ${pm ? "p.m." : "a.m."}`],
        solution_zh: [`${pm ? "下午" : "上午"}${h12}:${String(minute).padStart(2, "0")}`],
      });
    }
    case "diameter": {
      const value = 2 * row.r;
      return pack(row, {
        value,
        q: `The radius of a circle is ${row.r} cm. What is the diameter? Do not use π.${d.en}`,
        q_zh: `圓嘅半徑係 ${row.r} cm。直徑係幾多？呢題唔使用圓周率。${d.zh}`,
        answer: `${value} cm`,
        answer_zh: `${nz(value)} 厘米`,
        expect: { type: "number", value },
        interview: `The diameter is twice the radius, and every radius of the same circle is equal. 2 × ${row.r} = ${value} cm. The circumference is the boundary, but this question does not ask for a π calculation.${t.en}`,
        interview_zh: `直徑係半徑嘅兩倍，同一個圓嘅每條半徑都一樣長。2 乘 ${nz(row.r)} 等於 ${nz(value)} 厘米。圓周係條邊界，但呢題唔使計圓周率。${t.zh}`,
        solution: [`2 × ${row.r} = ${value}`],
        solution_zh: [`2 乘 ${row.r} 等於 ${value}`],
      });
    }
    case "faces": {
      const table = {
        cube: { faces: 6, edges: 12, vertices: 8 },
        cuboid: { faces: 6, edges: 12, vertices: 8 },
        "triangular prism": { faces: 5, edges: 9, vertices: 6 },
        "square pyramid": { faces: 5, edges: 8, vertices: 5 },
        sphere: { faces: 0, edges: 0, vertices: 0 },
      };
      const rec = table[row.solid];
      if (!rec) fail(unit, row, "solid");
      const value = rec[row.part];
      return pack(row, {
        value,
        q: `How many ${row.part} does a ${row.solid} have?${row.solid === "sphere" ? " Count flat faces only as faces; a sphere has a curved surface." : ""}${d.en}`,
        q_zh: `一個${{ cube: "立方體", cuboid: "長方體", "triangular prism": "三角柱", "square pyramid": "方錐體", sphere: "球體" }[row.solid]}有幾多${{ faces: "個面", edges: "條棱", vertices: "個頂點" }[row.part]}？${d.zh}`,
        answer: formatNum(value),
        answer_zh: nz(value),
        expect: { type: "number", value },
        interview: `I use the solid's net or a careful count, not a guess from one drawing. A ${row.solid} has ${value} ${row.part}. The fold-out is called a net (摺紙圖樣).${t.en}`,
        interview_zh: `我用摺紙圖樣或者小心數，唔好睇一幅圖就估。呢個立體有 ${nz(value)} ${{ faces: "個面", edges: "條棱", vertices: "個頂點" }[row.part]}。展開圖叫做摺紙圖樣。${t.zh}`,
        solution: [`${value}`],
        solution_zh: [`${value}`],
        diagramId: row.solid === "cube" && row.part === "faces" ? "drawNet" : "drawSolids",
        params:
          row.solid === "cube" && row.part === "faces"
            ? {}
            : {
                items: [
                  {
                    kind: row.solid.includes("pyramid") ? "pyramid" : row.solid.includes("prism") ? "prism" : row.solid === "sphere" ? "sphere" : "cube",
                    tag: "A",
                  },
                ],
              },
      });
    }
    default:
      fail(unit, row, `unknown op ${row.op}`);
  }
}

function pack(row, built) {
  if (row.stemEn) built.q = row.stemEn;
  if (row.stemZh) built.q_zh = row.stemZh;
  if (row.interview) built.interview = row.interview;
  if (row.interview_zh) built.interview_zh = row.interview_zh;
  if (row.diagramId) built.diagramId = row.diagramId;
  if (row.params) built.params = row.params;
  if (row.cpa) built.cpa = row.cpa;
  return built;
}

export function makeBank(units, rows) {
  const byId = Object.fromEntries(units.map((u) => [u.id, u]));
  return rows.map((row) => {
    const unit = byId[row.unit];
    if (!unit) throw new Error(`unknown unit ${row.unit}`);
    return makeItem(unit, row);
  });
}
