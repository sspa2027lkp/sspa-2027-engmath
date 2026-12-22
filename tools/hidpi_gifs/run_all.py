#!/usr/bin/env python3
"""
Entry point: Re-renders all 36 Marshall Cavendish P.1–S.2 Math GIFs + 144 Step PNGs
at 1920x1040 (Lanczos-downsampled from 2880x1560) with FASTOCTREE + Dither.NONE,
zero cartoon sidebar, and saves visual QA contact sheets for Primary and Secondary.
"""

import json
import os
import re
import sys
from pathlib import Path
from PIL import Image, ImageDraw

TOOLS_DIR = Path(__file__).resolve().parent.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

from hidpi_gifs.core import (
    CATALOG_JS, FRAME_DIR, GIF_DIR, INK, OUT_H, OUT_W, SITE_DIR, base_canvas, txt
)
from hidpi_gifs.scenes_p1_p4 import SCENES_P1_P4
from hidpi_gifs.scenes_p5_p6 import SCENES_P5_P6
from hidpi_gifs.scenes_s1_s2 import SCENES_S1_S2

SHEET_PRIMARY = "/Users/aaron/.gemini/antigravity/brain/195d0614-fac4-4328-83de-546c5f5462ff/math_hidpi_p1_p6.png"
SHEET_SECONDARY = "/Users/aaron/.gemini/antigravity/brain/195d0614-fac4-4328-83de-546c5f5462ff/math_hidpi_s1_s2.png"


def load_catalog():
    raw = Path(CATALOG_JS).read_text(encoding="utf-8")
    m = re.search(r"export const GIF_CATALOG = (\{.*?\});\s*export const UNIT_DEFAULT_GIF", raw, re.S)
    if not m:
        raise RuntimeError("Could not parse GIF_CATALOG from gif-catalog.js")
    return json.loads(m.group(1))


def build_contact_sheet(thumbs, out_path, title):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    tw, th = 768, 416
    pad, head_h, label_h = 20, 68, 36
    cols, rows = 3, 6
    sw = pad + cols * (tw + pad)
    sh = head_h + pad + rows * (th + label_h + pad)
    sheet = Image.new("RGB", (sw, sh), (241, 245, 249))
    sd = ImageDraw.Draw(sheet)
    txt(sd, sw / 2, 36, title, size=34, bold=True, fill=INK)
    for idx, (gid, im) in enumerate(thumbs):
        c, r = idx % cols, idx // cols
        ox = pad + c * (tw + pad)
        oy = head_h + pad + r * (th + label_h + pad)
        tile = im.resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(tile, (ox, oy))
        sd.rectangle((ox, oy, ox + tw, oy + th), outline=(148, 163, 184), width=2)
        txt(sd, ox + 8, oy + th + 18, f"{idx+1:02d}. {gid}", size=22, bold=True, fill=INK, anchor="lm")
    sheet.save(out_path, format="PNG", optimize=True)
    print(f"Saved QA contact sheet: {out_path} ({sheet.size[0]}x{sheet.size[1]})")


def main():
    os.makedirs(GIF_DIR, exist_ok=True)
    os.makedirs(FRAME_DIR, exist_ok=True)
    catalog = load_catalog()
    all_scenes = {}
    all_scenes.update(SCENES_P1_P4)
    all_scenes.update(SCENES_P5_P6)
    all_scenes.update(SCENES_S1_S2)

    assert len(catalog) == 36, f"Expected 36 catalog items, got {len(catalog)}"
    missing = [k for k in catalog if k not in all_scenes]
    assert not missing, f"Missing scene renderers: {missing}"

    p_thumbs, s_thumbs = [], []

    for idx, (gid, meta) in enumerate(catalog.items()):
        fn, accent, soft = all_scenes[gid]
        q_frames = []
        durations = [1450, 1450, 1450, 2000]

        for s in range(4):
            im_hi, d = base_canvas(meta, s, accent=accent, soft=soft)
            fn(d, s)
            im_out = im_hi.resize((OUT_W, OUT_H), Image.Resampling.LANCZOS)

            frame_rel = meta["frames"][s]["img"]
            frame_abs = os.path.join(SITE_DIR, frame_rel)
            im_out.save(frame_abs, format="PNG", optimize=True)

            # FASTOCTREE + Dither.NONE -> zero background/vector/text GIF speckles!
            q_im = im_out.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
            q_frames.append(q_im)

            if s == 3:
                if gid.startswith("GIF-P"):
                    p_thumbs.append((gid, im_out))
                else:
                    s_thumbs.append((gid, im_out))

        gif_abs = os.path.join(SITE_DIR, meta["gif"])
        q_frames[0].save(
            gif_abs,
            format="GIF",
            save_all=True,
            append_images=q_frames[1:],
            duration=durations,
            loop=0,
            optimize=False,
        )
        kb = os.path.getsize(gif_abs) // 1024
        print(f"[{idx+1:02d}/36] {gid}.gif -> {OUT_W}x{OUT_H} ({kb} KB) + 4 step PNGs")

    build_contact_sheet(p_thumbs, SHEET_PRIMARY, "MC EngMath Ultra-HiDPI (1920x1040) Primary P.1–P.6 Verification Sheet")
    build_contact_sheet(s_thumbs, SHEET_SECONDARY, "MC EngMath Ultra-HiDPI (1920x1040) Secondary S.1–S.2 Verification Sheet")
    print("ALL 36 ULTRA-HIDPI (1920x1040) GIFS + 144 STEP PNGS GENERATED SUCCESSFULLY!")


if __name__ == "__main__":
    main()
