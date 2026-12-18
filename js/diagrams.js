/**
 * Named diagram helpers. Coordinates come from the item params.
 * Palette is print-safe: navy, blue, red, teal, plus hatch patterns.
 * Stroke width stays at least 1px. Text is not colour-dependent.
 */

export const PALETTE = {
  navy: "#0f294a",
  blue: "#1d4ed8",
  red: "#dc2626",
  teal: "#0f766e",
  ink: "#142033",
  paper: "#ffffff",
  line: "#334155",
};

const { navy, blue, red, teal, ink } = PALETTE;

let seq = 0;
function nextId() {
  seq += 1;
  return `g${seq}`;
}

export function fmt(n) {
  const v = Math.round(Number(n) * 100) / 100;
  if (Object.is(v, -0)) return "0";
  return String(v);
}

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function defs(id) {
  const stroke = `stroke-width="1.6" vector-effect="non-scaling-stroke"`;
  return `<defs>
    <style>text{paint-order:stroke fill;stroke:#ffffff;stroke-width:4.5px;stroke-linejoin:round}</style>
    <pattern id="${id}a" patternUnits="userSpaceOnUse" width="8" height="8"><path d="M0 8 L8 0" stroke="${blue}" ${stroke}/></pattern>
    <pattern id="${id}b" patternUnits="userSpaceOnUse" width="8" height="8"><path d="M0 0 L8 8" stroke="${red}" ${stroke}/></pattern>
    <pattern id="${id}c" patternUnits="userSpaceOnUse" width="8" height="8"><path d="M0 4 H8" stroke="${teal}" ${stroke}/></pattern>
    <pattern id="${id}d" patternUnits="userSpaceOnUse" width="7" height="7"><path d="M0 0 H7 M0 0 V7" stroke="${navy}" ${stroke}/></pattern>
    <pattern id="${id}e" patternUnits="userSpaceOnUse" width="8" height="8"><circle cx="2" cy="2" r="1.3" fill="${navy}"/></pattern>
  </defs>`;
}

function wrap(w, h, body, title) {
  const id = nextId();
  const label = title ? `<title>${esc(title)}</title>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" role="img" font-family="Trebuchet MS, Segoe UI, system-ui, Noto Sans CJK TC, Microsoft JhengHei, PingFang TC, Heiti TC, sans-serif" font-size="16" fill="${ink}">${label}${defs(id)}${body.replaceAll("{{H1}}", `url(#${id}a)`).replaceAll("{{H2}}", `url(#${id}b)`).replaceAll("{{H3}}", `url(#${id}c)`).replaceAll("{{H4}}", `url(#${id}d)`).replaceAll("{{H5}}", `url(#${id}e)`)}</svg>`;
}

const ST = `stroke-width="1.75" vector-effect="non-scaling-stroke"`;

export function angDist(a, b) {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}

/** Degrees clockwise from 12. Hour hand uses the required drift formula. */
export function clockAngles(hour, minute) {
  if (!Number.isFinite(hour) || !Number.isFinite(minute) || minute < 0 || minute >= 60) {
    throw new Error("clock params out of range");
  }
  return {
    hour: ((hour % 12) + minute / 60) * 30,
    minute: minute * 6,
  };
}

export function handPoint(cx, cy, length, degreesFrom12) {
  const rad = (degreesFrom12 * Math.PI) / 180;
  return {
    x: cx + length * Math.sin(rad),
    y: cy - length * Math.cos(rad),
  };
}

export function clockGeometry(params) {
  const cx = params.cx ?? 150;
  const cy = params.cy ?? 150;
  const angles = clockAngles(params.hour, params.minute);
  return {
    cx,
    cy,
    angles,
    hourTip: handPoint(cx, cy, params.hourLength ?? 62, angles.hour),
    minuteTip: handPoint(cx, cy, params.minuteLength ?? 96, angles.minute),
  };
}

export function drawClock(params) {
  const g = clockGeometry(params);
  const r = 112;
  let ticks = "";
  for (let i = 0; i < 60; i++) {
    const outer = handPoint(g.cx, g.cy, r - 2, i * 6);
    const inner = handPoint(g.cx, g.cy, r - (i % 5 === 0 ? 14 : 7), i * 6);
    ticks += `<line x1="${fmt(inner.x)}" y1="${fmt(inner.y)}" x2="${fmt(outer.x)}" y2="${fmt(outer.y)}" stroke="${navy}" ${ST}/>`;
  }
  let nums = "";
  for (let n = 1; n <= 12; n++) {
    const p = handPoint(g.cx, g.cy, 84, n * 30);
    nums += `<text x="${fmt(p.x)}" y="${fmt(p.y)}" text-anchor="middle" dominant-baseline="middle" font-size="18" font-weight="700" fill="${ink}">${n}</text>`;
  }
  const name = params.label ? `<text x="${g.cx}" y="${g.cy + r + 28}" text-anchor="middle" font-size="16" font-weight="700" fill="${navy}">${esc(params.label)}</text>` : "";
  const body = `
    <circle cx="${g.cx}" cy="${g.cy}" r="${r}" fill="#fff" stroke="${navy}" ${ST}/>
    ${ticks}${nums}
    <line x1="${g.cx}" y1="${g.cy}" x2="${fmt(g.hourTip.x)}" y2="${fmt(g.hourTip.y)}" stroke="${navy}" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <line x1="${g.cx}" y1="${g.cy}" x2="${fmt(g.minuteTip.x)}" y2="${fmt(g.minuteTip.y)}" stroke="${blue}" stroke-width="3.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <circle cx="${g.cx}" cy="${g.cy}" r="5" fill="${red}" stroke="${navy}" stroke-width="1.25"/>
    ${name}`;
  return wrap(params.width ?? 300, params.height ?? (params.label ? 310 : 280), body, params.title || "Analogue clock. The short thick hand is the hour hand. The long hand is the minute hand.");
}

export function drawDigitalClock(params) {
  const hh = params.hour;
  const mm = String(params.minute).padStart(2, "0");
  const face = `${hh}:${mm}`;
  const body = `
    <rect x="16" y="16" width="168" height="72" rx="8" fill="#fff" stroke="${navy}" ${ST}/>
    <text x="100" y="64" text-anchor="middle" font-size="36" font-weight="700" fill="${ink}" font-family="ui-monospace, monospace">${esc(face)}</text>
    ${params.label ? `<text x="100" y="112" text-anchor="middle" font-size="16" font-weight="700" fill="${navy}">${esc(params.label)}</text>` : ""}`;
  return wrap(200, params.label ? 130 : 104, body, params.title || "Digital clock");
}

export function drawLessonClocks(params) {
  const analog = clockGeometry({ ...params.analog, cx: 150, cy: 150 });
  const g = analog;
  const r = 112;
  let ticks = "";
  for (let i = 0; i < 60; i++) {
    const outer = handPoint(g.cx, g.cy, r - 2, i * 6);
    const inner = handPoint(g.cx, g.cy, r - (i % 5 === 0 ? 14 : 7), i * 6);
    ticks += `<line x1="${fmt(inner.x)}" y1="${fmt(inner.y)}" x2="${fmt(outer.x)}" y2="${fmt(outer.y)}" stroke="${navy}" ${ST}/>`;
  }
  let nums = "";
  for (let n = 1; n <= 12; n++) {
    const p = handPoint(g.cx, g.cy, 84, n * 30);
    nums += `<text x="${fmt(p.x)}" y="${fmt(p.y)}" text-anchor="middle" dominant-baseline="middle" font-size="18" font-weight="700">${n}</text>`;
  }
  const dh = params.digital.hour;
  const dm = String(params.digital.minute).padStart(2, "0");
  const body = `
    <circle cx="${g.cx}" cy="${g.cy}" r="${r}" fill="#fff" stroke="${navy}" ${ST}/>
    ${ticks}${nums}
    <line x1="${g.cx}" y1="${g.cy}" x2="${fmt(g.hourTip.x)}" y2="${fmt(g.hourTip.y)}" stroke="${navy}" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <line x1="${g.cx}" y1="${g.cy}" x2="${fmt(g.minuteTip.x)}" y2="${fmt(g.minuteTip.y)}" stroke="${blue}" stroke-width="3.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    <circle cx="${g.cx}" cy="${g.cy}" r="5" fill="${red}"/>
    <text x="150" y="286" text-anchor="middle" font-weight="700" fill="${navy}">${esc(params.analog.label || "Clock A")}</text>
    <rect x="340" y="90" width="200" height="80" rx="8" fill="#fff" stroke="${navy}" ${ST}/>
    <text x="440" y="142" text-anchor="middle" font-size="40" font-weight="700" font-family="ui-monospace, monospace">${dh}:${dm}</text>
    <text x="440" y="200" text-anchor="middle" font-weight="700" fill="${navy}">${esc(params.digital.label || "Clock B")}</text>
    <rect x="340" y="230" width="250" height="44" fill="#fff" stroke="${red}" stroke-width="1.75" stroke-dasharray="6 4"/>
    <text x="465" y="258" text-anchor="middle" font-size="15">${esc(params.poster || "")}</text>
    <text x="30" y="330" font-size="16">${esc(params.note || "")}</text>`;
  return wrap(620, 360, body, "Two clocks, a poster, and a walking note.");
}

export function rulerGeometry(params) {
  const px = params.px ?? 28;
  const x0 = params.x0 ?? 36;
  const max = params.max ?? 20;
  return {
    px,
    x0,
    max,
    x: (cm) => x0 + cm * px,
  };
}

export function drawRuler(params) {
  const g = rulerGeometry(params);
  const y = 168;
  let ticks = "";
  for (let cm = 0; cm <= g.max; cm++) {
    const x = g.x(cm);
    ticks += `<line x1="${fmt(x)}" y1="${y}" x2="${fmt(x)}" y2="${y + 22}" stroke="${navy}" ${ST}/>`;
    ticks += `<text x="${fmt(x)}" y="${y + 40}" text-anchor="middle" font-size="14">${cm}</text>`;
  }
  let ribbons = "";
  (params.ribbons || []).forEach((rb, i) => {
    const y1 = 36 + i * 36;
    const x1 = g.x(rb.from);
    const x2 = g.x(rb.to);
    const col = rb.scrap ? teal : i === 0 ? blue : red;
    ribbons += `<line x1="${fmt(x1)}" y1="${y1}" x2="${fmt(x2)}" y2="${y1}" stroke="${col}" stroke-width="8" stroke-linecap="butt" vector-effect="non-scaling-stroke"/>`;
    ribbons += `<line x1="${fmt(x1)}" y1="${y1 - 10}" x2="${fmt(x1)}" y2="${y}" stroke="${col}" stroke-dasharray="3 3" ${ST}/>`;
    ribbons += `<line x1="${fmt(x2)}" y1="${y1 - 10}" x2="${fmt(x2)}" y2="${y}" stroke="${col}" stroke-dasharray="3 3" ${ST}/>`;
    const caption = rb.scrap
      ? `${esc(rb.name)} · scrap, not used <tspan class="zh">碎布，唔用</tspan>`
      : esc(rb.name);
    ribbons += `<text x="${fmt((x1 + x2) / 2)}" y="${y1 - 12}" text-anchor="middle" font-size="15" font-weight="700" fill="${navy}">${caption}</text>`;
  });
  let edge = "";
  if (params.edgeCm) {
    const start = params.edgeStart ?? 1;
    const x1 = g.x(start);
    const x2 = g.x(start + params.edgeCm);
    edge = `<line x1="${fmt(x1)}" y1="230" x2="${fmt(x2)}" y2="230" stroke="${navy}" ${ST}/>
      <line x1="${fmt(x1)}" y1="222" x2="${fmt(x1)}" y2="238" stroke="${navy}" ${ST}/>
      <line x1="${fmt(x2)}" y1="222" x2="${fmt(x2)}" y2="238" stroke="${navy}" ${ST}/>
      <text x="${fmt((x1 + x2) / 2)}" y="254" text-anchor="middle" font-size="15">gift-box edge ${params.edgeCm} cm <tspan class="zh">禮物盒邊</tspan></text>`;
  }
  const width = g.x(g.max) + 48;
  return wrap(width, 280, `<rect x="${fmt(g.x0 - 8)}" y="168" width="${fmt(g.max * g.px + 16)}" height="28" fill="#fff" stroke="${navy}" ${ST}/>${ticks}${ribbons}${edge}`, "Centimetre ruler with objects above it.");
}

export function drawCoins(params) {
  const coins = [];
  (params.coins || []).forEach((c) => {
    for (let i = 0; i < c.count; i++) coins.push(c.denom);
  });
  let marks = "";
  coins.forEach((denom, i) => {
    const x = 48 + (i % 6) * 78;
    const y = 70;
    const scallop = denom === 2;
    const label = denom < 1 ? `${denom * 100}¢` : `$${denom % 1 === 0 ? denom : denom.toFixed(2)}`;
    if (scallop) {
      marks += `<polygon points="${scallopPoints(x, y, 30)}" fill="#fff" stroke="${teal}" ${ST}/>`;
    } else {
      marks += `<circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="${navy}" ${ST}/>`;
      marks += `<circle cx="${x}" cy="${y}" r="22" fill="none" stroke="${blue}" stroke-dasharray="2 2" ${ST}/>`;
    }
    marks += `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="16" font-weight="700">${esc(label)}</text>`;
  });
  let board = "";
  (params.board || []).forEach((row, i) => {
    const y = 150 + i * 36;
    board += `<text x="24" y="${y}" font-size="16">${esc(row.item)} $${row.price.toFixed(2)}</text>`;
    if (row.combo) board += `<text x="250" y="${y}" font-size="16" fill="${navy}">${esc(row.combo)}</text>`;
    if (row.decoy != null) {
      board += `<text x="470" y="${y}" font-size="16" fill="${red}" text-decoration="line-through">was $${Number(row.decoy).toFixed(2)} yesterday</text>`;
    }
  });
  return wrap(700, 150 + (params.board || []).length * 36 + 24, marks + board, "Coins and a price board.");
}

function scallopPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const rr = i % 2 === 0 ? r : r * 0.82;
    pts.push(`${fmt(cx + rr * Math.cos(a))},${fmt(cy + rr * Math.sin(a))}`);
  }
  return pts.join(" ");
}

