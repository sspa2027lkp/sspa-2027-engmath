/**
 * Auto-mark typed answers across Primary 1 – Secondary 2 (P.1–S.2).
 * - Preserves all HK Primary unit, time, money, fraction, sequence, and labelled rules.
 * - Fixes P0 thousands-comma ("12,500"), Unicode minus ("−5"), and multi-step working-bleed ("36 + 14 = $50").
 * - Adds S.1–S.2 algebraic expressions, factorized polynomial checks, linear/simultaneous equations,
 *   inequalities (incl. flipped "-3 < x"), ratios ("6 : 9 : 10"), coordinates ("(-2, 4)"), surds & pi forms.
 * - Provides non-spoiler diagnostic hints (`diagnoseAttempt`) for 2-stage guided retries.
 */

import { gcd, parseZhInt, reduce } from "./maths.js";

const SUPERSCRIPT_MAP = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
  "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
  "⁺": "+", "⁻": "-",
};

export function normalise(raw) {
  return String(raw ?? "")
    .normalize("NFKC")
    .replace(/\u00a0/g, " ")
    .replace(/[\u2212\u2013\u2014－]/g, "-")
    .replace(/[×✕]/g, "*")
    .replace(/÷/g, "/")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/[，、]/g, ",")
    .replace(/[。]/g, ".")
    .replace(/／/g, "/")
    .replace(/％/g, "%")
    .replace(/：/g, ":")
    .trim();
}

/** Strip thousands separators like 12,500 or 1,250,000 while leaving decimal points untouched. */
export function stripThousandsCommas(s) {
  let prev = "";
  let cur = String(s ?? "");
  while (cur !== prev) {
    prev = cur;
    cur = cur.replace(/(\d),(?=\d{3}(?!\d))/g, "$1");
  }
  return cur;
}

/**
 * Prevent working-bleed false passes (e.g. "36 + 14 = $50" matching $36, or "1/4 + 2/4 = 3/4" matching 1/4)
 * by focusing on the final answer expression after "Ans:" / last line / last "=" for scalar expectations.
 */
function focusFinalScalarSegment(raw) {
  let s = normalise(raw);
  const ansMatch = s.match(/(?:final\s+answer|answer|ans|答句|答案|答)\s*[:=]\s*([^\n]+)$/i);
  if (ansMatch && ansMatch[1].trim()) {
    s = ansMatch[1].trim();
  } else if (s.includes("\n")) {
    const lines = s.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    if (lines.length) s = lines[lines.length - 1];
  }
  const clauses = s.split(";").map((clause) => {
    const c = clause.trim();
    if (c.includes("=") && !/[<>]=/.test(c)) {
      const parts = c.split("=").map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) return parts[parts.length - 1];
    }
    return c;
  }).filter(Boolean);
  return clauses.join("; ");
}

function wordsOf(s) {
  return normalise(s)
    .toLowerCase()
    .replace(/[$.£]/g, " ")
    .replace(/[^a-z0-9\u4e00-\u9fff/+.%-]+/gi, " ")
    .split(/\s+/)
    .filter(Boolean);
}

const UNICODE_FRAC = {
  "½": [1, 2],
  "⅓": [1, 3],
  "⅔": [2, 3],
  "¼": [1, 4],
  "¾": [3, 4],
  "⅕": [1, 5],
  "⅖": [2, 5],
  "⅗": [3, 5],
  "⅘": [4, 5],
  "⅙": [1, 6],
  "⅚": [5, 6],
  "⅛": [1, 8],
  "⅜": [3, 8],
  "⅝": [5, 8],
  "⅞": [7, 8],
};

function nearly(a, b, tol) {
  return Math.abs(a - b) <= tol;
}

/** Pull integers and decimals in reading order. Thousands commas are normalized first for scalar extraction. */
export function extractNumbers(raw, keepCommas = false) {
  const base = normalise(raw);
  const s = keepCommas ? base : stripThousandsCommas(base);
  const out = [];
  const re = /-?\d+(?:\.\d+)?/g;
  let m;
  while ((m = re.exec(s))) out.push(Number(m[0]));
  return out;
}

function numbersInOrder(raw, keepCommas = true) {
  const base = normalise(raw);
  const s = keepCommas ? base : stripThousandsCommas(base);
  const found = [];
  const re = /-?\d+(?:\.\d+)?/g;
  let m;
  while ((m = re.exec(s))) found.push({ index: m.index, value: Number(m[0]), length: m[0].length });
  const zh = /[零〇一二三四五六七八九十百千兩两]+/g;
  while ((m = zh.exec(s))) {
    const value = parseZhInt(m[0]);
    if (value == null) continue;
    found.push({ index: m.index, value, length: m[0].length });
  }
  found.sort((a, b) => a.index - b.index || b.length - a.length);
  const out = [];
  let end = -1;
  for (const item of found) {
    if (item.index < end) continue;
    out.push(item.value);
    end = item.index + item.length;
  }
  return out;
}

function extractFractions(raw) {
  const s = stripThousandsCommas(normalise(raw));
  const found = [];
  const re = /(-?\d+)\s+(\d+)\s*\/\s*(\d+)/g;
  let m;
  const masked = s.replace(re, (full, w, n, d) => {
    const wn = Number(w);
    const sign = wn < 0 ? -1 : 1;
    const num = sign * (Math.abs(wn) * Number(d) + Number(n));
    found.push({ num, den: Number(d), raw: full, mixed: true });
    return " ".repeat(full.length);
  });
  const re2 = /(-?\d+)\s*\/\s*(\d+)/g;
  while ((m = re2.exec(masked))) {
    found.push({ num: Number(m[1]), den: Number(m[2]), raw: m[0], mixed: false });
  }
  for (const [ch, fr] of Object.entries(UNICODE_FRAC)) {
    if (s.includes(ch)) found.push({ num: fr[0], den: fr[1], raw: ch, mixed: false });
  }
  const zh = /([零〇一二三四五六七八九十百千兩两\d]+)\s*分之\s*([零〇一二三四五六七八九十百千兩两\d]+)/g;
  while ((m = zh.exec(s))) {
    const den = parseZhInt(m[1]);
    const num = parseZhInt(m[2]);
    if (den && num != null) found.push({ num, den, raw: m[0], mixed: false });
  }
  const mixedZh = /([零〇一二三四五六七八九十百千兩两\d]+)\s*又\s*([零〇一二三四五六七八九十百千兩两\d]+)\s*分之\s*([零〇一二三四五六七八九十百千兩两\d]+)/g;
  while ((m = mixedZh.exec(s))) {
    const w = parseZhInt(m[1]);
    const den = parseZhInt(m[2]);
    const num = parseZhInt(m[3]);
    if (w != null && den && num != null) {
      found.push({ num: w * den + num, den, raw: m[0], mixed: true });
    }
  }
  return found;
}

