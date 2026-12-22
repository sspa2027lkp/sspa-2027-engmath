/**
 * Interactive Singapore Bar-Model, Number-Bond & Algebra Bridge Studio (P.1 – S.2).
 * Lets students & teachers manipulate live sliders and step toggles on IWB / iPad / desktop
 * to see WHY Part-Whole, Comparison, Before-and-After, Ratio, and ax + b = c Equations work.
 */

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const DEFAULT_STUDIO_STATE = {
  mode: "comparison", // "partwhole" | "comparison" | "beforeafter" | "ratio" | "equation"
  partA: 9,
  partB: 6,
  compUnit: 34,
  compDiff: 18,
  compSnipped: false,
  transMult: 3,
  transUnitVal: 15,
  transMoved: false,
  ratioA: 3,
  ratioB: 5,
  ratioUnitVal: 12,
  eqA: 3,
  eqX: 7,
  eqB: 8,
  eqStage: 0, // 0: ax + b = c, 1: ax = c - b, 2: x = (c - b)/a
  loadedUnitId: null,
};

let st = { ...DEFAULT_STUDIO_STATE };

export function syncStudioPresetForUnit(unit) {
  if (!unit || st.loadedUnitId === unit.id) return;
  st.loadedUnitId = unit.id;
  st.compSnipped = false;
  st.transMoved = false;
  st.eqStage = 0;

  const preset = unit.deep && unit.deep.barPreset;
  if (preset && preset.mode) {
    st.mode = preset.mode;
    if (typeof preset.partA === "number") st.partA = preset.partA;
    if (typeof preset.partB === "number") st.partB = preset.partB;
    if (typeof preset.unitVal === "number") {
      st.compUnit = preset.unitVal;
      st.transUnitVal = preset.unitVal;
      st.ratioUnitVal = preset.unitVal;
      st.eqX = preset.unitVal;
    }
    if (typeof preset.diff === "number") st.compDiff = preset.diff;
    if (typeof preset.eqA === "number") st.eqA = Math.max(2, Math.min(6, preset.eqA));
    if (typeof preset.eqB === "number") st.eqB = preset.eqB;
    if (typeof preset.ratioA === "number") st.ratioA = Math.max(1, Math.min(7, preset.ratioA));
    if (typeof preset.ratioB === "number") st.ratioB = Math.max(1, Math.min(8, preset.ratioB));
    return;
  }

  // Automatic curriculum-aligned defaults by grade & strand
  if (unit.grade === 1) {
    st.mode = "partwhole";
    st.partA = 9;
    st.partB = 6;
  } else if (unit.grade <= 4) {
    st.mode = "comparison";
    st.compUnit = unit.grade === 2 ? 24 : 34;
    st.compDiff = unit.grade === 2 ? 12 : 18;
  } else if (unit.strand === "Algebra" || unit.grade >= 7) {
    st.mode = unit.family === "num_ratio" ? "ratio" : "equation";
    st.eqA = 3;
    st.eqX = 7;
    st.eqB = 8;
  } else if (unit.grade === 5) {
    st.mode = "beforeafter";
    st.transMult = 3;
    st.transUnitVal = 15;
  } else {
    st.mode = "ratio";
    st.ratioA = 3;
    st.ratioB = 5;
    st.ratioUnitVal = 15;
  }
}

