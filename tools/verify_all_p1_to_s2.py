#!/usr/bin/env python3
"""
End-to-End Deterministic Verifier for Chiikawa Marshall Cavendish & EMI Mathematics (P.1–S.2).
Runs JavaScriptCore (`jsc -m`) across all 105 units, 2,378 practice items, 16 Elite problems,
twin-question generator, Word export blocks, plus filesystem check on all 36 GIFs, 144 PNG frames,
58 Chiikawa sprites, and strict repo isolation / privacy rules.
"""

import re
import subprocess
import sys
import tempfile
from pathlib import Path

SITE = Path("/Users/aaron/Documents/antigravity/lesson manager/Math-Tutoring/MC-EngMath-P1-to-S2/site")
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"

JS_AUDIT = f"""
import {{ UNITS }} from "{SITE}/js/units.js";
import {{ PRACTICE, itemsForUnit }} from "{SITE}/js/bank.js";
import {{ ELITE_PROBLEMS }} from "{SITE}/js/elite.js";
import {{ DIAGRAM_HELPERS }} from "{SITE}/js/diagrams.js";
import {{ renderConceptDiagram }} from "{SITE}/js/diagrams-concept.js";
import {{ GIF_CATALOG, gifForUnit }} from "{SITE}/js/gif-catalog.js";
import {{ mark }} from "{SITE}/js/mark.js";
import {{ buildVerifiedTwinQuestion, richMathHtml }} from "{SITE}/js/math-format.js";
import {{ renderBarStudioHtml }} from "{SITE}/js/bar-studio.js";
import {{ unitExportBlocks, ANSWER_LINE }} from "{SITE}/js/export-unit.js";
import {{ teachHtml, lookupDictionaryTerm }} from "{SITE}/js/terms.js";

function assert(cond, msg) {{
  if (!cond) {{
    print("FAIL: " + msg);
    throw new Error(msg);
  }}
}}

// 1. 105 Units across 8 grades
assert(UNITS.length === 105, `Expected 105 units, got ${{UNITS.length}}`);
const byGrade = {{}};
let gifUnitCount = 0;
const mascotsUsed = new Set();

for (const u of UNITS) {{
  byGrade[u.grade] = (byGrade[u.grade] || 0) + 1;
  assert(u.deep && u.deep.inFocusEn && u.deep.inFocusZh, `Missing inFocus on ${{u.id}}`);
  assert(u.deep.bridgeEn && u.deep.bridgeZh, `Missing bridge on ${{u.id}}`);
  assert(Array.isArray(u.deep.workedLines) && u.deep.workedLines.length >= 1, `Missing workedLines on ${{u.id}}`);
  assert(u.deep.trapRadar && u.deep.trapRadar.wrongEn && u.deep.trapRadar.rightEn, `Missing trapRadar on ${{u.id}}`);
  const svg = renderConceptDiagram(u);
  assert(svg && svg.startsWith("<svg"), `Missing concept SVG on ${{u.id}}`);
  const studio = renderBarStudioHtml(u);
  assert(studio.includes("<svg"), `Bar studio failed on ${{u.id}}`);
  const qList = itemsForUnit(u.id);
  assert(qList.length >= 15, `Unit ${{u.id}} has only ${{qList.length}} items`);
  if (gifForUnit(u)) gifUnitCount++;
  if (u.mascot && u.mascot.sprite) mascotsUsed.add(u.mascot.sprite);
}}

assert(gifUnitCount === 36, `Expected 36 GIF-linked units, got ${{gifUnitCount}}`);
assert(Object.keys(GIF_CATALOG).length === 36, `Expected 36 GIF_CATALOG entries`);

// 2. All 2,378 Practice items mark official answers true
assert(PRACTICE.length === 2378, `Expected 2378 practice items, got ${{PRACTICE.length}}`);
let markedOk = 0;
for (const item of PRACTICE) {{
  const res = mark(item.expect, item.answer);
  assert(res && res.ok, `Practice item ${{item.id}} failed self-mark: answer=${{item.answer}}`);
  assert(item.q && item.q_zh, `Missing bilingual stem on ${{item.id}}`);
  assert(Array.isArray(item.solution) && item.solution.length >= 1, `Missing solution on ${{item.id}}`);
  if (item.diagramId) {{
    assert(typeof DIAGRAM_HELPERS[item.diagramId] === "function", `Missing diagram helper ${{item.diagramId}} on ${{item.id}}`);
    const dSvg = DIAGRAM_HELPERS[item.diagramId](item.params || {{}});
    assert(dSvg.includes("<svg"), `Broken SVG helper ${{item.diagramId}}`);
  }}
  markedOk++;
}}

// 3. All 16 Elite multi-part problems mark official answers true
assert(ELITE_PROBLEMS.length === 16, `Expected 16 Elite problems, got ${{ELITE_PROBLEMS.length}}`);
let elitePartsOk = 0;
for (const prob of ELITE_PROBLEMS) {{
  assert(typeof DIAGRAM_HELPERS[prob.diagramId] === "function", `Missing Elite diagram helper ${{prob.diagramId}} on ${{prob.id}}`);
  const eSvg = DIAGRAM_HELPERS[prob.diagramId](prob.params || {{}});
  assert(eSvg.includes("<svg"), `Broken Elite SVG on ${{prob.id}}`);
  for (const part of prob.parts) {{
    const r = mark(part.expect, part.answer);
    assert(r && r.ok, `Elite ${{prob.id}}#${{part.id}} failed self-mark: ${{part.answer}}`);
    elitePartsOk++;
  }}
}}

// 4. Twin generator self-marks true across sample items from every grade
for (const g of [1, 2, 3, 4, 5, 6, 7, 8]) {{
  const sample = PRACTICE.find((it) => it.grade === g);
  for (const seed of [1, 2, 3]) {{
    const twin = buildVerifiedTwinQuestion(sample, seed);
    assert(mark(twin.expect, twin.answer).ok, `Twin failed for grade ${{g}} seed ${{seed}}: ${{twin.answer}}`);
  }}
}}

// 5. Stacked fractions, term lookup, and Word (.docx) student worksheet answer-free check
assert(richMathHtml(teachHtml("Add 3/4 and (x + 1)/2")).includes("mfrac"), "Stacked fraction formatter failed");
assert(Boolean(lookupDictionaryTerm("Pythagoras")), "Dictionary lookup failed for Pythagoras");
for (const uid of ["P4-05", "S1-04", "S2-10"]) {{
  const u = UNITS.find((x) => x.id === uid);
  const qs = itemsForUnit(uid);
  const blocks = unitExportBlocks(u, qs, {{ bilingual: true, mode: "student", conceptSvgGetter: renderConceptDiagram }});
  const wsIdx = blocks.findIndex((b) => b.marker === "worksheet");
  assert(wsIdx > 0, `Missing worksheet page break for ${{uid}}`);
  const wsBlocks = blocks.slice(wsIdx);
  const ansLines = wsBlocks.filter((b) => b.text === ANSWER_LINE).length;
  assert(ansLines === qs.length, `Expected ${{qs.length}} equal-length answer lines on ${{uid}}, got ${{ansLines}}`);
  assert(!wsBlocks.some((b) => String(b.text || "").startsWith("Official answer:")), `Official answer leaked onto student worksheet for ${{uid}}!`);
}}

print(JSON.stringify({{
  units: UNITS.length,
  byGrade,
  gifUnits: gifUnitCount,
  practice: markedOk,
  eliteProblems: ELITE_PROBLEMS.length,
  eliteParts: elitePartsOk,
  mascots: [...mascotsUsed],
}}));
"""


