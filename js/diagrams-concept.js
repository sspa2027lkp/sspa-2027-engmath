/**
 * Universal Mathematical Concept SVG Renderer for ALL 105 Units (P1-01 to S2-14)
 * plus Secondary 1 & 2 High-Challenge Illustrated Diagrams (registered into DIAGRAM_HELPERS).
 * Every SVG uses crisp white-halo text strokes so labels never collide with geometry lines.
 */

import { DIAGRAM_HELPERS } from "./diagrams.js";
import { formatGrade } from "./meta.js";

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function svgWrap(w, h, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
  <defs>
    <style>
      text { font-family: "Trebuchet MS", "Noto Sans CJK TC", "PingFang TC", sans-serif; paint-order: stroke fill; stroke: #ffffff; stroke-width: 4px; stroke-linejoin: round; }
      .zh { fill: #475569; }
    </style>
    <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/>
    </marker>
    <marker id="arrRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="16" fill="#ffffff" stroke="#dbe5f0" stroke-width="2"/>
  ${body}
</svg>`;
}

/**
 * Register Secondary 1 & Secondary 2 High-Challenge (`S1-E1..S2-E2`) & Bank Diagram Helpers
 */
export function registerSecondaryDiagramHelpers() {
  DIAGRAM_HELPERS.secNumberLine = (p = {}) => {
    const a = Number(p.a ?? -4);
    const b = Number(p.b ?? 3);
    const ticks = [];
    for (let v = -8; v <= 8; v += 2) {
      const x = 320 + v * 32;
      ticks.push(`<line x1="${x}" y1="108" x2="${x}" y2="120" stroke="#334155" stroke-width="2"/>
        <text x="${x}" y="142" text-anchor="middle" font-size="16" font-weight="700" fill="${v === 0 ? "#dc2626" : "#1e293b"}">${v > 0 ? `+${v}` : v}</text>`);
    }
    const xA = 320 + Math.max(-8, Math.min(8, a)) * 32;
    const xB = 320 + Math.max(-8, Math.min(8, b)) * 32;
    return svgWrap(640, 175, "Directed number line", `
      <text x="320" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#1e3a8a">Directed Number Line 數線方向示意</text>
      <line x1="42" y1="114" x2="598" y2="114" stroke="#334155" stroke-width="3" marker-end="url(#arrBlue)"/>
      ${ticks.join("")}
      <circle cx="${xA}" cy="114" r="7" fill="#dc2626"/>
      <text x="${xA}" y="94" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">Start (${a})</text>
      <path d="M ${xA} 80 Q ${(xA + xB) / 2} 44 ${xB} 80" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#arrBlue)"/>
      <circle cx="${xB}" cy="114" r="7" fill="#16a34a"/>
      <text x="${xB}" y="98" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">End (${b})</text>
    `);
  };

  DIAGRAM_HELPERS.secParallelTransversal = (p = {}) => {
    const topAngle = p.topAngle ?? "68°";
    const botLabel = p.botLabel ?? "x";
    return svgWrap(640, 220, "Parallel lines transversal", `
      <line x1="80" y1="70" x2="560" y2="70" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="80" y1="160" x2="560" y2="160" stroke="#1e293b" stroke-width="3.5"/>
      <path d="M300,63 L312,70 L300,77" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <path d="M300,153 L312,160 L300,167" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <text x="535" y="58" font-size="17" font-weight="800" fill="#1d4ed8">AB</text>
      <text x="535" y="148" font-size="17" font-weight="800" fill="#1d4ed8">CD (AB ∥ CD)</text>
      <line x1="210" y1="200" x2="430" y2="25" stroke="#dc2626" stroke-width="3"/>
      <path d="M 398 70 A 28 28 0 0 0 388 50" fill="none" stroke="#16a34a" stroke-width="3"/>
      <text x="424" y="58" font-size="18" font-weight="800" fill="#15803d">${esc(topAngle)}</text>
      <path d="M 295 160 A 30 30 0 0 0 282 140" fill="none" stroke="#7c3aed" stroke-width="3"/>
      <text x="318" y="147" font-size="19" font-weight="900" fill="#6d28d9">${esc(botLabel)}</text>
    `);
  };

  DIAGRAM_HELPERS.secCoordQuad = (p = {}) => {
    const pts = p.points || [[-3, 2], [4, 2], [4, -3], [-1, -3]];
    const toX = (x) => 320 + x * 28;
    const toY = (y) => 125 - y * 24;
    const poly = pts.map(([x, y]) => `${toX(x)},${toY(y)}`).join(" ");
    const grid = [];
    for (let gx = -8; gx <= 8; gx += 2) {
      grid.push(`<line x1="${toX(gx)}" y1="20" x2="${toX(gx)}" y2="230" stroke="#f1f5f9" stroke-width="1.5"/>`);
    }
    for (let gy = -4; gy <= 4; gy += 2) {
      grid.push(`<line x1="80" y1="${toY(gy)}" x2="560" y2="${toY(gy)}" stroke="#f1f5f9" stroke-width="1.5"/>`);
    }
    const labels = ["A", "B", "C", "D"];
    return svgWrap(640, 245, "4-Quadrant coordinate plane", `
      ${grid.join("")}
      <line x1="80" y1="125" x2="565" y2="125" stroke="#334155" stroke-width="2.5" marker-end="url(#arrBlue)"/>
      <line x1="320" y1="230" x2="320" y2="18" stroke="#334155" stroke-width="2.5" marker-end="url(#arrBlue)"/>
      <text x="572" y="130" font-size="16" font-weight="800" fill="#1e293b">x</text>
      <text x="328" y="24" font-size="16" font-weight="800" fill="#1e293b">y</text>
      <polygon points="${poly}" fill="rgba(37,99,235,0.13)" stroke="#2563eb" stroke-width="3"/>
      ${pts.map(([x, y], i) => `<circle cx="${toX(x)}" cy="${toY(y)}" r="5.5" fill="#dc2626"/>
        <text x="${toX(x) + (x >= 0 ? 10 : -10)}" y="${toY(y) + (y >= 0 ? -10 : 18)}" text-anchor="${x >= 0 ? "start" : "end"}" font-size="15" font-weight="800" fill="#0f172a">${labels[i] || "P"}(${x}, ${y})</text>`).join("")}
    `);
  };

  DIAGRAM_HELPERS.secCafeMenu = () => svgWrap(640, 210, "Shisa Pop-up Shop Price Board", `
    <rect x="40" y="22" width="560" height="166" rx="14" fill="#fffbeb" stroke="#f59e0b" stroke-width="3"/>
    <text x="320" y="52" text-anchor="middle" font-size="19" font-weight="900" fill="#92400e">Shisa's Pop-Up Bakery · Cost &amp; Marked Price Ledger</text>
    <line x1="60" y1="66" x2="580" y2="66" stroke="#fcd34d" stroke-width="2"/>
    <text x="75" y="94" font-size="16.5" font-weight="800" fill="#1e293b">• Signature Matcha Box: Cost = $80  |  Marked up +50%  |  VIP 20% off</text>
    <text x="75" y="126" font-size="16.5" font-weight="800" fill="#1e293b">• Golden Tart Set: Sold at $153 AFTER 15% discount</text>
    <text x="75" y="158" font-size="15.5" font-weight="700" fill="#94a3b8" text-decoration="line-through">• [Closed Display Sample — Not for Sale: $999]</text>
  `);

  DIAGRAM_HELPERS.secRightTriRamp = (p = {}) => {
    const base = p.base ?? "12 m";
    const height = p.height ?? "5 m";
    const hyp = p.hyp ?? "c";
    const angle = p.angle ?? "θ";
    return svgWrap(640, 220, "Right-angled triangle ramp & shadow", `
      <polygon points="110,175 470,175 470,50" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3.5"/>
      <rect x="448" y="153" width="22" height="22" fill="none" stroke="#dc2626" stroke-width="2.5"/>
      <path d="M 175 175 A 65 65 0 0 0 171 154" fill="none" stroke="#ea580c" stroke-width="3"/>
      <text x="196" y="166" font-size="18" font-weight="800" fill="#c2410c">${esc(angle)}</text>
      <text x="290" y="202" text-anchor="middle" font-size="18" font-weight="800" fill="#1e293b">Adjacent / Base = ${esc(base)}</text>
      <text x="488" y="118" font-size="18" font-weight="800" fill="#0f766e">Opposite = ${esc(height)}</text>
      <text x="272" y="100" text-anchor="middle" font-size="18" font-weight="900" fill="#6d28d9">Hypotenuse = ${esc(hyp)}</text>
    `);
  };

  DIAGRAM_HELPERS.secCylinderSector = (p = {}) => {
    const r = p.r ?? "7 cm";
    const h = p.h ?? "10 cm";
    const deg = p.deg ?? "120°";
    return svgWrap(640, 220, "Cylinder & sector tank", `
      <!-- Left: Cylinder -->
      <ellipse cx="180" cy="56" rx="76" ry="22" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
      <path d="M104,56 L104,164 A76,22 0 0,0 256,164 L256,56" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>
      <ellipse cx="180" cy="56" rx="76" ry="22" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
      <line x1="180" y1="56" x2="256" y2="56" stroke="#dc2626" stroke-width="2.5"/>
      <text x="218" y="48" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">r = ${esc(r)}</text>
      <text x="272" y="116" font-size="16" font-weight="800" fill="#1e293b">h = ${esc(h)}</text>
      <!-- Right: Sector cross-section -->
      <path d="M 450 145 L 555 145 A 105 105 0 0 0 398 54 Z" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
      <text x="480" y="128" font-size="17" font-weight="800" fill="#92400e">${esc(deg)}</text>
      <text x="502" y="168" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">r = ${esc(r)}</text>
      <text x="465" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#475569">Sector Cross-Section 扇形橫切面</text>
    `);
  };
}