export function fractionGeometry(params) {
  const parts = params.parts;
  const shaded = params.shaded;
  const x = params.x ?? 24;
  const y = params.y ?? 28;
  const w = params.w ?? 480;
  const h = params.h ?? 56;
  const cell = w / parts;
  return { parts, shaded, x, y, w, h, cell };
}

export function drawFractionBar(params) {
  const g = fractionGeometry(params);
  let cells = "";
  for (let i = 0; i < g.parts; i++) {
    const fill = i < g.shaded ? "{{H1}}" : "#fff";
    cells += `<rect x="${fmt(g.x + i * g.cell)}" y="${g.y}" width="${fmt(g.cell)}" height="${g.h}" fill="${fill}" stroke="${navy}" ${ST}/>`;
  }
  const cap = params.caption ? `<text x="${g.x}" y="${g.y + g.h + 28}" font-size="16">${esc(params.caption)}</text>` : "";
  return wrap(g.w + g.x + 24, g.y + g.h + (params.caption ? 48 : 24), cells + cap, params.title || "A bar split into equal parts. Count the hatched parts.");
}

export function drawFractionStrips(params) {
  const w = 480;
  let body = "";
  let y = 20;
  params.strips.forEach((strip) => {
    const cell = w / strip.parts;
    for (let i = 0; i < strip.parts; i++) {
      const fill = i < strip.shaded ? (strip.hatch === 2 ? "{{H2}}" : "{{H1}}") : "#fff";
      body += `<rect x="${24 + i * cell}" y="${y}" width="${fmt(cell)}" height="48" fill="${fill}" stroke="${navy}" ${ST}/>`;
    }
    if (strip.caption) body += `<text x="520" y="${y + 30}" font-size="16">${esc(strip.caption)}</text>`;
    y += 78;
  });
  return wrap(760, y + 8, body, "Equal-length strips divided into equal parts.");
}

export function drawJugs(params) {
  const parts = params.parts;
  const filled = params.filled;
  const x = 40;
  const y = 30;
  const w = 90;
  const h = 240;
  const cell = h / parts;
  const fillH = filled * cell;
  const fillY = y + h - fillH;
  let lines = "";
  for (let i = 1; i < parts; i++) {
    const yy = y + i * cell;
    lines += `<line x1="${x}" y1="${fmt(yy)}" x2="${x + w}" y2="${fmt(yy)}" stroke="${navy}" ${ST}/>`;
  }
  const jug = `
    <rect x="${x}" y="${fillY}" width="${w}" height="${fmt(fillH)}" fill="{{H3}}" stroke="none"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${navy}" ${ST}/>
    ${lines}
    <text x="${x + w / 2}" y="${y + h + 24}" text-anchor="middle" font-size="16">Jug A · 1 L</text>`;
  const strips = drawFractionStrips({
    strips: params.strips || [],
  });
  const inner = strips.replace(/^[\s\S]*?<defs>/, "").replace(/<\/svg>$/, "");
  // Keep jug self-contained rather than nesting svg. Draw companion strips directly.
  let extra = "";
  let sy = 40;
  (params.strips || []).forEach((strip) => {
    const sw = 280;
    const cellW = sw / strip.parts;
    for (let i = 0; i < strip.parts; i++) {
      const fill = i < strip.shaded ? "{{H2}}" : "#fff";
      extra += `<rect x="${180 + i * cellW}" y="${sy}" width="${fmt(cellW)}" height="36" fill="${fill}" stroke="${navy}" ${ST}/>`;
    }
    extra += `<text x="470" y="${sy + 24}" font-size="15">${esc(strip.caption || "")}</text>`;
    sy += 52;
  });
  if (params.cup) {
    extra += `<text x="180" y="${sy + 20}" font-size="16">Cup ${esc(params.cup)}</text>`;
  }
  return wrap(700, 320, jug + extra, "A 1 litre jug divided into equal levels, with companion strips.");
}

export function barGeometry(params) {
  const square = params.square ?? 26;
  return {
    square,
    heights: params.bars.map((b) => {
      if (b.display % params.scale !== 0) throw new Error(`bar display ${b.display} is not a whole number of squares`);
      return (b.display / params.scale) * square;
    }),
  };
}

