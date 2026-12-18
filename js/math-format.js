/**
 * True Vertical Stacked Fraction (<span class="mfrac">) & Exponent Formatter,
 * plus Deterministic Twin-Question Generator for Guided Mastery Practice.
 */

const SKIP_SLASH_WORDS = new Set(["km", "m", "cm", "mm", "l", "ml", "kg", "g", "h", "hr", "min", "s", "sec", "and", "or"]);

function formatTextNodeMath(txt) {
  let out = String(txt ?? "");
  // 1) Mixed numerical fractions: e.g. `2 3/4` (not preceded by `/` or `.`)
  out = out.replace(/(^|[\s(=+\-−×÷:,])(\d+)\s+(\d{1,3})\/(\d{1,3})(?=$|[\s).,;!?+\-−×÷=])/g,
    (_, pre, whole, num, den) =>
      `${pre}<span class="mwhole">${whole}</span><span class="mfrac"><span class="mnum">${num}</span><span class="mden">${den}</span></span>`
  );

  // 2) Parenthesized numerator fractions: e.g. `(x + 1)/2` or `(a + b)/(a - b)`
  out = out.replace(/\(([^()]{1,22})\)\s*\/\s*(\([^()]{1,18}\)|\d{1,4}|[a-zA-Z]{1,3})(?=$|[\s).,;!?+\-−×÷=])/g,
    (_, num, den) => {
      const cleanDen = den.startsWith("(") && den.endsWith(")") ? den.slice(1, -1) : den;
      return `<span class="mfrac"><span class="mnum">${num}</span><span class="mden">${cleanDen}</span></span>`;
    }
  );

  // 3) Pure numeric fractions: e.g. `11/4`, `22/7`, `3/8` (skip dates like 2026/12/18)
  out = out.replace(/(^|[\s(=+\-−×÷:,])(-?\d{1,4})\/(\d{1,4})(?!\/\d)(?=$|[\s).,;!?+\-−×÷=%])/g,
    (_, pre, num, den) =>
      `${pre}<span class="mfrac"><span class="mnum">${num}</span><span class="mden">${den}</span></span>`
  );

  // 4) Caret exponents: `x^2`, `10^(-4)`, `a^n` -> `<sup>...</sup>`
  out = out.replace(/\^\(([^()]{1,8})\)/g, "<sup>$1</sup>");
  out = out.replace(/\^(-?\d{1,3}|[a-zA-Z])/g, "<sup>$1</sup>");

  return out;
}

/**
 * Apply stacked fractions & superscripts ONLY to text segments outside `<...>` HTML tags
 * so existing `<span class="term ...">` wrappers from `teachHtml()` stay 100% valid.
 */
export function richMathHtml(htmlStr) {
  const parts = String(htmlStr ?? "").split(/(<[^>]+>)/g);
  return parts.map((part) => (part.startsWith("<") ? part : formatTextNodeMath(part))).join("");
}

/**
 * Deterministic Twin-Question Generator (`🔄 Try Twin Question`)!
 * Generates a fresh, 100% mathematically verified twin problem with new numbers
 * based on the unit's strand/grade so students can immediately prove mastery after seeing a guided solution.
 */
