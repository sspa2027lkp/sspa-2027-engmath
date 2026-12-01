/**
 * Remaining fraction, decimal, and percentage stories.
 * Each builder stays inside that unit's syllabus.
 */

import { catalogueSpec, countSpec } from "./answer-units.js";
import { decimalTwistBuilders, percentApplicationBuilders } from "./hard-decimal-twists.js";
import { goods, person, pick, plain, withSteps } from "./hard-items.js";
import { fracAnswer, mixedAnswer, percentAnswer, yesno } from "./hard-rest.js";

function show(num, den) {
  return `${num}/${den}`;
}

function fracWithUnit(num, den, spec, steps, stepsZh, lowest = false) {
  const base = fracAnswer(num, den, steps, stepsZh, lowest);
  base.answer = `${base.answer} ${spec.displayEn}`.trim();
  base.answer_zh = `${base.answer_zh} ${spec.displayZh}`.trim();
  base.expect.unit = spec.unit;
  base.expect.displayEn = spec.displayEn;
  base.expect.displayZh = spec.displayZh;
  if (spec.unitZh?.length) base.expect.unitZh = spec.unitZh;
  base.statement = `The answer is ${base.answer}.`;
  base.statement_zh = `答案係 ${base.answer_zh}。`;
  return base;
}

function p3Extra() {
  return [
    (u) => {
      const den = pick(u, "xden", 8, 12);
      const a = pick(u, "xa", 2, 4);
      const b = pick(u, "xb", 1, den - a - 1);
      return {
        q: `A paper strip has ${den} equal boxes. ${a} boxes are shaded, then ${b} more boxes on the same strip are shaded. What fraction of the strip is shaded now?`,
        q_zh: `紙條有 ${den} 格一樣大。先塗 ${a} 格，再喺同一條塗多 ${b} 格。而家塗咗幾多？`,
        interview: `${a} + ${b} = ${a + b} shaded boxes out of ${den}. The fraction is ${show(a + b, den)}.`,
        interview_zh: `${a} 加 ${b} 等於 ${a + b} 格，分母係 ${den}。分數係 ${den} 分之 ${a + b}。`,
        ...fracAnswer(a + b, den, [`${a + b}/${den}`], [`${den} 分之 ${a + b}`]),
      };
    },
    (u) => {
      const den = pick(u, "yden", 7, 12);
      const shaded = pick(u, "ysh", 3, den - 2);
      const erase = pick(u, "yer", 1, shaded - 1);
      return {
        q: `${show(shaded, den)} of a bar is shaded. Then ${show(erase, den)} of the whole bar is erased. What fraction stays shaded?`,
        q_zh: `一條棒塗咗 ${den} 分之 ${shaded}。之後擦走成條棒嘅 ${den} 分之 ${erase}。仲塗住幾多？`,
        interview: `${shaded} − ${erase} = ${shaded - erase}. The fraction is ${show(shaded - erase, den)}.`,
        interview_zh: `${shaded} 減 ${erase} 等於 ${shaded - erase}。分數係 ${den} 分之 ${shaded - erase}。`,
        ...fracAnswer(shaded - erase, den, [`${shaded - erase}/${den}`], [`${den} 分之 ${shaded - erase}`]),
      };
    },
    (u) => {
      const den = pick(u, "zden", 6, 10);
      const a = pick(u, "za", 1, den - 2);
      const b = a + 1;
      return {
        q: `Wing shades ${show(a, den)} and Nok shades ${show(b, den)} of matching bars. Who shaded more? Write that fraction.`,
        q_zh: `穎穎塗 ${den} 分之 ${a}，諾諾塗 ${den} 分之 ${b}，兩條棒一樣。邊個塗得多啲？寫出嗰個分數。`,
        interview: `The denominators match, so ${b} > ${a}. Nok shaded ${show(b, den)}.`,
        interview_zh: `分母相同，${b} 大過 ${a}。諾諾塗咗 ${den} 分之 ${b}。`,
        ...fracAnswer(b, den, [`${b}/${den}`], [`${den} 分之 ${b}`]),
      };
    },
    (u) => {
      const den = pick(u, "qden", 8, 12);
      const jump = pick(u, "qjmp", 1, den - 2);
      const again = pick(u, "qag", 1, den - jump - 1);
      return {
        q: `A counter starts on 0 of a ${den}-part track, jumps ${jump} parts, then jumps ${again} more parts. What fraction of the track has it covered?`,
        q_zh: `計數器喺 ${den} 等份嘅跑道由 0 開始，先跳 ${jump} 份，再跳 ${again} 份。佢行咗跑道嘅幾多？`,
        interview: `The two jumps are added. ${jump} + ${again} = ${jump + again}, so the fraction is ${show(jump + again, den)}.`,
        interview_zh: `兩次跳加埋。${jump} 加 ${again} 等於 ${jump + again}，分數係 ${den} 分之 ${jump + again}。`,
        ...fracAnswer(jump + again, den, [`${jump + again}/${den}`], [`${den} 分之 ${jump + again}`]),
      };
    },
    (u) => {
      const den = pick(u, "nden2", 5, 9);
      const num = pick(u, "nnum2", 1, den - 1);
      return {
        q: `The shaded fraction is ${show(num, den)}. What is the numerator of that fraction? The denominator ${den} is already given.`,
        q_zh: `塗色分數係 ${den} 分之 ${num}。呢個分數嘅分子係幾多？分母 ${den} 已經講咗。`,
        interview: `The numerator is the top number, ${num}. Do not answer with the denominator.`,
        interview_zh: `分子係上面嗰個數，${num}。唔好答分母。`,
        ...plain(num, [`numerator = ${num}`], [`分子係 ${num}`]),
      };
    },
    (u) => {
      const den = pick(u, "fden2", 6, 11);
      const a = 1;
      const b = 2;
      const c = 1;
      return {
        q: `Add ${show(a, den)}, ${show(b, den)} and ${show(c, den)}. Keep the denominator. The sum is less than 1.`,
        q_zh: `將 ${den} 分之 ${a}、${den} 分之 ${b} 同 ${den} 分之 ${c} 相加。分母唔變。和細過 1。`,
        interview: `1 + 2 + 1 = 4. The fraction is ${show(4, den)}.`,
        interview_zh: `1 加 2 加 1 等於 4。分數係 ${den} 分之 4。`,
        ...fracAnswer(4, den, [`4/${den}`], [`${den} 分之 4`]),
      };
    },
  ];
}

function p4Extra() {
  return [
    (u) => {
      const den = pick(u, "p4d", 3, 7);
      const w = pick(u, "p4w", 1, 3);
      const r = pick(u, "p4r", 1, den - 1);
      const num = w * den + r;
      return {
        q: `Change the mixed number ${w} ${r}/${den} into an improper fraction.`,
        q_zh: `將帶分數 ${w} 又 ${den} 分之 ${r} 化成假分數。`,
        interview: `${w} × ${den} + ${r} = ${num}. The improper fraction is ${show(num, den)}.`,
        interview_zh: `${w} 乘 ${den} 加 ${r} 等於 ${num}。假分數係 ${den} 分之 ${num}。`,
        ...fracAnswer(num, den, [`${w} × ${den} + ${r} = ${num}`], [`${w} 乘 ${den} 加 ${r} 等於 ${num}`]),
      };
    },
    (u) => {
      const den = pick(u, "p4sd", 5, 9);
      const a = pick(u, "p4sa", 1, den);
      const b = pick(u, "p4sb", 1, den);
      const c = pick(u, "p4sc", 1, den);
      const sum = a + b + c;
      return {
        q: `Add ${show(a, den)}, ${show(b, den)} and ${show(c, den)}. If the sum is improper, write a mixed number or a whole number.`,
        q_zh: `將 ${den} 分之 ${a}、${den} 分之 ${b} 同 ${den} 分之 ${c} 相加。如果係假分數，寫成帶分數或者整數。`,
        interview: `The numerators add to ${sum}. ${show(sum, den)} is the sum before it is written as a mixed number.`,
        interview_zh: `分子加起係 ${sum}。${den} 分之 ${sum} 再寫成帶分數。`,
        ...mixedAnswer(sum, den, [`${sum}/${den}`], [`${den} 分之 ${sum}`]),
      };
    },
    (u) => {
      const den = pick(u, "p4rd", 4, 8);
      const k = 2;
      const n = k * pick(u, "p4rn", 1, den - 1);
      const g = n === 0 ? 1 : [n, den * k].reduce((x, y) => y ? arguments_gcd(x, y) : x);
      return null;
    },
  ];
}

function arguments_gcd(a, b) {
  return b ? arguments_gcd(b, a % b) : a;
}

export function extraFrac(unit) {
  if (unit.id === "P3-05") return p3Extra();
  if (unit.id === "P4-06") return p4Full();
  if (unit.id === "P5-02") return unlikeStories();
  if (unit.id === "P5-03") return mulFracStories();
  if (unit.id === "P5-05") return divFracStories();
  return [];
}