export function drawBarChart(params) {
  const maxSquares = Math.max(1, ...params.bars.map((b) => b.display / params.scale));
  const square = params.square ?? Math.max(14, Math.min(26, Math.floor(220 / maxSquares)));
  const g = barGeometry({ ...params, square });
  const base = 280;
  const gap = 78;
  let body = "";
  if (params.title) body += `<text x="24" y="22" font-size="15" font-weight="700">${esc(params.title)}</text>`;
  params.bars.forEach((b, i) => {
    const x = 70 + i * gap;
    const squares = b.display / params.scale;
    for (let s = 0; s < squares; s++) {
      const yy = base - (s + 1) * g.square;
      const fill = i % 2 === 0 ? "{{H1}}" : "{{H4}}";
      body += `<rect x="${x}" y="${fmt(yy)}" width="46" height="${fmt(g.square)}" fill="${fill}" stroke="${navy}" ${ST} data-squares="${squares}" data-bar="${esc(b.name)}"/>`;
    }
    body += `<text x="${x + 23}" y="${base + 22}" text-anchor="middle" font-size="14">${esc(b.name)}</text>`;
  });
  body += `<line x1="50" y1="${base}" x2="${70 + params.bars.length * gap}" y2="${base}" stroke="${navy}" ${ST}/>`;
  const keyY = params.title ? 44 : 24;
  body += `<text x="24" y="${keyY}" font-size="16">1 square = ${params.scale} ${esc(params.unit || "")}</text>`;
  if (params.exact) {
    let ty = 24;
    body += `<text x="430" y="${ty}" font-weight="700">Exact counts <tspan class="zh">準確數</tspan></text>`;
    params.bars.forEach((b) => {
      ty += 26;
      body += `<text x="430" y="${ty}" font-size="16">${esc(b.name)}: ${b.exact}</text>`;
    });
  }
  if (params.aside) body += `<text x="24" y="328" font-size="15">${esc(params.aside)}</text>`;
  return wrap(640, params.aside ? 352 : 340, body, "Bar chart made of equal squares, with a scale.");
}

export function drawHorizontalBars(params) {
  const maxSquares = Math.max(1, ...params.bars.map((b) => b.display / params.scale));
  const square = params.square ?? Math.max(16, Math.min(28, Math.floor(360 / maxSquares)));
  const left = 120;
  let body = "";
  if (params.title) body += `<text x="20" y="24" font-size="15" font-weight="700">${esc(params.title)}</text>`;
  body += `<text x="20" y="${params.title ? 48 : 28}" font-size="16">1 square = ${params.scale} ${esc(params.unit || "")}</text>`;
  params.bars.forEach((b, i) => {
    const y = (params.title ? 64 : 44) + i * 48;
    const squares = b.display / params.scale;
    body += `<text x="16" y="${y + 22}" font-size="14">${esc(b.name)}</text>`;
    for (let s = 0; s < squares; s++) {
      const fill = i % 2 === 0 ? "{{H1}}" : "{{H3}}";
      body += `<rect x="${left + s * square}" y="${y}" width="${fmt(square)}" height="30" fill="${fill}" stroke="${navy}" ${ST} data-squares="${squares}" data-bar="${esc(b.name)}"/>`;
    }
  });
  const height = (params.title ? 80 : 60) + params.bars.length * 48;
  if (params.aside) body += `<text x="20" y="${height - 8}" font-size="15">${esc(params.aside)}</text>`;
  return wrap(left + maxSquares * square + 36, height + (params.aside ? 16 : 0), body, "Horizontal bar chart. 1 square uses the printed scale.");
}

export function drawClubDay(params) {
  const chart = drawBarChart({
    scale: params.scale,
    unit: params.unit,
    bars: params.bars,
    exact: true,
    square: 22,
  });
  // drawBarChart is a full svg; rebuild in one canvas so the timetable sits beside it.
  const g = barGeometry({ ...params, square: 22 });
  const base = 250;
  let body = `<text x="20" y="28" font-size="16">1 square = ${params.scale} ${esc(params.unit)}</text>`;
  params.bars.forEach((b, i) => {
    const x = 48 + i * 70;
    const squares = b.display / params.scale;
    for (let s = 0; s < squares; s++) {
      const yy = base - (s + 1) * g.square;
      body += `<rect x="${x}" y="${fmt(yy)}" width="42" height="${g.square}" fill="${i % 2 ? "{{H4}}" : "{{H1}}"}" stroke="${navy}" ${ST}/>`;
    }
    body += `<text x="${x + 21}" y="${base + 20}" text-anchor="middle" font-size="13">${esc(b.name)}</text>`;
  });
  body += `<line x1="36" y1="${base}" x2="340" y2="${base}" stroke="${navy}" ${ST}/>`;
  let ty = 36;
  body += `<text x="360" y="${ty}" font-weight="700">Exact counts <tspan class="zh">準確數</tspan></text>`;
  params.bars.forEach((b) => {
    ty += 28;
    body += `<text x="360" y="${ty}" font-size="16">${esc(b.name)}: ${b.exact}</text>`;
  });
  body += `<text x="20" y="310" font-size="16">${esc(params.timetable || "")}</text>`;
  return wrap(640, 360, body, "Bar chart, exact table, and minibus note.");
}

function pictogramSymbol(shape, x, y, hatch, struck) {
  const pip = struck ? `data-pip="0"` : `data-pip="1"`;
  let body = "";
  if (shape === "square") body = `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="${hatch}" stroke="${navy}" ${ST} ${pip}/>`;
  else if (shape === "triangle") body = `<polygon points="${x},${y - 12} ${x - 11},${y + 8} ${x + 11},${y + 8}" fill="${hatch}" stroke="${navy}" ${ST} ${pip}/>`;
  else body = `<circle cx="${x}" cy="${y}" r="10" fill="${hatch}" stroke="${navy}" ${ST} ${pip}/>`;
  if (struck) body += `<line x1="${x - 12}" y1="${y - 12}" x2="${x + 12}" y2="${y + 12}" stroke="${red}" ${ST}/>`;
  return body;
}

export function drawPictogram(params) {
  const shapes = ["circle", "square", "triangle"];
  const hatches = ["{{H1}}", "{{H2}}", "{{H3}}"];
  let body = `<text x="20" y="28" font-size="16">${esc(params.key || "Each picture stands for 1.")}</text>`;
  if (params.rejectedKey != null) {
    body += `<text x="420" y="28" font-size="16">${esc(params.rejectedKey)}</text>`;
    body += `<line x1="414" y1="22" x2="520" y2="32" stroke="${red}" ${ST}/>`;
  }
  params.rows.forEach((row, r) => {
    const y = 72 + r * 46;
    body += `<text x="20" y="${y}" font-size="16">${esc(row.name)}</text>`;
    for (let i = 0; i < row.count; i++) {
      const x = 150 + i * 28;
      body += pictogramSymbol(shapes[r % 3], x, y - 6, hatches[r % 3], Boolean(row.struck));
    }
    if (row.struck) body += `<text x="${150 + row.count * 28 + 8}" y="${y}" font-size="14">erased</text>`;
  });
  const widest = Math.max(...params.rows.map((r) => r.count));
  return wrap(Math.max(560, 150 + widest * 28 + 90), 88 + params.rows.length * 46, body, "Pictogram. Count the pictures and use the key.");
}

export function piePoint(cx, cy, r, degFrom12) {
  return handPoint(cx, cy, r, degFrom12);
}

export function drawPie(params) {
  const cx = 180;
  const cy = 170;
  const r = 120;
  let angle = 0;
  let body = "";
  const hatches = ["{{H1}}", "{{H2}}", "{{H3}}", "{{H4}}", "{{H5}}"];
  params.sectors.forEach((s, i) => {
    const a0 = angle;
    const a1 = angle + s.angle;
    const p0 = piePoint(cx, cy, r, a0);
    const p1 = piePoint(cx, cy, r, a1);
    const large = s.angle > 180 ? 1 : 0;
    body += `<path d="M ${cx} ${cy} L ${fmt(p0.x)} ${fmt(p0.y)} A ${r} ${r} 0 ${large} 1 ${fmt(p1.x)} ${fmt(p1.y)} Z" fill="${hatches[i % hatches.length]}" stroke="${navy}" ${ST}/>`;
    const mid = piePoint(cx, cy, r * 0.62, a0 + s.angle / 2);
    body += `<text x="${fmt(mid.x)}" y="${fmt(mid.y)}" text-anchor="middle" font-size="14" font-weight="700">${esc(s.label)}</text>`;
    angle = a1;
  });
  body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${navy}" ${ST}/>`;
  if (params.caption) body += `<text x="20" y="28" font-size="16">${esc(params.caption)}</text>`;
  const sum = params.sectors.reduce((s, sector) => s + sector.angle, 0);
  if (Math.abs(sum - 360) > 0.01) throw new Error(`pie angles sum to ${sum}`);
  return wrap(420, 340, body, "Pie chart. Sector labels are printed on the slices.");
}

export function travelLayout(params) {
  const left = 70;
  const right = 560;
  const top = 30;
  const bottom = 280;
  const [h0, m0] = params.x0;
  const [h1, m1] = params.x1;
  const t0 = h0 * 60 + m0;
  const t1 = h1 * 60 + m1;
  const y0 = params.y0;
  const y1 = params.y1;
  const xOf = (label) => {
    const [h, m] = label.split(":").map(Number);
    const t = h * 60 + m;
    return left + ((t - t0) / (t1 - t0)) * (right - left);
  };
  const yOf = (dist) => bottom - ((dist - y0) / (y1 - y0)) * (bottom - top);
  const pts = params.points.map(([label, dist]) => ({ label, dist, x: xOf(label), y: yOf(dist) }));
  return { left, right, top, bottom, xOf, yOf, pts, t0, t1, y0, y1 };
}

