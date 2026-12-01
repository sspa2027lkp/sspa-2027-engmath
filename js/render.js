/** Question faces. Official answers are omitted until the attempt is in. */

import { DIAGRAM_HELPERS } from "./diagrams.js";
import { esc } from "./diagrams.js";
import { teachHtml } from "./terms.js";

export function diagramHtml(item) {
  if (!item.diagramId) return "";
  const helper = DIAGRAM_HELPERS[item.diagramId];
  if (!helper) return `<p class="gap">Diagram ${esc(item.diagramId)} is missing.</p>`;
  return `<div class="figure">${helper(item.params || {})}</div>`;
}

export function faceHtml(item, opts) {
  const revealed = Boolean(opts.revealed);
  const key = opts.key || item.id;
  const attempt = opts.attempt;
  const tierLabel = item.source === "spec-illustrative"
    ? "Illustrative example"
    : item.tier === 1 ? "Core fluency" : item.tier === 2 ? "Applied challenge" : "Further practice";
  let html = `<article class="q" data-key="${esc(key)}">`;
  html += `<p class="kicker">${esc(tierLabel)} · ${esc(item.cpa || "")}</p>`;
  html += `<div class="stem"><p class="en">${esc(item.q)}</p><p class="zh">${esc(item.q_zh)}</p></div>`;
  html += diagramHtml(item);
  if (!revealed) {
    html += `<form class="attempt" data-key="${esc(key)}">
      <label>Your answer <span class="zh">你的答案</span>
        <textarea name="answer" rows="2" required placeholder="Write the answer. Include the unit when the question has one."></textarea>
      </label>
      <div class="row">
        <button type="submit">Submit</button>
        <label class="file">Photo of working
          <input type="file" accept="image/*" data-photo="${esc(key)}"/>
        </label>
      </div>
      <p class="hint">Submit your own answer first. If the question names a unit, include it. <span class="zh">題目有單位就要寫埋單位。</span> The official answer, the working and the answer statement appear together after you submit.</p>
    </form>`;
  } else {
    const mark = attempt && attempt.submitted
      ? `<p class="mark ${attempt.ok ? "ok" : "no"}">${attempt.ok ? "Marked correct." : "Not the same as the official answer."} You wrote: ${esc(attempt.studentAnswer)}</p>`
      : `<p class="mark teacher">Shown with teacher tools.</p>`;
    html += mark;
    html += `<div class="official">
      <h4>Official answer <span class="zh">官方答案</span></h4>
      <p class="en">${teachHtml(item.answer)}</p>
      <p class="zh">${teachHtml(item.answer_zh)}</p>
      ${item.statement ? `<h4>Answer statement <span class="zh">答句</span></h4>
      <p class="en">${teachHtml(item.statement)}</p>
      <p class="zh">${teachHtml(item.statement_zh || "")}</p>` : ""}
      <h4>Interview <span class="zh">講解</span></h4>
      <p class="en">${teachHtml(item.interview)}</p>
      <p class="zh">${teachHtml(item.interview_zh)}</p>
      <h4>Working <span class="zh">算式</span></h4>
      <ol>${(item.solution || []).map((step, i) => `<li><span class="en">${teachHtml(step)}</span><span class="zh">${teachHtml((item.solution_zh || [])[i] || "")}</span></li>`).join("")}</ol>
    </div>`;
  }
  html += `</article>`;
  return html;
}

export function partFaceHtml(problem, part, opts) {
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