function fractionOk(expect, raw, ignoreLowest = false) {
  const seg = focusFinalScalarSegment(raw);
  const [tn, td] = reduce(Math.abs(expect.num), Math.abs(expect.den));
  const signTarget = (expect.num < 0) !== (expect.den < 0) ? -1 : 1;
  const signedTn = signTarget * tn;
  const target = signedTn / td;

  for (const f of extractFractions(seg)) {
    if (!f.den) continue;
    const fSign = (f.num < 0) !== (f.den < 0) ? -1 : 1;
    const [n, d] = reduce(Math.abs(f.num), Math.abs(f.den));
    if (fSign * n !== signedTn || d !== td) continue;
    if (!expect.lowest || ignoreLowest) return true;
    if (gcd(Math.abs(f.num), Math.abs(f.den)) === 1) return true;
  }
  if (!expect.lowest || ignoreLowest) {
    const stripped = seg
      .replace(/-?\d+\s+\d+\s*\/\s*\d+/g, " ")
      .replace(/-?\d+\s*\/\s*\d+/g, " ");
    const nums = extractNumbers(stripped);
    const tol = expect.tolerance ?? 1e-6;
    if (nums.some((n) => nearly(n, target, tol))) return true;
  }
  return false;
}

function nearestNumber(clause, keyword) {
  const cleanClause = stripThousandsCommas(clause);
  const idx = cleanClause.toLowerCase().indexOf(keyword.toLowerCase());
  if (idx < 0) return null;
  const re = /-?\d+(?:\.\d+)?/g;
  let best = null;
  let bestDist = Infinity;
  let m;
  while ((m = re.exec(cleanClause))) {
    const dist = Math.min(Math.abs(m.index - idx), Math.abs(m.index + m[0].length - idx));
    if (dist < bestDist) {
      bestDist = dist;
      best = Number(m[0]);
    }
  }
  const zhRe = /[零〇一二三四五六七八九十百千兩两]+/g;
  while ((m = zhRe.exec(cleanClause))) {
    const v = parseZhInt(m[0]);
    if (v == null) continue;
    const dist = Math.abs(m.index - idx);
    if (dist < bestDist) {
      bestDist = dist;
      best = v;
    }
  }
  return best;
}

function labelledOk(expect, raw) {
  const clauses = normalise(raw).split(/\band\b|同埋|以及|，|,|、|;/i).map((s) => s.trim()).filter(Boolean);
  return expect.pairs.every((pair) => {
    const clause = clauses.find((c) => pair.near.some((k) => c.toLowerCase().includes(String(k).toLowerCase()) || c.includes(k)));
    const scope = clause || normalise(raw);
    const key = pair.near.find((k) => scope.toLowerCase().includes(String(k).toLowerCase()) || scope.includes(k));
    if (!key) return false;
    const n = nearestNumber(scope, key);
    if (n == null) return false;
    return Math.abs(n - pair.value) <= (pair.tolerance ?? 1e-6);
  });
}

const UNIT_TOKEN = {
  cm2: "\uE001",
  m2: "\uE002",
  km2: "\uE003",
  cm3: "\uE004",
  m3: "\uE005",
  kmh: "\uE006",
  ms: "\uE007",
  perh: "\uE008",
  pers: "\uE009",
  cm: "\uE00A",
  mm: "\uE00B",
  km: "\uE00C",
  kg: "\uE00D",
  mL: "\uE00E",
  min: "\uE00F",
  h: "\uE010",
  s: "\uE011",
  L: "\uE012",
  g: "\uE013",
  m: "\uE014",
  dollar: "\uE015",
  deg: "\uE016",
  mm2: "\uE017",
};