export function drawTravelGraph(params) {
  const g = travelLayout(params);
  let grid = "";
  for (let t = g.t0; t <= g.t1; t += params.xStep || 30) {
    const h = Math.floor(t / 60);
    const m = t % 60;
    const label = `${h}:${String(m).padStart(2, "0")}`;
    const x = g.xOf(label);
    grid += `<line x1="${fmt(x)}" y1="${g.top}" x2="${fmt(x)}" y2="${g.bottom}" stroke="${teal}" ${ST}/>`;
    grid += `<text x="${fmt(x)}" y="${g.bottom + 22}" text-anchor="middle" font-size="13">${label}</text>`;
  }
  for (let yv = g.y0; yv <= g.y1; yv += params.yStep || 6) {
    const y = g.yOf(yv);
    grid += `<line x1="${g.left}" y1="${fmt(y)}" x2="${g.right}" y2="${fmt(y)}" stroke="${teal}" ${ST}/>`;
    grid += `<text x="${g.left - 8}" y="${fmt(y + 4)}" text-anchor="end" font-size="13">${yv}</text>`;
  }
  const poly = g.pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(" ");
  let dots = "";
  g.pts.forEach((p) => {
    dots += `<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="5" fill="${red}" stroke="${navy}" stroke-width="1.25"/>`;
  });
  const body = `${grid}
    <polyline points="${poly}" fill="none" stroke="${navy}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
    ${dots}
    <text x="${(g.left + g.right) / 2}" y="${g.bottom + 46}" text-anchor="middle" font-size="15" font-weight="700">time</text>
    <text x="16" y="22" font-size="15" font-weight="700">km</text>`;
  return wrap(620, 340, body, "Distance-time graph. Read the grid intersections.");
}

export function drawBrokenLine(params) {
  return drawTravelGraph({
    x0: params.x0 || [0, 0],
    x1: params.x1 || [params.points.length - 1, 0],
    y0: params.y0 ?? 0,
    y1: params.y1,
    xStep: params.xStep,
    yStep: params.yStep,
    points: params.points,
  });
}

export function lShapeGeometry(params) {
  const { w, h, cutW, cutH } = params;
  const px = params.px ?? 26;
  const ox = 70;
  const oy = 36;
  const X = (cm) => ox + cm * px;
  const Y = (cm) => oy + cm * px;
  const pts = [
    [0, 0],
    [w, 0],
    [w, h - cutH],
    [w - cutW, h - cutH],
    [w - cutW, h],
    [0, h],
  ];
  return { px, ox, oy, X, Y, pts };
}

export function drawLShape(params) {
  const g = lShapeGeometry(params);
  const poly = g.pts.map(([a, b]) => `${fmt(g.X(a))},${fmt(g.Y(b))}`).join(" ");
  const { w, h, cutW, cutH } = params;
  // Right-angle ticks at the outer corners and the cut.
  const tick = 12;
  const corners = [
    [0, 0, 1, 1],
    [w, 0, -1, 1],
    [w, h - cutH, -1, 1],
    [w - cutW, h - cutH, -1, 1],
    [w - cutW, h, -1, -1],
    [0, h, 1, -1],
  ];
  let marks = "";
  corners.forEach(([x, y, sx, sy]) => {
    const px = g.X(x);
    const py = g.Y(y);
    marks += `<path d="M ${fmt(px + sx * tick)} ${fmt(py)} L ${fmt(px + sx * tick)} ${fmt(py + sy * tick)} L ${fmt(px)} ${fmt(py + sy * tick)}" fill="none" stroke="${red}" ${ST}/>`;
  });
  const labels = `
    <text x="${fmt((g.X(0) + g.X(w)) / 2)}" y="${g.Y(0) - 8}" text-anchor="middle">${w} cm</text>
    <text x="${g.X(0) - 8}" y="${fmt((g.Y(0) + g.Y(h)) / 2)}" text-anchor="end">${h} cm</text>
    <text x="${fmt(g.X(w) + 8)}" y="${fmt(g.Y(h - cutH / 2))}">${cutH} cm</text>
    <text x="${fmt(g.X(w - cutW / 2))}" y="${fmt(g.Y(h - cutH) - 6)}" text-anchor="middle">${cutW} cm</text>`;
  return wrap(g.X(w) + 90, g.Y(h) + 40, `<polygon points="${poly}" fill="{{H1}}" stroke="${navy}" ${ST}/>${marks}${labels}`, "L-shaped figure with the given side lengths labelled.");
}

export function triangleGeometry(params) {
  const { rectW, rectH, base, baseStart, slant } = params;
  const dx = Math.sqrt(slant * slant - rectH * rectH);
  if (!Number.isFinite(dx)) throw new Error("slant shorter than the height");
  const vx = baseStart + dx;
  return { vx, dx, baseEnd: baseStart + base };
}

export function drawTriangleInRect(params) {
  const px = params.px ?? 24;
  const ox = 50;
  const oy = 36;
  const X = (cm) => ox + cm * px;
  const Y = (cm) => oy + cm * px;
  const { rectW, rectH, base, baseStart, slant } = params;
  const t = triangleGeometry(params);
  const body = `
    <rect x="${X(0)}" y="${Y(0)}" width="${rectW * px}" height="${rectH * px}" fill="#fff" stroke="${navy}" ${ST}/>
    <polygon points="${fmt(X(baseStart))},${fmt(Y(rectH))} ${fmt(X(t.baseEnd))},${fmt(Y(rectH))} ${fmt(X(t.vx))},${fmt(Y(0))}" fill="{{H2}}" stroke="${red}" ${ST}/>
    <text x="${fmt((X(0) + X(rectW)) / 2)}" y="${Y(rectH) + 28}" text-anchor="middle">${rectW} cm</text>
    <text x="${X(rectW) + 10}" y="${fmt((Y(0) + Y(rectH)) / 2)}">${rectH} cm</text>
    <text x="${fmt((X(baseStart) + X(t.baseEnd)) / 2)}" y="${Y(rectH) - 8}" text-anchor="middle">${base} cm</text>
    <text x="${fmt((X(t.vx) + X(baseStart)) / 2 - 8)}" y="${fmt((Y(0) + Y(rectH)) / 2)}" fill="${red}">${slant} cm</text>`;
  return wrap(X(rectW) + 70, Y(rectH) + 48, body, "Rectangle with a shaded triangle. One side is marked as a slanted length.");
}

export function quarterGeometry(params) {
  const side = params.side;
  const px = params.px ?? 14;
  const r = side * px;
  const ox = 80;
  const oy = 36 + r;
  const A = [ox, oy];
  const B = [ox + r, oy];
  const D = [ox, oy - r];
  const C = [ox + r, oy - r];
  const mid = [ox + r * Math.SQRT1_2, oy - r * Math.SQRT1_2];
  return { side, px, r, A, B, C, D, mid };
}

export function drawQuarterSegment(params) {
  const g = quarterGeometry(params);
  const [ax, ay] = g.A;
  const [bx, by] = g.B;
  const [dx, dy] = g.D;
  const [cx, cy] = g.C;
  const body = `
    <rect x="${ax}" y="${dy}" width="${g.r}" height="${g.r}" fill="#fff" stroke="${navy}" ${ST}/>
    <path d="M ${fmt(bx)} ${fmt(by)} A ${fmt(g.r)} ${fmt(g.r)} 0 0 0 ${fmt(dx)} ${fmt(dy)} Z" fill="{{H2}}" stroke="${red}" ${ST}/>
    <path d="M ${fmt(ax)} ${fmt(ay)} L ${fmt(bx)} ${fmt(by)} A ${fmt(g.r)} ${fmt(g.r)} 0 0 0 ${fmt(dx)} ${fmt(dy)} Z" fill="none" stroke="${blue}" ${ST}/>
    <path d="M ${fmt(ax + 16)} ${fmt(ay)} L ${fmt(ax + 16)} ${fmt(ay - 16)} L ${fmt(ax)} ${fmt(ay - 16)}" fill="none" stroke="${red}" ${ST}/>
    <text x="${fmt((ax + bx) / 2)}" y="${ay + 24}" text-anchor="middle">${g.side} cm</text>
    <text x="${ax - 8}" y="${fmt((ay + dy) / 2)}" text-anchor="end">${g.side} cm</text>
    <text x="${cx + 8}" y="${cy + 8}">square</text>
    <text x="${fmt(g.mid[0])}" y="${fmt(g.mid[1])}" font-size="14">shaded</text>`;
  return wrap(cx + 90, ay + 48, body, "Square and a quarter-circle of the same radius. The hatched region is the shaded segment.");
}

export function jugFillRatio(parts, filled) {
  return filled / parts;
}

export function parkGeometry(params) {
  const cols = params.cols ?? 8;
  const rows = params.rows ?? 8;
  const square = params.square ?? 36;
  const ox = 48;
  const oy = 36;
  const gate = params.gate;
  let c = gate.col;
  let r = gate.row;
  const steps = [{ c, r }];
  params.path.forEach((step) => {
    const dir = { E: [1, 0], W: [-1, 0], N: [0, -1], S: [0, 1] }[step.dir];
    for (let i = 0; i < step.n; i++) {
      c += dir[0];
      r += dir[1];
      steps.push({ c, r });
    }
  });
  const end = steps[steps.length - 1];
  return {
    cols,
    rows,
    square,
    ox,
    oy,
    steps,
    end,
    east: end.c - gate.col,
    north: gate.row - end.r,
  };
}