export function renderBarStudioHtml(unit) {
  syncStudioPresetForUnit(unit);

  const modes = [
    ["partwhole", "Part-Whole & Bond", "部分與分合圖"],
    ["comparison", "Comparison (+Diff)", "比較棒形圖"],
    ["beforeafter", "Before & After", "轉移守恆"],
    ["ratio", "Ratio Units (a : b)", "比與份數"],
    ["equation", "Bar → x Equation", "過渡代數 x"],
  ];

  const modeTabs = modes.map(([id, en, zh]) =>
    `<button type="button" class="bs-mode-btn ${st.mode === id ? "active" : ""}" data-bs-mode="${id}">${esc(en)}<span class="zh"> · ${esc(zh)}</span></button>`
  ).join("");

  let stageHtml = "";
  if (st.mode === "partwhole") stageHtml = renderPartWhole();
  else if (st.mode === "comparison") stageHtml = renderComparison();
  else if (st.mode === "beforeafter") stageHtml = renderBeforeAfter();
  else if (st.mode === "ratio") stageHtml = renderRatio();
  else stageHtml = renderEquation();

  return `<section class="bar-studio-card">
    <div class="bs-head">
      <div class="bs-title-wrap">
        <img src="assets/chiikawa/math_usagi_wizard.png" alt="Usagi" class="bs-avatar"/>
        <div>
          <h3>Interactive Bar-Model &amp; CPA Playground<span class="zh"> · 互動新加坡棒形圖與代數實驗室</span></h3>
          <p class="meta">Drag the numbers or tap the action step to watch the bars &amp; equations transform live.<span class="zh"> 拖動數值或撳步驟掣，即時睇住棒形圖同算式點樣同步變化。</span></p>
        </div>
      </div>
      <div class="bs-modes">${modeTabs}</div>
    </div>
    <div class="bs-body">${stageHtml}</div>
  </section>`;
}

function renderPartWhole() {
  const a = st.partA;
  const b = st.partB;
  const tot = a + b;
  const pctA = Math.round((a / Math.max(1, tot)) * 100);
  const pctB = 100 - pctA;
  const make10Note = (a < 10 && tot > 10)
    ? `Make-10 Bridge: ${a} needs ${10 - a} from ${b} → (${a} + ${10 - a}) + ${b - (10 - a)} = 10 + ${tot - 10} = ${tot}`
    : `${a} + ${b} = ${tot}   |   ${tot} − ${a} = ${b}   |   ${tot} − ${b} = ${a}`;

  return `<div class="bs-controls">
      <label>Part A <span class="zh">部分 A</span>: <strong>${a}</strong>
        <input type="range" min="1" max="45" value="${a}" data-bs-slider="partA"/>
      </label>
      <label>Part B <span class="zh">部分 B</span>: <strong>${b}</strong>
        <input type="range" min="1" max="45" value="${b}" data-bs-slider="partB"/>
      </label>
    </div>
    <div class="bs-svg-wrap">
      <svg viewBox="0 0 680 185" role="img">
        <rect x="30" y="34" width="${Math.max(44, Math.round(4.1 * pctA))}" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <text x="${30 + Math.max(44, Math.round(4.1 * pctA)) / 2}" y="66" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">${a}</text>
        <rect x="${34 + Math.max(44, Math.round(4.1 * pctA))}" y="34" width="${Math.max(44, Math.round(4.1 * pctB))}" height="52" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
        <text x="${34 + Math.max(44, Math.round(4.1 * pctA)) + Math.max(44, Math.round(4.1 * pctB)) / 2}" y="66" text-anchor="middle" font-size="20" font-weight="700" fill="#c2410c">${b}</text>
        <line x1="30" y1="108" x2="${34 + Math.max(44, Math.round(4.1 * pctA)) + Math.max(44, Math.round(4.1 * pctB))}" y2="108" stroke="#15803d" stroke-width="3"/>
        <text x="${30 + (Math.max(44, Math.round(4.1 * pctA)) + Math.max(44, Math.round(4.1 * pctB))) / 2}" y="136" text-anchor="middle" font-size="21" font-weight="800" fill="#15803d">Whole (整體總和) = ${tot}</text>
        <!-- Number Bond on right -->
        <circle cx="575" cy="44" r="27" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
        <text x="575" y="51" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">${tot}</text>
        <line x1="560" y1="68" x2="532" y2="108" stroke="#334155" stroke-width="2.5"/>
        <line x1="590" y1="68" x2="618" y2="108" stroke="#334155" stroke-width="2.5"/>
        <circle cx="525" cy="128" r="23" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <text x="525" y="135" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">${a}</text>
        <circle cx="625" cy="128" r="23" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
        <text x="625" y="135" text-anchor="middle" font-size="18" font-weight="700" fill="#c2410c">${b}</text>
      </svg>
    </div>
    <p class="bs-formula">${esc(make10Note)}</p>`;
}

