/** Colour vocabulary in teaching text. Question stems stay plain. */

import { DICTIONARY } from "./meta.js";
import { UNITS } from "./units.js";

const STRAND_CLASS = {
  Number: "term-number",
  "Shape & Space": "term-shape",
  Measures: "term-measures",
  Algebra: "term-algebra",
  "Data Handling": "term-data",
};

const CURATED = [
  ["Number", [
    "highest common factor", "HCF", "least common multiple", "LCM",
    "equivalent fractions", "improper fraction", "proper fraction", "mixed number",
    "prime number", "composite number", "rounding off", "place value",
    "addition", "subtraction", "multiplication", "division",
    "numerator", "denominator", "remainder", "fraction", "decimal", "percentage", "percent",
    "factor", "multiple", "regroup", "carry", "borrow", "count",
    "add", "subtract", "multiply", "divide", "sum", "difference", "product", "quotient",
    "加", "減", "乘", "除", "和", "差", "積", "商", "餘數", "分數", "小數", "百分數",
    "分子", "分母", "因數", "倍數", "質數", "合成數", "最大公因數", "最小公倍數",
    "四捨五入法", "四捨五入", "進位", "退位", "找贖", "帶分數", "假分數", "真分數", "等值分數", "點算",
  ]],
  ["Shape & Space", [
    "acute angle", "right angle", "obtuse angle", "straight angle", "reflex angle", "round angle",
    "parallel lines", "perpendicular lines", "axial symmetry", "axis of symmetry",
    "parallelogram", "quadrilateral", "trapezium", "rectangle", "triangle", "square", "circle",
    "cylinder", "sphere", "cube", "cone", "prism", "pyramid", "radius", "diameter", "chord",
    "symmetry", "angle", "vertex", "vertices", "edge", "compass",
    "north", "south", "east", "west", "left", "right", "above", "below", "between",
    "銳角", "直角", "鈍角", "平角", "反角", "周角", "平行線", "垂直線", "軸對稱", "對稱軸",
    "平行四邊形", "四邊形", "梯形", "長方形", "三角形", "正方形", "圓形", "圓柱", "圓錐", "球體", "立方體",
    "半徑", "直徑", "圓心", "弦", "摺紙圖樣", "扇形", "直線", "曲線", "平行", "垂直", "角", "圓",
  ]],
  ["Measures", [
    "square centimetre", "square metre", "cubic centimetre", "displacement method",
    "perpendicular height", "circumference", "perimeter", "capacity", "volume", "weight",
    "length", "speed", "area", "centimetre", "millimetre", "kilometre", "kilogram",
    "millilitre", "litre", "gram", "hour", "minute", "second", "half past", "o'clock",
    "dollar", "cent", "cm", "mm", "km", "kg", "ml",
    "周界", "面積", "圓周", "體積", "容量", "重量", "長度", "速率", "圓面積",
    "厘米", "毫米", "公里", "千克", "公斤", "毫升", "平方米", "平方厘米", "立方厘米",
    "小時", "分鐘", "秒", "排水法", "垂直高",
  ]],
  ["Algebra", [
    "substitution", "equation", "expression", "unknown", "original amount",
    "方程", "代入", "代數", "未知數", "括號", "原數",
  ]],
  ["Data Handling", [
    "broken line graph", "uses and abuses of statistics", "bar chart", "pie chart",
    "pictogram", "block graph", "average", "tally",
    "棒形圖", "象形圖", "圓形圖", "折線圖", "平均數", "方塊圖", "統計的應用及誤用", "正字",
  ]],
];

const CHIP_SKIP = new Set([
  "form", "use", "name", "key", "set", "table", "point", "side", "line", "change",
  "number", "time", "whole", "group", "end", "way", "day", "one", "two", "ten", "per", "off",
]);
const ABBREV = new Set(["cm", "mm", "km", "kg", "ml", "pi", "hcf", "lcm"]);
const STOP = new Set(["of", "the", "to", "in", "on", "by", "or", "and", "for", "a", "an", "as", "at", "is", "it", "be"]);

const terms = [];
const seen = new Set();

function add(strand, raw) {
  const text = String(raw ?? "").trim();
  if (!STRAND_CLASS[strand]) return;
  const cjk = /[\u4e00-\u9fff]/.test(text) && !/[A-Za-z]/.test(text);
  if (cjk && text.length < 2) return;
  if (!cjk && text.length < 3 && !ABBREV.has(text.toLowerCase())) return;
  const key = text.toLowerCase();
  if (STOP.has(key) || seen.has(key)) return;
  seen.add(key);
  terms.push({ text, lower: key, strand, cjk });
}

for (const [strand, list] of CURATED) {
  for (const word of list) add(strand, word);
}

for (const entry of DICTIONARY) {
  const en = entry.en.replace(/\([^)]*\)/g, " ").trim();
  for (const part of en.split(/[,/]/)) add(entry.strand, part.trim());
  const paren = entry.en.match(/\(([^)]+)\)/);
  if (paren) add(entry.strand, paren[1]);
  for (const part of String(entry.zh).split(/[／/]/)) add(entry.strand, part.trim());
}

for (const unit of UNITS) {
  for (const chip of unit.terms || []) {
    const match = String(chip).match(/^(.*)\(([^)]*)\)\s*$/);
    const en = (match ? match[1] : chip).trim();
    const zh = match ? match[2].trim() : "";
    if (en && !CHIP_SKIP.has(en.toLowerCase())) add(unit.strand, en);
    for (const part of zh.split(/[／/]/)) {
      const piece = part.replace(/^[.…·\s]+/, "").trim();
      if (piece) add(unit.strand, piece);
    }
  }
}

terms.sort((a, b) => b.text.length - a.text.length);

function isLatin(ch) {
  return /[A-Za-z0-9]/.test(ch || "");
}

function matchAt(src, lower, index, term) {
  if (term.cjk) {
    return src.startsWith(term.text, index) ? term.text.length : 0;
  }
  if (index > 0 && isLatin(src[index - 1])) return 0;
  if (!lower.startsWith(term.lower, index)) return 0;
  const next = src[index + term.lower.length] || "";
  if (!isLatin(next)) return term.lower.length;
  if ((next === "s" || next === "S") && !term.lower.endsWith("s") && !isLatin(src[index + term.lower.length + 1] || "")) {
    return term.lower.length + 1;
  }
  return 0;
}

export function termStrand(word) {
  const key = String(word).trim().toLowerCase();
  const found = terms.find((term) => term.lower === key || term.text === word);
  return found ? found.strand : null;
}

export function teachSegments(text) {
  const src = String(text ?? "");
  const lower = src.toLowerCase();
  const out = [];
  let buf = "";
  let i = 0;
  const flush = () => {
    if (buf) out.push({ text: buf, strand: null });
    buf = "";
  };
  while (i < src.length) {
    let hit = null;
    let len = 0;
    for (const term of terms) {
      len = matchAt(src, lower, i, term);
      if (len) {
        hit = term;
        break;
      }
    }
    if (hit) {
      flush();
      out.push({ text: src.slice(i, i + len), strand: hit.strand });
      i += len;
    } else {
      buf += src[i];
      i += 1;
    }
  }
  flush();
  return out;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function teachHtml(text) {
  return teachSegments(text).map((seg) => {
    const safe = escapeHtml(seg.text);
    if (!seg.strand) return safe;
    return `<span class="term ${STRAND_CLASS[seg.strand]}">${safe}</span>`;
  }).join("");
}

export { STRAND_CLASS };