const UNIT_PHRASES = [
  ["square centimetres", UNIT_TOKEN.cm2],
  ["square centimeters", UNIT_TOKEN.cm2],
  ["square centimetre", UNIT_TOKEN.cm2],
  ["square centimeter", UNIT_TOKEN.cm2],
  ["square millimetres", UNIT_TOKEN.mm2],
  ["square millimeters", UNIT_TOKEN.mm2],
  ["square metres", UNIT_TOKEN.m2],
  ["square meters", UNIT_TOKEN.m2],
  ["square metre", UNIT_TOKEN.m2],
  ["square meter", UNIT_TOKEN.m2],
  ["square kilometres", UNIT_TOKEN.km2],
  ["square kilometers", UNIT_TOKEN.km2],
  ["square kilometre", UNIT_TOKEN.km2],
  ["square kilometer", UNIT_TOKEN.km2],
  ["cubic centimetres", UNIT_TOKEN.cm3],
  ["cubic centimeters", UNIT_TOKEN.cm3],
  ["cubic centimetre", UNIT_TOKEN.cm3],
  ["cubic centimeter", UNIT_TOKEN.cm3],
  ["cubic cm", UNIT_TOKEN.cm3],
  ["cubic metres", UNIT_TOKEN.m3],
  ["cubic meters", UNIT_TOKEN.m3],
  ["cubic metre", UNIT_TOKEN.m3],
  ["cubic meter", UNIT_TOKEN.m3],
  ["square cm", UNIT_TOKEN.cm2],
  ["square m", UNIT_TOKEN.m2],
  ["sq. cm", UNIT_TOKEN.cm2],
  ["sq cm", UNIT_TOKEN.cm2],
  ["sq.cm", UNIT_TOKEN.cm2],
  ["sqcm", UNIT_TOKEN.cm2],
  ["sq. m", UNIT_TOKEN.m2],
  ["sq m", UNIT_TOKEN.m2],
  ["sq.m", UNIT_TOKEN.m2],
  ["sqm", UNIT_TOKEN.m2],
  ["kilometres per hour", UNIT_TOKEN.kmh],
  ["kilometers per hour", UNIT_TOKEN.kmh],
  ["km per hour", UNIT_TOKEN.kmh],
  ["metres per second", UNIT_TOKEN.ms],
  ["meters per second", UNIT_TOKEN.ms],
  ["m per second", UNIT_TOKEN.ms],
  ["cm^2", UNIT_TOKEN.cm2],
  ["cm2", UNIT_TOKEN.cm2],
  ["mm^2", UNIT_TOKEN.mm2],
  ["mm2", UNIT_TOKEN.mm2],
  ["m^2", UNIT_TOKEN.m2],
  ["m2", UNIT_TOKEN.m2],
  ["km^2", UNIT_TOKEN.km2],
  ["km2", UNIT_TOKEN.km2],
  ["cm^3", UNIT_TOKEN.cm3],
  ["cm3", UNIT_TOKEN.cm3],
  ["m^3", UNIT_TOKEN.m3],
  ["m3", UNIT_TOKEN.m3],
  ["km/h", UNIT_TOKEN.kmh],
  ["kmh", UNIT_TOKEN.kmh],
  ["m/s", UNIT_TOKEN.ms],
  ["degrees", UNIT_TOKEN.deg],
  ["degree", UNIT_TOKEN.deg],
  ["deg", UNIT_TOKEN.deg],
  ["centimetres", UNIT_TOKEN.cm],
  ["centimeters", UNIT_TOKEN.cm],
  ["centimetre", UNIT_TOKEN.cm],
  ["centimeter", UNIT_TOKEN.cm],
  ["millimetres", UNIT_TOKEN.mm],
  ["millimeters", UNIT_TOKEN.mm],
  ["millimetre", UNIT_TOKEN.mm],
  ["millimeter", UNIT_TOKEN.mm],
  ["kilometres", UNIT_TOKEN.km],
  ["kilometers", UNIT_TOKEN.km],
  ["kilometre", UNIT_TOKEN.km],
  ["kilometer", UNIT_TOKEN.km],
  ["millilitres", UNIT_TOKEN.mL],
  ["milliliters", UNIT_TOKEN.mL],
  ["millilitre", UNIT_TOKEN.mL],
  ["milliliter", UNIT_TOKEN.mL],
  ["kilograms", UNIT_TOKEN.kg],
  ["kilogram", UNIT_TOKEN.kg],
  ["minutes", UNIT_TOKEN.min],
  ["minute", UNIT_TOKEN.min],
  ["mins", UNIT_TOKEN.min],
  ["seconds", UNIT_TOKEN.s],
  ["second", UNIT_TOKEN.s],
  ["secs", UNIT_TOKEN.s],
  ["sec", UNIT_TOKEN.s],
  ["hours", UNIT_TOKEN.h],
  ["hour", UNIT_TOKEN.h],
  ["hrs", UNIT_TOKEN.h],
  ["hr", UNIT_TOKEN.h],
  ["litres", UNIT_TOKEN.L],
  ["liters", UNIT_TOKEN.L],
  ["litre", UNIT_TOKEN.L],
  ["liter", UNIT_TOKEN.L],
  ["grams", UNIT_TOKEN.g],
  ["gram", UNIT_TOKEN.g],
  ["metres", UNIT_TOKEN.m],
  ["meters", UNIT_TOKEN.m],
  ["metre", UNIT_TOKEN.m],
  ["meter", UNIT_TOKEN.m],
  ["dollars", UNIT_TOKEN.dollar],
  ["dollar", UNIT_TOKEN.dollar],
  ["平方公里", UNIT_TOKEN.km2],
  ["平方千米", UNIT_TOKEN.km2],
  ["平方厘米", UNIT_TOKEN.cm2],
  ["平方毫米", UNIT_TOKEN.mm2],
  ["平方米", UNIT_TOKEN.m2],
  ["立方厘米", UNIT_TOKEN.cm3],
  ["立方米", UNIT_TOKEN.m3],
  ["公里/小時", UNIT_TOKEN.kmh],
  ["公里每小時", UNIT_TOKEN.kmh],
  ["千米/小時", UNIT_TOKEN.kmh],
  ["米/秒", UNIT_TOKEN.ms],
  ["米每秒", UNIT_TOKEN.ms],
  ["每小時", UNIT_TOKEN.perh],
  ["每秒", UNIT_TOKEN.pers],
  ["厘米", UNIT_TOKEN.cm],
  ["毫米", UNIT_TOKEN.mm],
  ["公里", UNIT_TOKEN.km],
  ["千米", UNIT_TOKEN.km],
  ["毫升", UNIT_TOKEN.mL],
  ["千克", UNIT_TOKEN.kg],
  ["公斤", UNIT_TOKEN.kg],
  ["個鐘", UNIT_TOKEN.h],
  ["小時", UNIT_TOKEN.h],
  ["分鐘", UNIT_TOKEN.min],
  ["度", UNIT_TOKEN.deg],
  ["km", UNIT_TOKEN.km],
  ["mm", UNIT_TOKEN.mm],
  ["cm", UNIT_TOKEN.cm],
  ["ml", UNIT_TOKEN.mL],
  ["kg", UNIT_TOKEN.kg],
  ["min", UNIT_TOKEN.min],
  ["米", UNIT_TOKEN.m],
  ["克", UNIT_TOKEN.g],
  ["升", UNIT_TOKEN.L],
  ["秒", UNIT_TOKEN.s],
  ["元", UNIT_TOKEN.dollar],
  ["蚊", UNIT_TOKEN.dollar],
  ["m", UNIT_TOKEN.m],
  ["g", UNIT_TOKEN.g],
  ["l", UNIT_TOKEN.L],
  ["h", UNIT_TOKEN.h],
  ["s", UNIT_TOKEN.s],
];