export function drawParkMap(params) {
  const g = parkGeometry(params);
  let grid = "";
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      grid += `<rect x="${g.ox + c * g.square}" y="${g.oy + r * g.square}" width="${g.square}" height="${g.square}" fill="#fff" stroke="${teal}" ${ST}/>`;
    }
  }
  const cell = (c, r) => [g.ox + (c + 0.5) * g.square, g.oy + (r + 0.5) * g.square];
  let path = "";
  for (let i = 1; i < g.steps.length; i++) {
    const [x1, y1] = cell(g.steps[i - 1].c, g.steps[i - 1].r);
    const [x2, y2] = cell(g.steps[i].c, g.steps[i].r);
    path += `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${blue}" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
  }
  const [gx, gy] = cell(params.gate.col, params.gate.row);
  const [ex, ey] = cell(g.end.c, g.end.r);
  const pond = params.pond;
  const pondX = g.ox + pond.col * g.square;
  const pondY = g.oy + pond.row * g.square;
  const pondW = pond.cols * g.square;
  const pondH = pond.rows * g.square;
  const body = `${grid}${path}
    <circle cx="${fmt(gx)}" cy="${fmt(gy)}" r="8" fill="${navy}"/>
    <text x="${fmt(gx)}" y="${fmt(gy - 14)}" text-anchor="middle" font-size="14" font-weight="700">Gate</text>
    <polygon points="${fmt(ex)},${fmt(ey - 16)} ${fmt(ex - 8)},${fmt(ey)} ${fmt(ex + 8)},${fmt(ey)}" fill="${red}" stroke="${navy}" ${ST}/>
    <rect x="${pondX}" y="${pondY}" width="${pondW}" height="${pondH}" fill="{{H3}}" stroke="${navy}" ${ST}/>
    <text x="${pondX + pondW / 2}" y="${pondY - 6}" text-anchor="middle" font-size="14">${pond.lengthM} m</text>
    <text x="${pondX + pondW + 6}" y="${pondY + pondH / 2}" font-size="14">${pond.widthM} m</text>
    <text x="${pondX + 6}" y="${pondY + 18}" font-size="14">pond</text>
    <polygon points="${g.ox + 8},${g.oy + 8} ${g.ox + 8},${g.oy + 34} ${g.ox + 16},${g.oy + 8}" fill="${navy}"/>
    <text x="${g.ox + 20}" y="${g.oy + 20}" font-size="14" font-weight="700">N</text>
    <text x="20" y="${g.oy + g.rows * g.square + 28}" font-size="15">${esc(params.buns || "")}</text>
    <text x="20" y="${g.oy + g.rows * g.square + 50}" font-size="15">${esc(params.shed || "")}</text>`;
  return wrap(g.ox + g.cols * g.square + 80, g.oy + g.rows * g.square + 70, body, "Park grid with a north arrow, a path, and a pond.");
}

export function drawBalanceScales(params) {
  function pan(x, y, items) {
    let body = `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 36}" stroke="${navy}" ${ST}/>
      <line x1="${x - 70}" y1="${y + 36}" x2="${x + 70}" y2="${y + 36}" stroke="${navy}" ${ST}/>
      <line x1="${x - 54}" y1="${y + 36}" x2="${x - 54}" y2="${y + 78}" stroke="${navy}" ${ST}/>
      <line x1="${x + 54}" y1="${y + 36}" x2="${x + 54}" y2="${y + 78}" stroke="${navy}" ${ST}/>
      <line x1="${x - 70}" y1="${y + 78}" x2="${x - 38}" y2="${y + 78}" stroke="${navy}" ${ST}/>
      <line x1="${x + 38}" y1="${y + 78}" x2="${x + 70}" y2="${y + 78}" stroke="${navy}" ${ST}/>`;
    items.forEach((group, side) => {
      const sx = side === 0 ? x - 54 : x + 54;
      group.forEach((item, i) => {
        const ix = sx - 16 + (i % 3) * 18;
        const iy = y + 70 - Math.floor(i / 3) * 20;
        if (item === "cube") body += `<rect x="${ix}" y="${iy - 16}" width="16" height="16" fill="{{H1}}" stroke="${navy}" ${ST}/>`;
        else if (item === "cylinder") body += `<rect x="${ix}" y="${iy - 18}" width="16" height="18" rx="8" fill="{{H2}}" stroke="${red}" ${ST}/>`;
        else body += `<text x="${sx}" y="${iy}" text-anchor="middle" font-size="14" font-weight="700">${esc(item)}</text>`;
      });
    });
    return body;
  }
  let body = `<text x="20" y="24" font-weight="700">Scale 1</text>${pan(160, 36, params.scale1)}
    <text x="330" y="24" font-weight="700">Scale 2</text>${pan(470, 36, params.scale2)}
    <text x="20" y="230" font-size="16">${esc(params.bench || "")}</text>`;
  return wrap(660, 270, body, "Two pan balances. Cubes are hatched squares. Cylinders are hatched rounded blocks.");
}

export function cuboidRatios(l, w, h) {
  return { front: l / h, depthToFront: w / l };
}

export function drawCuboid(params) {
  const px = 7;
  const dx = 0.5 * px;
  const dy = 0.32 * px;
  const ox = 90;
  const oy = 210;
  const L = params.l * px;
  const H = params.h * px;
  const W = params.w;
  const A = [ox, oy];
  const B = [ox + L, oy];
  const C = [ox + L, oy - H];
  const D = [ox, oy - H];
  const shift = [W * dx, -W * dy];
  const P = (p) => [p[0] + shift[0], p[1] + shift[1]];
  const [A2, B2, C2, D2] = [A, B, C, D].map(P);
  const poly = (pts) => pts.map((p) => p.map(fmt).join(",")).join(" ");
  const cube = params.cube * px;
  const body = `
    <polygon points="${poly([D, C, C2, D2])}" fill="{{H3}}" stroke="${navy}" ${ST}/>
    <polygon points="${poly([C, B, B2, C2])}" fill="{{H1}}" stroke="${navy}" ${ST}/>
    <polygon points="${poly([A, B, C, D])}" fill="#fff" stroke="${navy}" ${ST}/>
    <text x="${fmt((A[0] + B[0]) / 2)}" y="${oy + 22}" text-anchor="middle">${params.l} cm</text>
    <text x="${fmt(B[0] + 8)}" y="${fmt((B[1] + C[1]) / 2)}">${params.h} cm</text>
    <text x="${fmt((B[0] + B2[0]) / 2)}" y="${fmt(B[1] + 18)}">${params.w} cm</text>
    <rect x="460" y="${oy - cube}" width="${cube}" height="${cube}" fill="{{H2}}" stroke="${red}" ${ST}/>
    <text x="${460 + cube / 2}" y="${oy + 22}" text-anchor="middle">${params.cube} cm cube</text>`;
  return wrap(640, 280, body, "Cuboid with labelled edges, and one small cube.");
}

export function drawProtractor(params) {
  const cx = 320;
  const cy = 250;
  const r = 200;
  const small = params.smallAngle;
  let ticks = "";
  for (let deg = 0; deg <= 180; deg += 10) {
    const inner = handPoint(cx, cy, deg % 10 === 0 ? r - 18 : r - 10, 180 - deg);
    // Protractor baseline is to the right as 0 and the semicircle opens upward.
    // Use standard position: 0° at the right, increasing counter-clockwise on the page,
    // which for a protractor sitting on its diameter means 0 at the right-hand arm.
    const rad = ((180 - deg) * Math.PI) / 180;
    const outer = [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
    const inn = [cx + (r - (deg % 30 === 0 ? 22 : 12)) * Math.cos(rad), cy - (r - (deg % 30 === 0 ? 22 : 12)) * Math.sin(rad)];
    ticks += `<line x1="${fmt(inn[0])}" y1="${fmt(inn[1])}" x2="${fmt(outer[0])}" y2="${fmt(outer[1])}" stroke="${navy}" ${ST}/>`;
    if (deg % 10 === 0) {
      const lp = [cx + (r - 36) * Math.cos(rad), cy - (r - 36) * Math.sin(rad)];
      ticks += `<text x="${fmt(lp[0])}" y="${fmt(lp[1])}" text-anchor="middle" dominant-baseline="middle" font-size="12">${deg}</text>`;
    }
  }
  const ray = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + (r - 4) * Math.cos(rad), cy - (r - 4) * Math.sin(rad)];
  };
  // smaller angle is `small`, drawn from the right-hand arm (0°) up to `small`.
  const p1 = ray(small);
  const reflexSweep = 360 - small;
  const body = `
    <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="#fff" stroke="${navy}" ${ST}/>
    <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${navy}" ${ST}/>
    ${ticks}
    <line x1="${cx}" y1="${cy}" x2="${cx + r - 4}" y2="${cy}" stroke="${red}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
    <line x1="${cx}" y1="${cy}" x2="${fmt(p1[0])}" y2="${fmt(p1[1])}" stroke="${red}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
    <path d="M ${cx + 70} ${cy} A 70 70 0 ${reflexSweep > 180 ? 1 : 0} 0 ${fmt(cx + 70 * Math.cos((small * Math.PI) / 180))} ${fmt(cy - 70 * Math.sin((small * Math.PI) / 180))}" fill="none" stroke="${blue}" stroke-width="3" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>
    <text x="${cx - 16}" y="${cy + 28}" font-weight="700">Q</text>
    <text x="${cx + r + 8}" y="${cy + 4}">R</text>
    <text x="${fmt(p1[0] + 6)}" y="${fmt(p1[1])}">P</text>
    <text x="24" y="28" font-size="15">Reflex angle is the long dashed arc.</text>`;
  return wrap(660, 310, body, "A protractor already placed on angle PQR. The dashed arc marks the reflex angle.");
}

export function drawAngleTypes(params) {
  // params.angles: [{deg, name}] drawn without printing the degree.
  let body = "";
  params.angles.forEach((a, i) => {
    const ox = 70 + i * 200;
    const oy = 150;
    const len = 90;
    const rad = (a.deg * Math.PI) / 180;
    const x2 = ox + len * Math.cos(rad);
    const y2 = oy - len * Math.sin(rad);
    body += `<line x1="${ox}" y1="${oy}" x2="${ox + len}" y2="${oy}" stroke="${navy}" ${ST}/>`;
    body += `<line x1="${ox}" y1="${oy}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${blue}" ${ST}/>`;
    if (Math.abs(a.deg - 90) < 0.01) {
      body += `<path d="M ${ox + 16} ${oy} L ${ox + 16} ${oy - 16} L ${ox} ${oy - 16}" fill="none" stroke="${red}" ${ST}/>`;
    } else {
      body += `<path d="M ${ox + 28} ${oy} A 28 28 0 0 0 ${fmt(ox + 28 * Math.cos(rad))} ${fmt(oy - 28 * Math.sin(rad))}" fill="none" stroke="${red}" ${ST}/>`;
    }
    body += `<text x="${ox + 20}" y="${oy + 32}" font-weight="700">${esc(a.name)}</text>`;
  });
  return wrap(70 + params.angles.length * 200, 210, body, "Angles. No degree numbers are printed.");
}

export function drawSymmetryShape(params) {
  const kind = params.shape;
  let body = "";
  if (kind === "rectangle") {
    body = `<rect x="80" y="50" width="240" height="120" fill="#fff" stroke="${navy}" ${ST}/>
      <text x="200" y="200" text-anchor="middle">6 cm by 3 cm</text>`;
  } else if (kind === "square") {
    body = `<rect x="110" y="40" width="160" height="160" fill="#fff" stroke="${navy}" ${ST}/>`;
  } else if (kind === "equilateral") {
    const s = 180;
    const h = (Math.sqrt(3) / 2) * s;
    body = `<polygon points="200,40  ${fmt(200 - s / 2)},${fmt(40 + h)} ${fmt(200 + s / 2)},${fmt(40 + h)}" fill="#fff" stroke="${navy}" ${ST}/>`;
  } else if (kind === "isosceles") {
    body = `<polygon points="200,40 80,200 320,200" fill="#fff" stroke="${navy}" ${ST}/>`;
  } else if (kind === "rhombus") {
    body = `<polygon points="200,30 320,110 200,190 80,110" fill="#fff" stroke="${navy}" ${ST}/>`;
  } else if (kind === "circle") {
    body = `<circle cx="200" cy="120" r="90" fill="#fff" stroke="${navy}" ${ST}/>`;
  } else {
    body = `<polygon points="60,180 300,200 220,50" fill="#fff" stroke="${navy}" ${ST}/>`;
  }
  return wrap(400, 230, body, "A plane figure with no axis drawn.");
}

export function drawNet(params) {
  const s = 48;
  // Latin cross: 6 squares
  const cells = params.cells || [
    [1, 0],
    [1, 1],
    [0, 2],
    [1, 2],
    [2, 2],
    [1, 3],
  ];
  let body = "";
  cells.forEach(([c, r]) => {
    body += `<rect x="${80 + c * s}" y="${20 + r * s}" width="${s}" height="${s}" fill="${(c + r) % 2 ? "{{H1}}" : "#fff"}" stroke="${navy}" ${ST}/>`;
  });
  return wrap(80 + 4 * s, 30 + 5 * s, body, "A net of equal squares.");
}

