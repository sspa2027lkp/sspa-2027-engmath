/** Notes plus a black-and-white worksheet for one unit (P.1–S.2). No answers on the student file. */

import { DIAGRAM_HELPERS } from "./diagrams.js";
import { buildDocx, saveDocx } from "./docx.js";
import { lessonDiagram } from "./lesson-diagrams.js";
import { gifForUnit } from "./gif-catalog.js";
import { formatGrade } from "./meta.js";

export const ANSWER_LINE = "Answer: ________________________________";

const DARK = /#(?:0f294a|1d4ed8|dc2626|0f766e|142033|334155|9a3412|c2410c|6d28d9|2563eb|ea580c|16a34a|15803d|7c3aed)/gi;

export function monoSvg(svg) {
  const black = String(svg || "").replace(DARK, "#111111");
  return black.replace(/<(rect|circle|polygon|ellipse|path)\b([^>]*?)>/gi, (full, tag, attrs) => {
    if (!/fill="#111111"/i.test(attrs)) return full;
    return `<${tag}${attrs.replace(/fill="#111111"/gi, 'fill="#ffffff"')}>`;
  });
}

export function svgForLanguage(svg, bilingual) {
  const visible = bilingual ? svg : String(svg || "").replace(/<tspan class="zh">[\s\S]*?<\/tspan>/g, "");
  return monoSvg(visible);
}

function diagramSvg(item) {
  if (!item || !item.diagramId) return "";
  const helper = DIAGRAM_HELPERS[item.diagramId];
  if (!helper) return "";
  try { return helper(item.params || {}); }
  catch { return ""; }
}

function push(blocks, type, text, extra = {}) {
  blocks.push({ type, text: text || "", ...extra });
}

function lessonBlocks(blocks, unit, bilingual, conceptSvgGetter) {
  const t = unit.teach || {};
  const d = unit.deep || {};
  push(blocks, "h1", "Notes");
  push(blocks, "h2", `${unit.id} (${formatGrade(unit.grade)}${unit.mc_ref ? ` · ${unit.mc_ref}` : ""}) ${unit.en}`);
  if (bilingual && unit.zh) push(blocks, "p", unit.zh, { colour: true });
  push(blocks, "p", "Underlined words are terms to remember. Each colour is one strand, and the same kind of term keeps the same colour in every unit.");
  if (bilingual) push(blocks, "p", "有底線嘅詞係要記住嘅數學用語。同一種用語喺每個單元都用同一種顏色。", { colour: true });

  if (d.inFocusEn) {
    push(blocks, "h2", "In Focus");
    push(blocks, "p", d.inFocusEn, { colour: true });
    if (bilingual && d.inFocusZh) push(blocks, "p", d.inFocusZh, { colour: true });
  }

  push(blocks, "h2", "Lesson");
  push(blocks, "p", t.ideaEn, { colour: true });
  if (bilingual && t.ideaZh) push(blocks, "p", t.ideaZh, { colour: true });
  (t.stepsEn || []).forEach((step, i) => {
    push(blocks, "p", `${i + 1}. ${step}`, { colour: true });
    if (bilingual && t.stepsZh && t.stepsZh[i]) push(blocks, "p", t.stepsZh[i], { colour: true });
  });

  if (d.bridgeEn) {
    push(blocks, "h2", "Visual & Bar-Model Bridge");
    push(blocks, "p", d.bridgeEn, { colour: true });
    if (bilingual && d.bridgeZh) push(blocks, "p", d.bridgeZh, { colour: true });
  }

  const gifSpec = gifForUnit(unit);
  if (gifSpec && Array.isArray(gifSpec.frames) && gifSpec.frames.length === 4) {
    push(blocks, "h2", `Step-by-Step Visual Breakdown: ${gifSpec.titleEn}`);
    blocks.push({ type: "gifStrip", frames: gifSpec.frames.map((f) => f.img) });
    gifSpec.frames.forEach((fr) => {
      push(blocks, "p", `Step ${fr.step}: ${fr.en}`);
      if (bilingual && fr.zh) push(blocks, "p", `第 ${fr.step} 步：${fr.zh}`);
    });
  }

  push(blocks, "h2", "Worked example");
  push(blocks, "p", t.exampleEn, { colour: true });
  if (bilingual && t.exampleZh) push(blocks, "p", t.exampleZh, { colour: true });
  if (Array.isArray(d.workedLines)) {
    d.workedLines.forEach((wl) => {
      push(blocks, "p", `• ${wl.labelEn || ""}: ${wl.expr || ""}`, { colour: true });
      if (bilingual && wl.labelZh) push(blocks, "p", `  ${wl.labelZh}`, { colour: true });
    });
  }

  const legacyLessonSvg = diagramSvg(lessonDiagram(unit.id) || {});
  const conceptSvg = (!legacyLessonSvg && typeof conceptSvgGetter === "function") ? conceptSvgGetter(unit) : "";
  const chosenSvg = legacyLessonSvg || conceptSvg;
  if (chosenSvg) blocks.push({ type: "svg", svg: svgForLanguage(chosenSvg, bilingual) });

  if (d.trapRadar && d.trapRadar.wrongEn) {
    push(blocks, "h2", "Common Slip vs Correct Thinking");
    push(blocks, "p", `Common slip: ${d.trapRadar.wrongEn}`);
    if (bilingual && d.trapRadar.wrongZh) push(blocks, "p", `常見錯法：${d.trapRadar.wrongZh}`);
    push(blocks, "p", `Correct thinking: ${d.trapRadar.rightEn}`);
    if (bilingual && d.trapRadar.rightZh) push(blocks, "p", `正確諗法：${d.trapRadar.rightZh}`);
    if (d.trapRadar.whyEn) push(blocks, "p", `Why: ${d.trapRadar.whyEn}`);
    if (bilingual && d.trapRadar.whyZh) push(blocks, "p", `原因：${d.trapRadar.whyZh}`);
  }

  push(blocks, "h2", "Boundary");
  push(blocks, "p", t.limitEn, { colour: true });
  if (bilingual && t.limitZh) push(blocks, "p", t.limitZh, { colour: true });
  const terms = (unit.terms || []).join(", ");
  if (terms) {
    push(blocks, "h2", "Words for this unit");
    push(blocks, "p", terms, { colour: true });
  }
}

