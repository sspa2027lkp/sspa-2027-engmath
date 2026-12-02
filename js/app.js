import { STRAND_META, TOPIC_FAMILIES, DICTIONARY } from "./meta.js";
import { UNITS } from "./units.js";
import { PRACTICE, itemsForUnit } from "./bank.js";
import { ELITE_PROBLEMS } from "./elite.js";
import { faceHtml, partFaceHtml, diagramHtml } from "./render.js";
import { mark, isBlank } from "./mark.js";
import { teachHtml } from "./terms.js";
import { downloadUnitExport } from "./export-unit.js";
import { lessonDiagram } from "./lesson-diagrams.js";

const $ = (sel) => document.querySelector(sel);

const state = {
  tab: "dissector",
  grade: "ALL",
  strand: "ALL",
  search: "",
  role: "student",
  revealAll: false,
  openFamilies: {},
  focusUnit: null,
  focusElite: null,
  attempts: loadJson("engmath_attempts", {}),
  mastered: loadJson("engmath_mastered", {}),
  lang: readLang(),
};

applyLang(state.lang, false);
bootKey();
applyFont(Number(localStorage.getItem("engmath_fontScale") || "1"));
Object.entries(STRAND_META).forEach(([name, meta]) => {
  document.documentElement.style.setProperty(`--${meta.css}`, meta.token);
});
readHash();
window.addEventListener("hashchange", () => { readHash(); draw(); });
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
function loadJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}
function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function applyFont(scale) {
  const next = Math.min(1.45, Math.max(0.85, scale));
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

function revealed(key) {
  return state.revealAll || Boolean(state.attempts[key] && state.attempts[key].submitted);
}

function draw() {
  const root = $("#app");
  root.innerHTML = chrome();
  const host = document.querySelector("#panel");
  if (host) host.innerHTML = panel();
  if (state.focusElite) document.getElementById(state.focusElite)?.scrollIntoView();
  bind();
}

function chrome() {
  const tabs = [
    ["dissector", "Topic map", "課題地圖"],
    ["units", "Teaching & practice", "教學同練習"],
    ["elite", "High-challenge", "高階圖解"],
    ["dictionary", "Dictionary", "詞彙"],
  ];
  return `<a class="skip" href="#panel">Skip to practice</a>
  <header class="site-header">
    <div class="wrap">
      <p class="subtitle">P.1–P.6</p>
      <h1>Math Practice</h1>
      <div class="lang no-print">
        <label>Language
          <select data-language aria-label="Language">
            <option value="en" ${state.lang === "en" ? "selected" : ""}>English only</option>
            <option value="bilingual" ${state.lang === "bilingual" ? "selected" : ""}>English and Chinese (bilingual)</option>
          </select>
        </label>
      </div>
    </div>
  </header>
  <main class="wrap" id="main">
    <div class="focus-bar no-print">
      <nav class="tabs" aria-label="Sections">
        ${tabs.map(([id, label, zh]) => `<button type="button" data-tab="${id}" aria-selected="${state.tab === id}">${label}<span class="zh"> ${zh}</span></button>`).join("")}
      </nav>
      <div class="filters">
        <label>Grade <select data-grade>${["ALL", 1, 2, 3, 4, 5, 6].map((g) => `<option ${String(state.grade) === String(g) ? "selected" : ""}>${g}</option>`).join("")}</select></label>
        <label>Strand <select data-strand>${["ALL", ...Object.keys(STRAND_META)].map((s) => `<option ${state.strand === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>
        <label>Search <input data-search value="${escapeAttr(state.search)}" placeholder="Unit, term, or question"/></label>
        <span class="type-size">
          <button type="button" class="ghost" data-font="-0.08">A−</button>
          <button type="button" class="ghost" data-font="0.08">A+</button>
        </span>
      </div>
    </div>
    ${toolsHtml()}
    <div id="panel"></div>
    <footer class="site-footer"><p>Original practice items. Diagrams are drawn from the item numbers. Nothing here is a past paper, a score list, or a class list.</p></footer>
  </main>`;
}

function toolsHtml() {
  const teacher = state.role === "teacher";
  return `<section class="tools no-print">
    <button type="button" data-export="student">Export notes and worksheet</button>
    ${teacher ? `<span class="chip">Teacher tools on</span>
      <button type="button" data-reveal>${state.revealAll ? "Hide official answers" : "Reveal all on this screen"}</button>
      <button type="button" class="ghost" data-role="student">Return to student view</button>
      <label>Photo key <input data-key type="password" autocomplete="off" placeholder="Not saved unless you ask"/></label>
      <button type="button" class="ghost" data-save-key>Save key on this browser</button>
      <button type="button" class="ghost" data-clear-key>Forget key</button>
      <button type="button" class="ghost" data-export="key">Export answer key</button>`
      : `<button type="button" data-role="teacher">Teacher tools</button>`}
    <button type="button" class="ghost" data-clear-attempts>Clear saved attempts</button>
  </section>
  <p class="meta no-print" data-export-note></p>
  ${teacher ? `<p class="warn">The photo key is for the teacher’s device only. Do not show it to students, and do not put it in a shared link. Typed answers and the lessons work with no key. Reveal-all is a teacher override, not a student peek.</p>` : ""}`;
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

function unitVisible(unit) {
  if (state.grade !== "ALL" && String(unit.grade) !== String(state.grade)) return false;
  if (state.strand !== "ALL" && unit.strand !== state.strand) return false;
  const blob = [unit.en, unit.zh, unit.id, unit.edb_unit, ...(unit.terms || []), ...itemsForUnit(unit.id).map((item) => `${item.q} ${item.q_zh}`)].join(" ");
  return matchSearch(blob);
}

function matrixHtml() {
  const grades = [1, 2, 3, 4, 5, 6];
  const rows = TOPIC_FAMILIES.filter((family) => state.strand === "ALL" || family.strand === state.strand).map((family) => {
    const cells = grades.map((grade) => matrixCell(family, grade)).join("");
    const open = state.openFamilies[family.id] ? "open" : "";
    const logic = state.openFamilies[family.id]
      ? `<tr class="family-logic"><td colspan="7"><p>${teachHtml(family.logic)}</p></td></tr>`
      : "";
    return `<tr><th><details class="reveal" data-family="${family.id}" ${open}>
      <summary>${escapeHtml(family.en)}<span class="zh"> ${escapeHtml(family.zh)}</span></summary>
    </details></th>${cells}</tr>${logic}`;
  }).join("");
  return `<section class="section matrix-card" style="--edge:#1f6fd6"><div class="matrix"><table>
    <thead><tr><th>Family<span class="zh"> 家族</span></th>${grades.map((g) => `<th>P.${g}</th>`).join("")}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div></section>
  <p class="meta">An empty cell says “Not in this grade (EDB / MC)”. That is the syllabus, not a broken link. The eight-point compass is EDB 4S3. This map places it at P5-08.</p>`;
}

function matrixCell(family, grade) {
  const units = UNITS.filter((unit) => unit.family === family.id && unit.grade === grade);
  if (!units.length && family.id === "shp_dir" && grade === 4) {
    return `<td class="elsewhere">EDB 4S3 is taught in this map at P5-08. Not a missing unit.</td>`;
  }
  if (!units.length) return `<td class="absent">Not in this grade (EDB / MC)</td>`;
  const buttons = units.map((unit) => {
    const count = itemsForUnit(unit.id).length;
    const cls = count ? "present" : "missing";
    const label = count ? unit.id : `${unit.id} missing questions`;
    return `<button type="button" data-open-unit="${unit.id}">${label}</button>`;
  }).join("");
  const missing = units.some((unit) => itemsForUnit(unit.id).length === 0);
  return `<td class="${missing ? "missing" : "present"}">${buttons}</td>`;
}

function unitListHtml() {
  const cards = UNITS.filter(unitVisible).map((unit) => {
    const color = STRAND_META[unit.strand].token;
    return `<article class="unit section" style="--edge:${color}">
      <p class="kicker">${unit.id} · ${escapeHtml(unit.strand)}<span class="zh"> ${escapeHtml(STRAND_META[unit.strand].zh)}</span> · ${escapeHtml(edbText(unit))}</p>
      <h2>${teachHtml(unit.en)}<span class="zh"> · ${teachHtml(unit.zh)}</span></h2>
      <p><a href="#unit/${unit.id}">Open the lesson and the practice</a></p>
    </article>`;
  }).join("");
  return cards || `<p>No unit matches.</p>`;
}

function unitHtml(id) {
  const unit = UNITS.find((item) => item.id === id);
  if (!unit) return `<p>That unit is not in this book.</p>`;
  const items = itemsForUnit(id);
  const color = STRAND_META[unit.strand].token;
  const q1 = state.attempts[`${id}-Q1`]?.submitted;
  const q2 = state.attempts[`${id}-Q2`]?.submitted;
  const mastered = state.mastered[id];
  return `<article class="unit section" style="--edge:${color}">
    <p><a href="#units">All units</a></p>
    <p class="kicker">${unit.id} · ${escapeHtml(unit.strand)}<span class="zh"> / ${escapeHtml(STRAND_META[unit.strand].zh)}</span> · EDB ${escapeHtml(edbText(unit))}</p>
    <h2>${teachHtml(unit.en)}</h2>
    <p class="zh">${teachHtml(unit.zh)}</p>
    <p class="no-print"><button type="button" data-export="student">Export notes and worksheet</button></p>
    <div class="chips">${(unit.terms || []).map((term) => `<span class="chip">${termChip(term)}</span>`).join("")}</div>
    ${lessonHtml(unit)}
    ${state.role === "teacher" ? teacherUnitHtml(unit) : ""}
    <p class="meta">${items.length} practice items in this unit, after the lesson.</p>
    ${items.map((item) => faceHtml(item, { revealed: revealed(item.id), attempt: state.attempts[item.id], key: item.id })).join("")}
    <p><button type="button" data-master="${unit.id}" ${q1 && q2 ? "" : "disabled"}>${mastered ? "Marked as mastered on this browser" : "I have submitted Q1 and Q2"}</button></p>
  </article>`;
}

function lessonHtml(unit) {
  const t = unit.teach;
  const steps = t.stepsEn.map((step, i) => `<li><div><p>${teachHtml(step)}</p><p class="zh">${teachHtml(t.stepsZh[i] || "")}</p></div></li>`).join("");
  return `<section class="lesson">
    <h3>Lesson<span class="zh"> 講解</span></h3>
    <p class="meta">Underlined words are terms to remember. Each colour is one strand, and the same kind of term keeps the same colour in every unit.</p>
    <p class="meta zh">有底線嘅詞係要記住嘅數學用語。同一種用語喺每個單元都用同一種顏色。</p>
    <details class="reveal">
      <summary>Teaching explanation<span class="zh"> 教學講解</span></summary>
      <p>${teachHtml(t.ideaEn)}</p>
      <p class="zh">${teachHtml(t.ideaZh)}</p>
    </details>
    <h4>Rule<span class="zh"> 法則</span></h4>
    <div class="formula">
      <ol class="steps">${steps}</ol>
    </div>
    <figure class="example">
      <figcaption>Worked example<span class="zh"> 例子</span></figcaption>
      <p>${teachHtml(t.exampleEn)}</p>
      <p class="zh">${teachHtml(t.exampleZh)}</p>
    </figure>
    ${diagramHtml(lessonDiagram(unit.id) || {})}
    <aside class="note">
      <h4>Boundary<span class="zh"> 界線</span></h4>
      <p>${teachHtml(t.limitEn)}</p>
      <p class="zh">${teachHtml(t.limitZh)}</p>
    </aside>
  </section>`;
}

function teacherUnitHtml(unit) {
  return `<section class="teacher-only">
    <h3>Teacher notes</h3>
    <p>${teachHtml(unit.editionNote)}</p>
    <p>Planning book ${escapeHtml(unit.book)}. CPA: ${escapeHtml([].concat(unit.cpa).join(", "))}.</p>
    ${unit.teacherNote ? `<p>${teachHtml(unit.teacherNote)}</p>` : ""}
    <details class="trap reveal">
      <summary>Common slips<span class="zh"> 常見錯法</span></summary>
      <ul>${(unit.traps || []).map((trap) => `<li>${teachHtml(trap)}</li>`).join("")}</ul>
    </details>
  </section>`;
}

function eliteHtml() {
  const list = ELITE_PROBLEMS.filter((problem) => {
    if (state.grade !== "ALL" && String(problem.grade) !== String(state.grade)) return false;
    if (state.strand !== "ALL" && problem.strand !== state.strand) return false;
    return matchSearch(`${problem.title} ${problem.zh} ${problem.prompt} ${problem.prompt_zh}`);
  });
  return `<section>
    <h2>High-challenge / Pre-S1 style illustrated word problems</h2>
    <p class="zh">高階／拔尖圖解應用題</p>
    <p>Each part is submitted on its own. A later part stays closed until you submit it.</p>
    ${list.map(eliteCard).join("")}
  </section>`;
}

function eliteCard(problem) {
  const showHeuristic = state.role === "teacher" || problem.parts.every((part) => revealed(`${problem.id}#${part.id}`));
  const color = STRAND_META[problem.strand] ? STRAND_META[problem.strand].token : "#1f6fd6";
  return `<article class="unit section" id="${problem.id}" style="--edge:${color}">
    <p class="kicker">P.${problem.grade} · ${escapeHtml(problem.strand)} · ${escapeHtml((problem.edb_units || []).join(", "))}</p>
    <h2>${escapeHtml(problem.title)}</h2>
    <p class="zh">${escapeHtml(problem.zh)}</p>
    <p>${escapeHtml(problem.prompt)}</p>
    <p class="zh">${escapeHtml(problem.prompt_zh)}</p>
    ${diagramHtml(problem)}
    ${problem.parts.map((part) => partFaceHtml(problem, part, { revealed: revealed(`${problem.id}#${part.id}`), attempt: state.attempts[`${problem.id}#${part.id}`] })).join("")}
    ${showHeuristic ? `<p class="meta">Heuristic: ${teachHtml(problem.heuristic)}</p>` : ""}
  </article>`;
}

function dictionaryHtml() {
  const grade = state.grade === "ALL" ? null : Number(state.grade);
  const cards = DICTIONARY.filter((entry) => {
    if (state.strand !== "ALL" && entry.strand !== state.strand) return false;
    if (grade && !entry.grades.includes(grade)) return false;
    return matchSearch(`${entry.en} ${entry.zh} ${entry.def} ${entry.def_zh}`);
  }).map((entry) => `<article class="dict section" style="--edge:${STRAND_META[entry.strand].token}">
    <p class="kicker">${escapeHtml(entry.strand)} · P.${entry.grades.join(", P.")}</p>
    <h3>${teachHtml(entry.en)}</h3>
    <p class="zh">${teachHtml(entry.zh)}</p>
    <p>${teachHtml(entry.def)}</p>
    <p class="zh">${teachHtml(entry.def_zh)}</p>
  </article>`).join("");
  return `<div class="grid">${cards}</div>`;
}

function edbText(unit) {
  return [].concat(unit.edb_unit).join(", ");
}

function bind() {
  document.body.onclick = onClick;
  document.body.onsubmit = onSubmit;
  document.body.onchange = onChange;
  document.body.oninput = onInput;
  bindDetails();
}

function bindDetails() {
  document.querySelectorAll("details[data-family]").forEach((node) => {
    node.ontoggle = () => {
      const next = node.open;
      if (Boolean(state.openFamilies[node.dataset.family]) === next) return;
      state.openFamilies[node.dataset.family] = next;
      const host = document.querySelector("#panel");
      if (host && state.tab === "dissector" && !state.focusUnit) {
        host.innerHTML = panel();
        bindDetails();
      }
    };
  });
}

function onClick(event) {
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    state.tab = tab.dataset.tab;
    state.focusUnit = null;
    location.hash = state.tab;
    draw();
    return;
  }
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
  if (event.target.closest("[data-clear-attempts]")) {
    state.attempts = {};
    state.mastered = {};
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

function onInput(event) {
  if (event.target.matches("[data-search]")) {
    state.search = event.target.value;
    const host = document.querySelector("#panel");
    const start = event.target.selectionStart;
    if (host) host.innerHTML = panel();
    bindDetails();
    const box = document.querySelector("[data-search]");
    if (box) {
      box.focus();
      if (start != null) box.setSelectionRange(start, start);
    }
  }
}

function panelHtml() {
  return panel();
}

function onChange(event) {
  if (event.target.matches("[data-grade]")) {
    state.grade = event.target.value;
    draw();
    return;
  }
  if (event.target.matches("[data-strand]")) {
    state.strand = event.target.value;
    draw();
    return;
  }
  if (event.target.matches("[data-language]")) {
    applyLang(event.target.value, true);
    return;
  }
  const photo = event.target.closest("[data-photo]");
  if (photo && event.target.files && event.target.files[0]) {
    readPhoto(event.target.files[0], photo.dataset.photo);
  }
}

function onSubmit(event) {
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
  const result = mark(expect, raw);
  state.attempts[key] = {
    submitted: true,
    studentAnswer: String(raw),
    ok: result.ok,
    submittedAt: Date.now(),
  };
  saveJson("engmath_attempts", state.attempts);
  draw();
}

function expectFor(key) {
  if (key.includes("#")) {
    const [id, partId] = key.split("#");
    const problem = ELITE_PROBLEMS.find((item) => item.id === id);
    return problem.parts.find((part) => part.id === partId).expect;
  }
  return PRACTICE.find((item) => item.id === key).expect;
}

async function readPhoto(file, key) {
  const apiKey = geminiKey();
  const form = document.querySelector(`form.attempt[data-key="${CSS.escape(key)}"]`);
  if (!apiKey) {
    note(form, "Photo checking needs a teacher key saved on this device. Type your answer. The official answer stays hidden.");
    return;
  }
  note(form, "Reading the photo…");
  try {
    const dataUrl = await blobUrl(file);
    const base64 = dataUrl.split(",")[1];
    const mime = dataUrl.slice(5, dataUrl.indexOf(";"));
    const model = (window.CONFIG && window.CONFIG.geminiModel) || "gemini-2.5-flash";
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: "Transcribe only the handwritten final mathematics answer. Do not solve the problem. If you cannot read it, reply UNREADABLE." },
            { inlineData: { mimeType: mime, data: base64 } },
          ],
        }],
      }),
    });
    if (!response.ok) {
      note(form, "The photo could not be read. Type your answer. The official answer stays hidden.");
      return;
    }
    const payload = await response.json();
    const text = (payload.candidates || [])
      .flatMap((candidate) => candidate.content?.parts || [])
      .map((part) => part.text || "")
      .join(" ")
      .trim();
    if (!text || text.toUpperCase().includes("UNREADABLE")) {
      note(form, "The writing could not be read. Type your answer. The official answer stays hidden.");
      return;
    }
    submitAnswer(key, text);
  } catch {
    note(form, "The photo could not be read. Type your answer. The official answer stays hidden.");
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
    setExportNote("Open a unit first. The file is that unit’s notes and a black-and-white worksheet.");
    return;
  }
  const buttons = [...document.querySelectorAll("[data-export]")];
  buttons.forEach((button) => { button.disabled = true; });
  setExportNote(mode === "key" ? "Preparing the answer key…" : "Preparing the Word file…");
  try {
    const result = await downloadUnitExport(unit, itemsForUnit(unit.id), {
      bilingual: state.lang !== "en",
      mode: mode === "key" ? "key" : "student",
    });
    setExportNote(mode === "key"
      ? `Downloaded the teacher answer key ${result.filename}.`
      : `Downloaded ${result.filename}. Notes come first. The worksheet is black and white and has no answers.`);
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