export function drawCompass(params) {
  const cx = 160;
  const cy = 150;
  const pts = params.eight
    ? [
        ["N", 0],
        ["NE", 45],
        ["E", 90],
        ["SE", 135],
        ["S", 180],
        ["SW", 225],
        ["W", 270],
        ["NW", 315],
      ]
    : [
        ["N", 0],
        ["E", 90],
        ["S", 180],
        ["W", 270],
      ];
  let body = `<circle cx="${cx}" cy="${cy}" r="92" fill="#fff" stroke="${navy}" ${ST}/>`;
  pts.forEach(([name, deg]) => {
    const p = handPoint(cx, cy, 78, deg);
    const active = params.highlight && params.highlight === name;
    body += `<text x="${fmt(p.x)}" y="${fmt(p.y)}" text-anchor="middle" dominant-baseline="middle" font-weight="700" fill="${active ? red : ink}">${name}</text>`;
  });
  body += `<polygon points="${cx},${cy - 28} ${cx - 8},${cy} ${cx + 8},${cy}" fill="${navy}"/>`;
  return wrap(320, 300, body, params.eight ? "Eight-point compass." : "Four-point compass.");
}

export function drawPlaceValue(params) {
  const cols = params.columns;
  const cell = 72;
  let body = "";
  cols.forEach((col, i) => {
    const x = 20 + i * cell;
    body += `<rect x="${x}" y="20" width="${cell}" height="36" fill="{{H4}}" stroke="${navy}" ${ST}/>`;
    body += `<text x="${x + cell / 2}" y="44" text-anchor="middle" font-size="14">${esc(col.name)}</text>`;
    body += `<rect x="${x}" y="56" width="${cell}" height="48" fill="#fff" stroke="${navy}" ${ST}/>`;
    body += `<text x="${x + cell / 2}" y="88" text-anchor="middle" font-size="22" font-weight="700">${esc(col.digit)}</text>`;
  });
  return wrap(20 + cols.length * cell + 16, 130, body, "Place-value grid.");
}

export function drawNumberLine(params) {
  const x0 = 40;
  const px = params.px ?? 36;
  const y = 70;
  let body = `<line x1="${x0}" y1="${y}" x2="${x0 + (params.max - params.min) * px}" y2="${y}" stroke="${navy}" ${ST}/>`;
  for (let n = params.min; n <= params.max; n += params.step || 1) {
    const x = x0 + (n - params.min) * px;
    body += `<line x1="${fmt(x)}" y1="${y - 8}" x2="${fmt(x)}" y2="${y + 8}" stroke="${navy}" ${ST}/>`;
    body += `<text x="${fmt(x)}" y="${y + 28}" text-anchor="middle" font-size="14">${n}</text>`;
  }
  (params.marks || []).forEach((m) => {
    const x = x0 + (m.at - params.min) * px;
    body += `<circle cx="${fmt(x)}" cy="${y}" r="6" fill="${red}"/>`;
    if (m.label) body += `<text x="${fmt(x)}" y="${y - 16}" text-anchor="middle" font-size="14">${esc(m.label)}</text>`;
  });
  return wrap(x0 + (params.max - params.min) * px + 40, 120, body, "Number line.");
}

export function drawSolids(params) {
  // Simple orthographic cues: each solid is labelled with a letter, not the name, when names are the question.
  const items = params.items;
  let body = "";
  items.forEach((item, i) => {
    const x = 30 + i * 150;
    if (item.kind === "cube") {
      body += `<rect x="${x}" y="50" width="70" height="70" fill="{{H1}}" stroke="${navy}" ${ST}/>
        <polygon points="${x + 70},50 ${x + 96},28 ${x + 26},28 ${x},50" fill="{{H4}}" stroke="${navy}" ${ST}/>
        <polygon points="${x + 70},50 ${x + 96},28 ${x + 96},98 ${x + 70},120" fill="#fff" stroke="${navy}" ${ST}/>`;
    } else if (item.kind === "cylinder") {
      body += `<ellipse cx="${x + 40}" cy="48" rx="36" ry="14" fill="#fff" stroke="${navy}" ${ST}/>
        <line x1="${x + 4}" y1="48" x2="${x + 4}" y2="120" stroke="${navy}" ${ST}/>
        <line x1="${x + 76}" y1="48" x2="${x + 76}" y2="120" stroke="${navy}" ${ST}/>
        <ellipse cx="${x + 40}" cy="120" rx="36" ry="14" fill="{{H3}}" stroke="${navy}" ${ST}/>`;
    } else if (item.kind === "cone") {
      body += `<polygon points="${x + 40},36 ${x + 4},120 ${x + 76},120" fill="{{H2}}" stroke="${red}" ${ST}/>
        <ellipse cx="${x + 40}" cy="120" rx="36" ry="12" fill="#fff" stroke="${navy}" ${ST}/>`;
    } else if (item.kind === "sphere") {
      body += `<circle cx="${x + 40}" cy="90" r="40" fill="{{H5}}" stroke="${navy}" ${ST}/>`;
    } else if (item.kind === "prism") {
      body += `<polygon points="${x + 20},40 ${x + 70},40 ${x + 50},78" fill="{{H1}}" stroke="${navy}" ${ST}/>
        <polygon points="${x + 70},40 ${x + 100},58 ${x + 80},96 ${x + 50},78" fill="#fff" stroke="${navy}" ${ST}/>
        <polygon points="${x + 20},40 ${x + 50},58 ${x + 80},96 ${x + 50},78" fill="{{H4}}" stroke="${navy}" ${ST}/>`;
    } else if (item.kind === "pyramid") {
      body += `<polygon points="${x + 45},30 ${x + 10},110 ${x + 80},110" fill="{{H2}}" stroke="${red}" ${ST}/>
        <polygon points="${x + 45},30 ${x + 80},110 ${x + 110},80" fill="#fff" stroke="${navy}" ${ST}/>`;
    }
    body += `<text x="${x + 40}" y="160" text-anchor="middle" font-weight="700">${esc(item.tag)}</text>`;
  });
  return wrap(30 + items.length * 150, 190, body, "Solids marked with letters.");
}

export function drawCompoundBars(params) {
  const scale = params.scale;
  const square = 18;
  const groups = params.groups;
  const series = params.series;
  let body = `<text x="16" y="24" font-size="15">1 square = ${scale} ${esc(params.unit || "")}</text>`;
  groups.forEach((g, gi) => {
    series.forEach((s, si) => {
      const value = g.values[si];
      if (value % scale !== 0) throw new Error("compound bar not on scale");
      const n = value / scale;
      const x = 80 + gi * 110 + si * 28;
      for (let k = 0; k < n; k++) {
        body += `<rect x="${x}" y="${fmt(230 - (k + 1) * square)}" width="24" height="${square}" fill="${si === 0 ? "{{H1}}" : "{{H2}}"}" stroke="${navy}" ${ST}/>`;
      }
    });
    body += `<text x="${80 + gi * 110 + 20}" y="252" font-size="14">${esc(g.name)}</text>`;
  });
  series.forEach((s, si) => {
    body += `<rect x="${16 + si * 120}" y="270" width="18" height="18" fill="${si === 0 ? "{{H1}}" : "{{H2}}"}" stroke="${navy}" ${ST}/>`;
    body += `<text x="${40 + si * 120}" y="284" font-size="14">${esc(s)}</text>`;
  });
  return wrap(80 + groups.length * 110 + 40, 310, body, "Compound bar chart. The key names each series.");
}