function renderComparison() {
  const u = st.compUnit;
  const d = st.compDiff;
  const ken = u + d;
  const tot = 2 * u + d;
  const snipped = st.compSnipped;

  return `<div class="bs-controls">
      <label>1 Equal Unit <span class="zh">每份</span>: <strong>${u}</strong>
        <input type="range" min="8" max="90" value="${u}" data-bs-slider="compUnit"/>
      </label>
      <label>Difference (+Extra) <span class="zh">相差</span>: <strong>+${d}</strong>
        <input type="range" min="2" max="50" value="${d}" data-bs-slider="compDiff"/>
      </label>
      <button type="button" class="bs-action-btn" data-bs-toggle="compSnipped">
        ${snipped ? "↩️ Restore +Extra Tail" : `✂️ Snip Extra +${d} First!`}
      </button>
    </div>
    <div class="bs-svg-wrap">
      <svg viewBox="0 0 680 185" role="img">
        <text x="72" y="58" text-anchor="end" font-size="19" font-weight="800" fill="#1d4ed8">Ken</text>
        <rect x="88" y="30" width="250" height="44" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <text x="213" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">${snipped ? `1 unit = ${u}` : "1 unit"}</text>
        <rect x="344" y="30" width="130" height="44" rx="9" fill="${snipped ? "#f1f5f9" : "#ffedd5"}" stroke="${snipped ? "#94a3b8" : "#ea580c"}" stroke-width="3" stroke-dasharray="${snipped ? "6 4" : "none"}"/>
        <text x="409" y="58" text-anchor="middle" font-size="18" font-weight="800" fill="${snipped ? "#94a3b8" : "#c2410c"}">+ ${d}</text>
        ${snipped ? `<line x1="350" y1="35" x2="468" y2="69" stroke="#dc2626" stroke-width="3"/>` : ""}

        <text x="72" y="122" text-anchor="end" font-size="19" font-weight="800" fill="#0f766e">May</text>
        <rect x="88" y="94" width="250" height="44" rx="9" fill="#ccfbf1" stroke="#0f766e" stroke-width="3"/>
        <text x="213" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">${snipped ? `1 unit = ${u}` : "1 unit"}</text>

        <text x="498" y="92" font-size="20" font-weight="800" fill="${snipped ? "#15803d" : "#1e293b"}">
          } ${snipped ? `${tot} − ${d} = ${2 * u}` : `Total = ${tot}`}
        </text>
      </svg>
    </div>
    <p class="bs-formula">${snipped
      ? `Step 1: ${tot} − ${d} = ${2 * u} (2 equal units)  ⇒  Step 2: 1 unit = ${2 * u} ÷ 2 = ${u}  (May = ${u}, Ken = ${ken}) ✓`
      : `Given Total = ${tot} and Ken has ${d} more than May → Tap "✂️ Snip Extra +${d}" to make two equal units!`}</p>`;
}

