import { STRAND_META, TOPIC_FAMILIES, DICTIONARY, formatGrade } from "./meta.js";
import { UNITS } from "./units.js";
import { PRACTICE, itemsForUnit } from "./bank.js";
import { ELITE_PROBLEMS } from "./elite.js";
import { faceHtml, partFaceHtml, diagramHtml } from "./render.js";
import { mark, isBlank, diagnoseAttempt } from "./mark.js";
import { teachHtml, lookupDictionaryTerm } from "./terms.js";
import { downloadUnitExport } from "./export-unit.js";
import { lessonDiagram } from "./lesson-diagrams.js";
import { renderConceptDiagram } from "./diagrams-concept.js";
import { gifForUnit } from "./gif-catalog.js";
import { richMathHtml, buildVerifiedTwinQuestion } from "./math-format.js";
import { renderBarStudioHtml, bindBarStudioEvents } from "./bar-studio.js";

const $ = (sel) => document.querySelector(sel);

const state = {
  tab: "dissector",
  grade: "ALL",        // "ALL" | "PRIMARY" | "SECONDARY" | "GIF" | "1".."8"
  strand: "ALL",
  search: "",
  role: "student",
  revealAll: false,
  openFamilies: {},
  focusUnit: null,
  focusElite: null,
  unitSubTab: "lesson", // "lesson" | "studio" | "practice"
  gifFrameStep: {},     // { [unitId]: 0 (auto GIF) | 1..4 }
  practiceFilter: "ALL",// "ALL" | "GUIDED" | "CORE" | "APPLIED"
  practicePage: 1,
  practiceShowAll: false,
  activeTwins: {},      // { [itemKey]: { seed, problem, studentAnswer, submitted, ok } }
  activeTerm: null,     // dictionary entry for floating popover
  attempts: loadJson("engmath_attempts", {}),
  mastered: loadJson("engmath_mastered", {}),
  lang: readLang(),
  cartoonMode: readCartoonMode(),
};

applyLang(state.lang, false);
applyCartoonMode(state.cartoonMode, false);
bootKey();
applyFont(Number(localStorage.getItem("engmath_fontScale") || "1"));
Object.entries(STRAND_META).forEach(([, meta]) => {
  document.documentElement.style.setProperty(`--${meta.css}`, meta.token);
});
readHash();
window.addEventListener("hashchange", () => {
  const prevUnit = state.focusUnit;
  readHash();
  if (state.focusUnit !== prevUnit) {
    state.unitSubTab = "lesson";
    state.practicePage = 1;
    state.practiceFilter = "ALL";
  }
  draw();
});
draw();

function readLang() {
  try {
    return localStorage.getItem("engmath_language") === "en" ? "en" : "bilingual";
  } catch {
    return "bilingual";
  }
}

function applyLang(lang, persist) {
  state.lang = lang === "en" ? "en" : "bilingual";
  document.documentElement.dataset.lang = state.lang === "en" ? "en" : "bilingual";
  if (persist) localStorage.setItem("engmath_language", state.lang);
}

function readCartoonMode() {
  try {
    return localStorage.getItem("engmath_cartoon_mode") === "on" ? "on" : "off";
  } catch {
    return "off";
  }
}

function applyCartoonMode(mode, persist) {
  state.cartoonMode = mode === "on" ? "on" : "off";
  if (document.body) {
    document.body.dataset.cartoon = state.cartoonMode;
  }
  if (persist) localStorage.setItem("engmath_cartoon_mode", state.cartoonMode);
}

function loadJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function applyFont(scale) {
  const next = Math.min(1.4, Math.max(0.85, scale));
  document.documentElement.style.setProperty("--scale", String(next));
  localStorage.setItem("engmath_fontScale", String(next));
}

function bootKey() {
  const url = new URL(location.href);
  const fromQuery = url.searchParams.get("key");
  if (fromQuery) {
    sessionStorage.setItem("engmath_geminiKey", fromQuery);
    url.searchParams.delete("key");
    history.replaceState({}, "", url.pathname + url.search + url.hash);
  }
}

function geminiKey() {
  return sessionStorage.getItem("engmath_geminiKey")
    || (window.CONFIG && window.CONFIG.geminiKey)
    || localStorage.getItem("engmath_geminiKey")
    || "";
}