export function drawTally(params) {
  const groups = params.groups || 0;
  const pairs = params.pairs || 0;
  const extra = params.extra || 0;
  const total = groups * 5 + pairs * 2 + extra;
  let x = 28;
  const y = 58;
  let body = `<text x="20" y="28" font-size="16" data-tally="${total}">${esc(params.title || "Tally")}</text>`;
  for (let g = 0; g < groups; g++) {
    for (let i = 0; i < 4; i++) {
      const xx = x + i * 10;
      body += `<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y + 46}" stroke="${navy}" ${ST}/>`;
    }
    body += `<line x1="${x - 4}" y1="${y + 42}" x2="${x + 34}" y2="${y + 6}" stroke="${red}" ${ST}/>`;
    body += `<text x="${x + 14}" y="${y + 70}" text-anchor="middle" font-size="18">正</text>`;
    x += 62;
  }
  for (let p = 0; p < pairs; p++) {
    body += `<line x1="${x}" y1="${y + 6}" x2="${x + 28}" y2="${y + 6}" stroke="${navy}" ${ST}/>`;
    body += `<line x1="${x + 14}" y1="${y + 6}" x2="${x + 14}" y2="${y + 46}" stroke="${teal}" ${ST}/>`;
    body += `<text x="${x + 14}" y="${y + 70}" text-anchor="middle" font-size="18">丅</text>`;
    x += 48;
  }
  for (let e = 0; e < extra; e++) {
    body += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 46}" stroke="${teal}" ${ST}/>`;
    x += 16;
  }
  body += `<text x="20" y="${y + 96}" font-size="14">正 = 5, 丅 = 2</text>`;
  return wrap(Math.max(280, x + 24), y + 116, body, "Tally chart. One 正 is five and 丅 is two.");
}

export function drawTable(params) {
  const headers = params.headers || [];
  const rows = params.rows || [];
  const strike = new Set(params.strikeRows || []);
  const cols = Math.max(headers.length, ...rows.map((row) => row.length));
  const cw = params.colWidth || 150;
  const rh = 36;
  const x0 = 16;
  const y0 = params.title ? 48 : 16;
  let body = params.title ? `<text x="16" y="28" font-size="16" font-weight="700">${esc(params.title)}</text>` : "";
  for (let c = 0; c < cols; c++) {
    body += `<rect x="${x0 + c * cw}" y="${y0}" width="${cw}" height="${rh}" fill="{{H4}}" stroke="${navy}" ${ST}/>`;
    body += `<text x="${x0 + c * cw + 10}" y="${y0 + 24}" font-size="15" font-weight="700">${esc(headers[c] || "")}</text>`;
  }
  rows.forEach((row, r) => {
    const y = y0 + (r + 1) * rh;
    for (let c = 0; c < cols; c++) {
      body += `<rect x="${x0 + c * cw}" y="${y}" width="${cw}" height="${rh}" fill="#fff" stroke="${navy}" ${ST}/>`;
      body += `<text x="${x0 + c * cw + 10}" y="${y + 24}" font-size="16">${esc(row[c] ?? "")}</text>`;
    }
    if (strike.has(r)) {
      body += `<line x1="${x0 + 6}" y1="${y + rh / 2}" x2="${x0 + cols * cw - 6}" y2="${y + rh / 2}" stroke="${red}" ${ST}/>`;
    }
  });
  return wrap(x0 * 2 + cols * cw, y0 + (rows.length + 1) * rh + 20, body, params.title || "Table");
}

export function drawValueLine(params) {
  const labels = params.labels;
  const values = params.values;
  if (!labels || labels.length !== values.length || labels.length < 2) throw new Error("broken line needs matching labels");
  const yMin = params.yMin ?? 0;
  const yMax = params.yMax;
  const yStep = params.yStep;
  if (!(yMax > yMin) || !(yStep > 0)) throw new Error("broken line scale");
  values.forEach((value) => {
    if (value < yMin - 1e-9 || value > yMax + 1e-9) throw new Error(`line value ${value} is off the axis`);
  });
  const left = 72;
  const right = left + Math.max(labels.length - 1, 1) * 100;
  const top = 40;
  const bottom = 250;
  const xOf = (i) => left + (i / (labels.length - 1)) * (right - left);
  const yOf = (v) => bottom - ((v - yMin) / (yMax - yMin)) * (bottom - top);
  let body = params.title ? `<text x="${(left + right) / 2}" y="22" text-anchor="middle" font-size="15">${esc(params.title)}</text>` : "";
  body += `<text x="12" y="34" font-size="14">${esc(params.yUnit || "")}</text>`;
  const steps = Math.round((yMax - yMin) / yStep);
  for (let i = 0; i <= steps; i++) {
    const yv = Math.round((yMin + i * yStep) * 1000) / 1000;
    const y = yOf(yv);
    body += `<line x1="${left}" y1="${fmt(y)}" x2="${right}" y2="${fmt(y)}" stroke="${teal}" ${ST}/>`;
    body += `<text x="${left - 8}" y="${fmt(y + 4)}" text-anchor="end" font-size="13">${fmt(yv)}</text>`;
  }
  labels.forEach((label, i) => {
    const x = xOf(i);
    body += `<line x1="${fmt(x)}" y1="${top}" x2="${fmt(x)}" y2="${bottom}" stroke="${teal}" ${ST}/>`;
    body += `<text x="${fmt(x)}" y="${bottom + 22}" text-anchor="middle" font-size="13">${esc(label)}</text>`;
  });
  const poly = values.map((value, i) => `${fmt(xOf(i))},${fmt(yOf(value))}`).join(" ");
  body += `<polyline points="${poly}" fill="none" stroke="${navy}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`;
  values.forEach((value, i) => {
    body += `<circle cx="${fmt(xOf(i))}" cy="${fmt(yOf(value))}" r="5" fill="${red}" stroke="${navy}" stroke-width="1.25" data-line-value="${value}"/>`;
    if (params.notes && params.notes[i]) {
      body += `<text x="${fmt(xOf(i))}" y="${fmt(yOf(value) - 12)}" text-anchor="middle" font-size="12">${esc(params.notes[i])}</text>`;
    }
  });
  return wrap(right + 36, bottom + 44, body, params.title || "Broken line graph");
}

export function drawAxisBars(params) {
  const yMin = params.yMin;
  const yMax = params.yMax;
  const bars = params.bars;
  if (!(yMax > yMin)) throw new Error("axis bar scale");
  bars.forEach((bar) => {
    if (bar.value < yMin || bar.value > yMax) throw new Error(`axis bar ${bar.value} is off the scale`);
  });
  const left = 78;
  const base = 260;
  const plotH = 200;
  const yOf = (v) => base - ((v - yMin) / (yMax - yMin)) * plotH;
  let body = `<text x="16" y="24" font-size="15">${esc(params.title || "")}</text>`;
  if (yMin > 0) {
    body += `<text x="16" y="46" font-size="14">Scale starts at ${fmt(yMin)}, not at 0.</text>`;
    body += `<polyline points="${left - 8},${base - 6} ${left + 6},${base - 14} ${left - 8},${base - 22} ${left + 6},${base - 30}" fill="none" stroke="${red}" ${ST}/>`;
  }
  const ticks = [...new Set([yMin, yMax, ...bars.map((bar) => bar.value)])].sort((a, b) => a - b);
  ticks.forEach((tick) => {
    const y = yOf(tick);
    body += `<line x1="${left}" y1="${fmt(y)}" x2="${left + bars.length * 90 + 20}" y2="${fmt(y)}" stroke="${teal}" ${ST}/>`;
    body += `<text x="${left - 8}" y="${fmt(y + 4)}" text-anchor="end" font-size="13">${fmt(tick)}</text>`;
  });
  body += `<line x1="${left}" y1="${fmt(yOf(yMax))}" x2="${left}" y2="${base}" stroke="${navy}" ${ST}/>`;
  bars.forEach((bar, i) => {
    const x = left + 28 + i * 90;
    const y = yOf(bar.value);
    const h = base - y;
    body += `<rect x="${x}" y="${fmt(y)}" width="48" height="${fmt(Math.max(h, 0))}" fill="${i % 2 ? "{{H2}}" : "{{H1}}"}" stroke="${navy}" ${ST} data-axis-value="${bar.value}"/>`;
    body += `<text x="${x + 24}" y="${base + 22}" text-anchor="middle" font-size="14">${esc(bar.name)}</text>`;
  });
  body += `<text x="16" y="${base + 48}" font-size="14">${esc(params.unit || "")}</text>`;
  return wrap(left + bars.length * 90 + 60, base + 70, body, "Bar chart with a numbered axis.");
}

export function drawScaledPictures(params) {
  const amount = params.amount;
  let body = `<text x="20" y="28" font-size="16">Each ordinary picture stands for ${esc(amount)} ${esc(params.unit || "pupils")}.</text>`;
  body += `<rect x="40" y="120" width="48" height="48" fill="{{H1}}" stroke="${navy}" ${ST}/>`;
  body += `<text x="64" y="190" text-anchor="middle" font-size="14">first</text>`;
  body += `<rect x="220" y="72" width="96" height="96" fill="{{H2}}" stroke="${navy}" ${ST}/>`;
  body += `<text x="268" y="190" text-anchor="middle" font-size="14">twice as tall and twice as wide</text>`;
  return wrap(520, 220, body, "Two pictures. The second is twice as tall and twice as wide.");
}