function renderBeforeAfter() {
  const val = st.transUnitVal;
  const moved = st.transMoved;
  const beforeA = 3 * val;
  const beforeB = val;
  const total = 4 * val;

  return `<div class="bs-controls">
      <label>1 Unit Value <span class="zh">每份金額</span>: <strong>$${val}</strong>
        <input type="range" min="5" max="60" value="${val}" data-bs-slider="transUnitVal"/>
      </label>
      <button type="button" class="bs-action-btn" data-bs-toggle="transMoved">
        ${moved ? "↩️ Reset to Before Transfer" : `🔄 Slide 1 Unit ($${val}) from Person A to Person B`}
      </button>
    </div>
    <div class="bs-svg-wrap">
      <svg viewBox="0 0 680 185" role="img">
        <text x="90" y="58" text-anchor="end" font-size="18" font-weight="800" fill="#1d4ed8">Person A</text>
        <rect x="102" y="30" width="135" height="44" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <rect x="243" y="30" width="135" height="44" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <rect x="384" y="30" width="135" height="44" rx="9" fill="${moved ? "#f8fafc" : "#dbeafe"}" stroke="${moved ? "#94a3b8" : "#2563eb"}" stroke-width="3" stroke-dasharray="${moved ? "6 4" : "none"}"/>
        <text x="169" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">$${val}</text>
        <text x="310" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">$${val}</text>
        <text x="451" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="${moved ? "#94a3b8" : "#1d4ed8"}">${moved ? "moved ↓" : `$${val}`}</text>

        <text x="90" y="124" text-anchor="end" font-size="18" font-weight="800" fill="#0f766e">Person B</text>
        <rect x="102" y="96" width="135" height="44" rx="9" fill="#ccfbf1" stroke="#0f766e" stroke-width="3"/>
        <text x="169" y="124" text-anchor="middle" font-size="17" font-weight="700" fill="#0f766e">$${val}</text>
        ${moved ? `<rect x="243" y="96" width="135" height="44" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="3"/>
        <text x="310" y="124" text-anchor="middle" font-size="17" font-weight="800" fill="#c2410c">+$${val}</text>` : ""}
        <text x="536" y="92" font-size="18" font-weight="800" fill="#15803d">Total stays $${total} (4 units)</text>
      </svg>
    </div>
    <p class="bs-formula">${moved
      ? `After Transfer: Both have 2 units ($${2 * val})! Moving 1 unit closed a 2-unit gap (Before: A $${beforeA}, B $${beforeB}).`
      : `Before Transfer: Person A has 3 units ($${beforeA}) and Person B has 1 unit ($${beforeB}) — difference is 2 units, so transfer HALF the difference (1 unit = $${val})!`}</p>`;
}

function renderRatio() {
  const a = st.ratioA;
  const b = st.ratioB;
  const uv = st.ratioUnitVal;
  const totUnits = a + b;
  const totVal = totUnits * uv;
  const wUnit = Math.min(62, Math.floor(420 / Math.max(2, totUnits)));

  let rectsA = "";
  for (let i = 0; i < a; i++) {
    rectsA += `<rect x="${96 + i * (wUnit + 4)}" y="30" width="${wUnit}" height="42" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>`;
  }
  let rectsB = "";
  for (let i = 0; i < b; i++) {
    rectsB += `<rect x="${96 + i * (wUnit + 4)}" y="96" width="${wUnit}" height="42" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>`;
  }

  return `<div class="bs-controls">
      <label>Ratio A <span class="zh">A 份數</span>: <strong>${a}</strong>
        <input type="range" min="1" max="7" value="${a}" data-bs-slider="ratioA"/>
      </label>
      <label>Ratio B <span class="zh">B 份數</span>: <strong>${b}</strong>
        <input type="range" min="1" max="8" value="${b}" data-bs-slider="ratioB"/>
      </label>
      <label>1 Unit <span class="zh">每份值</span>: <strong>${uv}</strong>
        <input type="range" min="2" max="40" value="${uv}" data-bs-slider="ratioUnitVal"/>
      </label>
    </div>
    <div class="bs-svg-wrap">
      <svg viewBox="0 0 680 175" role="img">
        <text x="82" y="56" text-anchor="end" font-size="18" font-weight="800" fill="#1d4ed8">A (${a})</text>
        ${rectsA}
        <text x="${106 + a * (wUnit + 4)}" y="56" font-size="18" font-weight="800" fill="#1d4ed8">= ${a} × ${uv} = ${a * uv}</text>
        <text x="82" y="122" text-anchor="end" font-size="18" font-weight="800" fill="#b45309">B (${b})</text>
        ${rectsB}
        <text x="${106 + b * (wUnit + 4)}" y="122" font-size="18" font-weight="800" fill="#b45309">= ${b} × ${uv} = ${b * uv}</text>
      </svg>
    </div>
    <p class="bs-formula">A : B = ${a} : ${b}  ⇒  Total = ${a} + ${b} = ${totUnits} units = ${totVal}  ⇒  1 unit = ${totVal} ÷ ${totUnits} = ${uv}  (A is ${a}/${totUnits} of total)</p>`;
}