function escapeReg(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function replaceUnitPhrase(text, phrase, token) {
  const re = new RegExp(`(^|[^a-z])${escapeReg(phrase)}(?=$|[^a-z0-9])`, "gi");
  return text.replace(re, `$1${token}`);
}

export function tagUnits(raw) {
  let text = String(raw ?? "")
    .replace(/²/g, "2")
    .replace(/³/g, "3");
  text = normalise(text).toLowerCase();
  if (text.includes("$") || text.includes("hk$")) text += UNIT_TOKEN.dollar;
  if (String(raw ?? "").includes("°")) text += UNIT_TOKEN.deg;
  for (const [phrase, token] of UNIT_PHRASES) text = replaceUnitPhrase(text, phrase, token);
  return text;
}

function containsLooseForm(raw, form) {
  const f = normalise(form).toLowerCase();
  if (!f) return false;
  const s = normalise(raw).toLowerCase();
  if (/[\u4e00-\u9fff$°]/.test(f)) return s.includes(f);
  const re = new RegExp(`(?:^|[^a-z])${escapeReg(f)}(?=$|[^a-z0-9])`, "i");
  return re.test(s);
}

function singularOf(word) {
  const w = String(word).toLowerCase();
  if (w === "people") return "person";
  if (w === "children") return "child";
  if (w === "vertices") return "vertex";
  if (w.endsWith("ies") && w.length > 4) return `${w.slice(0, -3)}y`;
  if (/(ses|xes|zes|ches|shes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) return w.slice(0, -1);
  return w;
}

const CATALOGUE_IDS = ["cm2", "m2", "km2", "cm3", "m3", "kmh", "ms", "cm", "mm", "km", "kg", "mL", "min", "h", "s", "L", "g", "m"];

export function soleCatalogueUnit(raw) {
  const tags = tagUnits(raw);
  const present = new Set(CATALOGUE_IDS.filter((id) => tags.includes(UNIT_TOKEN[id])));
  if (tags.includes(UNIT_TOKEN.kmh) || (present.has("km") && (tags.includes(UNIT_TOKEN.h) || tags.includes(UNIT_TOKEN.perh)))) {
    present.add("kmh");
    present.delete("km");
    present.delete("h");
  }
  if (tags.includes(UNIT_TOKEN.ms) || (present.has("m") && (tags.includes(UNIT_TOKEN.s) || tags.includes(UNIT_TOKEN.pers)))) {
    present.add("ms");
    present.delete("m");
    present.delete("s");
  }
  if (present.size !== 1) return null;
  return [...present][0];
}

export function hasUnit(raw, expect) {
  if (!expect || (!expect.unit && !(expect.unitAlso || expect.unitZh))) return false;
  const tags = tagUnits(raw);
  let id = expect.unit;
  if (id === "°" || id === "degree" || id === "degrees") id = "deg";
  if (id && UNIT_TOKEN[id] && tags.includes(UNIT_TOKEN[id])) return true;
  if (id === "kmh" && tags.includes(UNIT_TOKEN.km) && (tags.includes(UNIT_TOKEN.h) || tags.includes(UNIT_TOKEN.perh))) return true;
  if (id === "ms" && tags.includes(UNIT_TOKEN.m) && (tags.includes(UNIT_TOKEN.s) || tags.includes(UNIT_TOKEN.pers))) return true;
  const forms = [];
  if (id && !UNIT_TOKEN[id]) {
    forms.push(id, singularOf(id));
    if (!id.endsWith("s")) forms.push(`${id}s`);
    if (id === "person") forms.push("people");
    if (id === "child") forms.push("children");
  }
  if (expect.unitAlso) forms.push(...expect.unitAlso);
  if (expect.unitZh) forms.push(...expect.unitZh);
  return forms.some((form) => containsLooseForm(raw, form));
}

function unitOk(expect, raw) {
  const seg = ["number", "money", "fraction", "percent"].includes(expect.type)
    ? focusFinalScalarSegment(raw)
    : raw;
  if (expect.type === "money" && !hasUnit(seg, { unit: "dollar" }) && !hasUnit(raw, { unit: "dollar" })) return false;
  if (expect.unit && !hasUnit(seg, expect) && !hasUnit(raw, expect)) return false;
  if (Array.isArray(expect.units)) {
    for (const part of expect.units) {
      const spec = typeof part === "string" ? { unit: part } : part;
      if (!hasUnit(raw, spec)) return false;
    }
  }
  return true;
}

function numberOk(expect, raw) {
  const tol = expect.tolerance ?? 1e-6;
  const seg = stripThousandsCommas(focusFinalScalarSegment(raw));
  const zhChunks = seg.match(/[零〇一二三四五六七八九十百千兩两]+/g) || [];
  for (const chunk of zhChunks) {
    const v = parseZhInt(chunk);
    if (v != null && nearly(v, expect.value, tol)) return true;
  }
  // Support expressions like 5√2 or 49π in scalar number answers when student writes radical/pi form!
  if (/[π√]|pi\b|sqrt\b/i.test(seg)) {
    const algVal = evalAlgebraAt(seg, {});
    if (Number.isFinite(algVal) && nearly(algVal, expect.value, Math.max(tol, 1e-4))) return true;
  }
  // Also allow fraction form if student writes e.g. -3/2 for -1.5 on non-integer number expectation
  const fracs = extractFractions(seg);
  if (fracs.length === 1 && fracs[0].den) {
    if (nearly(fracs[0].num / fracs[0].den, expect.value, tol)) return true;
  }
  const nums = extractNumbers(seg);
  return nums.some((n) => nearly(n, expect.value, tol));
}

function percentOk(expect, raw) {
  const s = stripThousandsCommas(focusFinalScalarSegment(raw)).toLowerCase();
  const re = /(-?\d+(?:\.\d+)?)\s*(?:%|percent|個百分點)/g;
  let m;
  const tol = expect.tolerance ?? 1e-6;
  while ((m = re.exec(s))) {
    if (nearly(Number(m[1]), expect.value, tol)) return true;
  }
  if (s.includes("百分之")) {
    const zh = s.match(/百分之\s*([零〇一二三四五六七八九十百千兩两\d-]+(?:\.\d+)?)/);
    if (zh) {
      const v = /^-?\d/.test(zh[1]) ? Number(zh[1]) : parseZhInt(zh[1]);
      if (v != null && nearly(v, expect.value, tol)) return true;
    }
  }
  return false;
}

function meridians(raw) {
  const s = normalise(raw).toLowerCase();
  const pm = /p\.?\s*m\.?|afternoon|下午|夜晚/.test(s);
  const am = /a\.?\s*m\.?|morning|上午|朝早|清晨/.test(s);
  return { am, pm };
}

function collectTimes(raw) {
  const s = normalise(raw);
  const found = [];
  const re = /(\d{1,2})\s*[:.點]\s*(\d{2}|[零〇一二三四五六七八九十兩两]+)/g;
  let m;
  while ((m = re.exec(s))) {
    const hour = Number(m[1]);
    const min = /^\d+$/.test(m[2]) ? Number(m[2]) : parseZhInt(m[2]);
    if (min == null || min > 59) continue;
    found.push({ hour, min, index: m.index });
  }
  const zh = /([零〇一二三四五六七八九十兩两\d]{1,3})\s*點\s*(半|([零〇一二三四五六七八九十兩两\d]{1,3})\s*分)?/g;
  while ((m = zh.exec(s))) {
    const hour = /^\d+$/.test(m[1]) ? Number(m[1]) : parseZhInt(m[1]);
    let min = 0;
    if (m[2] === "半") min = 30;
    else if (m[3]) min = /^\d+$/.test(m[3]) ? Number(m[3]) : parseZhInt(m[3]);
    if (hour == null || min == null) continue;
    found.push({ hour, min, index: m.index });
  }
  return found;
}

function oneTimeOk(expect, hour, min, raw) {
  if (min !== expect.minute) return false;
  const { am, pm } = meridians(raw);
  const h24 = expect.h24;
  if (pm && h24 < 12) return false;
  if (am && h24 >= 12) return false;
  if (hour === h24) return true;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  if (hour === h12) return true;
  return false;
}

function timeOk(expect, raw) {
  return collectTimes(raw).some((t) => oneTimeOk(expect, t.hour, t.min, raw));
}

function textOk(expect, raw) {
  const tokens = new Set(wordsOf(raw));
  const blob = normalise(raw).toLowerCase().replace(/\s+/g, "");
  const accept = expect.accept || [];
  const hit = accept.some((a) => {
    const al = String(a).toLowerCase();
    if (/^[\u4e00-\u9fff]+$/.test(al)) return normalise(raw).includes(a);
    if (tokens.has(al)) return true;
    if (al.includes(" ") && normalise(raw).toLowerCase().includes(al)) return true;
    if (blob.includes(al.replace(/\s+/g, "")) && al.length >= 2 && /[a-z]/.test(al) && al.length > 3) {
      return normalise(raw).toLowerCase().includes(al);
    }
    return false;
  });
  if (!hit) return false;
  for (const bad of expect.reject || []) {
    const bl = String(bad).toLowerCase();
    if (/^[\u4e00-\u9fff]+$/.test(bl) && normalise(raw).includes(bad)) return false;
    if (tokens.has(bl)) return false;
  }
  return true;
}

function yesNoOk(expect, raw) {
  const s = normalise(raw).toLowerCase();
  const no = /(不可以|唔可以|不能|唔係|不是|唔夠|不夠|買唔到|唔得|赶唔切|趕唔切|未夠|覆蓋唔到|沒有|没有|冇|無|不平行|唔平行|不全等|不相似|差\s*[0-9一二三四五六七八九十]|no\b|cannot|can't|not enough|unable|\bshort\b|\bfalse\b)/i.test(s);
  const yes = /(可以|夠|够|趕得切|赶得切|買到|正確|正确|對|对|係|平行|全等|相似|\byes\b|\bcan\b|enough|\btrue\b)/i.test(s);
  if (expect.value === false) return no;
  if (expect.value === true) return yes && !no;
  return false;
}

function sequenceOk(expect, raw) {
  const nums = numbersInOrder(raw, true);
  const want = expect.numbers;
  if (nums.length < want.length) return false;
  let i = 0;
  for (const n of nums) {
    if (Math.abs(n - want[i]) <= (expect.tolerance ?? 1e-6)) {
      i += 1;
      if (i === want.length) return true;
    }
  }
  return false;
}

function setOk(expect, raw) {
  const nums = numbersInOrder(raw, true);
  const tol = expect.tolerance ?? 1e-6;
  return expect.numbers.every((w) => nums.some((n) => Math.abs(n - w) <= tol));
}

/* ============================================================================
 * S.1 – S.2 Algebra, Factorization, Equations, Inequalities, Ratios & Coords
 * ============================================================================ */

function normalizeSuperscriptsInExpr(str) {
  let out = "";
  let i = 0;
  const raw = String(str ?? "");
  while (i < raw.length) {
    if (SUPERSCRIPT_MAP[raw[i]] !== undefined) {
      let exp = "";
      while (i < raw.length && SUPERSCRIPT_MAP[raw[i]] !== undefined) {
        exp += SUPERSCRIPT_MAP[raw[i]];
        i++;
      }
      out += `^(${exp})`;
    } else {
      out += raw[i];
      i++;
    }
  }
  return out;
}

function stripKnownTrailingUnitsForAlgebra(s) {
  return String(s ?? "")
    .replace(/\b(cm|mm|km|kg|ml|sq\.?\s*cm|cm\^2|cm2|m\^2|m2|cm\^3|cm3|degrees?|deg|units?)\s*$/i, "")
    .trim();
}

function compileSafeAlgebraJs(exprRaw) {
  let s = stripKnownTrailingUnitsForAlgebra(stripThousandsCommas(normalise(normalizeSuperscriptsInExpr(exprRaw))));
  if (!s) return null;
  s = s.replace(/\[/g, "(").replace(/\]/g, ")");
  s = s.replace(/π/g, "(PI)").replace(/\bpi\b/gi, "(PI)");
  // √(x+1) or √50 or sqrt(50)
  s = s.replace(/√\s*\(/g, "SQRT(");
  s = s.replace(/√\s*(\d+(?:\.\d+)?|[a-zA-Z])/g, "SQRT($1)");
  s = s.replace(/sqrt\s*\(/gi, "SQRT(");

  // Protect function tokens PI & SQRT with private placeholders before single-letter variable expansion
  s = s.replace(/SQRT/g, "\uE101").replace(/PI/g, "\uE102");
  s = s.toLowerCase();

  // Reject any unexpected characters that could break safety
  const cleanCheck = s.replace(/[\ue101\ue102]/gi, "");
  if (/[^0-9a-z+\-*/^().\s]/.test(cleanCheck)) return null;

  // Restore uppercase placeholders after lowercasing variables
  s = s.replace(/\ue101/gi, "\uE101").replace(/\ue102/gi, "\uE102");

  // Insert explicit multiplication:
  // 1) digit followed by letter, `(`, or function: `3x` -> `3*x`, `2(x+1)` -> `2*(x+1)`, `5√2` -> `5*SQRT(2)`
  s = s.replace(/(\d)\s*(?=[a-z(\uE101\uE102])/g, "$1*");
  // 2) `)` followed by digit, letter, `(`, or function: `(x+1)(x-2)` -> `(x+1)*(x-2)`
  s = s.replace(/\)\s*(?=[\da-z(\uE101\uE102])/g, ")*");
  // 3) adjacent single-letter variables or variable followed by `(`: `xy` -> `x*y`, `x(x+1)` -> `x*(x+1)`
  let prev = "";
  while (s !== prev) {
    prev = s;
    s = s.replace(/([a-z])\s*(?=[a-z(\uE101\uE102])/g, "$1*");
  }
  s = s.replace(/\uE102\s*(?=[a-z(\d\uE101])/g, "\uE102*");

  // Fix JS unary minus precedence before `**` (e.g. `-x^2` means `-(x**2)`, whereas JS `-x**2` is SyntaxError!)
  s = s.replace(/\^/g, "**");
  prev = "";
  while (s !== prev) {
    prev = s;
    s = s.replace(/(\([^()]+\)|[a-z\uE102]|\d+(?:\.\d+)?)\s*\*\*\s*(\([^()]+\)|-?\d+(?:\.\d+)?|[a-z])/g, "POW($1,$2)");
  }

  s = s.replace(/\uE101/g, "Math.sqrt").replace(/\uE102/g, "Math.PI").replace(/\bPOW\(/g, "Math.pow(");
  return s;
}

const ALG_VARS = ["x", "y", "z", "a", "b", "c", "m", "n", "p", "q", "r", "t", "k", "h", "w"];
const TEST_ASSIGNMENTS = [
  { x: 2.3, y: -1.7, z: 3.1, a: 2.5, b: 1.3, c: 4.1, m: 2.1, n: 3.3, p: 1.9, q: 2.7, r: 3.5, t: 1.4, k: 2.2, h: 4.3, w: 1.8 },
  { x: -3.1, y: 2.9, z: -1.3, a: -2.3, b: 3.7, c: 1.7, m: -1.5, n: 2.4, p: 3.2, q: -2.1, r: 2.6, t: 2.8, k: -1.9, h: 3.1, w: 2.5 },
  { x: 0.7, y: 4.1, z: 2.2, a: 4.2, b: -1.9, c: 2.6, m: 3.4, n: -2.2, p: -1.7, q: 3.8, r: 1.5, t: 3.9, k: 3.7, h: 2.4, w: 3.3 },
  { x: 5.3, y: 1.1, z: -2.7, a: 1.6, b: 2.8, c: -3.3, m: 1.2, n: 1.7, p: 2.9, q: 1.4, r: 4.7, t: -1.6, k: 1.3, h: 5.1, w: 4.2 },
  { x: -1.4, y: -2.6, z: 1.9, a: 3.9, b: 0.8, c: 2.1, m: 4.3, n: 0.9, p: 2.1, q: 4.5, r: 2.2, t: 0.8, k: 4.1, h: 1.9, w: 2.7 },
  { x: 3.7, y: -3.4, z: 0.9, a: -1.1, b: -2.7, c: 3.8, m: -2.8, n: 3.1, p: 0.6, q: -1.3, r: 5.2, t: 2.3, k: 0.9, h: 2.8, w: 1.1 },
];

export function evalAlgebraAt(exprRaw, env = {}) {
  const code = compileSafeAlgebraJs(exprRaw);
  if (!code) return NaN;
  try {
    const vals = ALG_VARS.map((v) => (env[v] !== undefined ? env[v] : 2.3));
    const fn = new Function(...ALG_VARS, `"use strict"; return (${code});`);
    return Number(fn(...vals));
  } catch {
    return NaN;
  }
}

function isTopLevelFactoredForm(raw) {
  const s = focusFinalScalarSegment(raw).trim();
  if (!s.includes("(") || !s.includes(")")) return false;
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0 && (ch === "+" || (ch === "-" && i > 0))) {
      // Allow unary minus at index 0 like -(x - 2)(x + 3), reject top-level addition/subtraction like (x+1)^2 - 4
      return false;
    }
  }
  return true;
}

function algebraEquivalent(exprA, exprB, tol = 1e-5) {
  let validPoints = 0;
  for (const env of TEST_ASSIGNMENTS) {
    const va = evalAlgebraAt(exprA, env);
    const vb = evalAlgebraAt(exprB, env);
    if (!Number.isFinite(va) && !Number.isFinite(vb)) continue;
    if (!Number.isFinite(va) || !Number.isFinite(vb)) return false;
    const scale = Math.max(1, Math.abs(vb));
    if (Math.abs(va - vb) > tol * scale) return false;
    validPoints++;
  }
  return validPoints >= 3;
}

function algebraOk(expect, raw, ignoreFactored = false) {
  const seg = focusFinalScalarSegment(raw);
  if (!algebraEquivalent(seg, expect.expr, expect.tolerance ?? 1e-5)) return false;
  if (expect.factored && !ignoreFactored) {
    return isTopLevelFactoredForm(seg);
  }
  return true;
}

function equationOk(expect, raw) {
  let s = normalise(raw);
  if (s.includes("\n")) {
    const lines = s.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    s = lines[lines.length - 1] || s;
  }
  const vName = String(expect.var || "x").trim();

  // Case 1: Simultaneous equations or multiple roots `{ pairs: { x: 3, y: 1 } }`
  if (expect.vars && typeof expect.vars === "object") {
    return Object.entries(expect.vars).every(([k, val]) => {
      const re = new RegExp(`\\b${escapeReg(k)}\\s*=\\s*([^,;\\n]+)`, "i");
      const m = s.match(re);
      if (!m) return false;
      const got = evalAlgebraAt(m[1], {});
      return Number.isFinite(got) && nearly(got, Number(val), expect.tolerance ?? 1e-5);
    });
  }

  // Case 2: Subject of formula `r = C / (2*pi)` (`expect.expr` provided)
  if (expect.expr) {
    if (s.includes("=")) {
      const eqParts = s.split("=").map((p) => p.trim()).filter(Boolean);
      if (eqParts.length >= 2) {
        const lhs = eqParts[eqParts.length - 2];
        const rhs = eqParts[eqParts.length - 1];
        if (lhs.toLowerCase() === vName.toLowerCase()) {
          return algebraEquivalent(rhs, expect.expr, expect.tolerance ?? 1e-5);
        }
        if (rhs.toLowerCase() === vName.toLowerCase()) {
          return algebraEquivalent(lhs, expect.expr, expect.tolerance ?? 1e-5);
        }
      }
      return false;
    }
    return !expect.requireLhs && algebraEquivalent(s, expect.expr, expect.tolerance ?? 1e-5);
  }

  // Case 3: Numeric single-variable equation `x = -4` (also accepts bare `-4` or `-4/3`)
  const targetVal = Number(expect.value);
  const tol = expect.tolerance ?? 1e-5;
  if (s.includes("=")) {
    const varRe = new RegExp(`\\b${escapeReg(vName)}\\s*=\\s*([^,;\\n=]+)$`, "i");
    const m = s.match(varRe);
    const rhs = m ? m[1] : s.split("=").pop();
    const got = evalAlgebraAt(rhs, {});
    if (Number.isFinite(got) && nearly(got, targetVal, tol)) return true;
    return numberOk({ value: targetVal, tolerance: tol }, rhs);
  }
  const gotBare = evalAlgebraAt(s, {});
  if (Number.isFinite(gotBare) && nearly(gotBare, targetVal, tol)) return true;
  return numberOk({ value: targetVal, tolerance: tol }, s);
}

function flipOp(op) {
  if (op === "<") return ">";
  if (op === ">") return "<";
  if (op === "<=") return ">=";
  if (op === ">=") return "<=";
  return op;
}

function inequalityOk(expect, raw) {
  let s = normalise(raw);
  if (s.includes("\n")) {
    const lines = s.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    s = lines[lines.length - 1] || s;
  }
  const m = s.match(/([^<>]+?)\s*(<=|>=|<|>)\s*([^<>]+)$/);
  if (!m) return false;
  const lhs = m[1].trim();
  const op = m[2].trim();
  const rhs = m[3].trim();
  const vName = String(expect.var || "x").toLowerCase();
  const wantOp = normalise(expect.op);
  const tol = expect.tolerance ?? 1e-5;

  if (lhs.toLowerCase() === vName) {
    if (op !== wantOp) return false;
    const val = evalAlgebraAt(rhs, {});
    return Number.isFinite(val) && nearly(val, expect.value, tol);
  }
  if (rhs.toLowerCase() === vName) {
    if (flipOp(op) !== wantOp) return false;
    const val = evalAlgebraAt(lhs, {});
    return Number.isFinite(val) && nearly(val, expect.value, tol);
  }
  return false;
}

function ratioOk(expect, raw) {
  let s = focusFinalScalarSegment(raw);
  const parts = s.split(/\s*(?::|\bto\b|比)\s*/i).map((p) => p.trim()).filter(Boolean);
  const want = expect.numbers || expect.parts || [];
  if (parts.length !== want.length) return false;
  const nums = parts.map((p) => {
    const v = evalAlgebraAt(p, {});
    return Number.isFinite(v) ? v : Number(stripThousandsCommas(p));
  });
  if (nums.some((n) => !Number.isFinite(n) || n === 0)) return false;
  const tol = expect.tolerance ?? 1e-5;

  if (expect.simplest !== false) {
    return nums.every((n, i) => nearly(n, want[i], tol));
  }
  const k = nums[0] / want[0];
  return k > 0 && nums.every((n, i) => nearly(n, want[i] * k, tol));
}

function coordOk(expect, raw) {
  const s = focusFinalScalarSegment(raw);
  const m = s.match(/\(\s*([^,()]+)\s*,\s*([^,()]+)\s*\)/) || s.match(/^\s*([^,()]+)\s*,\s*([^,()]+)\s*$/);
  if (!m) return false;
  const gx = evalAlgebraAt(m[1], {});
  const gy = evalAlgebraAt(m[2], {});
  const tol = expect.tolerance ?? 1e-5;
  return Number.isFinite(gx) && Number.isFinite(gy) && nearly(gx, expect.x, tol) && nearly(gy, expect.y, tol);
}

/**
 * @returns {{ok: boolean, empty: boolean}}
 */
export function mark(expect, raw) {
  const rawWithSup = normalizeSuperscriptsInExpr(String(raw ?? ""))
    .replace(/([a-zA-Z]{1,3})\^\((\d)\)/g, (_, u, d) => (/^(cm|mm|km|m)$/i.test(u) ? `${u}${d}` : `${u}^(${d})`));
  const text = normalise(rawWithSup);
  if (!text) return { ok: false, empty: true };
  return { ok: matches(expect, text), empty: false };
}

function matches(expect, raw) {
  if (!expect) return false;
  if (!unitOk(expect, raw)) return false;
  switch (expect.type) {
    case "number":
      return numberOk(expect, raw);
    case "money":
      return numberOk({ value: expect.value, tolerance: expect.tolerance ?? 0.001 }, raw);
    case "fraction":
      return fractionOk(expect, raw);
    case "percent":
      return percentOk(expect, raw);
    case "time":
      return timeOk(expect, raw);
    case "text":
      return textOk(expect, raw);
    case "yesno":
      return yesNoOk(expect, raw);
    case "sequence":
      return sequenceOk(expect, raw);
    case "set":
      return setOk(expect, raw);
    case "labelled":
      return labelledOk(expect, raw);
    case "algebra":
      return algebraOk(expect, raw);
    case "equation":
      return equationOk(expect, raw);
    case "inequality":
      return inequalityOk(expect, raw);
    case "ratio":
      return ratioOk(expect, raw);
    case "coord":
      return coordOk(expect, raw);
    case "all":
      return expect.of.every((part) => matches(part, raw));
    case "any":
      return expect.of.some((part) => matches(part, raw));
    default:
      return false;
  }
}

/**
 * Non-spoiler diagnostic hint for a student's 1st incorrect attempt!
 * Never reveals the target number — pinpoints missing units, dimension mismatches, unreduced fractions,
 * unfactorized expressions, or sign flips so the student learns by fixing their own work.
 */
export function diagnoseAttempt(expect, raw) {
  const text = normalise(raw);
  if (!text || !expect) return null;

  // 1) Value is right, but required unit or $ / % is missing or wrong dimension!
  if (expect.type === "money" && !hasUnit(text, { unit: "dollar" })) {
    if (numberOk({ value: expect.value, tolerance: expect.tolerance ?? 0.001 }, text)) {
      return {
        en: "Your number is right — just include the money unit ($ or dollars)!",
        zh: "數值計啱咗喇——記得加返貨幣單位（$ 或者 蚊／元）！"
      };
    }
  }
  if (expect.type === "percent" && !/%|percent|百分之|個百分點/i.test(text)) {
    if (numberOk({ value: expect.value, tolerance: expect.tolerance ?? 1e-5 }, text)) {
      return {
        en: "Your number is spot-on — don't forget the % sign!",
        zh: "數字啱咗——唔好漏咗百分號（%）呀！"
      };
    }
  }
  if (expect.unit && !unitOk(expect, text)) {
    const usedUnit = soleCatalogueUnit(text);
    const dimGroup = (u) => (["cm", "mm", "m", "km"].includes(u) ? 1 : ["cm2", "mm2", "m2", "km2"].includes(u) ? 2 : ["cm3", "m3"].includes(u) ? 3 : 0);
    if (usedUnit && dimGroup(usedUnit) && dimGroup(expect.unit) && dimGroup(usedUnit) !== dimGroup(expect.unit)) {
      return {
        en: "Check the dimension of your unit: length uses cm/m, area uses cm²/m², and volume uses cm³/m³!",
        zh: "留意單位嘅維度：長度用 cm/m，面積用平方（cm²/m²），體積用立方（cm³/m³）！"
      };
    }
    return {
      en: "Remember to include the correct unit asked by the question!",
      zh: "題目有要求單位，記得寫埋正確單位落答案度呀！"
    };
  }

  // 2) Fraction has right value, but needs simplifying to lowest terms
  if (expect.type === "fraction" && expect.lowest && fractionOk(expect, text, true)) {
    return {
      en: "Great calculation! Now divide numerator and denominator by their HCF to give lowest terms.",
      zh: "數值計啱咗！再用最大公因數（HCF）約簡到最簡分數就過關！"
    };
  }

  // 3) Algebra expression is equivalent, but question requires factorized bracket form
  if (expect.type === "algebra" && expect.factored && algebraOk(expect, text, true)) {
    return {
      en: "Your expression has the right value — now factorize it completely into brackets!",
      zh: "代數式數值相等——記得做埋因式分解，寫成括號相乘形式！"
    };
  }

  // 4) Opposite +/- sign error
  if ((expect.type === "number" || expect.type === "equation") && Number.isFinite(expect.value) && expect.value !== 0) {
    if (numberOk({ value: -expect.value, tolerance: expect.tolerance ?? 1e-5 }, text)) {
      return {
        en: "So close! Re-check the positive / negative (+ / −) sign.",
        zh: "爭少少咋！再檢查清楚正負號（+ / −）有冇調轉。"
      };
    }
  }

  // 5) Inequality direction flipped (e.g. forgot to flip < to > when dividing by a negative!)
  if (expect.type === "inequality" && inequalityOk({ ...expect, op: flipOp(expect.op) }, text)) {
    return {
      en: "Check the inequality sign (< vs >)! Remember: multiplying or dividing by a negative flips the direction.",
      zh: "檢查不等號方向（< 定 >）！記住乘或除以負數時，不等號要反轉方向！"
    };
  }

  return {
    en: "Not quite yet — check the key numbers, unit, or operation step and try once more!",
    zh: "未完全中呀——再對一對關鍵數據、運算次序或者單位，試多一次！"
  };
}

export function isBlank(raw) {
  return !normalise(raw);
}