export function drawCounters(params) {
  const cols = params.cols ?? 5;
  const total = params.total;
  const crossed = params.crossed ?? 0;
  const counted = total - crossed;
  let body = "";
  for (let i = 0; i < total; i++) {
    const x = 28 + (i % cols) * 36;
    const y = 36 + Math.floor(i / cols) * 36;
    const off = i >= counted;
    body += `<circle cx="${x}" cy="${y}" r="12" fill="${off ? "#fff" : "{{H1}}"}" stroke="${navy}" ${ST}/>`;
    if (off) body += `<line x1="${x - 10}" y1="${y - 10}" x2="${x + 10}" y2="${y + 10}" stroke="${red}" ${ST}/>`;
  }
  const rows = Math.ceil(total / cols);
  return wrap(28 + cols * 36, 36 + rows * 36 + 16, body, "Counters. A red cross means do not count that counter.");
}

export const DIAGRAM_HELPERS = {
  drawClock,
  drawDigitalClock,
  drawLessonClocks,
  drawRuler,
  drawCoins,
  drawFractionBar,
  drawFractionStrips,
  drawJugs,
  drawBarChart,
  drawClubDay,
  drawPictogram,
  drawPie,
  drawTravelGraph,
  drawBrokenLine,
  drawLShape,
  drawTriangleInRect,
  drawQuarterSegment,
  drawParkMap,
  drawBalanceScales,
  drawCuboid,
  drawProtractor,
  drawAngleTypes,
  drawSymmetryShape,
  drawNet,
  drawCompass,
  drawPlaceValue,
  drawNumberLine,
  drawSolids,
  drawCompoundBars,
  drawHorizontalBars,
  drawTally,
  drawTable,
  drawValueLine,
  drawAxisBars,
  drawScaledPictures,
  drawCounters,
};

export function diagramSelfTest() {
  const errors = [];
  const check = (name, cond, msg) => {
    if (!cond) errors.push(`${name}: ${msg}`);
  };

  const a = clockAngles(3, 45);
  check("clock", Math.abs(a.hour - 112.5) < 1e-9, `3:45 hour ${a.hour}`);
  check("clock", Math.abs(a.minute - 270) < 1e-9, "3:45 minute");
  check("clock", angDist(a.hour, 120) < angDist(a.hour, 90), "3:45 closer to 4 than to 3");
  const b = clockAngles(9, 35);
  check("clock", Math.abs(b.hour - ((9 + 35 / 60) * 30)) < 1e-9, "9:35 formula");
  check("clock", angDist(b.hour, 300) < angDist(b.hour, 270), "9:35 closer to 10 than to 9");
  const svgClock = drawClock({ hour: 3, minute: 45 });
  const tip = clockGeometry({ hour: 3, minute: 45 }).hourTip;
  check("clock-svg", svgClock.includes(fmt(tip.x)) && svgClock.includes(fmt(tip.y)), "hour tip not in SVG");
  check("clock-svg", !svgClock.includes("3:45"), "analogue clock leaks 3:45");

  const lesson = drawLessonClocks({
    analog: { hour: 3, minute: 45, label: "Clock A" },
    digital: { hour: 4, minute: 20, label: "Clock B" },
    poster: "Library closes at 5:00 p.m.",
    note: "It takes 10 minutes to walk to the bus stop.",
  });
  check("lesson", lesson.includes("4:20") && lesson.includes("5:00") && !lesson.includes("3:45"), "lesson clock text");

  const travel = travelLayout({
    x0: [10, 0],
    x1: [13, 0],
    y0: 0,
    y1: 60,
    points: [["10:00", 0], ["11:00", 18], ["11:30", 18], ["13:00", 54]],
  });
  const p11 = travel.pts[1];
  const expectX = travel.left + (60 / 180) * (travel.right - travel.left);
  const expectY = travel.bottom - (18 / 60) * (travel.bottom - travel.top);
  check("travel", Math.abs(p11.x - expectX) < 1e-6 && Math.abs(p11.y - expectY) < 1e-6, "11:00, 18 km intersection");
  check("travel", Math.abs(travel.pts[1].y - travel.pts[2].y) < 1e-6, "rest is horizontal");
  const travelSvg = drawTravelGraph({
    x0: [10, 0],
    x1: [13, 0],
    y0: 0,
    y1: 60,
    xStep: 30,
    yStep: 6,
    points: [["10:00", 0], ["11:00", 18], ["11:30", 18], ["13:00", 54]],
  });
  check("travel-svg", travelSvg.includes(fmt(p11.x)) && travelSvg.includes(fmt(p11.y)), "travel point missing");

  const peri = [10, 8, 10 - 4, 3, 4, 8 - 3].reduce((s, n) => s + n, 0);
  check("L", peri === 36 && peri === 2 * (10 + 8), "perimeter push-out");
  const lsvg = drawLShape({ w: 10, h: 8, cutW: 4, cutH: 3 });
  const lg = lShapeGeometry({ w: 10, h: 8, cutW: 4, cutH: 3 });
  check("L-svg", lsvg.includes(`${fmt(lg.X(10))},${fmt(lg.Y(0))}`), "L vertex");
  check("L-svg", !lsvg.includes(">6 cm<") && !lsvg.includes(">5 cm<") && !lsvg.includes("36 cm"), "L leaks inferred sides");

  const fg = fractionGeometry({ parts: 8, shaded: 3, w: 480 });
  check("fraction", Math.abs((fg.shaded * fg.cell) / fg.w - 3 / 8) < 1e-9, "3/8 width");
  const eq1 = fractionGeometry({ parts: 8, shaded: 2, w: 480 });
  const eq2 = fractionGeometry({ parts: 4, shaded: 1, w: 480 });
  check("equiv", Math.abs(eq1.shaded * eq1.cell - eq2.shaded * eq2.cell) < 1e-6, "2/8 and 1/4 same width");

  const bars = barGeometry({
    scale: 10,
    bars: [
      { name: "Heron", exact: 86, display: 90 },
      { name: "Banyan", exact: 54, display: 50 },
      { name: "Cedar", exact: 70, display: 70 },
      { name: "Maple", exact: 95, display: 100 },
    ],
    square: 22,
  });
  check("bars", bars.heights[0] === 9 * 22 && bars.heights[3] === 10 * 22, "rounded bar heights");

  const tri = triangleGeometry({ rectW: 16, rectH: 10, base: 9, baseStart: 2, slant: 12 });
  const dist = Math.hypot(tri.vx - 2, 10);
  check("triangle", Math.abs(dist - 12) < 1e-9, `slant ${dist}`);
  check("triangle", tri.vx > 2 && tri.vx < 11, "foot inside the base");

  const q = quarterGeometry({ side: 14, px: 14 });
  check("quarter", Math.abs(Math.hypot(q.mid[0] - q.A[0], q.mid[1] - q.A[1]) - q.r) < 1e-6, "arc midpoint radius");
  const qsvg = drawQuarterSegment({ side: 14 });
  check("quarter-svg", qsvg.includes(fmt(q.r)) && !qsvg.includes("112") && !qsvg.includes("56 cm") && !qsvg.includes("154"), "quarter labels");

  check("jug", Math.abs(jugFillRatio(8, 3) - 3 / 8) < 1e-12, "jug fill");

  const park = parkGeometry({
    gate: { col: 1, row: 6 },
    path: [
      { dir: "E", n: 3 },
      { dir: "N", n: 2 },
      { dir: "W", n: 1 },
    ],
    pond: { col: 4, row: 1, cols: 3, rows: 2, lengthM: 12, widthM: 7 },
  });
  check("park", park.east === 2 && park.north === 2, `end ${park.east},${park.north}`);

  const ruler = rulerGeometry({ max: 22, px: 28 });
  check("ruler", Math.abs(ruler.x(16) - ruler.x(4) - 12 * 28) < 1e-9, "ribbon A span");

  const pieSvg = drawPie({
    sectors: [
      { label: "90°", angle: 90 },
      { label: "rest", angle: 270 },
    ],
  });
  const three = piePoint(180, 170, 120, 90);
  check("pie", pieSvg.includes(fmt(three.x)) && pieSvg.includes(fmt(three.y)), "90° sector ends at 3 o'clock");

  const pic = drawPictogram({
    key: "Each picture stands for 1.",
    rows: [
      { name: "Red", count: 4 },
      { name: "Blue", count: 2 },
    ],
  });
  check("picto", pic.split('data-pip="1"').length - 1 === 6, "one-to-one pictures");

  const tally = drawTally({ groups: 2, pairs: 1, extra: 1 });
  check("tally", tally.includes('data-tally="13"') && tally.includes("正"), "tally total");
  const table = drawTable({
    title: "Marks",
    headers: ["Paper", "Mark"],
    rows: [["1", "4"], ["2", "8"], ["Cancelled", "20"]],
    strikeRows: [2],
  });
  check("table", table.includes("Cancelled") && table.includes("20") && table.includes("<line"), "table cells");
  const line = drawValueLine({
    title: "Distance",
    yUnit: "km",
    labels: ["A", "B", "C"],
    values: [4, 4, 10],
    yMin: 0,
    yMax: 10,
    yStep: 2,
  });
  check("line", line.includes('data-line-value="4"') && line.includes('data-line-value="10"'), "line points");
  const axis = drawAxisBars({
    title: "Counts",
    yMin: 40,
    yMax: 60,
    unit: "people",
    bars: [{ name: "Low", value: 48 }, { name: "High", value: 56 }],
  });
  check("axis", axis.includes('data-axis-value="48"') && axis.includes("not at 0"), "broken scale");
  const wide = drawHorizontalBars({
    scale: 2,
    unit: "books",
    bars: [{ name: "Red", exact: 8, display: 8 }],
  });
  check("horizontal", wide.includes('data-squares="4"'), "horizontal squares");

  return errors;
}
