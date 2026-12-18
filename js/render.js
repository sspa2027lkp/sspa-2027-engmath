/** Question faces with 2-stage Chiikawa non-spoiler coaching, stacked math, TTS read-aloud, and Twin Practice. */

import { DIAGRAM_HELPERS, esc } from "./diagrams.js";
import { teachHtml } from "./terms.js";
import { richMathHtml } from "./math-format.js";

export function diagramHtml(item) {
  if (!item.diagramId) return "";
  const helper = DIAGRAM_HELPERS[item.diagramId];
  if (!helper) return `<p class="gap">Diagram ${esc(item.diagramId)} is missing.</p>`;
  return `<div class="figure">${helper(item.params || {})}</div>`;
}

export function faceHtml(item, opts = {}) {
  const revealed = Boolean(opts.revealed);
  const key = opts.key || item.id;
  const attempt = opts.attempt || null;
  const tierLabel = item.source === "spec-illustrative"
    ? "Guided Example"
    : item.tier === 1 ? "Core Fluency" : item.tier === 2 ? "Applied Problem" : "Challenge";

  // 2-Stage Non-Spoiler Retry State:
  // If student submitted 1 wrong try (`tries === 1 && !ok && !gaveUp`) and teacher `revealAll` is off,
  // `revealed` passed by app.js is FALSE so the form stays open with a targeted non-spoiler hint!
  const inRetryHint = !revealed && attempt && !attempt.ok && Number(attempt.tries || 0) === 1 && !attempt.gaveUp;

  let html = `<article class="q ${attempt?.ok ? "q-ok" : inRetryHint ? "q-retry" : ""}" data-key="${esc(key)}">`;
  html += `<div class="q-top-bar">
    <p class="kicker">${esc(item.id || key)} · ${esc(tierLabel)}${item.cpa ? ` · ${esc(item.cpa)}` : ""}</p>
    <button type="button" class="tts-btn no-print" data-speak-q="${esc(item.q)}" title="Listen to question in English">🔊 Read</button>
  </div>`;
  const cleanStem = (s) => richMathHtml(esc(String(s || "").replace(/([0-9a-zA-Z)])\s*\*\s*([0-9a-zA-Z(])/g, "$1 × $2")));
  html += `<div class="stem"><p class="en math-rich">${cleanStem(item.q)}</p><p class="zh math-rich">${cleanStem(item.q_zh || "")}</p></div>`;
  html += diagramHtml(item);

  if (!revealed) {
    if (inRetryHint && attempt.hint) {
      html += `<div class="retry-coach-box">
        <img src="assets/chiikawa/math_momonga_detective.png" alt="Coach" class="retry-avatar"/>
        <div>
          <p class="retry-title">1st Try Check — Give it one more shot! <span class="zh">第一次檢查提示——再試一次先開答案！</span></p>
          <p class="en">${esc(attempt.hint.en)}</p>
          <p class="zh">${esc(attempt.hint.zh)}</p>
        </div>
      </div>`;
    }
    const prefill = inRetryHint ? esc(attempt.studentAnswer || "") : "";
    html += `<form class="attempt" data-key="${esc(key)}">
      <label>Your answer <span class="zh">你的答案</span>
        <textarea name="answer" rows="2" required placeholder="Write the answer. Include the unit when the question has one.">${prefill}</textarea>
      </label>
      <div class="row">
        <button type="submit" class="btn-submit">${inRetryHint ? "Submit 2nd Try" : "Submit"}</button>
        ${inRetryHint ? `<button type="button" class="ghost" data-give-up="${esc(key)}">Show Guided Solution</button>` : ""}
        <label class="file">📸 Photo of working
          <input type="file" accept="image/*" data-photo="${esc(key)}"/>
        </label>
      </div>
      <p class="hint">Submit your own answer first. If the question names a unit, include it. <span class="zh">題目有單位就要寫埋單位。</span> The official answer, the working and the answer statement appear together after you submit.</p>
    </form>`;
  } else {
    const okSprite = "assets/chiikawa/usagi_happy.png";
    const polishSprite = "assets/chiikawa/shisa_wave.png";
    const mark = attempt && attempt.submitted
      ? `<div class="mark-banner ${attempt.ok ? "ok" : "no"}">
          <img src="${attempt.ok ? okSprite : polishSprite}" alt="" class="mark-avatar"/>
          <div>
            <p class="mark ${attempt.ok ? "ok" : "no"}">${attempt.ok ? "Marked correct! 答啱喇！" : "Not the same as the official answer — review the steps below!"} You wrote: <strong>${esc(attempt.studentAnswer)}</strong></p>
          </div>
          <div class="mark-actions no-print">
            <button type="button" class="ghost btn-sm" data-retry-fresh="${esc(key)}">↺ Retry</button>
            <button type="button" class="btn-twin btn-sm" data-twin="${esc(key)}">🔄 Try Twin Question</button>
          </div>
        </div>`
      : `<p class="mark teacher">Shown with teacher tools.</p>`;
    html += mark;
    html += `<div class="official">
      <h4>Official answer <span class="zh">官方答案</span></h4>
      <p class="en math-rich">${richMathHtml(teachHtml(item.answer))}</p>
      <p class="zh math-rich">${richMathHtml(teachHtml(item.answer_zh || ""))}</p>
      ${item.statement ? `<h4>Answer statement <span class="zh">答句</span></h4>
      <p class="en math-rich">${richMathHtml(teachHtml(item.statement))}</p>
      <p class="zh math-rich">${richMathHtml(teachHtml(item.statement_zh || ""))}</p>` : ""}
      <h4>Interview <span class="zh">概念講解</span></h4>
      <p class="en math-rich">${richMathHtml(teachHtml(item.interview || ""))}</p>
      <p class="zh math-rich">${richMathHtml(teachHtml(item.interview_zh || ""))}</p>
      <h4>Working <span class="zh">逐步算式</span></h4>
      <ol>${(item.solution || []).map((step, i) => `<li><span class="en math-rich">${richMathHtml(teachHtml(step))}</span><span class="zh math-rich"> ${richMathHtml(teachHtml((item.solution_zh || [])[i] || ""))}</span></li>`).join("")}</ol>
    </div>`;
    html += `<div class="twin-host" id="twin-${esc(key)}"></div>`;
  }
  html += `</article>`;
  return html;
}

export function partFaceHtml(problem, part, opts = {}) {
  if (opts.lockedByPrev) {
    return `<article class="q q-locked" data-key="${esc(`${problem.id}#${part.id}`)}">
      <p class="kicker">Part (${esc(part.id)}) · Locked Step</p>
      <p class="meta">Submit Part (${esc(opts.prevPartId)}) above first to unlock Part (${esc(part.id)})!<span class="zh"> 請先完成並提交上一部分（${esc(opts.prevPartId)}），即可解鎖呢一步！</span></p>
    </article>`;
  }
  return faceHtml({
    ...part,
    id: `${problem.id}#${part.id}`,
    q: `(${part.id}) ${part.q}`,
    q_zh: `（${part.id}）${part.q_zh}`,
    cpa: Array.isArray(problem.cpa) ? problem.cpa.join(", ") : problem.cpa,
    tier: 3,
    source: "elite",
    diagramId: null,
  }, { ...opts, key: `${problem.id}#${part.id}` });
}