export function buildVerifiedTwinQuestion(item, seed = 1) {
  const k = (Math.abs(Number(seed) || 1) % 7) + 2; // 2..8
  const g = item.grade || 4;

  if (g >= 7 || item.unitId?.startsWith("P6-10") || item.unitId?.startsWith("P5-11")) {
    // Linear equation twin: a*x + b = c
    const a = (k % 4) + 2; // 2..5
    const xVal = ((g >= 7 && seed % 2 === 1) ? -1 : 1) * (k + 3);
    const b = k * 2 + 3;
    const c = a * xVal + b;
    return {
      q: `Twin Practice: Solve the equation ${a}x + ${b} = ${c}.`,
      q_zh: `孖生鞏固題：解方程 ${a}x + ${b} = ${c}。`,
      expect: g >= 7 ? { type: "equation", var: "x", value: xVal } : { type: "number", value: xVal },
      answer: g >= 7 ? `x = ${xVal}` : `${xVal}`,
      answer_zh: g >= 7 ? `x = ${xVal}` : `${xVal}`,
      solution: [`${a}x = ${c} − ${b} = ${a * xVal}`, `x = ${a * xVal} ÷ ${a} = ${xVal}`],
    };
  }

  if (item.expect?.type === "fraction") {
    const den = [5, 7, 8, 9, 11, 12][k % 6];
    const n1 = 1 + (k % Math.max(1, Math.floor(den / 2) - 1));
    const n2 = 1 + ((k + 1) % Math.max(1, Math.floor(den / 2) - 1));
    const sum = n1 + n2;
    const gcd = (u, v) => (v === 0 ? u : gcd(v, u % v));
    const gDiv = gcd(sum, den);
    const rn = sum / gDiv;
    const rd = den / gDiv;
    return {
      q: `Twin Practice: Work out ${n1}/${den} + ${n2}/${den} in lowest terms.`,
      q_zh: `孖生鞏固題：計算 ${n1}/${den} + ${n2}/${den}（約至最簡）。`,
      expect: { type: "fraction", num: rn, den: rd, lowest: g >= 4 },
      answer: `${rn}/${rd}`,
      answer_zh: `${rd} 分之 ${rn}`,
      solution: [`${n1}/${den} + ${n2}/${den} = ${sum}/${den}`, gDiv > 1 ? `Simplify ÷ ${gDiv} = ${rn}/${rd}` : `Already in lowest terms: ${rn}/${rd}`],
    };
  }

  if (item.expect?.type === "money") {
    const price = 15 + k * 6;
    const paid = price < 50 ? 50 : 100;
    const chg = paid - price;
    return {
      q: `Twin Practice: Shisa pays $${paid} for a notebook costing $${price}. How much change should Shisa get?`,
      q_zh: `孖生鞏固題：Shisa 俾 $${paid} 買一本 $${price} 嘅筆記簿，應找回多少元？`,
      expect: { type: "money", value: chg },
      answer: `$${chg}`,
      answer_zh: `${chg} 元`,
      solution: [`$${paid} − $${price} = $${chg}`],
    };
  }

  if (item.expect?.unit === "cm2") {
    const w = 6 + k;
    const h = 4 + (k % 5);
    const area = w * h;
    return {
      q: `Twin Practice: Find the area of a rectangle of length ${w} cm and width ${h} cm. Include the unit.`,
      q_zh: `孖生鞏固題：求長 ${w} cm、闊 ${h} cm 長方形嘅面積（寫埋單位）。`,
      expect: { type: "number", value: area, unit: "cm2" },
      answer: `${area} cm²`,
      answer_zh: `${area} 平方厘米`,
      solution: [`Area = ${w} × ${h} = ${area} cm²`],
    };
  }

  if (item.expect?.unit === "cm") {
    const w = 7 + k;
    const h = 3 + (k % 5);
    const perim = 2 * (w + h);
    return {
      q: `Twin Practice: Find the perimeter of a rectangle ${w} cm by ${h} cm. Include the unit.`,
      q_zh: `孖生鞏固題：求長 ${w} cm、闊 ${h} cm 長方形嘅周界（寫埋單位）。`,
      expect: { type: "number", value: perim, unit: "cm" },
      answer: `${perim} cm`,
      answer_zh: `${perim} 厘米`,
      solution: [`Perimeter = 2 × (${w} + ${h}) = ${perim} cm`],
    };
  }

  // Default arithmetic / comparison bar-model twin suited to grade!
  if (g <= 2) {
    const a = 7 + (k % 5);
    const b = 5 + ((k + 2) % 5);
    return {
      q: `Twin Practice: Chiikawa has ${a} stars and Hachiware gives ${b} more. How many stars altogether?`,
      q_zh: `孖生鞏固題：Chiikawa 有 ${a} 粒星，Hachiware 再俾多 ${b} 粒，合共有幾多粒星？`,
      expect: { type: "number", value: a + b },
      answer: `${a + b}`,
      answer_zh: `${a + b}`,
      solution: [`${a} + ${b} = ${a + b}`],
    };
  }

  const unitVal = 12 + k * 3;
  const diff = 6 + k * 2;
  const tot = 2 * unitVal + diff;
  return {
    q: `Twin Practice: Ken and May have ${tot} stickers altogether. Ken has ${diff} more than May. How many stickers does May have?`,
    q_zh: `孖生鞏固題：Ken 同 May 合共有 ${tot} 張貼紙，Ken 比 May 多 ${diff} 張。May 有幾多張貼紙？`,
    expect: { type: "number", value: unitVal },
    answer: `${unitVal}`,
    answer_zh: `${unitVal}`,
    solution: [`Remove extra ${diff}: ${tot} − ${diff} = ${2 * unitVal}`, `May (1 unit) = ${2 * unitVal} ÷ 2 = ${unitVal}`],
  };
}