function questionBlocks(blocks, items, bilingual, key) {
  push(blocks, "h1", key ? "Teacher answer key" : "Worksheet");
  push(blocks, "p", key
    ? "Teacher answer key for this unit. It is not a student worksheet."
    : "Print this worksheet in black and white. Write your working beside the question. Every answer line is the same length.");
  items.forEach((item, index) => {
    push(blocks, "h2", `${index + 1}. ${item.id}`);
    push(blocks, "p", item.q || "");
    if (bilingual && item.q_zh) push(blocks, "p", item.q_zh);
    const svg = diagramSvg(item);
    if (svg) blocks.push({ type: "svg", svg: svgForLanguage(svg, bilingual) });
    if (!key) push(blocks, "p", ANSWER_LINE);
    if (key) {
      push(blocks, "p", `Official answer: ${item.answer || ""}`, { colour: true });
      if (bilingual && item.answer_zh) push(blocks, "p", item.answer_zh, { colour: true });
      if (item.statement) push(blocks, "p", `Answer statement: ${item.statement}`, { colour: true });
      if (bilingual && item.statement_zh) push(blocks, "p", item.statement_zh, { colour: true });
      for (const step of item.solution || []) push(blocks, "p", step, { colour: true });
      push(blocks, "p", item.interview || "", { colour: true });
      if (bilingual && item.interview_zh) push(blocks, "p", item.interview_zh, { colour: true });
    }
  });
}

export function unitExportBlocks(unit, items, opts = {}) {
  const bilingual = opts.bilingual !== false;
  const mode = opts.mode === "key" ? "key" : "student";
  const blocks = [];
  push(blocks, "h1", "Marshall Cavendish & EMI Math Practice");
  push(blocks, "p", `${unit.id} · ${unit.en}${bilingual && unit.zh ? ` · ${unit.zh}` : ""}`);
  if (mode === "student") {
    lessonBlocks(blocks, unit, bilingual, opts.conceptSvgGetter);
    blocks.push({ type: "page", marker: "worksheet" });
    questionBlocks(blocks, items, bilingual, false);
  } else {
    blocks.push({ type: "page", marker: "worksheet" });
    questionBlocks(blocks, items, bilingual, true);
  }
  return blocks;
}

export function svgLabels(svg) {
  return [...String(svg).matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)].map((match) => match[1]
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim()).filter(Boolean);
}

function viewBoxSize(svg) {
  const box = String(svg).match(/viewBox="\s*0\s+0\s+([0-9.]+)\s+([0-9.]+)\s*"/);
  const w = box ? Number(box[1]) : 640;
  const h = box ? Number(box[2]) : 360;
  return { w: Math.max(1, w), h: Math.max(1, h) };
}

export async function svgToBwPng(svg) {
  const { w, h } = viewBoxSize(svg);
  const scale = 2;
  const sized = svg.replace("<svg ", `<svg width="${w}" height="${h}" `);
  const blob = new Blob([sized], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () => reject(new Error("diagram"));
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const png = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!png) throw new Error("png");
    return { png: new Uint8Array(await png.arrayBuffer()), w, h };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function stitchFourFramesToPng(frameUrls) {
  const imgs = await Promise.all(frameUrls.map((src) => new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  })));
  const cellW = 540;
  const cellH = 284;
  const pad = 12;
  const canvas = document.createElement("canvas");
  canvas.width = cellW * 2 + pad * 3;
  canvas.height = cellH * 2 + pad * 3;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  imgs.forEach((im, idx) => {
    const c = idx % 2;
    const r = Math.floor(idx / 2);
    ctx.drawImage(im, pad + c * (cellW + pad), pad + r * (cellH + pad), cellW, cellH);
  });
  const png = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!png) throw new Error("gifStrip");
  return { png: new Uint8Array(await png.arrayBuffer()), w: 580, h: 306 };
}

async function withImages(blocks) {
  const out = [];
  for (const block of blocks) {
    if (block.type === "gifStrip") {
      try {
        const strip = await stitchFourFramesToPng(block.frames);
        out.push({ type: "image", png: strip.png, w: strip.w, h: strip.h });
      } catch {
        // Skip image gracefully if offline file:// blocks canvas read
      }
      continue;
    }
    if (block.type !== "svg") {
      out.push(block);
      continue;
    }
    try {
      const image = await svgToBwPng(block.svg);
      out.push({ type: "image", png: image.png, w: image.w, h: image.h });
    } catch {
      const labels = svgLabels(block.svg);
      out.push({ type: "p", text: labels.length ? `Diagram labels: ${labels.join("; ")}` : "Diagram: see the figure on the unit page." });
    }
  }
  return out;
}

export async function downloadUnitExport(unit, items, opts = {}) {
  const mode = opts.mode === "key" ? "key" : "student";
  const blocks = await withImages(unitExportBlocks(unit, items, opts));
  const bytes = buildDocx(blocks);
  const suffix = mode === "key" ? "answer-key" : "notes-and-worksheet";
  const filename = `Math-Practice-${unit.id}-${suffix}.docx`;
  saveDocx(filename, bytes);
  return { filename, bytes };
}
