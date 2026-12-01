/**
 * Auto-mark typed answers.
 * Equivalent forms are accepted, including unit spellings.
 * When a question requires a unit, a bare number is not correct.
 * Clock times, fractions, percentages, yes/no, and plain numbers
 * stay as they are unless expect.unit (or money) asks for more.
 * An empty answer is not a submit.
 */

import { gcd, parseZhInt, reduce } from "./maths.js";

export function normalise(raw) {
  return String(raw ?? "")
    .normalize("NFKC")
    .replace(/\u00a0/g, " ")
    .replace(/[，、]/g, ",")
    .replace(/[。]/g, ".")
    .replace(/／/g, "/")
    .replace(/％/g, "%")
    .replace(/：/g, ":")
    .trim();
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

/** Pull integers and decimals in reading order. Fractions a/b become two numbers. */
export function extractNumbers(raw) {
  const s = normalise(raw);
  const out = [];
  const re = /-?\d+(?:\.\d+)?/g;
  let m;
  while ((m = re.exec(s))) out.push(Number(m[0]));
  return out;
}

function numbersInOrder(raw) {
  const s = normalise(raw);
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
  const s = normalise(raw);
  const found = [];
  const re = /(\d+)\s+(\d+)\s*\/\s*(\d+)/g;
  let m;
  const masked = s.replace(re, (full, w, n, d) => {
    const num = Number(w) * Number(d) + Number(n);
    found.push({ num, den: Number(d), raw: full, mixed: true });
    return " ".repeat(full.length);
  });
  const re2 = /(\d+)\s*\/\s*(\d+)/g;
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

function fractionOk(expect, raw) {
  const [tn, td] = reduce(expect.num, expect.den);
  const target = tn / td;
  for (const f of extractFractions(raw)) {
    if (!f.den) continue;
    const [n, d] = reduce(f.num, f.den);
    if (n !== tn || d !== td) continue;
    if (!expect.lowest) return true;
    if (gcd(f.num, f.den) === 1) return true;
  }
  if (!expect.lowest) {
    const stripped = raw
      .replace(/\d+\s+\d+\s*\/\s*\d+/g, " ")
      .replace(/\d+\s*\/\s*\d+/g, " ");
    const nums = extractNumbers(stripped);
    const tol = expect.tolerance ?? 1e-6;
    if (nums.some((n) => nearly(n, target, tol))) return true;
  }
  return false;
}

function nearestNumber(clause, keyword) {
  const idx = clause.toLowerCase().indexOf(keyword.toLowerCase());
  if (idx < 0) return null;
  const re = /-?\d+(?:\.\d+)?/g;
  let best = null;
  let bestDist = Infinity;
  let m;
  while ((m = re.exec(clause))) {
    const dist = Math.min(Math.abs(m.index - idx), Math.abs(m.index + m[0].length - idx));
    if (dist < bestDist) {
      bestDist = dist;
      best = Number(m[0]);
    }
  }
  const zhRe = /[零〇一二三四五六七八九十百千兩两]+/g;
  while ((m = zhRe.exec(clause))) {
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
};

const UNIT_PHRASES = [
  ["square centimetres", UNIT_TOKEN.cm2],
  ["square centimeters", UNIT_TOKEN.cm2],
  ["square centimetre", UNIT_TOKEN.cm2],
  ["square centimeter", UNIT_TOKEN.cm2],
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
  let text = normalise(raw).toLowerCase();
  if (text.includes("$")) text += UNIT_TOKEN.dollar;
  for (const [phrase, token] of UNIT_PHRASES) text = replaceUnitPhrase(text, phrase, token);
  return text;
}

function containsLooseForm(raw, form) {
  const f = normalise(form).toLowerCase();
  if (!f) return false;
  const s = normalise(raw).toLowerCase();
  if (/[\u4e00-\u9fff$]/.test(f)) return s.includes(f);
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
  if (!expect || !expect.unit && !(expect.unitAlso || expect.unitZh)) return false;
  const tags = tagUnits(raw);
  const id = expect.unit;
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
  if (expect.type === "money" && !hasUnit(raw, { unit: "dollar" })) return false;
  if (expect.unit && !hasUnit(raw, expect)) return false;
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
  const s = normalise(raw);
  // Chinese numerals that are the whole answer, or embedded.
  const zhChunks = s.match(/[零〇一二三四五六七八九十百千兩两]+/g) || [];
  for (const chunk of zhChunks) {
    const v = parseZhInt(chunk);
    if (v != null && nearly(v, expect.value, tol)) return true;
  }
  const nums = extractNumbers(s);
  return nums.some((n) => nearly(n, expect.value, tol));
}

function percentOk(expect, raw) {
  const s = normalise(raw).toLowerCase();
  const re = /(\d+(?:\.\d+)?)\s*(?:%|percent|個百分點)/g;
  let m;
  const tol = expect.tolerance ?? 1e-6;
  while ((m = re.exec(s))) {
    if (nearly(Number(m[1]), expect.value, tol)) return true;
  }
  if (s.includes("百分之")) {
    const zh = s.match(/百分之\s*([零〇一二三四五六七八九十百千兩两\d]+(?:\.\d+)?)/);
    if (zh) {
      const v = /^\d/.test(zh[1]) ? Number(zh[1]) : parseZhInt(zh[1]);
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
  const no = /(不可以|唔可以|不能|唔係|不是|唔夠|不夠|買唔到|唔得|赶唔切|趕唔切|未夠|覆蓋唔到|沒有|没有|冇|無|差\s*[0-9一二三四五六七八九十]|no\b|cannot|can't|not enough|unable|\bshort\b)/i.test(s);
  const yes = /(可以|夠|够|趕得切|赶得切|買到|正確|正确|對|对|係|\byes\b|\bcan\b|enough)/i.test(s);
  if (expect.value === false) return no;
  if (expect.value === true) return yes && !no;
  return false;
}

function sequenceOk(expect, raw) {
  const nums = numbersInOrder(raw);
  const want = expect.numbers;
  if (nums.length < want.length) return false;
  // Find want as a subsequence in order, using the first occurrences.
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
  const nums = numbersInOrder(raw);
  const tol = expect.tolerance ?? 1e-6;
  return expect.numbers.every((w) => nums.some((n) => Math.abs(n - w) <= tol));
}

/**
 * @returns {{ok: boolean, empty: boolean}}
 */
export function mark(expect, raw) {
  const text = normalise(raw);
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
    case "all":
      return expect.of.every((part) => matches(part, raw));
    case "any":
      return expect.of.some((part) => matches(part, raw));
    default:
      return false;
  }
}

export function isBlank(raw) {
  return !normalise(raw);
}