def main():
    with tempfile.NamedTemporaryFile("w", suffix=".mjs", dir=SITE / "tools", delete=False) as tf:
        tf.write(JS_AUDIT)
        tmp_path = Path(tf.name)
    try:
        proc = subprocess.run([JSC, "-m", str(tmp_path)], capture_output=True, text=True)
        if proc.returncode != 0:
            print("JSC ERROR:\n", proc.stdout, proc.stderr)
            sys.exit(1)
        print("JSC PASS:", proc.stdout.strip())
    finally:
        tmp_path.unlink(missing_ok=True)

    # Filesystem checks: 36 GIFs, 144 frame PNGs, all mascot sprites referenced
    gifs = list((SITE / "assets/gifs").glob("*.gif"))
    frames = list((SITE / "assets/gifs/frames").glob("*.png"))
    assert len(gifs) == 36, f"Expected 36 GIF files, found {len(gifs)}"
    assert len(frames) == 144, f"Expected 144 frame PNGs, found {len(frames)}"
    for gf in gifs:
        assert gf.stat().st_size > 8000, f"GIF suspiciously small: {gf}"

    # Check every sprite path referenced in JS/CSS exists on disk
    all_code = ""
    for p in list((SITE / "js").glob("*.js")) + [SITE / "css/site.css", SITE / "index.html"]:
        txt = p.read_text(encoding="utf-8")
        all_code += "\n" + txt
        # Check quoted sprite/frame PNG refs
        for m in re.finditer(r'["\'](?:assets/(?:chiikawa|gifs/frames)/)?([A-Za-z0-9_-]+\.png)["\']', txt):
            sp = m.group(1)
            if sp.endswith(("_f1.png", "_f2.png", "_f3.png", "_f4.png")):
                assert (SITE / "assets/gifs/frames" / sp).exists(), f"Missing frame PNG {sp} in {p.name}"
            else:
                assert (SITE / "assets/chiikawa" / sp).exists(), f"Missing Chiikawa sprite {sp} referenced in {p.name}"

    # Hard Privacy, Isolation & Safety Audit (AGENTS.md Rule 2, 4, 9)
    assert "sspa-2027-34" not in all_code, "ISOLATION VIOLATION: found sspa-2027-34!"
    assert "mrcheunghcy" not in all_code.lower(), "ISOLATION VIOLATION: found MrcheungHCY!"
    assert not re.search(r"AIza[0-9A-Za-z_-]{20,}", all_code), "SECRET VIOLATION: hardcoded AIza key found!"

    # Verify all localStorage/sessionStorage keys start with engmath_
    for m in re.finditer(r'(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\(\s*["\']([^"\']+)["\']', all_code):
        k = m.group(1)
        assert k.startswith("engmath_"), f"Storage key {k} must start with engmath_!"

    # Verify zero banned 6D student names or rabbit/offal themes
    banned_words = [r"\bVito\b", r"\bJarrod\b", r"\bRoney\b", r"\bFaylie\b", r"\bAurora\b", r"\brabbits?\b", r"\boffal\b"]
    for bw in banned_words:
        hit = re.search(bw, all_code, re.IGNORECASE)
        assert not hit, f"Banned word/name {bw} found: {hit.group(0)}"

    print("ALL FILESYSTEM, ASSET, PRIVACY & ISOLATION GATES PASSED 100%!")


if __name__ == "__main__":
    main()