registerSecondaryDiagramHelpers();

/**
 * Generates a crisp, curriculum-accurate Concept SVG Diagram for ANY of the 105 units (`P1-01`..`S2-14`)!
 */
export function renderConceptDiagram(unit) {
  if (!unit) return "";
  const fam = unit.family || "";
  const d = unit.deep || {};
  const wl = Array.isArray(d.workedLines) ? d.workedLines : [];
  const l0 = wl[0]?.expr || unit.teach?.exampleEn || "";
  const l1 = wl[1]?.expr || "";
  const badge = `${unit.id} · ${formatGrade(unit.grade)} ${unit.mc_ref ? `(${unit.mc_ref})` : ""}`;

  // 1. Number Bonds / Ten-Frame / Whole Numbers (P.1–P.5)
  if (fam === "num_whole" || (fam === "num_addsub" && unit.grade <= 2)) {
    return svgWrap(680, 210, `${unit.en} visual`, `
      <text x="24" y="32" font-size="16" font-weight="900" fill="#1d4ed8">${esc(badge)} · ${esc(unit.en)}</text>
      <!-- Ten-frame / Place-value blocks on left -->
      <rect x="28" y="52" width="330" height="126" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>
      ${Array.from({ length: 10 }, (_, i) => {
        const cx = 62 + (i % 5) * 60;
        const cy = 86 + Math.floor(i / 5) * 54;
        const filled = i < 9;
        return `<rect x="${cx - 22}" y="${cy - 20}" width="44" height="40" rx="8" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/>
          ${filled ? `<circle cx="${cx}" cy="${cy}" r="13" fill="${i < 5 ? "#2563eb" : "#3b82f6"}"/>` : `<circle cx="${cx}" cy="${cy}" r="12" fill="none" stroke="#f97316" stroke-width="2.5" stroke-dasharray="4 3"/>`}`;
      }).join("")}
      <!-- Number Bond on right -->
      <circle cx="515" cy="68" r="26" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
      <text x="515" y="74" text-anchor="middle" font-size="18" font-weight="900" fill="#15803d">Whole</text>
      <line x1="498" y1="90" x2="458" y2="128" stroke="#475569" stroke-width="2.5"/>
      <line x1="532" y1="90" x2="572" y2="128" stroke="#475569" stroke-width="2.5"/>
      <circle cx="452" cy="148" r="23" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="452" y="154" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">Part 1</text>
      <circle cx="578" cy="148" r="23" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>
      <text x="578" y="154" text-anchor="middle" font-size="15" font-weight="800" fill="#c2410c">Part 2</text>
      <text x="340" y="198" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">${esc(l0.slice(0, 74))}</text>
    `);
  }

  // 2. Directed Numbers / Inequalities Number Line (S1-01, S2-04)
  if (fam === "num_directed" || fam === "alg_ineq") {
    const isIneq = fam === "alg_ineq";
    return svgWrap(680, 200, `${unit.en} number line`, `
      <text x="24" y="32" font-size="16" font-weight="900" fill="#6d28d9">${esc(badge)} · ${esc(unit.en)}</text>
      <line x1="45" y1="112" x2="635" y2="112" stroke="#1e293b" stroke-width="3" marker-end="url(#arrBlue)"/>
      ${[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => {
        const x = 340 + v * 50;
        return `<line x1="${x}" y1="104" x2="${x}" y2="120" stroke="#334155" stroke-width="2"/>
          <text x="${x}" y="142" text-anchor="middle" font-size="15" font-weight="800" fill="${v === 0 ? "#dc2626" : "#1e293b"}">${v > 0 ? `+${v}` : v}</text>`;
      }).join("")}
      ${isIneq
        ? `<line x1="240" y1="78" x2="590" y2="78" stroke="#16a34a" stroke-width="4" marker-end="url(#arrBlue)"/>
           <line x1="240" y1="78" x2="240" y2="112" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="4 3"/>
           <circle cx="240" cy="78" r="7" fill="#ffffff" stroke="#16a34a" stroke-width="3"/>
           <text x="405" y="65" text-anchor="middle" font-size="16" font-weight="900" fill="#15803d">Open circle ○ (&gt; or &lt;) vs Closed ● (≥ or ≤) · Flip sign when ×/÷ negative!</text>`
        : `<path d="M 340 88 Q 240 46 140 88" fill="none" stroke="#dc2626" stroke-width="3" marker-end="url(#arrRed)"/>
           <path d="M 140 94 Q 315 36 490 88" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#arrBlue)"/>
           <text x="340" y="54" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1e3a8a">Minus = 180° Direction Flip: (−) × (−) flips twice back to (+)!</text>`}
      <text x="340" y="182" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">${esc(l0.slice(0, 76))}</text>
    `);
  }

  // 3. Singapore Bar Model & Bar-to-Algebra Bridge (num_mixed, num_muldiv, num_ratio, num_pct, alg_eq)
  if (["num_mixed", "num_muldiv", "num_ratio", "num_pct", "alg_eq", "num_approx"].includes(fam)) {
    const isAlg = fam === "alg_eq";
    return svgWrap(680, 215, `${unit.en} Singapore Bar Model`, `
      <text x="24" y="30" font-size="16" font-weight="900" fill="${isAlg ? "#6d28d9" : "#1d4ed8"}">${esc(badge)} · Singapore Bar-Model Structure</text>
      <text x="92" y="80" text-anchor="end" font-size="16" font-weight="800" fill="#1e293b">${isAlg ? "LHS" : "Bar A"}</text>
      <rect x="104" y="54" width="120" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="164" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">${isAlg ? "x" : "1 unit"}</text>
      <rect x="228" y="54" width="120" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="288" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">${isAlg ? "x" : "1 unit"}</text>
      <rect x="352" y="54" width="120" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <text x="412" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">${isAlg ? "x" : "1 unit"}</text>
      <rect x="478" y="54" width="96" height="40" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="6 3"/>
      <text x="526" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="#c2410c">${isAlg ? "+ b" : "+ Extra"}</text>

      <text x="92" y="138" text-anchor="end" font-size="16" font-weight="800" fill="#15803d">${isAlg ? "RHS" : "Total"}</text>
      <rect x="104" y="112" width="470" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
      <text x="339" y="138" text-anchor="middle" font-size="16.5" font-weight="900" fill="#15803d">${esc((l0 || "Remove extra first → divide equally into unit bars").slice(0, 56))}</text>
      <text x="340" y="190" text-anchor="middle" font-size="15" font-weight="800" fill="#475569">${esc((l1 || unit.teach?.ideaEn || "").slice(0, 78))}</text>
    `);
  }

  // 4. Fractions, Decimals, Primes/Factors, Polynomials & Algebraic Fractions
  if (["num_frac", "num_dec", "num_factors", "alg_poly", "alg_frac"].includes(fam)) {
    const isPoly = fam === "alg_poly" || fam === "alg_frac";
    return svgWrap(680, 210, `${unit.en} area & tile model`, `
      <text x="24" y="30" font-size="16" font-weight="900" fill="${isPoly ? "#6d28d9" : "#1d4ed8"}">${esc(badge)} · Visual Partition &amp; Equivalence</text>
      ${isPoly
        ? `<rect x="56" y="52" width="96" height="96" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
           <text x="104" y="106" text-anchor="middle" font-size="22" font-weight="900" fill="#5b21b6">x²</text>
           <rect x="162" y="52" width="46" height="96" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
           <text x="185" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">bx</text>
           <rect x="216" y="52" width="46" height="96" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
           <text x="239" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">cx</text>
           <rect x="272" y="102" width="46" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
           <text x="295" y="131" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">bc</text>`
        : `<rect x="48" y="58" width="264" height="42" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
           <rect x="48" y="58" width="176" height="42" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
           <line x1="136" y1="58" x2="136" y2="100" stroke="#1d4ed8" stroke-width="2"/>
           <line x1="224" y1="58" x2="224" y2="100" stroke="#334155" stroke-width="2"/>
           <rect x="48" y="114" width="264" height="42" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
           <rect x="48" y="114" width="176" height="42" rx="8" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
           ${[1, 2, 3, 4, 5].map((k) => `<line x1="${48 + k * 44}" y1="114" x2="${48 + k * 44}" y2="156" stroke="#15803d" stroke-width="1.8"/>`).join("")}`}
      <rect x="342" y="54" width="310" height="104" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <text x="497" y="92" text-anchor="middle" font-size="16.5" font-weight="900" fill="#0f172a">${esc((l0 || unit.teach?.exampleEn || "").slice(0, 40))}</text>
      <text x="497" y="132" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1d4ed8">${esc((l1 || "Same whole, finer equal slices!").slice(0, 42))}</text>
      <text x="340" y="190" text-anchor="middle" font-size="14.5" font-weight="700" fill="#475569">${esc((unit.teach?.ideaEn || "").slice(0, 82))}</text>
    `);
  }

  // 5. Coordinate Plane & Linear Graphs / Simultaneous Equations (shp_coord, alg_graph)
  if (fam === "shp_coord" || fam === "alg_graph") {
    return svgWrap(680, 220, `${unit.en} coordinate graph`, `
      <text x="24" y="30" font-size="16" font-weight="900" fill="#0f766e">${esc(badge)} · Cartesian Plane (x, y)</text>
      <line x1="70" y1="130" x2="370" y2="130" stroke="#334155" stroke-width="2.5" marker-end="url(#arrBlue)"/>
      <line x1="220" y1="195" x2="220" y2="48" stroke="#334155" stroke-width="2.5" marker-end="url(#arrBlue)"/>
      <line x1="100" y1="178" x2="335" y2="62" stroke="#2563eb" stroke-width="3"/>
      <line x1="110" y1="66" x2="335" y2="172" stroke="#dc2626" stroke-width="3"/>
      <circle cx="246" cy="106" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>
      <text x="260" y="102" font-size="15.5" font-weight="900" fill="#15803d">P(x, y)</text>
      <rect x="392" y="56" width="262" height="122" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
      <text x="523" y="96" text-anchor="middle" font-size="15.5" font-weight="900" fill="#166534">${esc((l0 || "Horizontal x first, vertical y second").slice(0, 36))}</text>
      <text x="523" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">${esc((l1 || "Intersection satisfies BOTH lines!").slice(0, 36))}</text>
    `);
  }

  // 6. Geometry, Triangles, Parallel Lines, Pythagoras, Trigonometry, Circles & 3D Solids
  if (unit.strand === "Shape & Space" || ["mea_area", "mea_len", "mea_vol"].includes(fam)) {
    const isCircle = fam === "shp_circle" || unit.id === "P6-07" || unit.id === "P6-09" || unit.id === "S2-11";
    const isRightTri = fam === "shp_trig" || unit.id === "S2-10";
    return svgWrap(680, 215, `${unit.en} geometric diagram`, `
      <text x="24" y="30" font-size="16" font-weight="900" fill="#0f766e">${esc(badge)} · Geometric Blueprint</text>
      ${isCircle
        ? `<circle cx="175" cy="118" r="62" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>
           <path d="M175,118 L237,118 A62,62 0 0,0 206,64 Z" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
           <circle cx="175" cy="118" r="4" fill="#dc2626"/>
           <text x="206" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="#dc2626">r</text>
           <text x="160" y="114" font-size="15" font-weight="800" fill="#0f172a">O</text>`
        : isRightTri
          ? `<polygon points="75,172 285,172 285,62" fill="#ecfdf5" stroke="#0f766e" stroke-width="3.5"/>
             <rect x="265" y="152" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="2.5"/>
             <text x="180" y="194" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1e293b">Adjacent / a</text>
             <text x="302" y="122" font-size="15.5" font-weight="800" fill="#0f766e">Opp / b</text>
             <text x="168" y="106" font-size="16" font-weight="900" fill="#6d28d9">Hyp / c</text>`
          : `<polygon points="72,168 252,168 288,72 108,72" fill="#e6f4f2" stroke="#0f766e" stroke-width="3"/>
             <line x1="108" y1="72" x2="108" y2="168" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>
             <rect x="108" y="152" width="16" height="16" fill="none" stroke="#dc2626" stroke-width="2"/>
             <text x="168" y="190" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">Base (底)</text>
             <text x="126" y="124" font-size="15" font-weight="800" fill="#dc2626">⊥ h</text>`}
      <rect x="355" y="54" width="298" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <text x="504" y="96" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">${esc((l0 || unit.teach?.exampleEn || "").slice(0, 38))}</text>
      <text x="504" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="#0f766e">${esc((l1 || "Always align perpendicular height ⊥").slice(0, 40))}</text>
    `);
  }

  // 7. Data Handling, Statistics, Probability, Time, Money & Measures fallback
  return svgWrap(680, 210, `${unit.en} data & measure visual`, `
    <text x="24" y="30" font-size="16" font-weight="900" fill="#0f294a">${esc(badge)} · Key Mathematical Model</text>
    <line x1="62" y1="166" x2="298" y2="166" stroke="#334155" stroke-width="2.5"/>
    <line x1="62" y1="166" x2="62" y2="54" stroke="#334155" stroke-width="2.5"/>
    <text x="52" y="170" text-anchor="end" font-size="14" font-weight="800" fill="#16a34a">0</text>
    <rect x="88" y="106" width="38" height="60" rx="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
    <rect x="148" y="72" width="38" height="94" rx="5" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <rect x="208" y="88" width="38" height="78" rx="5" fill="#86efac" stroke="#15803d" stroke-width="2"/>
    <rect x="332" y="56" width="320" height="114" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <text x="492" y="96" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">${esc((l0 || unit.teach?.exampleEn || "").slice(0, 42))}</text>
    <text x="492" y="136" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">${esc((l1 || unit.teach?.stepsEn?.[0] || "").slice(0, 42))}</text>
  `);
}