function p4Full() {
  const more = [];
  const push = (fn) => more.push(fn);
  push((u) => {
    const den = pick(u, "a1", 3, 8);
    const w = pick(u, "a1w", 1, 3);
    const r = pick(u, "a1r", 1, den - 1);
    const num = w * den + r;
    return {
      q: `Rewrite ${w} ${r}/${den} as an improper fraction. Do not leave the whole number beside it.`,
      q_zh: `將 ${w} 又 ${den} 分之 ${r} 寫成假分數。唔好再留住個整數。`,
      interview: `${w} × ${den} + ${r} = ${num}, so the fraction is ${show(num, den)}.`,
      interview_zh: `${w} 乘 ${den} 加 ${r} 等於 ${num}，假分數係 ${den} 分之 ${num}。`,
      ...fracAnswer(num, den, [`${num}/${den}`], [`${den} 分之 ${num}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a2", 4, 8);
    const parts = [pick(u, "a2a", 1, den), pick(u, "a2b", 1, den), pick(u, "a2c", 1, den)];
    const sum = parts[0] + parts[1] + parts[2];
    return {
      q: `Three same-denominator fractions are ${show(parts[0], den)}, ${show(parts[1], den)} and ${show(parts[2], den)}. What is their sum as a mixed number or a whole number?`,
      q_zh: `三個同分母分數係 ${den} 分之 ${parts[0]}、${den} 分之 ${parts[1]} 同 ${den} 分之 ${parts[2]}。和用帶分數或者整數寫係幾多？`,
      interview: `Add only the numerators: ${parts.join(" + ")} = ${sum}. Then write ${show(sum, den)} as a mixed number if needed.`,
      interview_zh: `只加分子：${parts.join(" 加 ")} 等於 ${sum}。需要時將 ${den} 分之 ${sum} 寫成帶分數。`,
      ...mixedAnswer(sum, den, [`${sum}/${den}`], [`${den} 分之 ${sum}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a3", 3, 6);
    const factor = pick(u, "a3k", 2, 4);
    const num = factor * pick(u, "a3n", 1, den - 1);
    const g = gcdSafe(num, den * factor);
    const n = num / g;
    const d = (den * factor) / g;
    return {
      q: `Reduce ${show(num, den * factor)} to lowest terms. Dividing only the numerator is not enough.`,
      q_zh: `將 ${den * factor} 分之 ${num} 約到最簡。只除分子係唔夠嘅。`,
      interview: `The common factor is ${g}. ${show(num, den * factor)} = ${show(n, d)}.`,
      interview_zh: `公因數係 ${g}。${den * factor} 分之 ${num} 等於 ${d} 分之 ${n}。`,
      ...fracAnswer(n, d, [`${n}/${d}`], [`${d} 分之 ${n}`], true),
    };
  });
  push((u) => {
    const den = pick(u, "a4", 2, 5);
    const num = pick(u, "a4n", 1, den - 1);
    const k = pick(u, "a4k", 3, 5);
    return {
      q: `Expand ${show(num, den)} to an equivalent fraction with denominator ${den * k}.`,
      q_zh: `將 ${den} 分之 ${num} 擴成等值分數，分母係 ${den * k}。`,
      interview: `Multiply the top and the bottom by ${k}. The fraction is ${show(num * k, den * k)}.`,
      interview_zh: `分子同分母同時乘 ${k}。分數係 ${den * k} 分之 ${num * k}。`,
      ...fracAnswer(num * k, den * k, [`${num * k}/${den * k}`], [`${den * k} 分之 ${num * k}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a5", 4, 8);
    const whole = 3;
    const r = pick(u, "a5r", 0, den - 1);
    const subN = pick(u, "a5s", 1, den);
    const left = whole * den + r - subN;
    return {
      q: `${whole} ${r}/${den} minus ${show(subN, den)}. Give a mixed number or a whole number.`,
      q_zh: `${whole} 又 ${den} 分之 ${r} 減 ${den} 分之 ${subN}。用帶分數或者整數作答。`,
      interview: `${whole} ${r}/${den} = ${show(whole * den + r, den)}. Subtract ${subN} from the numerator to get ${left}.`,
      interview_zh: `${whole} 又 ${den} 分之 ${r} 等於 ${den} 分之 ${whole * den + r}。分子減 ${subN} 等於 ${left}。`,
      ...mixedAnswer(left, den, [`${left}/${den}`], [`${den} 分之 ${left}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a6", 5, 9);
    const a = pick(u, "a6a", 1, den - 1);
    const b = pick(u, "a6b", a + 1, den);
    return {
      q: `Which improper-or-proper fraction is greater, ${show(a, den)} or ${show(b, den)}? Write the greater one.`,
      q_zh: `${den} 分之 ${a} 同 ${den} 分之 ${b} 邊個大？寫出較大嗰個。`,
      interview: `Same denominator, larger numerator. ${show(b, den)} is greater.`,
      interview_zh: `同分母，分子大就係大。${den} 分之 ${b} 比較大。`,
      ...fracAnswer(b, den, [`${b}/${den}`], [`${den} 分之 ${b}`]),
    };
  });
  push((u) => {
    const quarters = pick(u, "a7", 5, 11);
    return {
      q: `How many quarter pieces are there in ${show(quarters, 4)}? Count the quarters, not the wholes only.`,
      q_zh: `${4} 分之 ${quarters} 入面有幾多個四分之一？唔好只計整數。`,
      interview: `The numerator tells the number of quarters. There are ${quarters} quarters.`,
      interview_zh: `分子就係四分之一嘅個數。有 ${quarters} 個。`,
      ...withSteps(quarters, countSpec("quarters", "個四分之一", { also: ["quarter"], zh: ["四分之一"] }), [`${quarters} quarters`], [`${quarters} 個四分之一`]),
    };
  });
  push((u) => {
    const den = pick(u, "a8", 4, 8);
    const known = pick(u, "a8k", 1, den - 2);
    const target = pick(u, "a8t", known + 1, den - 1);
    const need = target - known;
    return {
      q: `A sum is ${show(known, den)} so far. The target is ${show(target, den)}. What fraction still has to be added?`,
      q_zh: `而家加到 ${den} 分之 ${known}。目標係 ${den} 分之 ${target}。仲要加幾多？`,
      interview: `${target} − ${known} = ${need}. The missing fraction is ${show(need, den)}.`,
      interview_zh: `${target} 減 ${known} 等於 ${need}。未加嘅分數係 ${den} 分之 ${need}。`,
      ...fracAnswer(need, den, [`${need}/${den}`], [`${den} 分之 ${need}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a9", 6, 10);
    const wrong = pick(u, "a9w", 1, den - 1);
    const num = pick(u, "a9n", 1, den - 1);
    return {
      q: `Someone adds the denominators of ${show(num, den)} and ${show(wrong, den)} and gets a new denominator. What is the correct sum of the two fractions?`,
      q_zh: `有人將 ${den} 分之 ${num} 同 ${den} 分之 ${wrong} 嘅分母相加，當成新分母。兩個分數嘅正確和係幾多？`,
      interview: `The denominator stays ${den}. The numerator is ${num} + ${wrong} = ${num + wrong}.`,
      interview_zh: `分母保持 ${den}。分子係 ${num} 加 ${wrong} 等於 ${num + wrong}。`,
      ...mixedAnswer(num + wrong, den, [`${num + wrong}/${den}`], [`${den} 分之 ${num + wrong}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a10", 3, 6);
    const k = pick(u, "a10k", 2, 5);
    const num = pick(u, "a10n", 1, den - 1);
    return {
      q: `Is ${show(num * k, den * k)} equal to ${show(num, den)}? Answer yes or no.`,
      q_zh: `${den * k} 分之 ${num * k} 等唔等於 ${den} 分之 ${num}？答係或者唔係。`,
      interview: `Both the numerator and the denominator were multiplied by ${k}, so yes, they are equal.`,
      interview_zh: `分子同分母同時乘咗 ${k}，所以係，兩個分數相等。`,
      ...yesno(true, [`${num * k}/${den * k} = ${num}/${den}`], [`兩個分數相等`]),
    };
  });
  push((u) => {
    const den = pick(u, "a11", 4, 9);
    const a = pick(u, "a11a", 2, den);
    const b = pick(u, "a11b", 1, a - 1);
    return {
      q: `Subtract ${show(b, den)} from ${show(a, den)} and leave the answer in the same denominator, even if it can be reduced later.`,
      q_zh: `用 ${den} 分之 ${a} 減 ${den} 分之 ${b}。答案保持同一個分母，即使之後可以再約。`,
      interview: `${a} − ${b} = ${a - b}. The fraction is ${show(a - b, den)}.`,
      interview_zh: `${a} 減 ${b} 等於 ${a - b}。分數係 ${den} 分之 ${a - b}。`,
      ...fracAnswer(a - b, den, [`${a - b}/${den}`], [`${den} 分之 ${a - b}`]),
    };
  });
  push((u) => {
    const w = pick(u, "a12", 1, 4);
    return {
      q: `Write the whole number ${w} as a fraction with denominator 1.`,
      q_zh: `將整數 ${w} 寫成分母係 1 嘅分數。`,
      interview: `${w} = ${show(w, 1)}.`,
      interview_zh: `${w} 等於 1 分之 ${w}。`,
      ...fracAnswer(w, 1, [`${w}/1`], [`1 分之 ${w}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a13", 5, 8);
    const a = pick(u, "a13a", 1, 3);
    const b = pick(u, "a13b", 1, den - a);
    const sum = a + b;
    return {
      q: `A recipe uses ${show(a, den)} of a cup and then ${show(b, den)} of the same cup. What fraction of the cup is used?`,
      q_zh: `食譜先用一杯嘅 ${den} 分之 ${a}，再用同一杯嘅 ${den} 分之 ${b}。用咗一杯嘅幾多？`,
      interview: `${a} + ${b} = ${sum}. The fraction of the cup is ${show(sum, den)}.`,
      interview_zh: `${a} 加 ${b} 等於 ${sum}。用咗 ${den} 分之 ${sum} 杯。`,
      ...fracAnswer(sum, den, [`${sum}/${den}`], [`${den} 分之 ${sum}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a14", 4, 8);
    const have = pick(u, "a14h", 1, den);
    const whole = 2;
    const total = whole * den + have;
    const eat = pick(u, "a14e", 1, den);
    const left = total - eat;
    return {
      q: `There are ${whole} ${have}/${den} cakes. ${show(eat, den)} of a cake is eaten. How much cake is left, as a mixed number or a whole number?`,
      q_zh: `有 ${whole} 又 ${den} 分之 ${have} 個蛋糕。食咗 ${den} 分之 ${eat} 個。仲剩幾多？用帶分數或者整數。`,
      interview: `Start with ${show(total, den)} and subtract ${eat}. ${left} remains over ${den}.`,
      interview_zh: `由 ${den} 分之 ${total} 減 ${eat}。剩 ${den} 分之 ${left}。`,
      ...mixedAnswer(left, den, [`${left}/${den}`], [`${den} 分之 ${left}`]),
    };
  });
  push((u) => {
    const den = pick(u, "a15", 6, 12);
    const num = pick(u, "a15n", 2, den - 1);
    const g = gcdSafe(num, den);
    const n = num / g;
    const d = den / g;
    return {
      q: `The unreduced fraction on the board is ${show(num, den)}. What is it in lowest terms?`,
      q_zh: `黑板上面未約嘅分數係 ${den} 分之 ${num}。最簡分數係幾多？`,
      interview: g === 1
        ? `${show(num, den)} is already in lowest terms.`
        : `Divide by ${g} to get ${show(n, d)}.`,
      interview_zh: g === 1 ? `${den} 分之 ${num} 已經係最簡。` : `除以 ${g} 得到 ${d} 分之 ${n}。`,
      ...fracAnswer(n, d, [`${n}/${d}`], [`${d} 分之 ${n}`], true),
    };
  });
  push((u) => {
    const den = pick(u, "a16", 4, 7);
    const a = pick(u, "a16a", 1, den);
    const b = pick(u, "a16b", 1, den);
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    return {
      q: `How much greater is ${show(big, den)} than ${show(small, den)}?`,
      q_zh: `${den} 分之 ${big} 比 ${den} 分之 ${small} 大幾多？`,
      interview: `${big} − ${small} = ${big - small}. The difference is ${show(big - small, den)}.`,
      interview_zh: `${big} 減 ${small} 等於 ${big - small}。相差係 ${den} 分之 ${big - small}。`,
      ...fracAnswer(big - small, den, [`${big - small}/${den}`], [`${den} 分之 ${big - small}`]),
    };
  });
  return more;
}

function gcdSafe(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function unlikeStories() {
  const out = [];
  const add = (fn) => out.push(fn);
  add((u) => {
    const d = pick(u, "u1", 3, 8);
    const num = d + 2;
    const den = 2 * d;
    return {
      q: `Add 1/2 and 1/${d}. A friend adds the tops and the bottoms and gets 2/${2 + d}. What is the correct sum?`,
      q_zh: `將 2 分之 1 同 ${d} 分之 1 相加。朋友將分子同分母分別相加，得到 ${2 + d} 分之 2。正確嘅和係幾多？`,
      interview: `The common denominator is ${den}. 1/2 = ${d}/${den} and 1/${d} = 2/${den}. The sum is ${show(num, den)}.`,
      interview_zh: `公分母係 ${den}。2 分之 1 等於 ${den} 分之 ${d}，${d} 分之 1 等於 ${den} 分之 2。和係 ${den} 分之 ${num}。`,
      ...fracAnswer(num, den, [`1/2 + 1/${d} = ${num}/${den}`], [`和係 ${den} 分之 ${num}`]),
    };
  });
  add((u) => {
    const d = pick(u, "u2", 3, 8);
    const num = d - 2;
    const den = 2 * d;
    return {
      q: `Subtract 1/${d} from 1/2. Do not subtract the smaller denominator from the larger one.`,
      q_zh: `用 2 分之 1 減 ${d} 分之 1。唔好用大分母減細分母。`,
      interview: `1/2 − 1/${d} = ${show(num, den)}.`,
      interview_zh: `2 分之 1 減 ${d} 分之 1 等於 ${den} 分之 ${num}。`,
      ...fracAnswer(num, den, [`${num}/${den}`], [`${den} 分之 ${num}`]),
    };
  });
  add((u) => {
    const num = 2 * 5 + 3 * 3;
    const den = 15;
    return {
      q: `Which is greater, 2/3 or 3/5? Write the greater fraction.`,
      q_zh: `3 分之 2 同 5 分之 3 邊個大？寫出較大嘅分數。`,
      interview: `2/3 = 10/15 and 3/5 = 9/15. 2/3 is greater.`,
      interview_zh: `3 分之 2 等於 15 分之 10，5 分之 3 等於 15 分之 9。3 分之 2 比較大。`,
      ...fracAnswer(2, 3, [`10/15 > 9/15`], [`15 分之 10 大過 15 分之 9`]),
    };
  });
  add(() => ({
    q: `Add 1/2, 1/3 and 1/6. The three denominators are different.`,
    q_zh: `將 2 分之 1、3 分之 1 同 6 分之 1 相加。三個分母都唔同。`,
    interview: `The common denominator is 6. 3/6 + 2/6 + 1/6 = 6/6.`,
    interview_zh: `公分母係 6。6 分之 3 加 6 分之 2 加 6 分之 1 等於 6 分之 6。`,
    ...fracAnswer(6, 6, [`3/6 + 2/6 + 1/6 = 6/6`], [`6 分之 6`]),
  }));
  add(() => ({
    q: `Compare 3/4 and 5/6 using a common denominator. Write the greater fraction.`,
    q_zh: `用公分母比較 4 分之 3 同 6 分之 5。寫出較大嘅分數。`,
    interview: `3/4 = 9/12 and 5/6 = 10/12. 5/6 is greater.`,
    interview_zh: `4 分之 3 等於 12 分之 9，6 分之 5 等於 12 分之 10。6 分之 5 比較大。`,
    ...fracAnswer(5, 6, [`10/12 > 9/12`], [`12 分之 10 大過 12 分之 9`]),
  }));
  add((u) => {
    const m = catalogueSpec("m");
    return {
      q: `A rope of 1/2 m is joined to a rope of 1/4 m. The knot uses no extra length. How long is the joined rope?`,
      q_zh: `一條 2 分之 1 米嘅繩駁上一條 4 分之 1 米嘅繩。繩結冇額外長度。駁好之後有幾長？`,
      interview: `1/2 + 1/4 = 3/4. The joined rope is 3/4 m.`,
      interview_zh: `2 分之 1 加 4 分之 1 等於 4 分之 3。駁好係 4 分之 3 米。`,
      ...fracWithUnit(3, 4, m, [`1/2 + 1/4 = 3/4`], [`4 分之 3`]),
    };
  });
  add(() => ({
    q: `Subtract 1/6 from 3/4. A same-denominator shortcut is not available until the fractions are rewritten.`,
    q_zh: `用 4 分之 3 減 6 分之 1。未改寫之前，唔可以用同分母嘅快捷方法。`,
    interview: `3/4 = 9/12 and 1/6 = 2/12. 9 − 2 = 7, so the difference is 7/12.`,
    interview_zh: `4 分之 3 等於 12 分之 9，6 分之 1 等於 12 分之 2。9 減 2 等於 7，差係 12 分之 7。`,
    ...fracAnswer(7, 12, [`9/12 − 2/12 = 7/12`], [`12 分之 7`]),
  }));
  add(() => ({
    q: `Add 1/3 and 1/4. The product of the denominators is a usable common denominator.`,
    q_zh: `將 3 分之 1 同 4 分之 1 相加。兩個分母嘅積可以做公分母。`,
    interview: `1/3 = 4/12 and 1/4 = 3/12. The sum is 7/12.`,
    interview_zh: `3 分之 1 等於 12 分之 4，4 分之 1 等於 12 分之 3。和係 12 分之 7。`,
    ...fracAnswer(7, 12, [`4/12 + 3/12 = 7/12`], [`12 分之 7`]),
  }));
  add(() => ({
    q: `Subtract 1/2 from 5/6. Half of the rewritten sixths is the amount taken away.`,
    q_zh: `用 6 分之 5 減 2 分之 1。改寫之後，一半就係要減走嘅份數。`,
    interview: `1/2 = 3/6. 5/6 − 3/6 = 2/6.`,
    interview_zh: `2 分之 1 等於 6 分之 3。6 分之 5 減 6 分之 3 等於 6 分之 2。`,
    ...fracAnswer(2, 6, [`5/6 − 3/6 = 2/6`], [`6 分之 2`]),
  }));
  add(() => ({
    q: `Add 1/2, 1/4 and 1/8 in that order. Each new denominator is double the one before.`,
    q_zh: `順住加 2 分之 1、4 分之 1 同 8 分之 1。每個新分母都係前一個嘅兩倍。`,
    interview: `4/8 + 2/8 + 1/8 = 7/8.`,
    interview_zh: `8 分之 4 加 8 分之 2 加 8 分之 1 等於 8 分之 7。`,
    ...fracAnswer(7, 8, [`4/8 + 2/8 + 1/8 = 7/8`], [`8 分之 7`]),
  }));
  add((u) => {
    const d = pick(u, "u11", 3, 6);
    const wrongNum = 1 + 1;
    const wrongDen = 2 + d;
    const num = d + 2;
    const den = 2 * d;
    return {
      q: `The wrong sum of 1/2 and 1/${d} is written as ${wrongNum}/${wrongDen}. What is the numerator of the correct sum when the denominator is ${den}?`,
      q_zh: `2 分之 1 加 ${d} 分之 1 被錯誤寫成 ${wrongDen} 分之 ${wrongNum}。如果正確和嘅分母係 ${den}，分子係幾多？`,
      interview: `With denominator ${den}, the numerators are ${d} and 2. Their sum is ${num}.`,
      interview_zh: `分母 ${den} 時，分子係 ${d} 同 2。和係 ${num}。`,
      ...plain(num, [`${d} + 2 = ${num}`], [`${d} 加 2 等於 ${num}`]),
    };
  });
  add(() => ({
    q: `1/2 + ? = 5/6. What is the missing fraction?`,
    q_zh: `2 分之 1 加幾多等於 6 分之 5？`,
    interview: `5/6 − 1/2 = 5/6 − 3/6 = 2/6.`,
    interview_zh: `6 分之 5 減 2 分之 1 等於 6 分之 5 減 6 分之 3，即係 6 分之 2。`,
    ...fracAnswer(2, 6, [`5/6 − 3/6 = 2/6`], [`6 分之 2`]),
  }));
  add(() => ({
    q: `Which is smaller, 3/8 or 1/2? Write the smaller fraction.`,
    q_zh: `8 分之 3 同 2 分之 1 邊個細？寫出較細嘅分數。`,
    interview: `1/2 = 4/8. 3/8 is smaller.`,
    interview_zh: `2 分之 1 等於 8 分之 4。8 分之 3 比較細。`,
    ...fracAnswer(3, 8, [`3/8 < 4/8`], [`8 分之 3 細過 8 分之 4`]),
  }));
  add(() => ({
    q: `Add 2/3 and 1/6. One of the fractions is already in sixths.`,
    q_zh: `將 3 分之 2 同 6 分之 1 相加。其中一個分數已經係六分之一嘅單位。`,
    interview: `2/3 = 4/6. 4/6 + 1/6 = 5/6.`,
    interview_zh: `3 分之 2 等於 6 分之 4。6 分之 4 加 6 分之 1 等於 6 分之 5。`,
    ...fracAnswer(5, 6, [`4/6 + 1/6 = 5/6`], [`6 分之 5`]),
  }));
  add(() => ({
    q: `Subtract 1/10 from 3/5. Rewrite fifths as tenths first.`,
    q_zh: `用 5 分之 3 減 10 分之 1。先將五分改寫成十分。`,
    interview: `3/5 = 6/10. 6/10 − 1/10 = 5/10.`,
    interview_zh: `5 分之 3 等於 10 分之 6。10 分之 6 減 10 分之 1 等於 10 分之 5。`,
    ...fracAnswer(5, 10, [`6/10 − 1/10 = 5/10`], [`10 分之 5`]),
  }));
  add(() => ({
    q: `Order 1/2, 1/3 and 3/4 from smallest to largest. Which fraction is in the middle?`,
    q_zh: `將 2 分之 1、3 分之 1 同 4 分之 3 由細到大排。中間嗰個分數係幾多？`,
    interview: `1/3 < 1/2 < 3/4. The middle fraction is 1/2.`,
    interview_zh: `3 分之 1 細過 2 分之 1，2 分之 1 又細過 4 分之 3。中間係 2 分之 1。`,
    ...fracAnswer(1, 2, [`1/3, 1/2, 3/4`], [`中間係 2 分之 1`]),
  }));
  add(() => ({
    q: `Subtract 1/2 from 4/5. The half is more than a fifth, so the result is still positive.`,
    q_zh: `用 5 分之 4 減 2 分之 1。二分之一大過五分之一，但結果仍然係正數。`,
    interview: `4/5 = 8/10 and 1/2 = 5/10. 8 − 5 = 3, so the difference is 3/10.`,
    interview_zh: `5 分之 4 等於 10 分之 8，2 分之 1 等於 10 分之 5。8 減 5 等於 3，差係 10 分之 3。`,
    ...fracAnswer(3, 10, [`8/10 − 5/10 = 3/10`], [`10 分之 3`]),
  }));
  add(() => ({
    q: `Add 1/4 and 1/3. Neither denominator is a multiple of the other.`,
    q_zh: `將 4 分之 1 同 3 分之 1 相加。兩個分母都唔係另一個嘅倍數。`,
    interview: `The common denominator is 12. 3/12 + 4/12 = 7/12.`,
    interview_zh: `公分母係 12。12 分之 3 加 12 分之 4 等於 12 分之 7。`,
    ...fracAnswer(7, 12, [`3/12 + 4/12 = 7/12`], [`12 分之 7`]),
  }));
  add((u) => {
    const cm = catalogueSpec("cm");
    const parts = 12;
    const a = 5;
    const b = 3;
    return {
      q: `A  ${parts} cm strip is not the question's unit trick: instead, ${show(a, 6)} of a metre is added to ${show(b, 4)} of a metre. How long is that sum in metres? The ${parts} cm label is on a different ruler.`,
      q_zh: `另一把間尺寫住 ${parts} 厘米，唔好用。${6} 分之 ${a} 米加 ${4} 分之 ${b} 米。和係幾多米？`,
      interview: `5/6 + 3/4 = 10/12 + 9/12 = 19/12. The centimetre label is not added. The sum is 19/12 m.`,
      interview_zh: `6 分之 5 加 4 分之 3 等於 12 分之 10 加 12 分之 9，等於 12 分之 19。厘米標籤唔加。和係 12 分之 19 米。`,
      ...fracWithUnit(19, 12, cm && catalogueSpec("m"), [`10/12 + 9/12 = 19/12`], [`12 分之 19`]),
    };
  });
  add(() => ({
    q: `Is 2/3 greater than 3/4? Answer yes or no.`,
    q_zh: `3 分之 2 大唔大過 4 分之 3？答係或者唔係。`,
    interview: `2/3 = 8/12 and 3/4 = 9/12. 2/3 is not greater, so no.`,
    interview_zh: `3 分之 2 等於 12 分之 8，4 分之 3 等於 12 分之 9。3 分之 2 唔大過，所以唔係。`,
    ...yesno(false, [`8/12 < 9/12`], [`12 分之 8 細過 12 分之 9`]),
  }));
  add(() => ({
    q: `Add 3/10 and 1/2. Rewrite the half in tenths before adding.`,
    q_zh: `將 10 分之 3 同 2 分之 1 相加。加之前先將一半寫成十分。`,
    interview: `1/2 = 5/10. 3/10 + 5/10 = 8/10.`,
    interview_zh: `2 分之 1 等於 10 分之 5。10 分之 3 加 10 分之 5 等於 10 分之 8。`,
    ...fracAnswer(8, 10, [`3/10 + 5/10 = 8/10`], [`10 分之 8`]),
  }));
  add(() => ({
    q: `2/5 + 1/2 is worked by a classmate as 3/7. What is the correct sum?`,
    q_zh: `5 分之 2 加 2 分之 1，同學計成 7 分之 3。正確嘅和係幾多？`,
    interview: `2/5 = 4/10 and 1/2 = 5/10. The sum is 9/10, not 3/7.`,
    interview_zh: `5 分之 2 等於 10 分之 4，2 分之 1 等於 10 分之 5。和係 10 分之 9，唔係 7 分之 3。`,
    ...fracAnswer(9, 10, [`4/10 + 5/10 = 9/10`], [`10 分之 9`]),
  }));
  return out;
}

function mulFracStories() {
  const out = [];
  const specOf = (u, i) => goods(u, i);
  out.push((u, i) => {
    const spec = specOf(u, i);
    const { who, whoZh } = person(u, i);
    const den = pick(u, "mden", 2, 6);
    const num = pick(u, "mnum", 1, den - 1);
    const groups = pick(u, "mgrp", 2, 6);
    const whole = den * groups;
    const part = num * groups;
    return {
      q: `${who} has ${whole} ${spec.displayEn}. ${show(num, den)} of them are kept and the rest are lent. Adding ${num} and ${den} is the wrong method. How many ${spec.displayEn} are kept?`,
      q_zh: `${whoZh}有 ${whole} ${spec.displayZh}。留低 ${den} 分之 ${num}，其餘借出。將 ${num} 同 ${den} 相加係錯嘅。留低幾多${spec.displayZh}？`,
      interview: `${whole} ÷ ${den} × ${num} = ${part} ${spec.displayEn}.`,
      interview_zh: `${whole} 除以 ${den} 再乘 ${num} 等於 ${part} ${spec.displayZh}。`,
      ...withSteps(part, spec, [`${whole} ÷ ${den} × ${num} = ${part}`], [`${whole} 除以 ${den} 乘 ${num} 等於 ${part}`]),
    };
  });
  out.push((u, i) => {
    const spec = specOf(u, i);
    const den = 4;
    const num = 3;
    const whole = 20;
    const part = 15;
    return {
      q: `3/4 of ${whole} ${spec.displayEn} are packed. The other 1/4 is left open. How many ${spec.displayEn} are packed?`,
      q_zh: `${whole} ${spec.displayZh}嘅 4 分之 3 裝好。另外 4 分之 1 未裝。裝好幾多${spec.displayZh}？`,
      interview: `${whole} ÷ 4 × 3 = ${part} ${spec.displayEn}.`,
      interview_zh: `${whole} 除以 4 再乘 3 等於 ${part} ${spec.displayZh}。`,
      ...withSteps(part, spec, [`${whole} ÷ 4 × 3 = ${part}`], [`${whole} 除以 4 乘 3 等於 ${part}`]),
    };
  });
  out.push(() => ({
    q: `Multiply 2/3 by 3/5. Do not add the fractions.`,
    q_zh: `用 3 分之 2 乘 5 分之 3。唔好將兩個分數相加。`,
    interview: `Numerators 2 × 3 = 6 and denominators 3 × 5 = 15. 6/15 reduces, and 2/3 × 3/5 = 2/5 because a 3 cancels.`,
    interview_zh: `分子 2 乘 3 等於 6，分母 3 乘 5 等於 15。約簡之後，3 分之 2 乘 5 分之 3 等於 5 分之 2。`,
    ...fracAnswer(2, 5, [`2/3 × 3/5 = 2/5`], [`5 分之 2`], true),
  }));
  out.push(() => ({
    q: `What is 1/2 of 4/7?`,
    q_zh: `7 分之 4 嘅 2 分之 1 係幾多？`,
    interview: `1/2 × 4/7 = 4/14.`,
    interview_zh: `2 分之 1 乘 7 分之 4 等於 14 分之 4。`,
    ...fracAnswer(4, 14, [`1/2 × 4/7 = 4/14`], [`14 分之 4`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    const cm = catalogueSpec("cm");
    const whole = pick(u, "cmw", 4, 8) * 5;
    const part = whole / 5 * 3;
    return {
      q: `A ribbon is ${whole} cm long. 3/5 of it is used for a bow, and the spare 2 cm on the table is a different ribbon. How many centimetres are used for the bow?`,
      q_zh: `一條絲帶長 ${whole} 厘米。用咗 5 分之 3 紮蝴蝶結。檯上另外 2 厘米係另一條絲帶。蝴蝶結用咗幾多厘米？`,
      interview: `${whole} ÷ 5 × 3 = ${part} cm. The spare 2 cm is not subtracted from this ribbon.`,
      interview_zh: `${whole} 除以 5 再乘 3 等於 ${part} 厘米。檯上嗰 2 厘米唔係呢條絲帶。`,
      ...withSteps(part, cm, [`${whole} ÷ 5 × 3 = ${part}`], [`${whole} 除以 5 乘 3 等於 ${part}`]),
    };
  });
  out.push(() => ({
    q: `Multiply 2/5 by 2/3. Cancel nothing until the product is written.`,
    q_zh: `用 5 分之 2 乘 3 分之 2。未寫出積之前唔好先約。`,
    interview: `2 × 2 = 4 and 5 × 3 = 15. The product is 4/15.`,
    interview_zh: `2 乘 2 等於 4，5 乘 3 等於 15。積係 15 分之 4。`,
    ...fracAnswer(4, 15, [`2/5 × 2/3 = 4/15`], [`15 分之 4`]),
  }));
  out.push(() => ({
    q: `What is half of one half?`,
    q_zh: `一半嘅一半係幾多？`,
    interview: `1/2 × 1/2 = 1/4.`,
    interview_zh: `2 分之 1 乘 2 分之 1 等於 4 分之 1。`,
    ...fracAnswer(1, 4, [`1/2 × 1/2 = 1/4`], [`4 分之 1`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    const whole = 15;
    const part = 12;
    return {
      q: `4/5 of ${whole} ${spec.displayEn} are blue. The remaining fifth is not blue. How many ${spec.displayEn} are blue?`,
      q_zh: `${whole} ${spec.displayZh}嘅 5 分之 4 係藍色。其餘五分之一唔係藍色。藍色有幾多${spec.displayZh}？`,
      interview: `${whole} ÷ 5 × 4 = ${part} ${spec.displayEn}.`,
      interview_zh: `${whole} 除以 5 再乘 4 等於 ${part} ${spec.displayZh}。`,
      ...withSteps(part, spec, [`15 ÷ 5 × 4 = 12`], [`15 除以 5 乘 4 等於 12`]),
    };
  });
  out.push((u, i) => {
    const spec = specOf(u, i);
    const whole = pick(u, "missw", 2, 6) * 3;
    const part = whole / 3 * 2;
    return {
      q: `2/3 of a box is ${part} ${spec.displayEn}. The box is full of equal ${spec.displayEn}. How many ${spec.displayEn} are in the whole box?`,
      q_zh: `一盒嘅 3 分之 2 係 ${part} ${spec.displayZh}。盒入面嘅${spec.displayZh}一樣大。成盒有幾多${spec.displayZh}？`,
      interview: `Two thirds is ${part}, so one third is ${part / 2}. The whole is ${part / 2} × 3 = ${whole} ${spec.displayEn}.`,
      interview_zh: `三分之二係 ${part}，所以三分之一係 ${part / 2}。成盒係 ${part / 2} 乘 3 等於 ${whole} ${spec.displayZh}。`,
      ...withSteps(whole, spec, [`${part} ÷ 2 × 3 = ${whole}`], [`${part} 除以 2 乘 3 等於 ${whole}`]),
    };
  });
  out.push(() => ({
    q: `Multiply 3/4 by 2/9. Cancel a common factor before multiplying if you can.`,
    q_zh: `用 4 分之 3 乘 9 分之 2。可以先約公因數再乘。`,
    interview: `3 and 9 share 3. 1/4 × 2/3 = 2/12.`,
    interview_zh: `3 同 9 有公因數 3。4 分之 1 乘 3 分之 2 等於 12 分之 2。`,
    ...fracAnswer(2, 12, [`3/4 × 2/9 = 2/12`], [`12 分之 2`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    const { who, whoZh } = person(u, i);
    return {
      q: `${who} takes 1/2 of 1/3 of ${18} ${spec.displayEn}. Taking 1/2 + 1/3 of them would be a different question. How many ${spec.displayEn} does ${who} take?`,
      q_zh: `${whoZh}攞 ${18} ${spec.displayZh}嘅 3 分之 1 嘅 2 分之 1。如果係 2 分之 1 加 3 分之 1，就係另一題。${whoZh}攞幾多${spec.displayZh}？`,
      interview: `1/3 of 18 is 6, and half of 6 is 3 ${spec.displayEn}.`,
      interview_zh: `18 嘅三分之一係 6，6 嘅一半係 3 ${spec.displayZh}。`,
      ...withSteps(3, spec, [`18 ÷ 3 ÷ 2 = 3`], [`18 除以 3 再除以 2 等於 3`]),
    };
  });
  out.push(() => ({
    q: `What is 5/6 × 3/5?`,
    q_zh: `6 分之 5 乘 5 分之 3 係幾多？`,
    interview: `A 5 cancels. 1/6 × 3/1 = 3/6.`,
    interview_zh: `5 可以約走。6 分之 1 乘 3 等於 6 分之 3。`,
    ...fracAnswer(3, 6, [`5/6 × 3/5 = 3/6`], [`6 分之 3`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    const whole = 24;
    return {
      q: `5/6 of ${whole} ${spec.displayEn} are in a tray. 1/6 of them spilled and are not in the tray. How many ${spec.displayEn} are in the tray?`,
      q_zh: `${whole} ${spec.displayZh}嘅 6 分之 5 喺盤入面。6 分之 1 倒泻咗，唔喺盤入面。盤入面有幾多${spec.displayZh}？`,
      interview: `${whole} ÷ 6 × 5 = 20 ${spec.displayEn}.`,
      interview_zh: `${whole} 除以 6 再乘 5 等於 20 ${spec.displayZh}。`,
      ...withSteps(20, spec, [`24 ÷ 6 × 5 = 20`], [`24 除以 6 乘 5 等於 20`]),
    };
  });
  out.push(() => ({
    q: `Multiply 3/8 by 4. Write the product as an improper fraction or a mixed number is not required: give the improper fraction 12/8 or any equal fraction the marker accepts.`,
    q_zh: `用 8 分之 3 乘 4。`,
    interview: `3/8 × 4 = 12/8.`,
    interview_zh: `8 分之 3 乘 4 等於 8 分之 12。`,
    ...fracAnswer(12, 8, [`3/8 × 4 = 12/8`], [`8 分之 12`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    return {
      q: `A class has 30 ${spec.displayEn}. 2/5 of them are new and 1/5 are old. How many are new?`,
      q_zh: `班入面有 30 ${spec.displayZh}。5 分之 2 係新嘅，5 分之 1 係舊嘅。新嘅有幾多${spec.displayZh}？`,
      interview: `The old fifth is not the question. 30 ÷ 5 × 2 = 12 ${spec.displayEn}.`,
      interview_zh: `舊嘅五分之一唔係題目。30 除以 5 再乘 2 等於 12 ${spec.displayZh}。`,
      ...withSteps(12, spec, [`30 ÷ 5 × 2 = 12`], [`30 除以 5 乘 2 等於 12`]),
    };
  });
  out.push(() => ({
    q: `A card asks for 2/7 × 3/4 and warns that adding 2/7 and 3/4 is a different operation. What is the product?`,
    q_zh: `卡片要計 7 分之 2 乘 4 分之 3，並且提醒將兩個分數相加係另一種運算。積係幾多？`,
    interview: `2 × 3 = 6 and 7 × 4 = 28. The product is 6/28.`,
    interview_zh: `2 乘 3 等於 6，7 乘 4 等於 28。積係 28 分之 6。`,
    ...fracAnswer(6, 28, [`2/7 × 3/4 = 6/28`], [`28 分之 6`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    const { who, whoZh } = person(u, i);
    return {
      q: `${who} reads 1/4 of 2/3 of a book of ${12} chapters. How many chapters does ${who} read?`,
      q_zh: `${whoZh}睇咗一本 ${12} 章嘅書嘅 3 分之 2 嘅 4 分之 1。${whoZh}睇咗幾多章？`,
      interview: `2/3 of 12 is 8, and 1/4 of 8 is 2 chapters.`,
      interview_zh: `12 嘅三分之二係 8，8 嘅四分之一係 2 章。`,
      ...withSteps(2, countSpec("chapters", "章", { also: ["chapter"] }), [`12 × 2/3 × 1/4 = 2`], [`12 乘 3 分之 2 再乘 4 分之 1 等於 2`]),
    };
  });
  out.push(() => ({
    q: `Is 1/2 × 2/3 equal to 1/2 + 2/3? Answer yes or no.`,
    q_zh: `2 分之 1 乘 3 分之 2，等唔等於 2 分之 1 加 3 分之 2？答係或者唔係。`,
    interview: `The product is 1/3. The sum is 7/6. They are not equal, so no.`,
    interview_zh: `積係 3 分之 1。和係 6 分之 7。兩個唔相等，所以唔係。`,
    ...yesno(false, [`1/3 ≠ 7/6`], [`3 分之 1 唔等於 6 分之 7`]),
  }));
  out.push((u, i) => {
    const spec = specOf(u, i);
    return {
      q: `3/8 of 40 ${spec.displayEn} are circled. Someone circles 3 + 8 instead. How many ${spec.displayEn} should be circled?`,
      q_zh: `40 ${spec.displayZh}嘅 8 分之 3 要圈住。有人圈咗 3 加 8。應該圈幾多${spec.displayZh}？`,
      interview: `40 ÷ 8 × 3 = 15 ${spec.displayEn}.`,
      interview_zh: `40 除以 8 再乘 3 等於 15 ${spec.displayZh}。`,
      ...withSteps(15, spec, [`40 ÷ 8 × 3 = 15`], [`40 除以 8 乘 3 等於 15`]),
    };
  });
  out.push(() => ({
    q: `Multiply 4/9 by 3/8 and cancel before you multiply.`,
    q_zh: `用 9 分之 4 乘 8 分之 3，乘之前先約。`,
    interview: `4 and 8 cancel by 4, and 3 and 9 cancel by 3. 1/3 × 1/2 = 1/6.`,
    interview_zh: `4 同 8 約 4，3 同 9 約 3。3 分之 1 乘 2 分之 1 等於 6 分之 1。`,
    ...fracAnswer(1, 6, [`4/9 × 3/8 = 1/6`], [`6 分之 1`], true),
  }));
  out.push((u, i) => {
    const m = catalogueSpec("m");
    return {
      q: `A path is 2/3 km. Mei walks 3/4 of that path. How many kilometres does she walk?`,
      q_zh: `一段路長 3 分之 2 公里。美美行咗呢段路嘅 4 分之 3。佢行咗幾多公里？`,
      interview: `3/4 × 2/3 = 1/2. She walks 1/2 km.`,
      interview_zh: `4 分之 3 乘 3 分之 2 等於 2 分之 1。佢行咗 2 分之 1 公里。`,
      ...fracWithUnit(1, 2, catalogueSpec("km"), [`3/4 × 2/3 = 1/2`], [`2 分之 1`]),
    };
  });
  out.push((u, i) => {
    const spec = specOf(u, i);
    return {
      q: `There are 36 ${spec.displayEn}. 5/9 are in bags and the other 4/9 are loose. How many ${spec.displayEn} are in bags?`,
      q_zh: `有 36 ${spec.displayZh}。9 分之 5 喺袋入面，其餘 9 分之 4 係散嘅。袋入面有幾多${spec.displayZh}？`,
      interview: `36 ÷ 9 × 5 = 20 ${spec.displayEn}.`,
      interview_zh: `36 除以 9 再乘 5 等於 20 ${spec.displayZh}。`,
      ...withSteps(20, spec, [`36 ÷ 9 × 5 = 20`], [`36 除以 9 乘 5 等於 20`]),
    };
  });
  return out;
}

function divFracStories() {
  const out = [];
  out.push(() => ({
    q: `Divide 3/4 by 1/2. Multiplying by the reciprocal is the method.`,
    q_zh: `用 4 分之 3 除以 2 分之 1。方法係乘倒數。`,
    interview: `3/4 × 2/1 = 6/4.`,
    interview_zh: `4 分之 3 乘 1 分之 2 等於 4 分之 6。`,
    ...fracAnswer(6, 4, [`3/4 × 2/1 = 6/4`], [`4 分之 6`]),
  }));
  out.push(() => ({
    q: `How many 1/4 L cups fill 3/2 L exactly?`,
    q_zh: `3/2 升可以剛好裝滿幾多個 1/4 升嘅杯？`,
    interview: `3/2 ÷ 1/4 = 6. Six cups fill it.`,
    interview_zh: `2 分之 3 除以 4 分之 1 等於 6。六杯剛好裝滿。`,
    ...withSteps(6, countSpec("cups", "杯", { also: ["cup"] }), [`3/2 ÷ 1/4 = 6`], [`2 分之 3 除以 4 分之 1 等於 6`]),
  }));
  out.push(() => ({
    q: `Divide 2/3 by 4. The whole number 4 is the divisor, not an addend.`,
    q_zh: `用 3 分之 2 除以 4。整數 4 係除數，唔係加數。`,
    interview: `2/3 × 1/4 = 2/12.`,
    interview_zh: `3 分之 2 乘 4 分之 1 等於 12 分之 2。`,
    ...fracAnswer(2, 12, [`2/3 ÷ 4 = 2/12`], [`12 分之 2`]),
  }));
  out.push(() => ({
    q: `Divide 5/6 by 1/3.`,
    q_zh: `用 6 分之 5 除以 3 分之 1。`,
    interview: `5/6 × 3/1 = 15/6.`,
    interview_zh: `6 分之 5 乘 1 分之 3 等於 6 分之 15。`,
    ...fracAnswer(15, 6, [`5/6 × 3/1 = 15/6`], [`6 分之 15`]),
  }));
  out.push(() => ({
    q: `A classmate divides only the numerators of 3/4 ÷ 1/2 and gets 3. What is the correct quotient?`,
    q_zh: `同學只將 4 分之 3 除以 2 分之 1 嘅分子相除，得到 3。正確嘅商係幾多？`,
    interview: `Flip 1/2 and multiply. 3/4 × 2/1 = 6/4, not 3.`,
    interview_zh: `將 2 分之 1 倒轉再乘。4 分之 3 乘 1 分之 2 等於 4 分之 6，唔係 3。`,
    ...fracAnswer(6, 4, [`3/4 × 2 = 6/4`], [`4 分之 6`]),
  }));
  out.push(() => ({
    q: `How many 1/5 kg packs can be made from 4/5 kg?`,
    q_zh: `5 分之 4 千克可以分成幾多包 5 分之 1 千克？`,
    interview: `4/5 ÷ 1/5 = 4 packs.`,
    interview_zh: `5 分之 4 除以 5 分之 1 等於 4 包。`,
    ...withSteps(4, countSpec("packs", "包", { also: ["pack"] }), [`4/5 ÷ 1/5 = 4`], [`5 分之 4 除以 5 分之 1 等於 4`]),
  }));
  out.push(() => ({
    q: `Divide 7/8 by 1/4. The divisor is one quarter, so the quotient should be larger than 7/8.`,
    q_zh: `用 8 分之 7 除以 4 分之 1。除數係四分之一，所以商應該大過 8 分之 7。`,
    interview: `7/8 × 4/1 = 28/8.`,
    interview_zh: `8 分之 7 乘 1 分之 4 等於 8 分之 28。`,
    ...fracAnswer(28, 8, [`7/8 × 4/1 = 28/8`], [`8 分之 28`]),
  }));
  out.push(() => ({
    q: `What is the reciprocal of 3/5? Use it only as the flipped divisor, and write that reciprocal.`,
    q_zh: `5 分之 3 嘅倒數係幾多？`,
    interview: `The reciprocal swaps the numerator and the denominator. It is 5/3.`,
    interview_zh: `倒數係將分子同分母對調。倒數係 3 分之 5。`,
    ...fracAnswer(5, 3, [`reciprocal of 3/5 = 5/3`], [`3 分之 5`]),
  }));
  out.push(() => ({
    q: `Divide 2/9 by 2/3. Both numerators are 2, and that does not mean the quotient is 9/3.`,
    q_zh: `用 9 分之 2 除以 3 分之 2。兩個分子都係 2，唔代表商係 3 分之 9。`,
    interview: `2/9 × 3/2 = 6/18.`,
    interview_zh: `9 分之 2 乘 2 分之 3 等於 18 分之 6。`,
    ...fracAnswer(6, 18, [`2/9 × 3/2 = 6/18`], [`18 分之 6`]),
  }));
  out.push((u, i) => {
    const spec = goods(u, i);
    return {
      q: `3/4 of a packet is 9 ${spec.displayEn}. The whole packet is shared into quarters. How many ${spec.displayEn} are in one quarter?`,
      q_zh: `一包嘅 4 分之 3 係 9 ${spec.displayZh}。成包分成四份。一份有幾多${spec.displayZh}？`,
      interview: `Three quarters are 9, so one quarter is 9 ÷ 3 = 3 ${spec.displayEn}.`,
      interview_zh: `四分之三係 9，所以四分之一係 9 除以 3 等於 3 ${spec.displayZh}。`,
      ...withSteps(3, spec, [`9 ÷ 3 = 3`], [`9 除以 3 等於 3`]),
    };
  });
  out.push(() => ({
    q: `Divide 5/8 by 5. Do not cancel the two fives and then forget the denominator.`,
    q_zh: `用 8 分之 5 除以 5。唔好約走兩個 5 之後忘記分母。`,
    interview: `5/8 × 1/5 = 5/40.`,
    interview_zh: `8 分之 5 乘 5 分之 1 等於 40 分之 5。`,
    ...fracAnswer(5, 40, [`5/8 × 1/5 = 5/40`], [`40 分之 5`]),
  }));
  out.push(() => ({
    q: `How many 2/3 m pieces fit into 2 m?`,
    q_zh: `2 米入面可以放幾多段 3 分之 2 米？`,
    interview: `2 ÷ 2/3 = 3. Three pieces fit.`,
    interview_zh: `2 除以 3 分之 2 等於 3。可以放 3 段。`,
    ...withSteps(3, countSpec("pieces", "段", { also: ["piece"], zh: ["段"] }), [`2 ÷ 2/3 = 3`], [`2 除以 3 分之 2 等於 3`]),
  }));
  out.push(() => ({
    q: `Divide 9/10 by 3/5. Flip only the second fraction.`,
    q_zh: `用 10 分之 9 除以 5 分之 3。只倒轉第二個分數。`,
    interview: `9/10 × 5/3 = 45/30.`,
    interview_zh: `10 分之 9 乘 3 分之 5 等於 30 分之 45。`,
    ...fracAnswer(45, 30, [`9/10 × 5/3 = 45/30`], [`30 分之 45`]),
  }));
  out.push(() => ({
    q: `1/2 ÷ 1/8. How many eighths are in one half?`,
    q_zh: `2 分之 1 除以 8 分之 1。一半入面有幾多個八分之一？`,
    interview: `1/2 × 8/1 = 8/2 = 4. There are 4 eighths in one half.`,
    interview_zh: `2 分之 1 乘 1 分之 8 等於 2 分之 8，即係 4。一半入面有 4 個八分之一。`,
    ...plain(4, [`1/2 ÷ 1/8 = 4`], [`2 分之 1 除以 8 分之 1 等於 4`]),
  }));
  out.push(() => ({
    q: `Divide 4/7 by 2/7. The denominators match, but the method is still multiply by the reciprocal.`,
    q_zh: `用 7 分之 4 除以 7 分之 2。分母相同，但方法仍然係乘倒數。`,
    interview: `4/7 × 7/2 = 4/2 = 2.`,
    interview_zh: `7 分之 4 乘 2 分之 7 等於 2 分之 4，即係 2。`,
    ...plain(2, [`4/7 × 7/2 = 2`], [`等於 2`]),
  }));
  out.push((u, i) => {
    const spec = goods(u, i);
    return {
      q: `A bottle of 3/4 L is poured into cups of 1/8 L. How many cups are filled?`,
      q_zh: `3/4 升倒入每個 1/8 升嘅杯。可以倒滿幾多杯？`,
      interview: `3/4 ÷ 1/8 = 6 cups.`,
      interview_zh: `4 分之 3 除以 8 分之 1 等於 6 杯。`,
      ...withSteps(6, countSpec("cups", "杯", { also: ["cup"] }), [`3/4 ÷ 1/8 = 6`], [`4 分之 3 除以 8 分之 1 等於 6`]),
    };
  });
  out.push(() => ({
    q: `Divide 8/9 by 4/3. The second fraction is greater than 1, so the quotient is smaller than 8/9.`,
    q_zh: `用 9 分之 8 除以 3 分之 4。第二個分數大過 1，所以商細過 9 分之 8。`,
    interview: `8/9 × 3/4 = 24/36.`,
    interview_zh: `9 分之 8 乘 4 分之 3 等於 36 分之 24。`,
    ...fracAnswer(24, 36, [`8/9 × 3/4 = 24/36`], [`36 分之 24`]),
  }));
  out.push(() => ({
    q: `What fraction do you multiply by 5/6 to get 1? That fraction is the reciprocal.`,
    q_zh: `5 分之 6 乘幾多等於 1？嗰個分數就係倒數。`,
    interview: `The reciprocal of 5/6 is 6/5, and 5/6 × 6/5 = 1.`,
    interview_zh: `6 分之 5 嘅倒數係 5 分之 6，而且 6 分之 5 乘 5 分之 6 等於 1。`,
    ...fracAnswer(6, 5, [`6/5`], [`5 分之 6`]),
  }));
  out.push(() => ({
    q: `Divide 1 by 2/5. The quotient is how many two-fifths sit inside 1.`,
    q_zh: `用 1 除以 5 分之 2。商係 1 入面有幾多個五分之二。`,
    interview: `1 × 5/2 = 5/2.`,
    interview_zh: `1 乘 2 分之 5 等於 2 分之 5。`,
    ...fracAnswer(5, 2, [`1 ÷ 2/5 = 5/2`], [`2 分之 5`]),
  }));
  out.push((u, i) => {
    const spec = goods(u, i);
    return {
      q: `${12} ${spec.displayEn} are 3/4 of a full box. How many ${spec.displayEn} fill the box?`,
      q_zh: `${12} ${spec.displayZh}係成盒嘅 4 分之 3。成盒有幾多${spec.displayZh}？`,
      interview: `12 ÷ 3 × 4 = 16 ${spec.displayEn}.`,
      interview_zh: `12 除以 3 再乘 4 等於 16 ${spec.displayZh}。`,
      ...withSteps(16, spec, [`12 ÷ 3/4 = 16`], [`12 除以 4 分之 3 等於 16`]),
    };
  });
  out.push(() => ({
    q: `Divide 6/11 by 3/11. The shared denominator cancels after the reciprocal is used.`,
    q_zh: `用 11 分之 6 除以 11 分之 3。用倒數之後，相同嘅分母會約走。`,
    interview: `6/11 × 11/3 = 6/3 = 2.`,
    interview_zh: `11 分之 6 乘 3 分之 11 等於 3 分之 6，即係 2。`,
    ...plain(2, [`6/11 ÷ 3/11 = 2`], [`等於 2`]),
  }));
  out.push(() => ({
    q: `A 7/8 m ribbon is cut into pieces of 1/8 m. How many pieces are there?`,
    q_zh: `一條 8 分之 7 米嘅絲帶剪成每段 8 分之 1 米。有幾多段？`,
    interview: `7/8 ÷ 1/8 = 7 pieces.`,
    interview_zh: `8 分之 7 除以 8 分之 1 等於 7 段。`,
    ...withSteps(7, countSpec("pieces", "段", { also: ["piece"], zh: ["段"] }), [`7/8 ÷ 1/8 = 7`], [`8 分之 7 除以 8 分之 1 等於 7`]),
  }));
  return out;
}

function dh(hundredths) {
  const n = Math.round(hundredths) / 100;
  return (Math.round(n * 100) / 100).toString();
}

function decValue(hundredths) {
  return Math.round(hundredths) / 100;
}

export function decStories(unit) {
  const id = unit.id;
  const m = catalogueSpec("m");
  const frames = [];
  frames.push((u) => {
    if (id === "P4-07") {
      const a = pick(u, "d1a", 15, 80);
      const b = pick(u, "d1b", 10, 90);
      const sum = a + b;
      return {
        q: `A path is ${dh(a)} m and then another ${dh(b)} m. Someone lines the decimal points up wrongly and drops a zero. What is the total length?`,
        q_zh: `一段路 ${dh(a)} 米，再加 ${dh(b)} 米。有人將小數點對錯，又漏咗一個零。總長度係幾多？`,
        interview: `Line up the decimal points. ${dh(a)} + ${dh(b)} = ${dh(sum)} m.`,
        interview_zh: `對齊小數點。${dh(a)} 加 ${dh(b)} 等於 ${dh(sum)} 米。`,
        ...withSteps(decValue(sum), m, [`${dh(a)} + ${dh(b)} = ${dh(sum)}`], [`${dh(a)} 加 ${dh(b)} 等於 ${dh(sum)}`]),
      };
    }
    if (id === "P5-04") {
      const t = pick(u, "d1t", 4, 25);
      const w = pick(u, "d1w", 2, 8);
      const length = (t / 10).toFixed(1);
      const product = t * w * 10;
      return {
        q: `Each tile is ${length} m long and ${w} tiles are placed in a line with no gaps. Where does the decimal point go in the product? What is the length?`,
        q_zh: `每塊磚長 ${length} 米，${w} 塊磚排成一行，中間冇空隙。積嘅小數點應該點放？長度係幾多？`,
        interview: `Multiply the length by the number of tiles. ${length} × ${w} = ${dh(product)} m.`,
        interview_zh: `用長度乘磚數。${length} 乘 ${w} 等於 ${dh(product)} 米。`,
        ...withSteps(decValue(product), m, [`${length} × ${w} = ${dh(product)}`], [`${length} 乘 ${w} 等於 ${dh(product)}`]),
      };
    }
    const qn = pick(u, "d1q", 2, 12);
    const d = pick(u, "d1d", 2, 9);
    const dividend = qn * d;
    return {
      q: `Divide ${dh(dividend * 10)} m by ${dh(d * 10)}. Move the decimal point of the divisor to make a whole number, and move the dividend the same way.`,
      q_zh: `用 ${dh(dividend * 10)} 米除以 ${dh(d * 10)}。將除數嘅小數點移成整數，被除數移相同嘅位。`,
      interview: `${dh(d * 10)} becomes ${d}, and ${dh(dividend * 10)} becomes ${dividend}. ${dividend} ÷ ${d} = ${qn} m.`,
      interview_zh: `${dh(d * 10)} 變成 ${d}，${dh(dividend * 10)} 變成 ${dividend}。${dividend} 除以 ${d} 等於 ${qn} 米。`,
      ...withSteps(qn, m, [`${dh(dividend * 10)} ÷ ${dh(d * 10)} = ${qn}`], [`${dh(dividend * 10)} 除以 ${dh(d * 10)} 等於 ${qn}`]),
    };
  });
  frames.push((u) => {
    if (id === "P4-07") {
      const a = pick(u, "d2a", 40, 120);
      const b = pick(u, "d2b", 15, Math.min(80, a - 5));
      return {
        q: `A rope of ${dh(a)} m has ${dh(b)} m cut off. The cut-off piece is not added back. How much rope is left?`,
        q_zh: `一條 ${dh(a)} 米嘅繩剪走 ${dh(b)} 米。剪走嗰段冇接返。仲剩幾多米？`,
        interview: `${dh(a)} − ${dh(b)} = ${dh(a - b)} m.`,
        interview_zh: `${dh(a)} 減 ${dh(b)} 等於 ${dh(a - b)} 米。`,
        ...withSteps(decValue(a - b), m, [`${dh(a)} − ${dh(b)} = ${dh(a - b)}`], [`${dh(a)} 減 ${dh(b)} 等於 ${dh(a - b)}`]),
      };
    }
    if (id === "P5-04") {
      const a = pick(u, "d2a", 12, 30);
      const b = pick(u, "d2b", 12, 25);
      const product = a * b;
      return {
        q: `Multiply ${dh(a * 10)} by ${dh(b * 10)}. Count the decimal places in both factors.`,
        q_zh: `用 ${dh(a * 10)} 乘 ${dh(b * 10)}。兩個因數嘅小數位都要數。`,
        interview: `Each factor has one decimal place, so the product has two: ${dh(product)} .`,
        interview_zh: `每個因數有一個小數位，所以積有兩個小數位，係 ${dh(product)}。`,
        ...plain(decValue(product), [`${dh(a * 10)} × ${dh(b * 10)} = ${dh(product)}`], [`${dh(a * 10)} 乘 ${dh(b * 10)} 等於 ${dh(product)}`]),
      };
    }
    const num = pick(u, "d2n", 1, 8);
    const den = pick(u, "d2d", 3, 9);
    const value = Math.round((num / den) * 100) / 100;
    return {
      q: `Write ${num} ÷ ${den} as a decimal rounded to the nearest hundredth. A longer string of digits is not the final answer.`,
      q_zh: `將 ${num} 除以 ${den} 用四捨五入法寫到最接近嘅百分位。一串更長嘅數字唔係最後答案。`,
      interview: `${num} ÷ ${den} to the nearest hundredth is ${value}.`,
      interview_zh: `${num} 除以 ${den}，取到最接近嘅百分位係 ${value}。`,
      ...plain(value, [`${num} ÷ ${den} ≈ ${value}`], [`${num} 除以 ${den} 約等於 ${value}`]),
    };
  });
  frames.push((u) => {
    const n = pick(u, "d3", 105, 489);
    const text = dh(n);
    const digit = Number(text[text.indexOf(".") + 1]);
    if (id === "P4-07") {
      return {
        q: `In ${text}, what digit is in the tenths place? The second digit after the decimal point is not the answer.`,
        q_zh: `喺 ${text} 入面，十分位嘅數字係幾多？小數點後第二個數字唔係答案。`,
        interview: `The first digit after the decimal point is the tenths digit, ${digit}.`,
        interview_zh: `小數點後第一個數字係十分位，係 ${digit}。`,
        ...plain(digit, [`tenths digit = ${digit}`], [`十分位係 ${digit}`]),
      };
    }
    if (id === "P5-04") {
      const w = pick(u, "d3w", 3, 7);
      const product = n * w;
      return {
        q: `${text} is multiplied by ${w}. The tenths digit of ${text} is ${digit}, and that digit is not the product. What is the product?`,
        q_zh: `${text} 乘 ${w}。${text} 嘅十分位係 ${digit}，嗰個數字唔係積。積係幾多？`,
        interview: `${text} × ${w} = ${dh(product)}.`,
        interview_zh: `${text} 乘 ${w} 等於 ${dh(product)}。`,
        ...plain(decValue(product), [`${text} × ${w} = ${dh(product)}`], [`${text} 乘 ${w} 等於 ${dh(product)}`]),
      };
    }
    const qn = pick(u, "d3q", 4, 9);
    return {
      q: `A quotient was ${text} before rounding. Round it to the nearest tenth. The hundredths digit decides the rounding.`,
      q_zh: `未四捨五入之前，商係 ${text}。用四捨五入法取到最接近嘅十分位。百分位決定入唔入。`,
      interview: `Look at the hundredths digit of ${text}. To the nearest tenth it is ${tenthsRound(n)}.`,
      interview_zh: `睇 ${text} 嘅百分位。取到最接近嘅十分位係 ${tenthsRound(n)}。`,
      ...plain(tenthsRound(n), [`${text} → ${tenthsRound(n)}`], [`${text} 變成 ${tenthsRound(n)}`]),
    };
  });
  // Fill to 22 with varied but legal calculations.
  const fillers = fillDecimals(id, m);
  return [...frames, ...fillers];
}

function tenthsRound(hundredths) {
  return Math.round(hundredths / 10) / 10;
}

function fillDecimals(id, m) {
  return decimalTwistBuilders(id, m);
}

export function pctStories(unit) {
  if (unit.id === "P6-02") return pctConvert();
  return pctApply();
}

function pctConvert() {
  return [
    (u) => {
      const h = pick(u, "c1", 2, 19) * 5;
      return {
        q: `Write 0.${String(h).padStart(2, "0")} as a percentage. Do not treat the hundredths digit as a separate percentage.`,
        q_zh: `將 0.${String(h).padStart(2, "0")} 寫成百分數。唔好將百分位數字當成另一個百分數。`,
        interview: `0.${String(h).padStart(2, "0")} = ${h}/100 = ${h}%.`,
        interview_zh: `0.${String(h).padStart(2, "0")} 等於 100 分之 ${h}，即係 ${h}%。`,
        ...percentAnswer(h, [`0.${String(h).padStart(2, "0")} = ${h}%`], [`等於 ${h}%`]),
      };
    },
    (u) => {
      const h = pick(u, "c2", 1, 12);
      return {
        q: `Write ${h}% as a decimal. 100% would be 1, which is not this percentage.`,
        q_zh: `將 ${h}% 寫成小數。100% 先至係 1，唔係呢個百分數。`,
        interview: `${h}% = ${h}/100 = ${dh(h)}.`,
        interview_zh: `${h}% 等於 100 分之 ${h}，即係 ${dh(h)}。`,
        ...plain(decValue(h), [`${h}% = ${dh(h)}`], [`${h}% 等於 ${dh(h)}`]),
      };
    },
    () => ({
      q: `Write 8% as a fraction in lowest terms.`,
      q_zh: `將 8% 寫成最簡分數。`,
      interview: `8% = 8/100 = 2/25.`,
      interview_zh: `8% 等於 100 分之 8，約成 25 分之 2。`,
      ...fracAnswer(2, 25, [`8/100 = 2/25`], [`25 分之 2`], true),
    }),
    () => ({
      q: `Write 1/4 as a percentage. 100% means the whole.`,
      q_zh: `將 4 分之 1 寫成百分數。100% 代表整個。`,
      interview: `1/4 = 25/100 = 25%.`,
      interview_zh: `4 分之 1 等於 100 分之 25，即係 25%。`,
      ...percentAnswer(25, [`1/4 = 25%`], [`等於 25%`]),
    }),
    () => ({
      q: `Which is greater, 0.4 or 35%? Write the greater one as a percentage.`,
      q_zh: `0.4 同 35% 邊個大？用百分數寫出較大嗰個。`,
      interview: `0.4 = 40%, which is greater than 35%.`,
      interview_zh: `0.4 等於 40%，大過 35%。`,
      ...percentAnswer(40, [`0.4 = 40%`], [`0.4 等於 40%`]),
    }),
    () => ({
      q: `Write 45/100 as a percentage. This is a conversion, not a percentage of another number.`,
      q_zh: `將 100 分之 45 寫成百分數。呢題係換算，唔係求另一個數嘅百分幾。`,
      interview: `45/100 = 45%.`,
      interview_zh: `100 分之 45 等於 45%。`,
      ...percentAnswer(45, [`45/100 = 45%`], [`等於 45%`]),
    }),
    () => ({
      q: `Does 0.2 show the same amount as 20%? Answer yes or no.`,
      q_zh: `0.2 同 20% 係唔係一樣多？答係或者唔係。`,
      interview: `0.2 = 20/100 = 20%, so yes.`,
      interview_zh: `0.2 等於 100 分之 20，即係 20%，所以係。`,
      ...yesno(true, [`0.2 = 20%`], [`0.2 等於 20%`]),
    }),
    () => ({
      q: `Write 1/5 as a percentage.`,
      q_zh: `將 5 分之 1 寫成百分數。`,
      interview: `1/5 = 20/100 = 20%.`,
      interview_zh: `5 分之 1 等於 100 分之 20，即係 20%。`,
      ...percentAnswer(20, [`1/5 = 20%`], [`等於 20%`]),
    }),
    () => ({
      q: `Write 0.07 as a percentage. The zero in the tenths place still matters.`,
      q_zh: `將 0.07 寫成百分數。十分位嘅零都要計。`,
      interview: `0.07 = 7/100 = 7%, not 70%.`,
      interview_zh: `0.07 等於 100 分之 7，即係 7%，唔係 70%。`,
      ...percentAnswer(7, [`0.07 = 7%`], [`等於 7%`]),
    }),
    () => ({
      q: `Order 10%, 25% and 40% from smallest to largest. What is the middle percentage?`,
      q_zh: `將 10%、25% 同 40% 由細到大排。中間嘅百分數係幾多？`,
      interview: `The middle value is 25%.`,
      interview_zh: `中間係 25%。`,
      ...percentAnswer(25, [`10%, 25%, 40%`], [`中間係 25%`]),
    }),
    (u) => {
      const h = pick(u, "cshort", 15, 80);
      return {
        q: `${h}% of a bar is shaded, as a label of the shaded part. What percentage of the same bar is not shaded? 100% is the whole bar.`,
        q_zh: `一條棒標明塗咗 ${h}%。同一條棒未塗嘅係幾多個百分數？100% 係成條棒。`,
        interview: `The unshaded part is 100% − ${h}% = ${100 - h}%.`,
        interview_zh: `未塗嘅係 100% 減 ${h}% 等於 ${100 - h}%。`,
        ...percentAnswer(100 - h, [`100 − ${h} = ${100 - h}`], [`100 減 ${h} 等於 ${100 - h}`]),
      };
    },
    () => ({
      q: `A quarter of a quarter is not this item. Write 3/4 as a percentage of one whole.`,
      q_zh: `四分之一嘅四分之一唔係呢題。將 4 分之 3 寫成一個整體嘅百分數。`,
      interview: `3/4 = 75/100 = 75%.`,
      interview_zh: `4 分之 3 等於 100 分之 75，即係 75%。`,
      ...percentAnswer(75, [`3/4 = 75%`], [`等於 75%`]),
    }),
    () => ({
      q: `Is 0.5 equal to 5%? Answer yes or no.`,
      q_zh: `0.5 等唔等於 5%？答係或者唔係。`,
      interview: `0.5 = 50%, not 5%. So no.`,
      interview_zh: `0.5 等於 50%，唔係 5%。所以唔係。`,
      ...yesno(false, [`0.5 = 50%`], [`0.5 等於 50%`]),
    }),
    () => ({
      q: `Two parts out of five make 2/5. Write that fraction as a percentage.`,
      q_zh: `五份入面佔兩份就係 5 分之 2。將呢個分數寫成百分數。`,
      interview: `2/5 = 40/100 = 40%.`,
      interview_zh: `5 分之 2 等於 100 分之 40，即係 40%。`,
      ...percentAnswer(40, [`2/5 = 40%`], [`等於 40%`]),
    }),
    () => ({
      q: `Nine tenths of a bar is shaded. Write 9/10 as a percentage.`,
      q_zh: `一條棒塗咗十分之九。將 10 分之 9 寫成百分數。`,
      interview: `9/10 = 90%.`,
      interview_zh: `10 分之 9 等於 90%。`,
      ...percentAnswer(90, [`9/10 = 90%`], [`等於 90%`]),
    }),
    () => ({
      q: `One part in twenty is 1/20. Write it as a percentage, not as 20%.`,
      q_zh: `二十份入面佔一份係 20 分之 1。寫成百分數，唔好寫成 20%。`,
      interview: `1/20 = 5/100 = 5%.`,
      interview_zh: `20 分之 1 等於 100 分之 5，即係 5%。`,
      ...percentAnswer(5, [`1/20 = 5%`], [`等於 5%`]),
    }),
    () => ({
      q: `Write 0.36 as a percentage.`,
      q_zh: `將 0.36 寫成百分數。`,
      interview: `0.36 = 36%.`,
      interview_zh: `0.36 等於 36%。`,
      ...percentAnswer(36, [`0.36 = 36%`], [`等於 36%`]),
    }),
    () => ({
      q: `Which of 0.08 and 80% is the percentage equal to 8/100? Write that percentage.`,
      q_zh: `0.08 同 80% 邊個等於 100 分之 8？寫出嗰個百分數。`,
      interview: `8/100 = 0.08 = 8%, not 80%.`,
      interview_zh: `100 分之 8 等於 0.08，即係 8%，唔係 80%。`,
      ...percentAnswer(8, [`8/100 = 8%`], [`等於 8%`]),
    }),
    () => ({
      q: `Half of a whole can be written 50%. Give that percentage as a fraction in lowest terms.`,
      q_zh: `一個整體嘅一半可以寫成 50%。將呢個百分數寫成最簡分數。`,
      interview: `50% = 50/100 = 1/2.`,
      interview_zh: `50% 等於 100 分之 50，約成 2 分之 1。`,
      ...fracAnswer(1, 2, [`50/100 = 1/2`], [`2 分之 1`], true),
    }),
    () => ({
      q: `Write 0.04 as a percentage. Moving the point one place would give the wrong 40%.`,
      q_zh: `將 0.04 寫成百分數。小數點只移一位會錯成 40%。`,
      interview: `Two places from the hundredths makes 4%.`,
      interview_zh: `百分位移兩個位先至係百分數，答案係 4%。`,
      ...percentAnswer(4, [`0.04 = 4%`], [`等於 4%`]),
    }),
    () => ({
      q: `Three fifths of the class bar is marked. Write 3/5 as a percentage.`,
      q_zh: `班條圖標記咗五分之三。將 5 分之 3 寫成百分數。`,
      interview: `3/5 = 60/100 = 60%.`,
      interview_zh: `5 分之 3 等於 100 分之 60，即係 60%。`,
      ...percentAnswer(60, [`3/5 = 60%`], [`等於 60%`]),
    }),
    () => ({
      q: `100% of a strip is the whole strip. The shaded label says 100%. What percentage is shaded?`,
      q_zh: `一條紙 100% 就係成條。標籤話塗咗 100%。塗咗幾多個百分數？`,
      interview: `The label is the whole strip, so the percentage is 100%.`,
      interview_zh: `標籤代表成條，所以係 100%。`,
      ...percentAnswer(100, [`100%`], [`100%`]),
    }),
  ];
}

function pctApply() {
  return percentApplicationBuilders();
}

// Silence unused incomplete helpers if a later edit removes callers.
void p4Extra;