function renderEquation() {
  const a = st.eqA;
  const x = st.eqX;
  const b = st.eqB;
  const c = a * x + b;
  const stage = st.eqStage;
  const uw = Math.min(92, Math.floor(360 / a));

  let xRects = "";
  for (let i = 0; i < a; i++) {
    xRects += `<rect x="${70 + i * (uw + 5)}" y="28" width="${uw}" height="46" rx="9" fill="#f3e8ff" stroke="#7c3aed" stroke-width="3"/>
      <text x="${70 + i * (uw + 5) + uw / 2}" y="57" text-anchor="middle" font-size="20" font-weight="800" fill="#6d28d9">${stage === 2 ? `x = ${x}` : "x"}</text>`;
  }
  const bX = 70 + a * (uw + 5) + 4;
  const totalW = stage === 0 ? (a * (uw + 5) + 96) : (a * (uw + 5) - 5);

  return `<div class="bs-controls">
      <label>x-Bars (a) <span class="zh">x 格數</span>: <strong>${a}</strong>
        <input type="range" min="2" max="6" value="${a}" data-bs-slider="eqA"/>
      </label>
      <label>Value of x: <strong>${x}</strong>
        <input type="range" min="2" max="25" value="${x}" data-bs-slider="eqX"/>
      </label>
      <label>Constant (+b): <strong>+${b}</strong>
        <input type="range" min="1" max="30" value="${b}" data-bs-slider="eqB"/>
      </label>
      <button type="button" class="bs-action-btn" data-bs-eq-step>
        ${stage === 0 ? `⚖️ Step 1: Subtract ${b} from both` : stage === 1 ? `➗ Step 2: Divide by ${a}` : "↩️ Reset Equation"}
      </button>
    </div>
    <div class="bs-svg-wrap">
      <svg viewBox="0 0 680 175" role="img">
        ${xRects}
        <rect x="${bX}" y="28" width="92" height="46" rx="9" fill="${stage >= 1 ? "#f1f5f9" : "#ffedd5"}" stroke="${stage >= 1 ? "#94a3b8" : "#ea580c"}" stroke-width="3" stroke-dasharray="${stage >= 1 ? "6 4" : "none"}"/>
        <text x="${bX + 46}" y="57" text-anchor="middle" font-size="19" font-weight="800" fill="${stage >= 1 ? "#94a3b8" : "#c2410c"}">+ ${b}</text>
        <rect x="70" y="96" width="${totalW}" height="44" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
        <text x="${70 + totalW / 2}" y="124" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">${stage === 0 ? `Total = ${c}` : `${c} − ${b} = ${a * x}`}</text>
      </svg>
    </div>
    <p class="bs-formula">${stage === 0
      ? `Equation:  ${a}x + ${b} = ${c}`
      : stage === 1
        ? `Subtract ${b} on both sides:  ${a}x = ${c} − ${b} = ${a * x}`
        : `Divide both sides by ${a}:  x = ${a * x} ÷ ${a} = ${x}  ✓`}</p>`;
}

export function bindBarStudioEvents(root, redrawCallback) {
  if (!root) return;
  root.querySelectorAll("[data-bs-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      st.mode = btn.dataset.bsMode;
      st.compSnipped = false;
      st.transMoved = false;
      st.eqStage = 0;
      redrawCallback();
    });
  });
  root.querySelectorAll("[data-bs-slider]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const k = inp.dataset.bsSlider;
      st[k] = Number(inp.value);
      redrawCallback();
    });
  });
  root.querySelectorAll("[data-bs-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.bsToggle;
      st[k] = !st[k];
      redrawCallback();
    });
  });
  const eqBtn = root.querySelector("[data-bs-eq-step]");
  if (eqBtn) {
    eqBtn.addEventListener("click", () => {
      st.eqStage = (st.eqStage + 1) % 3;
      redrawCallback();
    });
  }
}