function readHash() {
  const hash = location.hash.replace(/^#/, "");
  const [head, id] = hash.split("/");
  if (head === "units" || head === "unit") state.tab = "units";
  else if (head === "elite") state.tab = "elite";
  else if (head === "dictionary") state.tab = "dictionary";
  else if (head === "dissector" || head === "") state.tab = "dissector";
  state.focusUnit = head === "unit" ? id : null;
  state.focusElite = head === "elite" && id ? id : state.focusElite;
}

/**
 * 2-Stage Non-Spoiler Reveal Gate:
 * 1st wrong try keeps the answer hidden and shows Momonga's targeted diagnostic hint.
 * Official solution reveals when marked ok, or on 2nd try, or if student clicks Show Guided Solution, or teacher Reveal All.
 */
function revealed(key) {
  if (state.revealAll) return true;
  const att = state.attempts[key];
  if (!att || !att.submitted) return false;
  if (att.ok || att.gaveUp) return true;
  return Number(att.tries || 1) >= 2;
}

function draw() {
  const root = $("#app");
  root.innerHTML = chrome();
  const host = document.querySelector("#panel");
  if (host) host.innerHTML = panel();
  renderAllActiveTwins();
  if (state.focusElite) document.getElementById(state.focusElite)?.scrollIntoView();
  bind();
}

function redrawPanelOnly() {
  const host = document.querySelector("#panel");
  if (!host) { draw(); return; }
  host.innerHTML = panel();
  renderAllActiveTwins();
  bindDetails();
  bindStudioIfPresent();
}

function chrome() {
  const tabs = [
    ["dissector", "Topic Map", "課題地圖"],
    ["units", "Lessons & Practice", "教學與練習"],
    ["elite", "High-Challenge", "高階圖解題"],
    ["dictionary", "Dictionary", "數學詞彙"],
  ];
  const masteredCount = Object.values(state.mastered).filter(Boolean).length;
  const goldIcon = masteredCount > 0
    ? "assets/chiikawa/usagi_gold_happy.png"
    : "assets/chiikawa/usagi_gold_idle.png";

  const gradeOptions = [
    ["ALL", "All Grades (P.1–S.2)"],
    ["PRIMARY", "Primary (P.1–P.6)"],
    ["SECONDARY", "Secondary (S.1–S.2)"],
    ["GIF", "★ Animated GIF Units"],
    ["1", "P.1"], ["2", "P.2"], ["3", "P.3"], ["4", "P.4"], ["5", "P.5"], ["6", "P.6"],
    ["7", "S.1"], ["8", "S.2"],
  ];

  const parade = [
    ["assets/chiikawa/math_usagi_wizard.png", "Algebra"],
    ["assets/chiikawa/math_shisa_shopkeeper.png", "Number"],
    ["assets/chiikawa/math_hachi_architect.png", "Geometry"],
    ["assets/chiikawa/math_chii_scientist.png", "Measures"],
    ["assets/chiikawa/math_momonga_detective.png", "Data"],
    ["assets/chiikawa/math_rakko_master.png", "Proofs"],
  ];

  return `<a class="skip" href="#panel">Skip to content</a>
  <header class="site-header">
    <div class="wrap hero-inner">
      <div class="hero-brand">
        <div class="hero-badges">
          <span class="badge-pill">Marshall Cavendish 1A–6B &amp; DM 1A–2B</span>
          <span class="badge-pill mint">HK EDB EMI · P.1 to S.2 (${UNITS.length} Units)</span>
        </div>
        <h1>Marshall Cavendish &amp; EMI Mathematics</h1>
        <p class="hero-sub">Step-by-step visual explanations, Singapore Bar Models, animated concept GIFs &amp; auto-marked practice<span class="zh"> · 由淺入深雙語圖解、新加坡棒形圖與即時批改練習（小一至中二）</span></p>
        <div class="hero-controls no-print">
          <div class="lang">
            <label>Language
              <select data-language aria-label="Language">
                <option value="bilingual" ${state.lang === "bilingual" ? "selected" : ""}>English + 粵語雙語</option>
                <option value="en" ${state.lang === "en" ? "selected" : ""}>English only</option>
              </select>
            </label>
          </div>
          <div class="mastery-pill" title="Master units by getting Q1 &amp; Q2 right to collect Mastery Stamps!">
            <img src="${goldIcon}" alt="Golden Usagi" class="cartoon-only"/>
            <span>${state.cartoonMode === "on" ? "Golden Usagi Stamps" : "★ Mastery Stamps"}: <strong>${masteredCount} / ${UNITS.length}</strong></span>
          </div>
          <button type="button" class="cartoon-toggle ${state.cartoonMode === "on" ? "is-on" : "is-off"}" data-toggle-cartoon aria-pressed="${state.cartoonMode === "on"}" title="Toggle study character companions ON or OFF">
            ${state.cartoonMode === "on" ? "🎨 Cartoon: ON" : "🎨 Cartoon: OFF"}
          </button>
        </div>
      </div>
      <div class="hero-parade no-print" aria-hidden="true">
        ${parade.map(([src, label]) => `<div class="parade-card"><img src="${src}" alt=""/><span>${label}</span></div>`).join("")}
      </div>
    </div>
  </header>
  <main class="wrap" id="main">
    <div class="focus-bar no-print">
      <nav class="tabs" aria-label="Sections">
        ${tabs.map(([id, label, zh]) => `<button type="button" data-tab="${id}" aria-selected="${state.tab === id}">${label}<span class="zh"> ${zh}</span></button>`).join("")}
      </nav>
      <div class="filters">
        <label>Level
          <select data-grade aria-label="Grade level">
            ${gradeOptions.map(([val, text]) => `<option value="${val}" ${String(state.grade) === String(val) ? "selected" : ""}>${text}</option>`).join("")}
          </select>
        </label>
        <label>Strand
          <select data-strand aria-label="Strand">
            ${["ALL", ...Object.keys(STRAND_META)].map((s) => `<option value="${s}" ${state.strand === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </label>
        <label>Search
          <input data-search value="${escapeAttr(state.search)}" placeholder="Topic, term, or ID…"/>
        </label>
        <span class="type-size">
          <button type="button" class="ghost btn-sm" data-font="-0.08" title="Smaller text">A−</button>
          <button type="button" class="ghost btn-sm" data-font="0.08" title="Larger text">A+</button>
        </span>
      </div>
    </div>
    ${subToolbarHtml()}
    ${toolsHtml()}
    <div id="panel"></div>
    ${termPopoverHtml()}
    <footer class="site-footer">
      <p>Original Marshall Cavendish &amp; HK EDB EMI practice items (P.1–S.2). All diagrams and animations are generated directly from the mathematical parameters.</p>
    </footer>
  </main>`;
}

function subToolbarHtml() {
  const pills = [
    ["ALL", "All P.1–S.2 (105)"],
    ["PRIMARY", "Primary P.1–P.6 (77)"],
    ["SECONDARY", "Secondary S.1–S.2 (28)"],
    ["GIF", "★ Animated GIF Lessons (36)"],
  ];
  return `<div class="sub-toolbar no-print">
    <div class="level-pills" role="group" aria-label="Quick level filter">
      ${pills.map(([val, label]) => `<button type="button" class="${String(state.grade) === val ? "active" : ""}" data-quick-grade="${val}">${label}</button>`).join("")}
    </div>
  </div>`;
}

function toolsHtml() {
  const teacher = state.role === "teacher";
  return `<section class="tools no-print">
    ${state.focusUnit ? `<button type="button" data-export="student">📄 Export Word Notes &amp; Worksheet (.docx)</button>` : ""}
    ${teacher ? `<span class="chip">Teacher tools on</span>
      <button type="button" data-reveal>${state.revealAll ? "Hide official answers" : "Reveal all on this screen"}</button>
      <button type="button" class="ghost" data-role="student">Return to student view</button>
      <label>Photo key <input data-key type="password" autocomplete="off" placeholder="Teacher device only"/></label>
      <button type="button" class="ghost" data-save-key>Save key</button>
      <button type="button" class="ghost" data-clear-key>Forget key</button>
      ${state.focusUnit ? `<button type="button" class="ghost" data-export="key">Export teacher answer key (.docx)</button>` : ""}`
      : `<button type="button" class="ghost" data-role="teacher">Teacher tools</button>`}
    ${state.focusUnit ? `<button type="button" class="ghost" data-reset-unit="${escapeAttr(state.focusUnit)}">Reset this unit</button>` : ""}
    <button type="button" class="ghost" data-clear-attempts>Clear all saved attempts</button>
  </section>
  <p class="meta no-print" data-export-note></p>
  ${teacher ? `<p class="warn no-print">The photo key is for the teacher’s device only. Do not show it to students or put it in a shared link. Typed answers and all lessons work offline with no key.</p>` : ""}`;
}

function termPopoverHtml() {
  const entry = state.activeTerm;
  if (!entry) return "";
  const gradesLabel = (entry.grades || []).map((g) => formatGrade(g)).join(", ");
  return `<aside class="term-popover no-print" role="dialog" aria-label="Vocabulary explanation">
    <div class="term-popover-head">
      <span class="badge-pill">${escapeHtml(entry.strand)} · ${escapeHtml(gradesLabel)}</span>
      <button type="button" class="ghost btn-sm" data-close-term>✕ Close</button>
    </div>
    <h4>${escapeHtml(entry.en)} <span class="zh">· ${escapeHtml(entry.zh)}</span></h4>
    <p>${escapeHtml(entry.def)}</p>
    <p class="zh">${escapeHtml(entry.def_zh)}</p>
  </aside>`;
}

function panel() {
  if (state.tab === "dissector") return matrixHtml();
  if (state.tab === "units") return state.focusUnit ? unitHtml(state.focusUnit) : unitListHtml();
  if (state.tab === "elite") return eliteHtml();
  return dictionaryHtml();
}

function matchSearch(text) {
  const q = state.search.trim().toLowerCase();
  if (!q) return true;
  return text.toLowerCase().includes(q);
}

function matchGradeFilter(gradeNum, unitObj = null) {
  const g = Number(gradeNum);
  if (state.grade === "ALL") return true;
  if (state.grade === "PRIMARY") return g >= 1 && g <= 6;
  if (state.grade === "SECONDARY") return g >= 7 && g <= 8;
  if (state.grade === "GIF") return unitObj ? Boolean(gifForUnit(unitObj)) : true;
  return String(g) === String(state.grade);
}

function unitVisible(unit) {
  if (!matchGradeFilter(unit.grade, unit)) return false;
  if (state.strand !== "ALL" && unit.strand !== state.strand) return false;
  const blob = [
    unit.en, unit.zh, unit.id, edbText(unit), unit.mc_ref || "",
    ...(unit.terms || []),
    unit.deep?.inFocusEn || "", unit.deep?.inFocusZh || "",
  ].join(" ");
  return matchSearch(blob);
}

function matrixHtml() {
  const grades = state.grade === "PRIMARY"
    ? [1, 2, 3, 4, 5, 6]
    : state.grade === "SECONDARY"
      ? [7, 8]
      : [1, 2, 3, 4, 5, 6, 7, 8];

  const visibleFamilies = TOPIC_FAMILIES.filter((family) => {
    if (state.strand !== "ALL" && family.strand !== state.strand) return false;
    if (state.grade === "SECONDARY") {
      return UNITS.some((u) => u.family === family.id && u.grade >= 7);
    }
    if (state.grade === "PRIMARY") {
      return UNITS.some((u) => u.family === family.id && u.grade <= 6);
    }
    if (state.grade === "GIF") {
      return UNITS.some((u) => u.family === family.id && gifForUnit(u));
    }
    return matchSearch(`${family.en} ${family.zh} ${family.logic}`);
  });

  const rows = visibleFamilies.map((family) => {
    const cells = grades.map((grade) => matrixCell(family, grade)).join("");
    const open = state.openFamilies[family.id] ? "open" : "";
    const logic = state.openFamilies[family.id]
      ? `<tr class="family-logic"><td colspan="${grades.length + 1}"><p>${teachHtml(family.logic)}</p></td></tr>`
      : "";
    return `<tr><th><details class="reveal" data-family="${family.id}" ${open}>
      <summary>${escapeHtml(family.en)}<span class="zh"> ${escapeHtml(family.zh)}</span></summary>
    </details></th>${cells}</tr>${logic}`;
  }).join("");

  return `<section class="section matrix-card" style="--edge:#2563eb">
    <div class="matrix">
      <table>
        <thead>
          <tr>
            <th>Spiral Family<span class="zh"> 螺旋課題家族</span></th>
            ${grades.map((g) => `<th class="${g >= 7 ? "sec-col" : ""}">${formatGrade(g)}</th>`).join("")}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </section>
  <p class="meta">Tap any unit pill (★ = includes progressive animated GIF) to open its 5-layer visual lesson, Bar-Model Studio, and practice questions. “—” marks grades where that strand waits for a later spiral stage.</p>`;
}

function matrixCell(family, grade) {
  let units = UNITS.filter((unit) => unit.family === family.id && unit.grade === grade);
  if (state.grade === "GIF") units = units.filter((u) => Boolean(gifForUnit(u)));
  if (!units.length && family.id === "shp_dir" && grade === 4 && state.grade !== "GIF") {
    return `<td class="elsewhere">4S3 → P5-08</td>`;
  }
  if (!units.length) return `<td class="absent" title="Not in this grade">—</td>`;
  const buttons = units.map((unit) => {
    const count = itemsForUnit(unit.id).length;
    const hasGif = Boolean(gifForUnit(unit));
    const secCls = unit.grade >= 7 ? "sec-btn" : "";
    const gifCls = hasGif ? "has-gif" : "";
    const masteredMark = state.mastered[unit.id] ? "✓ " : "";
    const label = count ? `${masteredMark}${unit.id}` : `${unit.id}!`;
    return `<button type="button" class="${secCls} ${gifCls}" data-open-unit="${unit.id}" title="${escapeAttr(`${unit.en} · ${unit.zh} (${count} Qs)`)}">${label}</button>`;
  }).join("");
  const missing = units.some((unit) => itemsForUnit(unit.id).length === 0);
  return `<td class="${missing ? "missing" : "present"}"><div class="cell-pills">${buttons}</div></td>`;
}

function unitMascotInfo(unit) {
  if (unit.mascot && unit.mascot.sprite) {
    const raw = unit.mascot.sprite;
    const src = raw.startsWith("assets/") ? raw : `assets/chiikawa/${raw}`;
    return {
      src,
      nameEn: unit.mascot.costumeEn || STRAND_META[unit.strand]?.mascotName || "Chiikawa Coach",
      nameZh: unit.mascot.costumeZh || "",
      actionEn: unit.mascot.actionEn || "",
    };
  }
  const sm = STRAND_META[unit.strand] || STRAND_META.Number;
  return {
    src: sm.mascot,
    nameEn: sm.mascotName,
    nameZh: "",
    actionEn: sm.scope,
  };
}

function unitListHtml() {
  const list = UNITS.filter(unitVisible);
  if (!list.length) return `<p>No unit matches your current filter.</p>`;

  const cards = list.map((unit) => {
    const color = STRAND_META[unit.strand].token;
    const mascot = unitMascotInfo(unit);
    const hasGif = Boolean(gifForUnit(unit));
    const qCount = itemsForUnit(unit.id).length;
    const isMastered = Boolean(state.mastered[unit.id]);
    const mcBadge = unit.mc_ref || `MC ${unit.book}`;
    return `<article class="unit section unit-card-mini" style="--edge:${color}">
      <div class="unit-card-head">
        <div>
          <p class="kicker">${unit.id} · ${formatGrade(unit.grade)} · ${escapeHtml(mcBadge)} · ${escapeHtml(edbText(unit))}</p>
          <h2>${escapeHtml(unit.en)}<span class="zh"> · ${escapeHtml(unit.zh)}</span></h2>
        </div>
        <img src="${escapeAttr(mascot.src)}" alt="" class="unit-card-mascot" loading="lazy"/>
      </div>
      <div class="unit-card-foot">
        <div class="chips" style="margin:0">
          <span class="badge-pill">${escapeHtml(unit.strand)}<span class="zh"> ${escapeHtml(STRAND_META[unit.strand].zh)}</span></span>
          ${hasGif ? `<span class="badge-pill gold">★ Animated GIF</span>` : ""}
          ${isMastered ? `<span class="badge-pill mint">✓ Mastered</span>` : ""}
        </div>
        <a href="#unit/${unit.id}">Open Lesson &amp; ${qCount} Qs →</a>
      </div>
    </article>`;
  }).join("");
  return `<div class="unit-grid">${cards}</div>`;
}

function unitHtml(id) {
  const unit = UNITS.find((item) => item.id === id);
  if (!unit) return `<p>That unit is not in this curriculum.</p>`;
  const items = itemsForUnit(id);
  const color = STRAND_META[unit.strand].token;
  const mascot = unitMascotInfo(unit);
  const mcBadge = unit.mc_ref || `MC ${unit.book}`;

  // Genuine Mastery Gate: requires Q1 & Q2 (or at least 2 items in unit) marked `.ok === true`!
  const okItemsCount = items.filter((it) => state.attempts[it.id]?.ok).length;
  const q1Item = items[0];
  const q2Item = items[1];
  const q1Ok = q1Item ? Boolean(state.attempts[q1Item.id]?.ok) : false;
  const q2Ok = q2Item ? Boolean(state.attempts[q2Item.id]?.ok) : false;
  const canMaster = (q1Ok && q2Ok) || okItemsCount >= 2;
  const mastered = Boolean(state.mastered[id]);

  const subTabs = [
    ["lesson", "📖 Visual Lesson", "概念圖解"],
    ["studio", "🧱 Interactive Bar Model", "互動棒形圖"],
    ["practice", `⚡ Practice (${okItemsCount}/${items.length})`, "即時練習"],
  ];

  let bodyHtml = "";
  if (state.unitSubTab === "studio") {
    bodyHtml = renderBarStudioHtml(unit);
  } else if (state.unitSubTab === "practice") {
    bodyHtml = unitPracticeSectionHtml(unit, items);
  } else {
    bodyHtml = lessonHtml(unit, items.length);
  }

  return `<article class="unit section" style="--edge:${color}">
    <div class="row" style="justify-content:space-between; margin-bottom:0.5rem;">
      <a href="#units">← All ${UNITS.length} Units</a>
      <div class="hero-badges" style="margin:0">
        <span class="badge-pill">${formatGrade(unit.grade)} · ${escapeHtml(mcBadge)}</span>
        <span class="badge-pill mint">EDB ${escapeHtml(edbText(unit))}</span>
      </div>
    </div>

    <div class="unit-hero">
      <div class="unit-hero-main">
        <p class="kicker">${unit.id} · ${escapeHtml(unit.strand)}<span class="zh"> / ${escapeHtml(STRAND_META[unit.strand].zh)}</span></p>
        <h2>${escapeHtml(unit.en)}</h2>
        <p class="zh" style="font-size:var(--example); font-weight:800; margin:0.15rem 0 0.45rem;">${escapeHtml(unit.zh)}</p>
        <div class="chips">${(unit.terms || []).map((term) => `<span class="chip">${termChip(term)}</span>`).join("")}</div>
      </div>
      <div class="unit-coach-card">
        <img src="${escapeAttr(mascot.src)}" alt="${escapeAttr(mascot.nameEn)}"/>
        <div>
          <p class="coach-name">${escapeHtml(mascot.nameEn)}<span class="zh">${mascot.nameZh ? ` · ${escapeHtml(mascot.nameZh)}` : ""}</span></p>
          <p class="coach-action">${escapeHtml(mascot.actionEn)}</p>
        </div>
      </div>
    </div>

    <div class="unit-subtabs no-print" role="tablist">
      ${subTabs.map(([tid, en, zh]) => `<button type="button" class="${state.unitSubTab === tid ? "active" : ""}" data-unit-subtab="${tid}">${en}<span class="zh"> · ${zh}</span></button>`).join("")}
      <button type="button" class="ghost btn-sm" data-export="student">📄 Word (.docx)</button>
    </div>

    ${bodyHtml}
    ${state.role === "teacher" ? teacherUnitHtml(unit) : ""}

    <div class="mastery-card no-print">
      <div class="mastery-card-info">
        <img src="assets/chiikawa/${mastered ? "usagi_gold_happy.png" : "usagi_gold_idle.png"}" alt="Golden Usagi" class="cartoon-only"/>
        <div>
          <h4 style="margin:0">${mastered
            ? (state.cartoonMode === "on" ? "24K Golden Usagi Stamp Unlocked! 已解鎖純金烏薩奇印章！" : "Unit Mastery Stamp Unlocked! 已解鎖單元精通印章！")
            : (state.cartoonMode === "on" ? "Unit Mastery Stamp · 單元純金印章" : "Unit Mastery Stamp · 單元精通印章")}</h4>
          <p class="meta" style="margin:0.2rem 0 0">${mastered
            ? `You solved ${okItemsCount} question(s) in ${unit.id} accurately.`
            : `Get the first 2 guided questions (or any 2 questions in this unit) marked correct to collect this unit's ${state.cartoonMode === "on" ? "Golden Usagi stamp" : "Mastery Stamp"}! (${okItemsCount} correct so far)`}</p>
        </div>
      </div>
      <button type="button" data-master="${unit.id}" ${canMaster ? "" : "disabled"}>
        ${mastered ? "✓ Mastery Stamp Collected" : (state.cartoonMode === "on" ? "Collect Golden Usagi Stamp" : "Collect Unit Mastery Stamp")}
      </button>
    </div>
  </article>`;
}

function lessonHtml(unit, itemCount) {
  const t = unit.teach || {};
  const d = unit.deep || {};
  const gifSpec = gifForUnit(unit);
  const stepIdx = Number(state.gifFrameStep[unit.id] || 0); // 0 = auto GIF, 1..4 = frame PNG

  // 1. In Focus concrete opener
  const inFocusCard = d.inFocusEn
    ? `<div class="layer-card layer-infocus">
        <span class="layer-tag">1 · In Focus Story Opener <span class="zh">生活情境引入</span></span>
        <p class="math-rich">${richMathHtml(teachHtml(d.inFocusEn))}</p>
        ${d.inFocusZh ? `<p class="zh math-rich">${richMathHtml(teachHtml(d.inFocusZh))}</p>` : ""}
      </div>`
    : "";

  // 2. Progressive Animated GIF + 4-Frame Interactive Scrubber (when unit has one of the 36 GIFs)
  let gifCard = "";
  if (gifSpec) {
    const activeFrame = stepIdx >= 1 && stepIdx <= 4 ? gifSpec.frames[stepIdx - 1] : null;
    const imgSrc = activeFrame ? activeFrame.img : gifSpec.gif;
    const capEn = activeFrame
      ? `Step ${activeFrame.step} of 4 — ${activeFrame.en}`
      : `Auto-Looping 4-Step Animation — tap Step 1–4 above to inspect each frame at your own pace.`;
    const capZh = activeFrame
      ? `第 ${activeFrame.step} 步（共 4 步）—— ${activeFrame.zh}`
      : `自動循環四步動態圖解——撳上面 Step 1–4 可以逐格停低慢慢睇清楚。`;

    gifCard = `<div class="layer-card layer-gif">
      <span class="layer-tag">2 · Progressive Visual Animation <span class="zh">漸進式四步動畫圖解</span></span>
      <h3>${escapeHtml(gifSpec.titleEn)}<span class="zh"> · ${escapeHtml(gifSpec.titleZh)}</span></h3>
      <div class="gif-stage">
        <div class="gif-controls no-print">
          <button type="button" class="${stepIdx === 0 ? "active" : ""}" data-gif-step="0" data-gif-unit="${unit.id}">▶️ Auto-Play GIF</button>
          ${gifSpec.frames.map((fr) => `<button type="button" class="${stepIdx === fr.step ? "active" : ""}" data-gif-step="${fr.step}" data-gif-unit="${unit.id}">Step ${fr.step}</button>`).join("")}
        </div>
        <div class="gif-frame-box">
          <img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(gifSpec.titleEn)}"/>
        </div>
        <div class="gif-caption-box">
          <p class="en math-rich">${richMathHtml(escapeHtml(capEn))}</p>
          <p class="zh math-rich">${richMathHtml(escapeHtml(capZh))}</p>
        </div>
      </div>
    </div>`;
  }

  // Dedicated SVG Concept Diagram (every unit gets a crisp diagram!)
  const legacyDiag = lessonDiagram(unit.id);
  const legacySvgHtml = legacyDiag ? diagramHtml(legacyDiag) : "";
  const customConceptSvg = renderConceptDiagram(unit);
  const conceptVisualHtml = legacySvgHtml || (customConceptSvg ? `<div class="figure">${customConceptSvg}</div>` : "");

  // 3. CPA / Singapore Bar-Model-to-Algebra Bridge
  const bridgeCard = d.bridgeEn
    ? `<div class="layer-card layer-bridge">
        <span class="layer-tag">3 · Visual &amp; Singapore Bar-Model Bridge <span class="zh">圖像與棒形圖思維橋樑</span></span>
        <p class="math-rich">${richMathHtml(teachHtml(d.bridgeEn))}</p>
        ${d.bridgeZh ? `<p class="zh math-rich">${richMathHtml(teachHtml(d.bridgeZh))}</p>` : ""}
        ${conceptVisualHtml}
        <p class="no-print" style="margin-bottom:0">
          <button type="button" class="ghost btn-sm" data-unit-subtab="studio">🧱 Try This Live in Interactive Bar-Model Studio →</button>
        </p>
      </div>`
    : conceptVisualHtml;

  // 4. Core Idea, Numbered Rule & Colour-Linked Worked Examples
  const steps = (t.stepsEn || []).map((step, i) =>
    `<li><div><p class="math-rich">${richMathHtml(teachHtml(step))}</p><p class="zh math-rich">${richMathHtml(teachHtml((t.stepsZh || [])[i] || ""))}</p></div></li>`
  ).join("");

  const workedRows = Array.isArray(d.workedLines) && d.workedLines.length
    ? `<div class="worked-lines">
        ${d.workedLines.map((wl) => `<div class="worked-row" style="--wcolor:${escapeAttr(wl.color || "#2563eb")}">
          <span class="worked-label">${escapeHtml(wl.labelEn || "")}<span class="zh">${wl.labelZh ? ` · ${escapeHtml(wl.labelZh)}` : ""}</span></span>
          <span class="worked-expr math-rich">${richMathHtml(escapeHtml(wl.expr || ""))}</span>
        </div>`).join("")}
      </div>`
    : "";

  // 5. Side-by-Side Trap Radar (Wrong vs Right)
  const tr = d.trapRadar;
  const trapRadarHtml = tr && tr.wrongEn
    ? `<section class="trap-radar">
        <div class="trap-radar-head">
          <img src="assets/chiikawa/math_momonga_detective.png" alt="Detective Momonga"/>
          <div>
            <span class="layer-tag" style="background:#ffedd5;color:#9a3412;border:1.5px solid #ea580c;margin-bottom:0.15rem">5 · Trap Radar <span class="zh">常見陷阱雷達</span></span>
            <h3 style="margin:0">Spot the Slip Before It Tricks You!<span class="zh"> · 一眼睇穿易錯位</span></h3>
          </div>
        </div>
        <div class="trap-grid">
          <div class="trap-col wrong">
            <span class="trap-badge">❌ Common Slip 常見錯法</span>
            <p class="math-rich">${richMathHtml(teachHtml(tr.wrongEn))}</p>
            ${tr.wrongZh ? `<p class="zh math-rich">${richMathHtml(teachHtml(tr.wrongZh))}</p>` : ""}
          </div>
          <div class="trap-col right">
            <span class="trap-badge">✅ Correct Thinking 正確諗法</span>
            <p class="math-rich">${richMathHtml(teachHtml(tr.rightEn))}</p>
            ${tr.rightZh ? `<p class="zh math-rich">${richMathHtml(teachHtml(tr.rightZh))}</p>` : ""}
          </div>
        </div>
        ${tr.whyEn ? `<div class="trap-why">
          <p class="math-rich" style="margin:0"><strong>💡 Why?</strong> ${richMathHtml(teachHtml(tr.whyEn))}</p>
          ${tr.whyZh ? `<p class="zh math-rich" style="margin:0.2rem 0 0"><strong>點解？</strong>${richMathHtml(teachHtml(tr.whyZh))}</p>` : ""}
        </div>` : ""}
      </section>`
    : "";

  return `<section class="lesson">
    <p class="meta">Tap any colour-underlined math term to view its bilingual definition.<span class="zh"> 撳任何有顏色底線嘅數學詞彙，即可彈出雙語解釋。</span></p>
    ${inFocusCard}
    ${gifCard}
    ${bridgeCard}
    <div class="formula">
      <span class="layer-tag" style="background:#dbeafe;color:#1e40af;border:1.5px solid #2563eb">4 · Core Concept &amp; Step-by-Step Method <span class="zh">核心概念與步驟</span></span>
      <p class="math-rich"><strong>${richMathHtml(teachHtml(t.ideaEn || ""))}</strong></p>
      <p class="zh math-rich">${richMathHtml(teachHtml(t.ideaZh || ""))}</p>
      <ol class="steps">${steps}</ol>
    </div>
    <figure class="example">
      <figcaption>Worked Example <span class="zh">逐步示範例子</span></figcaption>
      <p class="math-rich">${richMathHtml(teachHtml(t.exampleEn || ""))}</p>
      <p class="zh math-rich">${richMathHtml(teachHtml(t.exampleZh || ""))}</p>
      ${workedRows}
    </figure>
    ${trapRadarHtml}
    <aside class="note">
      <h4>Syllabus Scope &amp; Next Spiral Step <span class="zh">課程界線與銜接</span></h4>
      <p class="math-rich">${richMathHtml(teachHtml(t.limitEn || ""))}</p>
      <p class="zh math-rich">${richMathHtml(teachHtml(t.limitZh || ""))}</p>
    </aside>
    <p class="no-print" style="text-align:right; margin-top:1rem;">
      <button type="button" data-unit-subtab="practice">⚡ Start Guided &amp; Fluency Practice (${itemCount} Questions) →</button>
    </p>
  </section>`;
}

function unitPracticeSectionHtml(unit, allItems) {
  const filtered = allItems.filter((it) => {
    if (state.practiceFilter === "GUIDED") return it.id.endsWith("-Q1") || it.id.endsWith("-Q2") || it.source === "spec-illustrative";
    if (state.practiceFilter === "CORE") return it.tier === 1 && !it.id.endsWith("-Q1") && !it.id.endsWith("-Q2");
    if (state.practiceFilter === "APPLIED") return (it.tier || 2) >= 2 && !it.id.endsWith("-Q1") && !it.id.endsWith("-Q2");
    return true;
  });

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const curPage = Math.min(totalPages, Math.max(1, state.practicePage));
  const shown = state.practiceShowAll
    ? filtered
    : filtered.slice((curPage - 1) * pageSize, curPage * pageSize);

  const filterButtons = [
    ["ALL", `All (${allItems.length})`],
    ["GUIDED", "Guided Warm-Up"],
    ["CORE", "Core Fluency"],
    ["APPLIED", "Applied & Word Problems"],
  ];

  let pageButtons = "";
  if (totalPages > 1) {
    for (let p = 1; p <= totalPages; p++) {
      pageButtons += `<button type="button" class="${!state.practiceShowAll && curPage === p ? "active" : ""}" data-prac-page="${p}">Page ${p}</button>`;
    }
    pageButtons += `<button type="button" class="${state.practiceShowAll ? "active" : ""}" data-prac-all="1">${state.practiceShowAll ? "Showing All" : "Show All"}</button>`;
  }

  return `<section class="practice-wrap">
    <div class="practice-bar no-print">
      <div class="page-pills">
        ${filterButtons.map(([fid, label]) => `<button type="button" class="${state.practiceFilter === fid ? "active" : ""}" data-prac-filter="${fid}">${label}</button>`).join("")}
      </div>
      <div class="page-pills">${pageButtons}</div>
    </div>
    ${shown.length
      ? shown.map((item) => faceHtml(item, { revealed: revealed(item.id), attempt: state.attempts[item.id], key: item.id })).join("")
      : `<p class="meta">No questions in this sub-filter. Tap “All” above to view all ${allItems.length} items.</p>`}
    ${totalPages > 1 && !state.practiceShowAll ? `<div class="practice-bar no-print" style="justify-content:center">
      <div class="page-pills">${pageButtons}</div>
    </div>` : ""}
  </section>`;
}

function teacherUnitHtml(unit) {
  return `<section class="teacher-only no-print">
    <h3>Teacher Notes</h3>
    <p>${teachHtml(unit.editionNote || "")}</p>
    <p>Book reference: ${escapeHtml(unit.mc_ref || unit.book || "")}. CPA: ${escapeHtml([].concat(unit.cpa || []).join(", "))}.</p>
    ${unit.teacherNote ? `<p>${teachHtml(unit.teacherNote)}</p>` : ""}
    ${(unit.traps || []).length ? `<details class="reveal" open>
      <summary>Common Slips Checklist<span class="zh"> 常見錯法清單</span></summary>
      <ul>${(unit.traps || []).map((trap) => `<li>${teachHtml(trap)}</li>`).join("")}</ul>
    </details>` : ""}
  </section>`;
}

function eliteHtml() {
  const list = ELITE_PROBLEMS.filter((problem) => {
    if (!matchGradeFilter(problem.grade)) return false;
    if (state.strand !== "ALL" && problem.strand !== state.strand) return false;
    return matchSearch(`${problem.title} ${problem.zh} ${problem.prompt} ${problem.prompt_zh}`);
  });
  return `<section>
    <h2>High-Challenge Illustrated Multi-Step Problems (P.5–S.2)</h2>
    <p class="zh">高階／拔尖多步圖解綜合題（小五至中二）</p>
    <p class="meta">Submit Part (a) first to unlock Part (b), building multi-step mathematical reasoning step by step.<span class="zh"> 先完成並提交第 (a) 部分，即可逐步解鎖後續進階問題。</span></p>
    ${list.length ? list.map(eliteCard).join("") : `<p>No high-challenge problem matches your current filter.</p>`}
  </section>`;
}

function eliteCard(problem) {
  const showHeuristic = state.role === "teacher" || problem.parts.every((part) => revealed(`${problem.id}#${part.id}`));
  const color = STRAND_META[problem.strand] ? STRAND_META[problem.strand].token : "#2563eb";
  return `<article class="unit section" id="${problem.id}" style="--edge:${color}">
    <p class="kicker">${problem.id} · ${formatGrade(problem.grade)} · ${escapeHtml(problem.strand)} · ${escapeHtml((problem.edb_units || []).join(", "))}</p>
    <h2>${escapeHtml(problem.title)}</h2>
    <p class="zh">${escapeHtml(problem.zh)}</p>
    <p class="math-rich">${richMathHtml(escapeHtml(problem.prompt))}</p>
    <p class="zh math-rich">${richMathHtml(escapeHtml(problem.prompt_zh))}</p>
    ${diagramHtml(problem)}
    ${problem.parts.map((part, idx) => {
      const key = `${problem.id}#${part.id}`;
      const prevPart = idx > 0 ? problem.parts[idx - 1] : null;
      const prevCompleted = prevPart ? revealed(`${problem.id}#${prevPart.id}`) : true;
      const lockedByPrev = state.role !== "teacher" && !state.revealAll && !prevCompleted;
      return partFaceHtml(problem, part, {
        revealed: revealed(key),
        attempt: state.attempts[key],
        lockedByPrev,
        prevPartId: prevPart?.id || "a",
      });
    }).join("")}
    ${showHeuristic && problem.heuristic ? `<p class="meta"><strong>Heuristic 策略總結:</strong> ${teachHtml(problem.heuristic)}</p>` : ""}
  </article>`;
}

function dictionaryHtml() {
  const cards = DICTIONARY.filter((entry) => {
    if (state.strand !== "ALL" && entry.strand !== state.strand) return false;
    if (state.grade === "PRIMARY" && !entry.grades.some((g) => g <= 6)) return false;
    if (state.grade === "SECONDARY" && !entry.grades.some((g) => g >= 7)) return false;
    if (/^\d+$/.test(String(state.grade)) && !entry.grades.includes(Number(state.grade))) return false;
    return matchSearch(`${entry.en} ${entry.zh} ${entry.def} ${entry.def_zh}`);
  }).map((entry) => `<article class="dict section" style="--edge:${STRAND_META[entry.strand].token}">
    <p class="kicker">${escapeHtml(entry.strand)} · ${entry.grades.map((g) => formatGrade(g)).join(", ")}</p>
    <h3>${teachHtml(entry.en)}</h3>
    <p class="zh">${teachHtml(entry.zh)}</p>
    <p class="math-rich">${richMathHtml(teachHtml(entry.def))}</p>
    <p class="zh math-rich">${richMathHtml(teachHtml(entry.def_zh))}</p>
  </article>`).join("");
  return `<div class="grid">${cards || `<p>No vocabulary entry matches.</p>`}</div>`;
}

function edbText(unit) {
  return [].concat(unit.edb_unit || []).join(", ");
}

function bind() {
  document.body.onclick = onClick;
  document.body.onsubmit = onSubmit;
  document.body.onchange = onChange;
  document.body.oninput = onInput;
  bindDetails();
  bindStudioIfPresent();
}

function bindStudioIfPresent() {
  const studioNode = document.querySelector(".bar-studio-card");
  if (studioNode) {
    bindBarStudioEvents(studioNode, () => {
      redrawPanelOnly();
    });
  }
}

function bindDetails() {
  document.querySelectorAll("details[data-family]").forEach((node) => {
    node.ontoggle = () => {
      const next = node.open;
      if (Boolean(state.openFamilies[node.dataset.family]) === next) return;
      state.openFamilies[node.dataset.family] = next;
      if (state.tab === "dissector" && !state.focusUnit) redrawPanelOnly();
    };
  });
}

function onClick(event) {
  // 0. Cartoon companions toggle (Clean Academic OFF by default)
  if (event.target.closest("[data-toggle-cartoon]")) {
    applyCartoonMode(state.cartoonMode === "on" ? "off" : "on", true);
    draw();
    return;
  }

  // 1. Vocabulary term click -> bilingual popover
  const termNode = event.target.closest(".term[data-term]");
  if (termNode) {
    const entry = lookupDictionaryTerm(termNode.dataset.term);
    if (entry) {
      state.activeTerm = entry;
      draw();
      return;
    }
  }
  if (event.target.closest("[data-close-term]")) {
    state.activeTerm = null;
    draw();
    return;
  }

  // 2. Top section tabs
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    state.tab = tab.dataset.tab;
    state.focusUnit = null;
    location.hash = state.tab;
    draw();
    return;
  }

  // 3. Quick Grade Pills
  const qGrade = event.target.closest("[data-quick-grade]");
  if (qGrade) {
    state.grade = qGrade.dataset.quickGrade;
    if (state.focusUnit) {
      state.focusUnit = null;
      location.hash = state.tab;
    }
    draw();
    return;
  }

  // 4. Unit sub-tabs (Visual Lesson / Interactive Bar Model / Practice)
  const subTab = event.target.closest("[data-unit-subtab]");
  if (subTab) {
    state.unitSubTab = subTab.dataset.unitSubtab;
    redrawPanelOnly();
    window.scrollTo({ top: 140, behavior: "smooth" });
    return;
  }

  // 5. GIF 4-Frame Interactive Scrubber
  const gifBtn = event.target.closest("[data-gif-step]");
  if (gifBtn) {
    const uid = gifBtn.dataset.gifUnit;
    state.gifFrameStep[uid] = Number(gifBtn.dataset.gifStep || 0);
    redrawPanelOnly();
    return;
  }

  // 6. Practice sub-filter & pagination
  const pracFilter = event.target.closest("[data-prac-filter]");
  if (pracFilter) {
    state.practiceFilter = pracFilter.dataset.pracFilter;
    state.practicePage = 1;
    state.practiceShowAll = false;
    redrawPanelOnly();
    return;
  }
  const pracPage = event.target.closest("[data-prac-page]");
  if (pracPage) {
    state.practicePage = Number(pracPage.dataset.pracPage || 1);
    state.practiceShowAll = false;
    redrawPanelOnly();
    return;
  }
  if (event.target.closest("[data-prac-all]")) {
    state.practiceShowAll = !state.practiceShowAll;
    redrawPanelOnly();
    return;
  }

  // 7. TTS Read-Aloud button (`🔊 Read`)
  const speakBtn = event.target.closest("[data-speak-q]");
  if (speakBtn) {
    speakEnglishText(speakBtn.dataset.speakQ);
    return;
  }

  // 8. 2-Stage Retry: Show Guided Solution (`data-give-up`), Fresh Retry (`data-retry-fresh`), Twin Question (`data-twin`)
  const giveUp = event.target.closest("[data-give-up]");
  if (giveUp) {
    const key = giveUp.dataset.giveUp;
    if (state.attempts[key]) {
      state.attempts[key].gaveUp = true;
      saveJson("engmath_attempts", state.attempts);
      redrawPanelOnly();
    }
    return;
  }
  const retryFresh = event.target.closest("[data-retry-fresh]");
  if (retryFresh) {
    const key = retryFresh.dataset.retryFresh;
    delete state.attempts[key];
    delete state.activeTwins[key];
    saveJson("engmath_attempts", state.attempts);
    draw();
    return;
  }
  const twinBtn = event.target.closest("[data-twin]");
  if (twinBtn) {
    const key = twinBtn.dataset.twin;
    spawnTwinQuestion(key);
    return;
  }

  // 9. Font scaling, Teacher mode, Reveal, Word Export
  const font = event.target.closest("[data-font]");
  if (font) {
    applyFont(Number(getComputedStyle(document.documentElement).getPropertyValue("--scale")) + Number(font.dataset.font));
    return;
  }
  const role = event.target.closest("[data-role]");
  if (role) {
    state.role = role.dataset.role;
    if (state.role !== "teacher") state.revealAll = false;
    draw();
    return;
  }
  if (event.target.closest("[data-reveal]")) {
    state.revealAll = !state.revealAll;
    draw();
    return;
  }
  const exp = event.target.closest("[data-export]");
  if (exp) {
    void runExport(exp.dataset.export);
    return;
  }

  // 10. Per-unit reset & Confirmed global reset
  const resetUnitBtn = event.target.closest("[data-reset-unit]");
  if (resetUnitBtn) {
    const uid = resetUnitBtn.dataset.resetUnit;
    if (window.confirm(`Reset your saved answers for unit ${uid} only?`)) {
      for (const it of itemsForUnit(uid)) {
        delete state.attempts[it.id];
        delete state.activeTwins[it.id];
      }
      delete state.mastered[uid];
      saveJson("engmath_attempts", state.attempts);
      saveJson("engmath_mastered", state.mastered);
      draw();
    }
    return;
  }
  if (event.target.closest("[data-clear-attempts]")) {
    if (!window.confirm("Clear ALL saved attempts and mastery stamps on this browser?")) return;
    state.attempts = {};
    state.mastered = {};
    state.activeTwins = {};
    state.revealAll = false;
    saveJson("engmath_attempts", state.attempts);
    saveJson("engmath_mastered", state.mastered);
    draw();
    return;
  }

  if (event.target.closest("[data-save-key]")) {
    const value = document.querySelector("[data-key]")?.value.trim();
    if (value) localStorage.setItem("engmath_geminiKey", value);
    draw();
    return;
  }
  if (event.target.closest("[data-clear-key]")) {
    localStorage.removeItem("engmath_geminiKey");
    sessionStorage.removeItem("engmath_geminiKey");
    draw();
    return;
  }
  const open = event.target.closest("[data-open-unit]");
  if (open) {
    location.hash = `unit/${open.dataset.openUnit}`;
    return;
  }
  const master = event.target.closest("[data-master]");
  if (master && !master.disabled) {
    state.mastered[master.dataset.master] = true;
    saveJson("engmath_mastered", state.mastered);
    draw();
  }
}

function speakEnglishText(text) {
  if (!("speechSynthesis" in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.94;
    window.speechSynthesis.speak(u);
  } catch {}
}

function itemForKey(key) {
  if (key.includes("#")) {
    const [id, partId] = key.split("#");
    const problem = ELITE_PROBLEMS.find((item) => item.id === id);
    const part = problem?.parts.find((p) => p.id === partId);
    return part ? { ...part, grade: problem.grade, unitId: problem.id } : null;
  }
  return PRACTICE.find((item) => item.id === key) || null;
}

function spawnTwinQuestion(key) {
  const baseItem = itemForKey(key);
  if (!baseItem) return;
  const prevSeed = state.activeTwins[key]?.seed || 0;
  const nextSeed = prevSeed + 1;
  const twinProb = buildVerifiedTwinQuestion(baseItem, nextSeed);
  state.activeTwins[key] = {
    seed: nextSeed,
    problem: twinProb,
    studentAnswer: "",
    submitted: false,
    ok: false,
  };
  renderSingleTwin(key);
}

function renderAllActiveTwins() {
  for (const key of Object.keys(state.activeTwins)) {
    renderSingleTwin(key);
  }
}

function renderSingleTwin(key) {
  const host = document.getElementById(`twin-${key}`);
  const twinState = state.activeTwins[key];
  if (!host || !twinState) return;
  const p = twinState.problem;
  host.innerHTML = `<div class="twin-card">
    <h4>🔄 Twin Mastery Check #${twinState.seed} <span class="zh">· 孖生即時鞏固題</span></h4>
    <p class="en math-rich">${richMathHtml(escapeHtml(p.q))}</p>
    <p class="zh math-rich">${richMathHtml(escapeHtml(p.q_zh))}</p>
    ${!twinState.submitted
      ? `<form class="twin-attempt" data-twin-key="${escapeAttr(key)}">
          <div class="row">
            <input type="text" name="twinAnswer" required placeholder="Type your answer…" style="flex:1;min-width:180px;padding:0.42rem 0.75rem;border:2px solid #a855f7;border-radius:12px;"/>
            <button type="submit" class="btn-twin btn-sm">Check Twin Answer</button>
          </div>
        </form>`
      : `<div class="mark-banner ${twinState.ok ? "ok" : "no"}">
          <img src="assets/chiikawa/${twinState.ok ? "usagi_gold_happy.png" : "shisa_wave.png"}" alt="" class="mark-avatar"/>
          <div>
            <p class="mark ${twinState.ok ? "ok" : "no"}">${twinState.ok ? "Twin Question Mastered! 孖生題答啱！" : `Official Answer: ${escapeHtml(p.answer)}`} (You wrote: ${escapeHtml(twinState.studentAnswer)})</p>
            <p class="meta math-rich" style="margin:0.15rem 0 0">${p.solution.map((s) => richMathHtml(escapeHtml(s))).join("  ⇒  ")}</p>
          </div>
          <button type="button" class="btn-twin btn-sm" data-twin="${escapeAttr(key)}">🔄 Another Twin</button>
        </div>`}
  </div>`;
}

function onInput(event) {
  if (event.target.matches("[data-search]")) {
    state.search = event.target.value;
    const host = document.querySelector("#panel");
    const start = event.target.selectionStart;
    if (host) host.innerHTML = panel();
    renderAllActiveTwins();
    bindDetails();
    bindStudioIfPresent();
    const box = document.querySelector("[data-search]");
    if (box) {
      box.focus();
      if (start != null) box.setSelectionRange(start, start);
    }
  }
}

function onChange(event) {
  if (event.target.matches("[data-grade]")) {
    state.grade = event.target.value;
    if (state.focusUnit) {
      state.focusUnit = null;
      location.hash = state.tab;
    }
    draw();
    return;
  }
  if (event.target.matches("[data-strand]")) {
    state.strand = event.target.value;
    if (state.focusUnit) {
      state.focusUnit = null;
      location.hash = state.tab;
    }
    draw();
    return;
  }
  if (event.target.matches("[data-language]")) {
    applyLang(event.target.value, true);
    draw();
    return;
  }
  const photo = event.target.closest("[data-photo]");
  if (photo && event.target.files && event.target.files[0]) {
    void readPhoto(event.target.files[0], photo.dataset.photo);
  }
}

function onSubmit(event) {
  const twinForm = event.target.closest("form.twin-attempt");
  if (twinForm) {
    event.preventDefault();
    const key = twinForm.dataset.twinKey;
    const raw = new FormData(twinForm).get("twinAnswer");
    if (isBlank(raw) || !state.activeTwins[key]) return;
    const ts = state.activeTwins[key];
    const res = mark(ts.problem.expect, raw);
    ts.submitted = true;
    ts.studentAnswer = String(raw);
    ts.ok = res.ok;
    renderSingleTwin(key);
    return;
  }

  const form = event.target.closest("form.attempt");
  if (!form) return;
  event.preventDefault();
  const key = form.dataset.key;
  const raw = new FormData(form).get("answer");
  submitAnswer(key, raw);
}

function submitAnswer(key, raw) {
  if (isBlank(raw)) return;
  const expect = expectFor(key);
  if (!expect) return;
  const result = mark(expect, raw);
  const prev = state.attempts[key];
  const prevTries = (prev && !prev.ok && !prev.gaveUp) ? Number(prev.tries || 0) : 0;
  const tries = result.ok ? (prevTries + 1) : (prevTries + 1);
  const hint = (!result.ok && tries === 1) ? diagnoseAttempt(expect, raw) : null;

  state.attempts[key] = {
    submitted: true,
    studentAnswer: String(raw),
    ok: result.ok,
    tries,
    hint,
    gaveUp: false,
    submittedAt: Date.now(),
  };
  saveJson("engmath_attempts", state.attempts);
  draw();
}

function expectFor(key) {
  return itemForKey(key)?.expect || null;
}

async function readPhoto(file, key) {
  const apiKey = geminiKey();
  const form = document.querySelector(`form.attempt[data-key="${CSS.escape(key)}"]`);
  if (!apiKey) {
    note(form, "Photo checking needs a teacher key saved on this device. Type your answer above — the official answer stays hidden.");
    return;
  }
  note(form, "Reading handwritten working…");
  try {
    const dataUrl = await blobUrl(file);
    const base64 = dataUrl.split(",")[1];
    const mime = dataUrl.slice(5, dataUrl.indexOf(";"));
    const models = [
      (window.CONFIG && window.CONFIG.geminiModel),
      "gemini-4-hydrogen",
      "gemini-4-carbon",
      "gemini-3.1-pro-preview",
    ].filter(Boolean);

    let payload = null;
    for (const model of models) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: "Transcribe ONLY the student's handwritten final mathematics answer (including units, signs, fractions, or algebraic expressions). Do NOT solve or correct the problem. If unreadable, reply UNREADABLE." },
              { inlineData: { mimeType: mime, data: base64 } },
            ],
          }],
        }),
      });
      if (response.ok) {
        payload = await response.json();
        break;
      }
    }
    if (!payload) {
      note(form, "The photo could not be read. Please type your answer above.");
      return;
    }
    const text = (payload.candidates || [])
      .flatMap((candidate) => candidate.content?.parts || [])
      .map((part) => part.text || "")
      .join(" ")
      .trim();
    if (!text || text.toUpperCase().includes("UNREADABLE")) {
      note(form, "The handwriting could not be read clearly. Please type your answer above.");
      return;
    }
    submitAnswer(key, text);
  } catch {
    note(form, "The photo could not be read. Please type your answer above.");
  }
}

function note(form, message) {
  if (!form) return;
  let node = form.querySelector(".photo-note");
  if (!node) {
    node = document.createElement("p");
    node.className = "photo-note hint";
    form.appendChild(node);
  }
  node.textContent = message;
}

function blobUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function termChip(term) {
  const parts = String(term).split(/(\([^)]*[\u4e00-\u9fff][^)]*\)|[\u4e00-\u9fff]+)/);
  return parts.map((part) => {
    if (!part) return "";
    const html = teachHtml(part);
    if (/[\u4e00-\u9fff]/.test(part)) return `<span class="zh">${html}</span>`;
    return html;
  }).join("");
}

function setExportNote(message) {
  document.querySelectorAll("[data-export-note]").forEach((node) => { node.textContent = message; });
}

async function runExport(mode) {
  const unit = UNITS.find((item) => item.id === state.focusUnit);
  if (!unit) {
    setExportNote("Open a unit first to export its 5-layer notes and black-and-white worksheet (.docx).");
    return;
  }
  const buttons = [...document.querySelectorAll("[data-export]")];
  buttons.forEach((button) => { button.disabled = true; });
  setExportNote(mode === "key" ? "Preparing teacher answer key (.docx)…" : "Preparing 5-layer notes & worksheet (.docx)…");
  try {
    const result = await downloadUnitExport(unit, itemsForUnit(unit.id), {
      bilingual: state.lang !== "en",
      mode: mode === "key" ? "key" : "student",
      conceptSvgGetter: renderConceptDiagram,
    });
    setExportNote(mode === "key"
      ? `Downloaded teacher answer key: ${result.filename}`
      : `Downloaded ${result.filename} — 5-layer notes & visual strip first, followed by an answer-free black-and-white worksheet.`);
  } catch {
    setExportNote("The Word file could not be prepared. The lesson on this page is unchanged.");
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}
