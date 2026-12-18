#!/usr/bin/env python3
"""
Deterministic 2x-Supersampled Progressive Math GIF + 4-Frame Stepper Generator
Generates all 36 Marshall Cavendish / HK EMI Concept Animations (P.1 – S.2):
  - 36 looping animated GIFs in `site/assets/gifs/<GIF_ID>.gif`
  - 144 crisp keyframe PNGs in `site/assets/gifs/frames/<GIF_ID>_f1..f4.png`
  - `site/js/gif-catalog.js` exporting `GIF_CATALOG` for interactive 4-step web scrubbing & DOCX export
  - Visual QA contact sheets in `/tmp/gif_contact_primary.png` & `/tmp/gif_contact_secondary.png`
"""

import json
import math
import os
from PIL import Image, ImageDraw, ImageFont

SITE_DIR = "/Users/aaron/Documents/antigravity/lesson manager/Math-Tutoring/MC-EngMath-P1-to-S2/site"
GIF_DIR = os.path.join(SITE_DIR, "assets", "gifs")
FRAME_DIR = os.path.join(GIF_DIR, "frames")
CHII_DIR = os.path.join(SITE_DIR, "assets", "chiikawa")
CATALOG_JS = os.path.join(SITE_DIR, "js", "gif-catalog.js")

os.makedirs(FRAME_DIR, exist_ok=True)

# Render at 1140x600 and Lanczos-downsample to 760x400 for razor-crisp anti-aliased vector shapes & CJK text
W, H = 1140, 600
OUT_W, OUT_H = 760, 400

FONT_PATH = "/Library/Fonts/Arial Unicode.ttf"
if not os.path.exists(FONT_PATH):
    FONT_PATH = "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"
if not os.path.exists(FONT_PATH):
    FONT_PATH = "/System/Library/Fonts/STHeiti Medium.ttc"

FONT_BOLD_LATIN = "/System/Library/Fonts/Supplemental/Trebuchet MS Bold.ttf"
if not os.path.exists(FONT_BOLD_LATIN):
    FONT_BOLD_LATIN = FONT_PATH

_FONT_CACHE = {}
def fnt(size, latin_bold=False, sample_text=""):
    # Use Trebuchet MS Bold ONLY for pure ASCII/Latin-1 text so math arrows/checkmarks/CJK never render as tofu boxes!
    use_bold = latin_bold and all(ord(c) < 256 for c in str(sample_text))
    key = (size, use_bold)
    if key not in _FONT_CACHE:
        p = FONT_PATH
        _FONT_CACHE[key] = ImageFont.truetype(p, size)
    return _FONT_CACHE[key]

_SPRITE_CACHE = {}
def load_sprite(name, target_h=126):
    key = (name, target_h)
    if key not in _SPRITE_CACHE:
        p = os.path.join(CHII_DIR, name)
        if not os.path.exists(p):
            p = os.path.join(CHII_DIR, "usagi_happy.png")
        im = Image.open(p).convert("RGBA")
        ratio = target_h / max(1, im.height)
        nw = max(1, int(round(im.width * ratio)))
        _SPRITE_CACHE[key] = im.resize((nw, target_h), Image.Resampling.LANCZOS)
    return _SPRITE_CACHE[key]

# Palette
CREAM = (255, 253, 246)
DOT = (237, 229, 210)
INK = (24, 38, 60)
MUTED = (92, 108, 132)
BLUE = (37, 99, 235)
BLUE_SOFT = (219, 234, 254)
TEAL = (13, 148, 136)
TEAL_SOFT = (204, 251, 241)
ORANGE = (234, 88, 12)
ORANGE_SOFT = (255, 237, 213)
PURPLE = (124, 58, 237)
PURPLE_SOFT = (243, 232, 255)
GREEN = (22, 163, 74)
GREEN_SOFT = (220, 252, 231)
RED = (220, 38, 38)
RED_SOFT = (254, 226, 226)
GOLD = (217, 119, 6)
GOLD_SOFT = (254, 243, 199)
WHITE = (255, 255, 255)
SLATE_LINE = (148, 163, 184)

def arrow(d, x1, y1, x2, y2, color=BLUE, width=6, head=18):
    d.line((x1, y1, x2, y2), fill=color, width=width)
    ang = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - head * math.cos(ang - 0.5), y2 - head * math.sin(ang - 0.5))
    p2 = (x2 - head * math.cos(ang + 0.5), y2 - head * math.sin(ang + 0.5))
    d.polygon([(x2, y2), p1, p2], fill=color)

def badge(d, x, y, w, h, text, bg=BLUE_SOFT, fg=BLUE, border=BLUE, size=25):
    d.rounded_rectangle((x, y, x + w, y + h), radius=16, fill=bg, outline=border, width=3)
    d.text((x + w / 2, y + h / 2), text, font=fnt(size), fill=fg, anchor="mm")

def base_canvas(spec, step_idx, phase_t=0.0):
    """Draw warm Chiikawa classroom frame, step pills, mascot coach, and bilingual bottom caption."""
    im = Image.new("RGBA", (W, H), CREAM + (255,))
    d = ImageDraw.Draw(im)

    # Subtle dotted notebook texture
    for gy in range(28, H - 20, 36):
        for gx in range(28, W - 20, 36):
            d.ellipse((gx - 2, gy - 2, gx + 2, gy + 2), fill=DOT)

    accent = spec["accent"]
    soft = spec["soft"]
    d.rounded_rectangle((12, 12, W - 12, H - 12), radius=28, outline=accent, width=5)

    # Top header bar (strictly non-overlapping with progress dots at x >= 972!)
    d.rounded_rectangle((26, 24, W - 26, 90), radius=18, fill=soft, outline=accent, width=2)
    d.rounded_rectangle((36, 34, 232, 80), radius=12, fill=accent)
    d.text((134, 57), f"{spec['gradeTag']} · {step_idx + 1}/4", font=fnt(19), fill=WHITE, anchor="mm")
    full_title = f"{spec['titleEn']}  |  {spec['titleZh']}"
    t_size = 23
    while t_size > 15 and d.textlength(full_title, font=fnt(t_size)) > 716:
        t_size -= 1
    d.text((246, 57), full_title, font=fnt(t_size), fill=INK, anchor="lm")

    # 4 progress dots on top-right
    for k in range(4):
        cx = W - 156 + k * 34
        cy = 57
        fill_c = accent if k == step_idx else (WHITE if k > step_idx else GREEN)
        d.ellipse((cx - 12, cy - 12, cx + 12, cy + 12), fill=fill_c, outline=accent, width=3)
        d.text((cx, cy), str(k + 1), font=fnt(16), fill=WHITE if k <= step_idx else accent, anchor="mm")

    # Stage box (x: 28..936, y: 104..468) + Chiikawa mascot zone on right (x: 946..1114)
    d.rounded_rectangle((28, 104, 938, 468), radius=22, fill=WHITE, outline=(226, 232, 240), width=3)

    # Chiikawa costumed companion with gentle bounce
    bob = int(round(6 * math.sin(phase_t * math.pi * 2 + step_idx * 1.3)))
    sp = load_sprite(spec["sprite"], target_h=152)
    sx = 1028 - sp.width // 2
    sy = 252 + bob
    d.ellipse((975, 405, 1085, 427), fill=(226, 232, 240, 180))
    im.paste(sp, (sx, sy), sp)

    # Mascot role pill above mascot
    d.rounded_rectangle((948, 112, 1112, 228), radius=16, fill=GOLD_SOFT, outline=GOLD, width=2)
    tip_lines = spec["mascotTips"][step_idx].split("\n")
    ty = 142 if len(tip_lines) == 3 else 154
    for ln in tip_lines:
        d.text((1030, ty), ln, font=fnt(19), fill=INK, anchor="mm")
        ty += 26
    d.text((1030, 446), spec["mascotLabel"], font=fnt(18), fill=MUTED, anchor="mm")

    # Bottom bilingual explanation bar
    d.rounded_rectangle((26, 480, W - 26, H - 24), radius=18, fill=soft, outline=accent, width=2)
    cap_en, cap_zh = spec["captions"][step_idx]
    d.text((48, 507), f"Step {step_idx + 1}: {cap_en}", font=fnt(23), fill=INK, anchor="lm")
    d.text((48, 545), f"第 {step_idx + 1} 步：{cap_zh}", font=fnt(23), fill=accent, anchor="lm")
    return im, d


# ==============================================================================
# 36 Bespoke Mathematical Visual Renderers (s in 0..3, p in 0.0..1.0 within step)
# Stage coordinate box: x in [48..918], y in [120..452], center = (483, 286)
# ==============================================================================

def draw_p1_make10(d, s, p):
    # Ten-frame on left (5x2 slots), 6 red counters on right
    ox, oy, cell = 88, 175, 72
    for r in range(2):
        for c in range(5):
            x0, y0 = ox + c * cell, oy + r * cell
            d.rounded_rectangle((x0, y0, x0 + cell - 6, y0 + cell - 6), radius=10, fill=(248, 250, 252), outline=BLUE, width=3)
            idx = r * 5 + c
            if idx < 9:
                d.ellipse((x0 + 11, y0 + 11, x0 + cell - 17, y0 + cell - 17), fill=BLUE)
            elif idx == 9 and s >= 2:
                d.ellipse((x0 + 11, y0 + 11, x0 + cell - 17, y0 + cell - 17), fill=RED, outline=GOLD, width=4)
    d.text((ox + 175, oy - 26), "Ten-Frame (十格陣): 9", font=fnt(24), fill=BLUE, anchor="mm")

    # Outside 6 counters / Number Bond
    rx, ry = 560, 195
    if s == 0:
        for i in range(6):
            cx = rx + (i % 3) * 62
            cy = ry + (i // 3) * 66
            d.ellipse((cx, cy, cx + 46, cy + 46), fill=RED)
        badge(d, 260, 365, 390, 68, "9  +  6  =  ?", GOLD_SOFT, INK, GOLD, 32)
    elif s == 1:
        badge(d, 560, 145, 110, 56, "6", RED_SOFT, RED, RED, 30)
        d.line((595, 201, 535, 255), fill=INK, width=4)
        d.line((635, 201, 695, 255), fill=INK, width=4)
        badge(d, 485, 255, 96, 56, "1", GOLD_SOFT, RED, GOLD, 30)
        badge(d, 648, 255, 96, 56, "5", RED_SOFT, RED, RED, 30)
        badge(d, 190, 365, 560, 68, "9 needs 1 more to make 10! (拆 6 = 1 + 5)", BLUE_SOFT, BLUE, BLUE, 25)
    elif s == 2:
        arrow(d, 515, 268, ox + 4 * cell + 35, oy + cell + 32, GOLD, 6)
        d.text((485, 195), "+1 hops in!", font=fnt(24), fill=GOLD, anchor="mm")
        for i in range(5):
            cx = 595 + (i % 5) * 56
            d.ellipse((cx, 255, cx + 44, 299), fill=RED)
        badge(d, 200, 365, 530, 68, "(9 + 1) + 5  =  10 + 5", GREEN_SOFT, GREEN, GREEN, 29)
    else:
        d.rounded_rectangle((ox - 8, oy - 8, ox + 5 * cell + 2, oy + 2 * cell + 2), radius=16, outline=GREEN, width=5)
        d.text((ox + 175, oy + 168), "1 full Ten = 10", font=fnt(24), fill=GREEN, anchor="mm")
        for i in range(5):
            cx = 560 + i * 58
            d.ellipse((cx, 225, cx + 46, 271), fill=RED)
        d.text((695, 302), "+ 5 Ones", font=fnt(24), fill=RED, anchor="mm")
        badge(d, 230, 365, 480, 72, "10 + 5 = 15  ✓", GREEN_SOFT, GREEN, GREEN, 34)

def draw_p1_ruler(d, s, p):
    rx, ry, step = 76, 285, 44  # 0..18 cm -> 792 px
    d.rounded_rectangle((rx - 14, ry, rx + 18 * step + 14, ry + 78), radius=10, fill=(254, 249, 195), outline=GOLD, width=3)
    for cm in range(19):
        x = rx + cm * step
        d.line((x, ry, x, ry + (28 if cm % 5 == 0 else 18)), fill=INK, width=3 if cm % 5 == 0 else 2)
        d.text((x, ry + 48), str(cm), font=fnt(20), fill=INK, anchor="mm")
    d.text((rx + 18 * step + 2, ry + 66), "cm", font=fnt(18), fill=MUTED, anchor="rm")

    shift = 4 * step if s == 1 else 0
    bx0, bx1 = rx + 4 * step - shift, rx + 16 * step - shift
    if s == 1:
        # Ghost original at 4..16
        d.rounded_rectangle((rx + 4 * step, ry - 64, rx + 16 * step, ry - 26), radius=10, outline=SLATE_LINE, width=3)
        arrow(d, rx + 10 * step, ry - 82, rx + 6 * step, ry - 82, TEAL, 5)
    d.rounded_rectangle((bx0, ry - 64, bx1, ry - 26), radius=10, fill=TEAL_SOFT, outline=TEAL, width=4)
    d.text(((bx0 + bx1) / 2, ry - 45), "Ribbon 絲帶", font=fnt(22), fill=TEAL, anchor="mm")
    d.line((bx0, ry - 26, bx0, ry), fill=RED, width=3)
    d.line((bx1, ry - 26, bx1, ry), fill=RED, width=3)

    if s == 0:
        badge(d, 220, 128, 520, 56, "✗ Not 16 cm! Starts at 4 cm, not 0!", RED_SOFT, RED, RED, 24)
    elif s == 1:
        badge(d, 190, 128, 580, 56, "Slide left by 4 cm → aligns with 0 cm to 12 cm!", TEAL_SOFT, TEAL, TEAL, 24)
    elif s == 2:
        arrow(d, rx + 4 * step, ry + 105, rx + 16 * step, ry + 105, BLUE, 5)
        arrow(d, rx + 16 * step, ry + 105, rx + 4 * step, ry + 105, BLUE, 5)
        badge(d, 230, 128, 500, 56, "End mark − Start mark = 16 − 4", BLUE_SOFT, BLUE, BLUE, 26)
    else:
        badge(d, 240, 128, 480, 62, "16 cm − 4 cm = 12 cm  ✓", GREEN_SOFT, GREEN, GREEN, 30)

def draw_p2_borrow_zero(d, s, p):
    cols = [("Hundreds 百", 190, BLUE, BLUE_SOFT), ("Tens 十", 480, PURPLE, PURPLE_SOFT), ("Ones 個", 770, ORANGE, ORANGE_SOFT)]
    vals = [(5, 0, 3), (4, 10, 3), (4, 9, 13), (2, 2, 5)][s]
    subs = ("− 2", "− 7", "− 8")
    for idx, (title, cx, col, bg) in enumerate(cols):
        d.rounded_rectangle((cx - 125, 132, cx + 125, 366), radius=18, fill=bg, outline=col, width=3)
        d.text((cx, 158), title, font=fnt(23), fill=col, anchor="mm")
        d.text((cx, 238), str(vals[idx]), font=fnt(62, True), fill=INK, anchor="mm")
        d.text((cx, 322), subs[idx] if s < 3 else f"Result: {vals[idx]}", font=fnt(26), fill=MUTED if s < 3 else GREEN, anchor="mm")
    if s == 1:
        arrow(d, 265, 215, 395, 215, RED, 6)
        d.text((330, 188), "1H → 10T", font=fnt(21), fill=RED, anchor="mm")
    elif s == 2:
        arrow(d, 555, 215, 685, 215, RED, 6)
        d.text((620, 188), "1T → 10O", font=fnt(21), fill=RED, anchor="mm")
    msg = [
        "503 − 278: 3 < 8, and Tens place has 0! (個位唔夠減，十位係 0)",
        "Unpack 1 Hundred into 10 Tens → 4 Hundreds | 10 Tens | 3 Ones",
        "Unpack 1 Ten into 10 Ones → 4 Hundreds | 9 Tens | 13 Ones",
        "Now subtract cleanly: (4−2) | (9−7) | (13−8)  =  225  ✓"
    ][s]
    badge(d, 105, 384, 755, 64, msg, GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 24)

def draw_p2_clock(d, s, p):
    cx, cy, r = 270, 286, 138
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=WHITE, outline=INK, width=5)
    for n in range(1, 13):
        ang = math.radians(n * 30)
        nx, ny = cx + 106 * math.sin(ang), cy - 106 * math.cos(ang)
        d.text((nx, ny), str(n), font=fnt(24, True), fill=RED if n in (2, 3) and s >= 2 else INK, anchor="mm")
    mins = [0, 30, 45, 45][s]
    h_deg = (2 + mins / 60.0) * 30
    m_deg = mins * 6
    # Sweep sector between 2 and 3
    if s >= 2:
        d.pieslice((cx - 92, cy - 92, cx + 92, cy + 92), start=-30, end=0, fill=GOLD_SOFT)
    hx, hy = cx + 78 * math.sin(math.radians(h_deg)), cy - 78 * math.cos(math.radians(h_deg))
    mx, my = cx + 118 * math.sin(math.radians(m_deg)), cy - 118 * math.cos(math.radians(m_deg))
    d.line((cx, cy, mx, my), fill=BLUE, width=6)
    d.line((cx, cy, hx, hy), fill=RED, width=10)
    d.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), fill=INK)

    lines = [
        ("2:00", "Minute hand at 12", "Hour hand points straight at 2"),
        ("2:30", "30 min = half turn", "Hour hand drifts HALFWAY from 2 to 3"),
        ("2:45", "45 min = 3/4 turn", "Hour hand is close to 3, NOT at 3 yet!"),
        ("2:45 ✓", "✗ Trap: Saying 3:45", "✓ Still inside the 2 o'clock hour!")
    ][s]
    badge(d, 465, 152, 420, 74, lines[0], BLUE_SOFT if s < 3 else GREEN_SOFT, BLUE if s < 3 else GREEN, BLUE if s < 3 else GREEN, 36)
    badge(d, 465, 248, 420, 64, lines[1], RED_SOFT if s == 3 else GOLD_SOFT, RED if s == 3 else INK, GOLD, 24)
    badge(d, 465, 332, 420, 64, lines[2], GREEN_SOFT if s == 3 else PURPLE_SOFT, GREEN if s == 3 else PURPLE, GREEN if s == 3 else PURPLE, 23)

def draw_p3_remainder(d, s, p):
    badge(d, 235, 122, 490, 56, "30 ÷ 4  =  7 groups of 4  ...  Remainder 2", BLUE_SOFT, BLUE, BLUE, 25)
    # Left panel: Full Bags
    d.rounded_rectangle((56, 196, 468, 446), radius=18, fill=ORANGE_SOFT if s >= 1 else (248, 250, 252), outline=ORANGE, width=3)
    d.text((262, 226), "Case A: Full Bags of 4 Apples", font=fnt(23), fill=ORANGE, anchor="mm")
    for g in range(7):
        bx = 78 + (g % 4) * 92
        by = 256 + (g // 4) * 58
        d.rounded_rectangle((bx, by, bx + 78, by + 44), radius=10, fill=WHITE, outline=ORANGE, width=2)
        d.text((bx + 39, by + 22), "4 pcs", font=fnt(19, True, "4 pcs"), fill=INK, anchor="mm")
    d.text((396, 336), "+2 left", font=fnt(22, True, "+2 left"), fill=RED, anchor="mm")
    if s >= 1:
        badge(d, 86, 378, 352, 52, "2 left cannot fill a bag → 7 bags", WHITE, ORANGE, ORANGE, 22)

    # Right panel: 4-Seat Taxis
    d.rounded_rectangle((496, 196, 912, 446), radius=18, fill=GREEN_SOFT if s >= 2 else (248, 250, 252), outline=GREEN, width=3)
    d.text((704, 226), "Case B: 4-Seat Taxis for 30 Kids", font=fnt(23), fill=GREEN, anchor="mm")
    taxis = 8 if s >= 3 else 7
    for g in range(taxis):
        bx = 518 + (g % 4) * 94
        by = 256 + (g // 4) * 58
        extra = (g == 7)
        d.rounded_rectangle((bx, by, bx + 82, by + 44), radius=10, fill=GOLD_SOFT if extra else WHITE, outline=RED if extra else GREEN, width=3 if extra else 2)
        d.text((bx + 41, by + 22), "2 +1車" if extra else "4 kids", font=fnt(19), fill=RED if extra else INK, anchor="mm")
    if s == 2:
        d.text((704, 398), "2 kids left behind?! Never! (+1 taxi)", font=fnt(22), fill=RED, anchor="mm")
    elif s >= 3:
        badge(d, 524, 378, 360, 52, "7 + 1 = 8 taxis needed! ✓", WHITE, GREEN, GREEN, 24)

def draw_p3_equiv_frac(d, s, p):
    parts_list = [(2, 1, "1 / 2", BLUE), (4, 2, "2 / 4", TEAL), (8, 4, "4 / 8", PURPLE)]
    shown = 1 if s == 0 else (2 if s == 1 else 3)
    for idx in range(shown):
        den, num, lbl, col = parts_list[idx]
        y0 = 142 + idx * 92
        bw = 620
        x0 = 84
        pw = bw / den
        for k in range(den):
            d.rectangle((x0 + k * pw, y0, x0 + (k + 1) * pw, y0 + 64), fill=col if k < num else WHITE, outline=INK, width=3)
        badge(d, 732, y0 + 4, 160, 56, lbl, BLUE_SOFT, col, col, 28)
    if s >= 1:
        d.line((84 + 310, 128, 84 + 310, 420), fill=RED, width=5)
    if s == 3:
        badge(d, 150, 405, 660, 52, "Exact same shaded length!  1/2  =  2/4  =  4/8  ✓", GREEN_SOFT, GREEN, GREEN, 25)

def draw_p4_lshape(d, s, p):
    # Outer 10x8 -> 340x240 at (120, 165), cut top-right 4x3 -> 136x90
    x0, y0, Wb, Hb, cw, ch = 135, 168, 340, 240, 136, 90
    xi, yi = x0 + Wb - cw, y0 + ch
    # Shaded L polygon
    poly = [(x0, y0), (xi, y0), (xi, yi), (x0 + Wb, yi), (x0 + Wb, y0 + Hb), (x0, y0 + Hb)]
    d.polygon(poly, fill=BLUE_SOFT, outline=INK, width=4)
    d.text((x0 + Wb / 2, y0 + Hb + 26), "10 cm", font=fnt(24, True), fill=BLUE, anchor="mm")
    d.text((x0 - 46, y0 + Hb / 2), "8 cm", font=fnt(24, True), fill=ORANGE, anchor="mm")

    # Animated pushed edges!
    hy = y0 if s >= 1 else yi
    vx = x0 + Wb if s >= 2 else xi
    d.line((xi, yi, x0 + Wb, yi), fill=SLATE_LINE if s >= 1 else BLUE, width=5)
    d.line((xi, y0, xi, yi), fill=SLATE_LINE if s >= 2 else ORANGE, width=5)
    if s >= 1:
        d.line((xi, hy, x0 + Wb, hy), fill=BLUE, width=7)
        if s == 1:
            arrow(d, (xi + x0 + Wb) / 2, yi - 6, (xi + x0 + Wb) / 2, y0 + 8, BLUE, 5)
    if s >= 2:
        d.line((vx, y0, vx, yi), fill=ORANGE, width=7)
        if s == 2:
            arrow(d, xi + 8, (y0 + yi) / 2, x0 + Wb - 8, (y0 + yi) / 2, ORANGE, 5)

    notes = [
        ("Concave L-Shape", "Inner steps look missing? Don't panic!"),
        ("Push Inner Horizontal UP ↑", "Top pieces now total the full 10 cm!"),
        ("Push Inner Vertical RIGHT →", "Right pieces now total the full 8 cm!"),
        ("Full Bounding Rectangle!", "Perimeter = 2 × (10 + 8) = 36 cm ✓")
    ][s]
    badge(d, 520, 195, 378, 66, notes[0], GOLD_SOFT if s < 3 else GREEN_SOFT, INK if s < 3 else GREEN, GOLD if s < 3 else GREEN, 25)
    badge(d, 520, 285, 378, 86, notes[1], WHITE, BLUE if s < 3 else GREEN, BLUE if s < 3 else GREEN, 22)

def draw_p4_bar_compare(d, s, p):
    # Ken has 18 more than May; altogether 86
    d.text((82, 148), "Problem: Ken has 18 more stickers than May. Altogether they have 86.", font=fnt(22), fill=INK, anchor="lm")
    bx, uw = 170, 260
    # Ken bar
    d.text((115, 226), "Ken", font=fnt(26, True), fill=BLUE, anchor="mm")
    d.rounded_rectangle((bx, 198, bx + uw, 254), radius=10, fill=BLUE_SOFT, outline=BLUE, width=4)
    d.text((bx + uw / 2, 226), "1 unit (34)" if s == 3 else "1 unit", font=fnt(24), fill=BLUE, anchor="mm")
    if s < 2:
        d.rounded_rectangle((bx + uw + 6, 198, bx + uw + 156, 254), radius=10, fill=ORANGE_SOFT, outline=ORANGE, width=4)
        d.text((bx + uw + 81, 226), "+ 18", font=fnt(25, True), fill=ORANGE, anchor="mm")
    else:
        d.rounded_rectangle((bx + uw + 6, 198, bx + uw + 156, 254), radius=10, fill=(241, 245, 249), outline=SLATE_LINE, width=3)
        d.line((bx + uw + 12, 204, bx + uw + 150, 248), fill=RED, width=4)
        d.text((bx + uw + 81, 178), "Cut: Snip 18!", font=fnt(20), fill=RED, anchor="mm")

    # May bar
    d.text((115, 304), "May", font=fnt(26, True), fill=TEAL, anchor="mm")
    d.rounded_rectangle((bx, 276, bx + uw, 332), radius=10, fill=TEAL_SOFT, outline=TEAL, width=4)
    d.text((bx + uw / 2, 304), "1 unit (34)" if s == 3 else "1 unit", font=fnt(24), fill=TEAL, anchor="mm")

    # Brace on right
    d.text((695, 265), "} Total = 86" if s < 2 else "} 86 − 18 = 68", font=fnt(28, True), fill=RED if s == 2 else INK, anchor="lm")
    foot = [
        "Draw equal 1-unit bars first, plus Ken's extra +18 tail",
        "2 units + 18 = 86  (Don't divide 86 ÷ 2 directly!)",
        "Snip off the +18 extra → 2 equal units = 86 − 18 = 68",
        "1 unit = 68 ÷ 2 = 34  →  May = 34,  Ken = 34 + 18 = 52 ✓"
    ][s]
    badge(d, 86, 372, 790, 66, foot, GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 24)

def draw_p5_unlike_frac(d, s, p):
    # 1/3 (vertical) + 1/4 (horizontal) -> 12ths grid
    boxes = [("1 / 3" if s < 1 else "4 / 12", 95, BLUE, BLUE_SOFT), ("1 / 4" if s < 1 else "3 / 12", 395, ORANGE, ORANGE_SOFT)]
    bw, bh = 180, 180
    for idx, (lbl, x0, col, bg) in enumerate(boxes):
        y0 = 152
        if idx == 0:
            for c in range(3):
                d.rectangle((x0 + c * 60, y0, x0 + (c + 1) * 60, y0 + bh), fill=bg if c == 0 else WHITE, outline=INK, width=3)
            if s >= 1:
                for r in range(1, 4):
                    d.line((x0, y0 + r * 45, x0 + bw, y0 + r * 45), fill=col, width=2)
        else:
            for r in range(4):
                d.rectangle((x0, y0 + r * 45, x0 + bw, y0 + (r + 1) * 45), fill=bg if r == 0 else WHITE, outline=INK, width=3)
            if s >= 1:
                for c in range(1, 3):
                    d.line((x0 + c * 60, y0, x0 + c * 60, y0 + bh), fill=col, width=2)
        d.text((x0 + 90, y0 + bh + 28), lbl, font=fnt(28, True), fill=col, anchor="mm")

    d.text((335, 242), "+", font=fnt(44, True), fill=INK, anchor="mm")
    d.text((635, 242), "=", font=fnt(44, True), fill=INK, anchor="mm")

    # Result 3x4 grid at x=690
    rx, ry = 690, 152
    for r in range(4):
        for c in range(3):
            k = r * 3 + c
            fill = WHITE
            if s >= 2 and k < 4:
                fill = BLUE_SOFT
            elif s >= 2 and k < 7:
                fill = ORANGE_SOFT
            d.rectangle((rx + c * 60, ry + r * 45, rx + (c + 1) * 60, ry + (r + 1) * 45), fill=fill, outline=INK, width=3)
    d.text((rx + 90, ry + bh + 28), "?" if s < 2 else "7 / 12 ✓", font=fnt(28, True), fill=GREEN if s >= 2 else MUTED, anchor="mm")
    msg = [
        "✗ Cannot add 1/3 + 1/4 directly — piece sizes don't match!",
        "Slice BOTH squares with a 3 × 4 grid → LCM(3, 4) = 12 equal twelfths!",
        "1/3 becomes 4/12 (blue) and 1/4 becomes 3/12 (orange)",
        "4/12 + 3/12 = 7/12  (Add numerators, keep common denominator 12!) ✓"
    ][s]
    badge(d, 85, 392, 795, 58, msg, GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 23)

def draw_p5_frac_divide(d, s, p):
    # 2 ÷ 2/3 = 3 scoops
    d.text((480, 142), "How many  2/3-scoops  fit inside  2 wholes?   ( 2 ÷ 2/3 )", font=fnt(25, True), fill=INK, anchor="mm")
    scoop_cols = [BLUE_SOFT, GREEN_SOFT, GOLD_SOFT]
    scoop_bords = [BLUE, GREEN, GOLD]
    for w_idx in range(2):
        x0 = 96 + w_idx * 396
        y0 = 198
        if s == 0:
            d.rounded_rectangle((x0, y0, x0 + 348, y0 + 84), radius=12, fill=BLUE_SOFT, outline=BLUE, width=4)
            d.text((x0 + 174, y0 + 42), "1 Whole", font=fnt(28, True), fill=BLUE, anchor="mm")
        else:
            for t in range(3):
                global_third = w_idx * 3 + t
                sc_id = global_third // 2
                fill = scoop_cols[sc_id] if s >= 2 else TEAL_SOFT
                bord = scoop_bords[sc_id] if s >= 2 else TEAL
                d.rectangle((x0 + t * 116, y0, x0 + (t + 1) * 116, y0 + 84), fill=fill, outline=bord, width=4)
                d.text((x0 + t * 116 + 58, y0 + 42), f"Scoop #{sc_id+1}" if s >= 2 else "1/3", font=fnt(21, True), fill=INK, anchor="mm")
    msg = [
        "Start with 2 whole bars",
        "Step A (× 3): Slice each whole into 3 thirds → 2 × 3 = 6 thirds!",
        "Step B (÷ 2): Group every 2 thirds into 1 scoop → 6 ÷ 2 = 3 scoops!",
        "Why invert & multiply:  2 ÷ (2/3)  =  2 × 3 ÷ 2  =  2 × (3/2)  =  3 ✓"
    ][s]
    badge(d, 76, 344, 810, 82, msg, GREEN_SOFT if s == 3 else PURPLE_SOFT, GREEN if s == 3 else PURPLE, GREEN if s == 3 else PURPLE, 24)

def draw_p5_before_after(d, s, p):
    # A has 3 units, B has 1 unit. A gives $15 to B -> equal!
    d.text((480, 140), "Before-and-After Transfer: Total Units Stay Constant! (總份數不變)", font=fnt(24, True), fill=INK, anchor="mm")
    bx, uw = 185, 155
    # A bar (3 units before, 2 units after)
    d.text((120, 222), "Usagi", font=fnt(25, True), fill=BLUE, anchor="mm")
    a_units = 3 if s == 0 else 2
    for u in range(a_units):
        d.rounded_rectangle((bx + u * uw, 194, bx + (u + 1) * uw - 6, 250), radius=10, fill=BLUE_SOFT, outline=BLUE, width=4)
        d.text((bx + u * uw + uw / 2, 222), "$15" if s == 3 else "1 unit", font=fnt(23, True), fill=BLUE, anchor="mm")
    if s >= 1:
        # Ghost 3rd unit on Usagi
        d.rounded_rectangle((bx + 2 * uw, 194, bx + 3 * uw - 6, 250), radius=10, outline=SLATE_LINE, width=3)
        if s == 1:
            arrow(d, bx + 2.5 * uw, 252, bx + 1.5 * uw, 286, ORANGE, 6)

    # B bar (1 unit before, 2 units after)
    d.text((120, 316), "Shisa", font=fnt(25, True), fill=TEAL, anchor="mm")
    d.rounded_rectangle((bx, 288, bx + uw - 6, 344), radius=10, fill=TEAL_SOFT, outline=TEAL, width=4)
    d.text((bx + uw / 2, 316), "$15" if s == 3 else "1 unit", font=fnt(23, True), fill=TEAL, anchor="mm")
    if s >= 1:
        d.rounded_rectangle((bx + uw, 288, bx + 2 * uw - 6, 344), radius=10, fill=ORANGE_SOFT, outline=ORANGE, width=4)
        d.text((bx + 1.5 * uw, 316), "+$15 (1 unit)", font=fnt(22, True), fill=ORANGE, anchor="mm")

    msg = [
        "Before: Usagi has 3 times as much as Shisa (3 units vs 1 unit; diff = 2 units!)",
        "Transfer: Usagi gives 1 unit ($15) down to Shisa (NOT 2 units!)",
        "After: Both have 2 equal units! (Total = 4 units before & after)",
        "1 unit = $15  →  Before: Usagi = 3 × $15 = $45,  Shisa = $15 ✓"
    ][s]
    badge(d, 76, 376, 810, 66, msg, GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 23)

def draw_p5_area_cut(d, s, p):
    if s == 0:
        # Parallelogram with slant crossed out
        pts = [(220, 175), (620, 175), (530, 345), (130, 345)]
        d.polygon(pts, fill=BLUE_SOFT, outline=BLUE, width=4)
        d.line((220, 175, 220, 345), fill=RED, width=5)
        d.rectangle((220, 325, 240, 345), outline=RED, width=3)
        d.text((265, 260), "h = 8 cm", font=fnt(25, True), fill=RED, anchor="lm")
        d.text((340, 368), "base b = 12 cm", font=fnt(25, True), fill=BLUE, anchor="mm")
        d.text((615, 265), "✗ slant 10 cm", font=fnt(23), fill=MUTED, anchor="lm")
    elif s == 1:
        # Cut left right-triangle and slide right -> rectangle!
        d.rectangle((220, 175, 620, 345), fill=GREEN_SOFT, outline=GREEN, width=4)
        d.polygon([(530, 345), (620, 175), (620, 345)], fill=ORANGE_SOFT, outline=ORANGE, width=4)
        arrow(d, 175, 280, 585, 280, ORANGE, 5)
        d.text((420, 260), "Rectangle = b × h = 12 × 8 = 96 cm²", font=fnt(26, True), fill=INK, anchor="mm")
    elif s == 2:
        pts = [(200, 175), (600, 175), (520, 345), (120, 345)]
        d.polygon([pts[0], pts[2], pts[3]], fill=TEAL_SOFT, outline=TEAL, width=4)
        d.polygon([pts[0], pts[1], pts[2]], fill=(241, 245, 249), outline=SLATE_LINE, width=3)
        d.text((290, 285), "Triangle = ½ × b × h", font=fnt(25, True), fill=TEAL, anchor="mm")
        badge(d, 560, 235, 320, 64, "Half of Parallelogram!", TEAL_SOFT, TEAL, TEAL, 23)
    else:
        # Doubled trapezium
        t1 = [(140, 185), (340, 185), (420, 345), (100, 345)]
        t2 = [(340, 185), (660, 185), (740, 345), (420, 345)]
        d.polygon(t1, fill=PURPLE_SOFT, outline=PURPLE, width=4)
        d.polygon(t2, fill=GOLD_SOFT, outline=GOLD, width=4)
        d.text((240, 162), "a", font=fnt(26, True), fill=PURPLE, anchor="mm")
        d.text((500, 162), "b", font=fnt(26, True), fill=GOLD, anchor="mm")
        badge(d, 130, 376, 700, 64, "2 Trapeziums = (a + b) × h  ⇒  1 Trapezium = (a + b) × h ÷ 2 ✓", GREEN_SOFT, GREEN, GREEN, 23)

def draw_p5_net_fold(d, s, p):
    if s == 0:
        # Cross net with opposite face color pairs
        cs = 68
        cells = [(1, 0, RED_SOFT, "Top"), (0, 1, BLUE_SOFT, "L"), (1, 1, GOLD_SOFT, "Base"), (2, 1, BLUE_SOFT, "R"), (3, 1, RED_SOFT, "Top? No:Back!"), (1, 2, GREEN_SOFT, "Front")]
        # Proper cross net: (1,0)=Back(GREEN), (1,1)=Base(RED), (1,2)=Front(GREEN), (1,3)=Lid(RED), (0,1)=L(BLUE), (2,1)=R(BLUE)
        net = [(1, 0, GREEN_SOFT, GREEN, "B"), (1, 1, RED_SOFT, RED, "Base"), (1, 2, GREEN_SOFT, GREEN, "F"), (1, 3, RED_SOFT, RED, "Lid"), (0, 1, BLUE_SOFT, BLUE, "L"), (2, 1, BLUE_SOFT, BLUE, "R")]
        for gx, gy, bg, bd, lb in net:
            x, y = 260 + gx * cs, 136 + gy * cs
            d.rectangle((x, y, x + cs, y + cs), fill=bg, outline=bd, width=3)
            d.text((x + cs / 2, y + cs / 2), lb, font=fnt(19, True), fill=INK, anchor="mm")
        badge(d, 520, 210, 370, 96, "Opposite faces skip 1 square!\n(隔一格就係對面)", GOLD_SOFT, INK, GOLD, 23)
    elif s == 1:
        # Half-folded isometric walls
        cx, cy = 430, 300
        d.polygon([(cx, cy - 40), (cx + 110, cy), (cx, cy + 40), (cx - 110, cy)], fill=RED_SOFT, outline=RED, width=4)
        d.polygon([(cx - 110, cy), (cx, cy + 40), (cx - 35, cy - 75), (cx - 145, cy - 115)], fill=BLUE_SOFT, outline=BLUE, width=4)
        d.polygon([(cx + 110, cy), (cx, cy + 40), (cx + 35, cy - 75), (cx + 145, cy - 115)], fill=GREEN_SOFT, outline=GREEN, width=4)
        arrow(d, cx - 150, cy - 30, cx - 95, cy - 95, BLUE, 5)
        arrow(d, cx + 150, cy - 30, cx + 95, cy - 95, GREEN, 5)
        badge(d, 175, 378, 610, 62, "4 side walls hinge UP 90° around the base!", BLUE_SOFT, BLUE, BLUE, 25)
    elif s == 2:
        # Closed isometric cube
        cx, cy = 450, 275
        top = [(cx, cy - 110), (cx + 115, cy - 55), (cx, cy), (cx - 115, cy - 55)]
        left = [(cx - 115, cy - 55), (cx, cy), (cx, cy + 115), (cx - 115, cy + 60)]
        right = [(cx, cy), (cx + 115, cy - 55), (cx + 115, cy + 60), (cx, cy + 115)]
        d.polygon(top, fill=RED_SOFT, outline=RED, width=4)
        d.polygon(left, fill=BLUE_SOFT, outline=BLUE, width=4)
        d.polygon(right, fill=GREEN_SOFT, outline=GREEN, width=4)
        badge(d, 170, 398, 620, 54, "Closed Cube:  6 Faces · 12 Edges · 8 Vertices ✓", GREEN_SOFT, GREEN, GREEN, 25)
    else:
        # Invalid colliding net vs valid
        cs = 64
        bad = [(0, 0), (1, 0), (2, 0), (3, 0), (0, 1), (3, 1)]  # 2 flaps on same bottom side? wait: (1,1) and (2,1) wait: 4 in row + 2 on SAME side (1,1) & (1,-1) is valid, 2 on SAME side (1,1) & (2,1) wait: 4 in row folds into loop, 2 flaps on SAME side overlap on bottom leaving top open!
        bad_SameSide = [(0, 0), (1, 0), (2, 0), (3, 0), (1, 1), (3, 1)]
        for idx, (gx, gy) in enumerate(bad_SameSide):
            x, y = 140 + gx * cs, 195 + gy * cs
            collide = idx in (4, 5)
            d.rectangle((x, y, x + cs, y + cs), fill=RED_SOFT if collide else WHITE, outline=RED if collide else INK, width=4 if collide else 3)
            if collide:
                d.text((x + cs / 2, y + cs / 2), "!", font=fnt(26), fill=RED, anchor="mm")
        badge(d, 450, 195, 430, 130, "✗ Trap Net: Both flaps on SAME side\ncollide on the bottom face,\nleaving the top face empty!", RED_SOFT, RED, RED, 23)

def draw_p6_circle_wedges(d, s, p):
    if s <= 1:
        cx, cy, r = 300, 282, 125
        for k in range(12):
            a0, a1 = k * 30, (k + 1) * 30
            col = BLUE_SOFT if k % 2 == 0 else GOLD_SOFT
            bd = BLUE if k % 2 == 0 else GOLD
            d.pieslice((cx - r, cy - r, cx + r, cy + r), start=a0, end=a1, fill=col if s == 1 else BLUE_SOFT, outline=bd if s == 1 else BLUE, width=3)
        if s == 0:
            d.line((cx, cy, cx + r, cy), fill=RED, width=5)
            d.text((cx + r / 2, cy - 18), "r", font=fnt(28, True), fill=RED, anchor="mm")
            badge(d, 480, 235, 405, 86, "Circumference = 2πr\nHalf-rim = πr", BLUE_SOFT, BLUE, BLUE, 26)
        else:
            badge(d, 480, 235, 405, 86, "Slice into 12 equal wedges\n(6 blue + 6 gold)", GOLD_SOFT, INK, GOLD, 25)
    else:
        # Interlocking wedges forming near-rectangle of width pi*r and height r!
        x0, y0, w_one, h_r = 145, 200, 68, 135
        for k in range(6):
            bx = x0 + k * w_one
            # Down-pointing blue wedge
            d.polygon([(bx, y0), (bx + w_one, y0), (bx + w_one / 2, y0 + h_r)], fill=BLUE_SOFT, outline=BLUE, width=3)
            # Up-pointing gold wedge interlocking!
            d.polygon([(bx + w_one / 2, y0 + h_r), (bx + w_one * 1.5, y0 + h_r), (bx + w_one, y0)], fill=GOLD_SOFT, outline=GOLD, width=3)
        if s == 3:
            d.rectangle((x0 + 34, y0, x0 + 6 * w_one + 34, y0 + h_r), outline=RED, width=4)
            d.text((x0 + 3 * w_one + 34, y0 - 26), "Width = Half Circumference = πr", font=fnt(25, True), fill=BLUE, anchor="mm")
            d.text((x0 + 6 * w_one + 98, y0 + h_r / 2), "Height = r", font=fnt(25, True), fill=RED, anchor="lm")
            badge(d, 165, 375, 630, 64, "Area = Width × Height = (πr) × r = πr²  ✓", GREEN_SOFT, GREEN, GREEN, 28)
        else:
            badge(d, 165, 375, 630, 64, "Unroll & interlock wedges teeth-to-teeth!", PURPLE_SOFT, PURPLE, PURPLE, 26)

def draw_p6_water_displace(d, s, p):
    tx0, ty0, tw, th = 135, 155, 330, 245
    base_y = ty0 + th
    h8 = 128
    h11 = 176
    cur_h = h8 if s == 0 else h11
    # Water fill
    d.rectangle((tx0, base_y - h8, tx0 + tw, base_y), fill=BLUE_SOFT)
    if s >= 1:
        # Highlighted displaced water slab (+3 cm)!
        d.rectangle((tx0, base_y - h11, tx0 + tw, base_y - h8), fill=(251, 207, 232) if s >= 2 else BLUE_SOFT, outline=RED if s >= 2 else BLUE, width=3)
        # Submerged stone
        d.ellipse((tx0 + 115, base_y - 78, tx0 + 215, base_y - 16), fill=(148, 163, 184), outline=INK, width=4)
        d.text((tx0 + 165, base_y - 47), "Stone", font=fnt(20, True), fill=WHITE, anchor="mm")
    # Tank glass walls
    d.line((tx0, ty0, tx0, base_y, tx0 + tw, base_y, tx0 + tw, ty0), fill=INK, width=5)
    d.text((tx0 + tw / 2, base_y + 26), "20 cm × 15 cm base", font=fnt(23, True), fill=INK, anchor="mm")
    d.text((tx0 - 16, base_y - h8), "8 cm", font=fnt(22, True), fill=BLUE, anchor="rm")
    if s >= 1:
        d.text((tx0 - 16, base_y - h11), "11 cm", font=fnt(22, True), fill=RED, anchor="rm")

    notes = [
        ("Before: Water = 8 cm", "Base = 20 cm × 15 cm"),
        ("Stone Submerges Completely!", "Water pushed up from 8 cm → 11 cm"),
        ("Rise Δh = 11 − 8 = 3 cm", "Pink slab volume = Stone volume! (唔使乘 11!)"),
        ("V = 20 × 15 × 3 = 900 cm³", "1 cm³ = 1 mL  ⇒  900 cm³ (900 mL) ✓")
    ][s]
    badge(d, 505, 195, 395, 76, notes[0], RED_SOFT if s == 2 else (GREEN_SOFT if s == 3 else BLUE_SOFT), RED if s == 2 else (GREEN if s == 3 else BLUE), RED if s == 2 else (GREEN if s == 3 else BLUE), 25)
    badge(d, 505, 292, 395, 86, notes[1], GOLD_SOFT, INK, GOLD, 22)

def draw_p6_travel_graph(d, s, p):
    gx0, gy0, gw, gh = 125, 385, 560, 230
    arrow(d, gx0, gy0, gx0 + gw + 25, gy0, INK, 4)
    arrow(d, gx0, gy0, gx0, gy0 - gh - 20, INK, 4)
    d.text((gx0 + gw / 2, gy0 + 44), "Time 時間 (hours)", font=fnt(22, True), fill=INK, anchor="mm")
    d.text((gx0 - 16, gy0 - gh - 12), "km", font=fnt(22, True), fill=INK, anchor="rm")
    pts = [(gx0, gy0), (gx0 + 180, gy0 - 140), (gx0 + 340, gy0 - 140), (gx0 + 520, gy0 - 215)]
    labels = [("0h", 0), ("1h", 14), ("2h", 14), ("3.5h", 21)]
    for x, lbl in zip([p0[0] for p0 in pts], ["0", "1", "2", "3.5"]):
        d.text((x, gy0 + 20), lbl, font=fnt(19), fill=MUTED, anchor="mm")
    seg_cols = [BLUE, RED, GREEN]
    max_seg = min(3, s + 1)
    for k in range(max_seg):
        d.line((pts[k], pts[k + 1]), fill=seg_cols[k], width=7)
        d.ellipse((pts[k + 1][0] - 8, pts[k + 1][1] - 8, pts[k + 1][0] + 8, pts[k + 1][1] + 8), fill=seg_cols[k])
    if s == 0:
        badge(d, 480, 150, 415, 74, "Steep Climb = Fast!\n14 km in 1 h = 14 km/h", BLUE_SOFT, BLUE, BLUE, 23)
    elif s == 1:
        badge(d, 480, 150, 415, 86, "Flat Horizontal Line = REST!\nTime ticks, distance stays 14 km!", RED_SOFT, RED, RED, 22)
    elif s == 2:
        badge(d, 480, 150, 415, 74, "Gentler Slope = Slower!\n+7 km in 1.5 h", GREEN_SOFT, GREEN, GREEN, 23)
    else:
        badge(d, 370, 132, 535, 92, "Average Speed = Total Dist ÷ Total Time\n= 21 km ÷ 3.5 h (MUST include 1h rest!) = 6 km/h ✓", GOLD_SOFT, INK, GOLD, 21)

def draw_p6_bar_algebra(d, s, p):
    bx, uw = 115, 165
    lbl = "?" if s == 0 else ("7" if s == 3 else "x")
    n_x = 3
    for k in range(n_x):
        d.rounded_rectangle((bx + k * uw, 185, bx + (k + 1) * uw - 6, 252), radius=12, fill=GREEN_SOFT, outline=GREEN, width=4)
        d.text((bx + k * uw + uw / 2, 218), lbl, font=fnt(30, True), fill=GREEN, anchor="mm")
    if s < 2:
        d.rounded_rectangle((bx + 3 * uw + 6, 185, bx + 3 * uw + 150, 252), radius=12, fill=ORANGE_SOFT, outline=ORANGE, width=4)
        d.text((bx + 3 * uw + 78, 218), "+ 8", font=fnt(28, True), fill=ORANGE, anchor="mm")
    else:
        d.rounded_rectangle((bx + 3 * uw + 6, 185, bx + 3 * uw + 150, 252), radius=12, outline=SLATE_LINE, width=3)
        d.line((bx + 3 * uw + 12, 192, bx + 3 * uw + 144, 246), fill=RED, width=4)

    total_w = 3 * uw + (150 if s < 2 else -6)
    d.rounded_rectangle((bx, 274, bx + total_w, 332), radius=12, fill=BLUE_SOFT, outline=BLUE, width=3)
    d.text((bx + total_w / 2, 303), "Total = 29" if s < 2 else "29 − 8 = 21", font=fnt(27, True), fill=BLUE, anchor="mm")
    eq = [
        "Primary Bar Model:  3 equal parts + 8  =  29",
        "Relabel each unknown bar as x  ⇒  3x + 8 = 29",
        "Subtract 8 from BOTH bars  ⇒  3x = 29 − 8 = 21",
        "Divide 3 equal bars by 3  ⇒  x = 21 ÷ 3 = 7  ✓"
    ][s]
    badge(d, 95, 368, 775, 72, eq, PURPLE_SOFT if s < 3 else GREEN_SOFT, PURPLE if s < 3 else GREEN, PURPLE if s < 3 else GREEN, 26)

def draw_p6_truncated_axis(d, s, p):
    # Left / Step 0: Truncated Y-axis starting at 85 -> 90 vs 100 looks 3x!
    y_min = 85 if s == 0 else (40 if s == 1 else 0)
    gx, gy, gh = 175, 395, 235
    d.line((gx, gy - gh, gx, gy, gx + 310, gy), fill=INK, width=4)
    d.text((gx - 14, gy), str(y_min), font=fnt(23, True), fill=RED if y_min > 0 else GREEN, anchor="rm")
    d.text((gx - 14, gy - gh), "100", font=fnt(23, True), fill=INK, anchor="rm")

    for idx, (name, val, col) in enumerate([("Shop A (90)", 90, BLUE), ("Shop B (100)", 100, ORANGE)]):
        h_px = int(gh * (val - y_min) / max(1, 100 - y_min))
        bx = gx + 48 + idx * 135
        d.rectangle((bx, gy - h_px, bx + 84, gy), fill=BLUE_SOFT if idx == 0 else ORANGE_SOFT, outline=col, width=4)
        d.text((bx + 42, gy + 26), name, font=fnt(20, True), fill=INK, anchor="mm")

    notes = [
        "[!] Y-axis starts at 85!\nShop B (100) looks 3× taller\nthan Shop A (90)!",
        ">> Zooming Y-axis down...\nWatch the exaggeration shrink!",
        "✓ True Baseline Y = 0:\n90 vs 100 is only +11.1%,\nNOT 3 times!",
        "Exam Rule:\nAlways check if the vertical\naxis starts at 0! ✓"
    ][s]
    badge(d, 520, 185, 380, 165, notes, RED_SOFT if s == 0 else GREEN_SOFT, RED if s == 0 else GREEN, RED if s == 0 else GREEN, 24)


# ================== SECONDARY S.1 – S.2 GIF RENDERERS ==================

def draw_s1_neg_mul(d, s, p):
    # Number line -6 to +6
    cx, y = 480, 295
    step = 56
    arrow(d, cx - 7 * step, y, cx + 7 * step, y, INK, 4)
    for k in range(-6, 7):
        x = cx + k * step
        d.line((x, y - 12, x, y + 12), fill=INK, width=3 if k == 0 else 2)
        d.text((x, y + 32), f"+{k}" if k > 0 else str(k), font=fnt(21, True), fill=RED if k < 0 else (GREEN if k > 0 else INK), anchor="mm")

    pos, facing, col, title, desc = [
        (6, "→ Face Right (+)", BLUE, "(+3) × (+2) = +6", "Face + direction, walk FORWARD 2 steps of 3 → +6"),
        (-6, "← Face Left (−)", ORANGE, "(−3) × (+2) = −6", "First minus faces LEFT (−), walk FORWARD 2 steps of 3 → −6"),
        (3, "← Face Left, Walk BACKWARDS!", PURPLE, "(−3) × (−2) ...", "Second minus ×(−2) means WALK BACKWARDS 2 steps of 3!"),
        (6, "★ Lands on +6!", GREEN, "(−3) × (−2) = +6  ✓", "Facing Left + Walking Backwards moves RIGHT onto +6!")
    ][s]
    px = cx + pos * step
    d.ellipse((px - 22, y - 62, px + 22, y - 18), fill=col)
    d.text((px, y - 40), "U", font=fnt(24), fill=WHITE, anchor="mm")
    arrow(d, cx, y - 40, px - (26 if pos > 0 else -26), y - 40, col, 6)
    badge(d, 230, 128, 500, 62, f"{title}   ({facing})", GREEN_SOFT if s == 3 else PURPLE_SOFT, col, col, 25)
    badge(d, 105, 376, 755, 64, desc, GOLD_SOFT if s < 3 else GREEN_SOFT, INK if s < 3 else GREEN, GOLD if s < 3 else GREEN, 23)

def draw_s1_venn_hcflcm(d, s, p):
    d.text((480, 136), "24 = 2³ × 3 = (2 × 2 × 3) × 2     |     36 = 2² × 3² = (2 × 2 × 3) × 3", font=fnt(23, True), fill=INK, anchor="mm")
    c1, c2, r = (390, 272), (570, 272), 118
    d.ellipse((c1[0] - r, c1[1] - r, c1[0] + r, c1[1] + r), fill=(219, 234, 254, 150), outline=BLUE, width=4)
    d.ellipse((c2[0] - r, c2[1] - r, c2[0] + r, c2[1] + r), fill=(254, 243, 199, 150), outline=GOLD, width=4)
    d.text((c1[0] - 65, 175), "24", font=fnt(26, True), fill=BLUE, anchor="mm")
    d.text((c2[0] + 65, 175), "36", font=fnt(26, True), fill=GOLD, anchor="mm")
    if s >= 1:
        d.text((480, 258), "2² × 3", font=fnt(27, True), fill=GREEN, anchor="mm")
        d.text((480, 294), "= 12", font=fnt(28, True), fill=GREEN, anchor="mm")
    if s >= 2:
        d.text((335, 274), "× 2", font=fnt(30, True), fill=BLUE, anchor="mm")
        d.text((625, 274), "× 3", font=fnt(30, True), fill=ORANGE, anchor="mm")
    msg = [
        "Break both numbers into prime powers:  24 = 2³ × 3¹,   36 = 2² × 3²",
        "HCF = Overlap (LOWEST shared powers) = 2² × 3¹ = 12",
        "Outer wings hold remaining factors:  extra ×2 on left,  extra ×3 on right",
        "LCM = Union of ALL regions (HIGHEST powers) = 2³ × 3² = 72  ✓"
    ][s]
    badge(d, 95, 400, 775, 56, msg, GREEN_SOFT if s in (1, 3) else GOLD_SOFT, GREEN if s in (1, 3) else INK, GREEN if s in (1, 3) else GOLD, 23)

def draw_s1_like_terms(d, s, p):
    # 1D x rods vs 2D x^2 squares
    d.text((255, 145), "2D Square Tiles:  x × x = x²", font=fnt(24, True), fill=PURPLE, anchor="mm")
    for k in range(2):
        x0 = 125 + k * 140
        d.rounded_rectangle((x0, 178, x0 + 112, 290), radius=10, fill=PURPLE_SOFT, outline=PURPLE, width=4)
        d.text((x0 + 56, 234), "x²", font=fnt(34, True), fill=PURPLE, anchor="mm")

    d.text((680, 145), "1D Length Rods:  x", font=fnt(24, True), fill=TEAL, anchor="mm")
    for k in range(3):
        y0 = 182 + k * 38
        d.rounded_rectangle((560, y0, 790, y0 + 26), radius=6, fill=TEAL_SOFT, outline=TEAL, width=3)
        d.text((675, y0 + 13), "x", font=fnt(22, True), fill=TEAL, anchor="mm")

    if s == 2:
        badge(d, 385, 210, 160, 56, "! Bounce!", RED_SOFT, RED, RED, 24)
    msg = [
        "x is a 1D line of length x, whereas x² is a 2D square of area x × x!",
        "Same dimension merges:  x² + x² = 2x²   and   x + x + x = 3x",
        "✗ Trap: 2x² + 3x ≠ 5x³!  You cannot add an AREA to a LENGTH!",
        "Final Simplified Form:  2x² + 3x  (Unlike terms stay separate!) ✓"
    ][s]
    badge(d, 85, 368, 795, 72, msg, RED_SOFT if s == 2 else (GREEN_SOFT if s == 3 else BLUE_SOFT), RED if s == 2 else (GREEN if s == 3 else BLUE), RED if s == 2 else (GREEN if s == 3 else BLUE), 24)

def draw_s1_clear_denom(d, s, p):
    rows = [
        ("(x + 1)/2  −  (x − 3)/3   =   1", BLUE_SOFT, BLUE),
        ("6 × (x + 1)/2  −  6 × (x − 3)/3   =   6 × 1   [× LCM 6 to ALL terms!]", GOLD_SOFT, INK),
        ("3(x + 1)  −  2(x − 3)   =   6   ⇒   3x + 3 − 2x + 6 = 6  [−2×(−3) = +6!]", ORANGE_SOFT, ORANGE),
        ("x + 9 = 6   ⇒   x = −3   ✓", GREEN_SOFT, GREEN)
    ]
    for idx in range(s + 1):
        txt, bg, fg = rows[idx]
        y = 128 + idx * 82
        badge(d, 72, y, 825, 68, txt, bg, fg, fg if fg != INK else GOLD, 23 if idx in (1, 2) else 27)

def draw_s1_pct_updown(d, s, p):
    bars = [
        ("Start Price", 370, "$100", BLUE_SOFT, BLUE),
        ("+20% (+$20)", 444, "$120  (New Larger Base!)", ORANGE_SOFT, ORANGE),
        ("−20% (−$24!)", 355, "$96  (Lost $24, not $20!)", RED_SOFT, RED),
    ]
    shown = 1 if s == 0 else (2 if s == 1 else 3)
    for idx in range(shown):
        lbl, w_px, val_txt, bg, col = bars[idx]
        y = 144 + idx * 78
        d.text((235, y + 26), lbl, font=fnt(22), fill=INK, anchor="rm")
        d.rounded_rectangle((252, y, 252 + w_px, y + 52), radius=10, fill=bg, outline=col, width=4)
        d.text((266, y + 26), val_txt, font=fnt(23), fill=col, anchor="lm")
    # Dashed $100 reference line
    d.line((252 + 370, 134, 252 + 370, 378), fill=INK, width=3)
    msg = [
        "Original Cost = $100",
        "+20% adds 20% of $100 (+$20) → New base grows to $120",
        "−20% subtracts 20% of $120 = −$24!  ($120 − $24 = $96)",
        "1.2 × 0.8 = 0.96 = 96%  →  Net 4% LOSS (Never 0%!) ✓"
    ][s]
    badge(d, 85, 388, 795, 60, msg, GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 24)

def draw_s1_parallel_slide(d, s, p):
    # Parallel lines y=195 and y=335, transversal from (560, 135) to (340, 405)
    d.line((120, 195, 830, 195), fill=INK, width=5)
    d.line((120, 335, 830, 335), fill=INK, width=5)
    d.text((855, 195), "AB ∥", font=fnt(23, True), fill=BLUE, anchor="lm")
    d.text((855, 335), "CD ∥", font=fnt(23, True), fill=BLUE, anchor="lm")
    d.line((575, 130, 335, 410), fill=INK, width=5)
    # Top intersection ~ (519, 195), Bottom intersection ~ (399, 335)
    tx, ty = 519, 195
    bx, by = 399, 335
    d.pieslice((tx - 48, ty - 48, tx + 48, ty + 48), start=-50, end=0, fill=BLUE_SOFT, outline=BLUE, width=4)
    d.text((tx + 62, ty - 22), "65°", font=fnt(24, True), fill=BLUE, anchor="mm")
    if s == 1:
        d.pieslice((bx - 48, by - 48, bx + 48, by + 48), start=-50, end=0, fill=BLUE_SOFT, outline=BLUE, width=4)
        arrow(d, tx + 24, ty + 15, bx + 24, by - 25, BLUE, 5)
        badge(d, 560, 245, 330, 66, "Corr. ∠s (F-shape) = 65°", BLUE_SOFT, BLUE, BLUE, 23)
    elif s == 2:
        d.pieslice((bx - 48, by - 48, bx + 48, by + 48), start=130, end=180, fill=GREEN_SOFT, outline=GREEN, width=4)
        d.text((bx - 64, by + 22), "65°", font=fnt(24, True), fill=GREEN, anchor="mm")
        badge(d, 560, 245, 330, 66, "Alt. ∠s (Z-shape) = 65°", GREEN_SOFT, GREEN, GREEN, 23)
    elif s == 3:
        d.pieslice((bx - 48, by - 48, bx + 48, by + 48), start=-180, end=-50, fill=ORANGE_SOFT, outline=ORANGE, width=4)
        d.text((bx - 52, by - 26), "115°", font=fnt(24, True), fill=ORANGE, anchor="mm")
        badge(d, 495, 242, 405, 74, "Int. ∠s (C-shape) = 180° − 65° = 115° ✓", ORANGE_SOFT, ORANGE, ORANGE, 22)

def draw_s1_ssa_ambiguous(d, s, p):
    # Vertex A at (160, 360), ray at 36 deg up to B at (490, 145); swinging arm from B of radius 245 hitting y=360 at two points C1(378,360) and C2(602,360)!
    ax, ay = 160, 365
    bx, by = 490, 155  # dy = 210; r = 238 -> dx = sqrt(238^2 - 210^2) = sqrt(56644 - 44100) = 112! C1 = 378, C2 = 602!
    c1x, c2x = 378, 602
    d.line((120, ay, 760, ay), fill=SLATE_LINE, width=4)
    d.line((ax, ay, bx, by), fill=BLUE, width=6)
    d.text((ax + 52, ay - 18), "33°", font=fnt(23, True), fill=BLUE, anchor="mm")
    d.text((295, 235), "Side 1", font=fnt(23, True), fill=BLUE, anchor="mm")
    # Dashed swing arc
    d.arc((bx - 238, by - 238, bx + 238, by + 238), start=35, end=145, fill=RED, width=3)
    if s >= 1:
        d.line((bx, by, c1x, ay), fill=ORANGE, width=6)
        d.line((ax, ay, c1x, ay), fill=ORANGE, width=5)
        d.text((c1x, ay + 28), "C₁ (Obtuse △)", font=fnt(22, True), fill=ORANGE, anchor="mm")
    if s >= 2:
        d.line((bx, by, c2x, ay), fill=PURPLE, width=6)
        d.text((c2x, ay + 28), "C₂ (Acute △)", font=fnt(22, True), fill=PURPLE, anchor="mm")
    if s == 3:
        badge(d, 550, 145, 355, 118, "2 Different Triangles share\nthe EXACT same S-S-A!\n⇒ SSA is NOT congruence!\n(Use SAS / ASA / SSS / RHS)", GREEN_SOFT, GREEN, GREEN, 21)

def draw_s1_coord_transform(d, s, p):
    cx, cy, u = 340, 286, 30
    arrow(d, cx - 190, cy, cx + 195, cy, INK, 3)
    arrow(d, cx, cy + 145, cx, cy - 150, INK, 3)
    d.text((cx + 185, cy + 24), "x", font=fnt(22, True), fill=INK, anchor="mm")
    d.text((cx + 22, cy - 142), "y", font=fnt(22, True), fill=INK, anchor="mm")

    # P(4, 2) with L-arm
    px, py = cx + 4 * u, cy - 2 * u
    d.line((cx, cy, px, cy, px, py), fill=BLUE, width=5)
    d.ellipse((px - 8, py - 8, px + 8, py + 8), fill=BLUE)
    d.text((px + 14, py - 14), "P(4, 2)", font=fnt(22, True), fill=BLUE, anchor="lm")

    if s >= 1:
        rx, ry = cx - 4 * u, cy - 2 * u
        d.ellipse((rx - 8, ry - 8, rx + 8, ry + 8), fill=ORANGE)
        d.text((rx - 12, ry - 14), "Reflect y: (−4, 2)", font=fnt(21, True), fill=ORANGE, anchor="rm")
    if s >= 2:
        qx, qy = cx - 2 * u, cy - 4 * u
        d.line((cx, cy, cx, qy, qx, qy), fill=GREEN, width=5)
        d.ellipse((qx - 9, qy - 9, qx + 9, qy + 9), fill=GREEN)
        d.text((qx - 14, qy - 10), "Rot 90°↺: (−2, 4)", font=fnt(22, True), fill=GREEN, anchor="rm")
    notes = [
        "Start: P(4, 2) = Right 4, Up 2",
        "Reflect across y-axis:\nx flips sign → (−4, 2)",
        "Rotate L-arm 90° anticlockwise:\nRight 4 becomes Up 4;\nUp 2 becomes Left 2!",
        "Rule without cramming:\nRot 90°↺: (x, y) → (−y, x) ✓"
    ][s]
    badge(d, 560, 185, 345, 165, notes, GREEN_SOFT if s == 3 else BLUE_SOFT, GREEN if s == 3 else BLUE, GREEN if s == 3 else BLUE, 23)

def draw_s1_prism_unroll(d, s, p):
    if s <= 1:
        # 3D right triangular prism (base 3,4,5 -> area 6, height 8)
        b_bot = [(175, 365), (345, 365), (225, 295)]
        b_top = [(x, y - 140) for (x, y) in b_bot]
        d.polygon([b_bot[0], b_bot[1], b_top[1], b_top[0]], fill=BLUE_SOFT, outline=BLUE, width=4)
        d.polygon([b_bot[1], b_bot[2], b_top[2], b_top[1]], fill=TEAL_SOFT, outline=TEAL, width=4)
        d.polygon(b_top, fill=GOLD_SOFT, outline=GOLD, width=4)
        d.text((260, 392), "Base △ (3, 4, 5): Area = 6", font=fnt(22, True), fill=INK, anchor="mm")
        d.text((370, 295), "h = 8", font=fnt(24, True), fill=BLUE, anchor="lm")
        badge(d, 480, 195, 415, 120, "Volume = Base Area × Height\n= 6 × 8 = 48 cm³" if s == 0 else "Cut: Cut vertical edge &\nunroll all 3 lateral walls!", GOLD_SOFT, INK, GOLD, 24)
    else:
        # Unrolled 3-panel rectangle: widths 3, 4, 5 (total perimeter = 12) x height 8
        x0, y0, scale_w, h_px = 120, 195, 38, 150
        sides = [(3, BLUE_SOFT, BLUE, "3"), (4, TEAL_SOFT, TEAL, "4"), (5, PURPLE_SOFT, PURPLE, "5")]
        cur_x = x0
        for sw, bg, col, lb in sides:
            w_px = sw * scale_w
            d.rectangle((cur_x, y0, cur_x + w_px, y0 + h_px), fill=bg, outline=col, width=4)
            d.text((cur_x + w_px / 2, y0 + h_px / 2), f"{lb} × 8", font=fnt(24, True), fill=col, anchor="mm")
            cur_x += w_px
        d.text(((x0 + cur_x) / 2, y0 - 26), "1 Giant Rectangle Width = Perimeter (3 + 4 + 5 = 12)", font=fnt(23, True), fill=INK, anchor="mm")
        if s == 3:
            badge(d, 105, 378, 765, 64, "Total Surface Area = 2 × Base(6) + Perimeter(12) × 8 = 108 cm² ✓", GREEN_SOFT, GREEN, GREEN, 23)

def draw_s2_identities(d, s, p):
    if s <= 1:
        # (a+b)^2 geometric square at (130, 140), a=150, b=90 -> 240x240
        x0, y0, a, b = 135, 142, 155, 92
        d.rectangle((x0, y0, x0 + a, y0 + a), fill=BLUE_SOFT, outline=BLUE, width=4)
        d.rectangle((x0 + a, y0 + a, x0 + a + b, y0 + a + b), fill=GOLD_SOFT, outline=GOLD, width=4)
        ab_fill = GREEN_SOFT if s == 1 else WHITE
        d.rectangle((x0 + a, y0, x0 + a + b, y0 + a), fill=ab_fill, outline=GREEN, width=4)
        d.rectangle((x0, y0 + a, x0 + a, y0 + a + b), fill=ab_fill, outline=GREEN, width=4)
        d.text((x0 + a / 2, y0 + a / 2), "a²", font=fnt(34, True), fill=BLUE, anchor="mm")
        d.text((x0 + a + b / 2, y0 + a + b / 2), "b²", font=fnt(28, True), fill=GOLD, anchor="mm")
        if s == 1:
            d.text((x0 + a + b / 2, y0 + a / 2), "ab", font=fnt(28, True), fill=GREEN, anchor="mm")
            d.text((x0 + a / 2, y0 + a + b / 2), "ab", font=fnt(28, True), fill=GREEN, anchor="mm")
        badge(d, 435, 195, 465, 135, "(a + b) × (a + b) Square" if s == 0 else "✓ (a + b)² = a² + 2ab + b²\n✗ Never forget the TWO green\nab rectangles!", GREEN_SOFT if s == 1 else BLUE_SOFT, GREEN if s == 1 else BLUE, GREEN if s == 1 else BLUE, 24)
    else:
        # a^2 - b^2 difference of two squares -> (a+b)(a-b)
        x0, y0, a, b = 125, 155, 180, 75
        d.rectangle((x0, y0, x0 + a, y0 + a - b), fill=BLUE_SOFT, outline=BLUE, width=4)
        if s == 2:
            d.rectangle((x0, y0 + a - b, x0 + a - b, y0 + a), fill=PURPLE_SOFT, outline=PURPLE, width=4)
            d.rectangle((x0 + a - b, y0 + a - b, x0 + a, y0 + a), fill=RED_SOFT, outline=RED, width=3)
            d.text((x0 + a - b / 2, y0 + a - b / 2), "−b²", font=fnt(24, True), fill=RED, anchor="mm")
            badge(d, 365, 210, 520, 96, "Cut b² out of a²  ⇒  Area left = a² − b²", PURPLE_SOFT, PURPLE, PURPLE, 25)
        else:
            d.rectangle((x0 + a, y0, x0 + a + b, y0 + a - b), fill=PURPLE_SOFT, outline=PURPLE, width=4)
            d.text((x0 + (a + b) / 2, y0 - 24), "Width = a + b", font=fnt(25, True), fill=BLUE, anchor="mm")
            d.text((x0 + a + b + 16, y0 + (a - b) / 2), "Height = a − b", font=fnt(24, True), fill=PURPLE, anchor="lm")
            badge(d, 130, 365, 730, 72, "Snap side strip up  ⇒  a² − b²  ≡  (a + b)(a − b)  ✓", GREEN_SOFT, GREEN, GREEN, 28)

def draw_s2_ineq_flip(d, s, p):
    cx, y, step = 480, 275, 58
    arrow(d, cx - 6.5 * step, y, cx + 6.5 * step, y, INK, 4)
    d.line((cx, 150, cx, 355), fill=PURPLE, width=4)
    d.text((cx, 136), "Mirror at 0", font=fnt(21, True), fill=PURPLE, anchor="mm")
    for k in range(-6, 7):
        if k % 1 == 0:
            d.line((cx + k * step, y - 10, cx + k * step, y + 10), fill=INK, width=2)
            if k in (-5, -2, 0, 2, 5):
                d.text((cx + k * step, y + 32), str(k), font=fnt(24, True), fill=INK, anchor="mm")

    if s <= 1:
        d.ellipse((cx + 2 * step - 14, y - 14, cx + 2 * step + 14, y + 14), fill=BLUE)
        d.ellipse((cx + 5 * step - 14, y - 14, cx + 5 * step + 14, y + 14), fill=ORANGE)
    if s >= 1:
        arrow(d, cx + 2 * step, y - 24, cx - 2 * step, y - 24, BLUE, 5)
        arrow(d, cx + 5 * step, y - 58, cx - 5 * step, y - 58, ORANGE, 5)
    if s >= 2:
        d.ellipse((cx - 2 * step - 14, y - 14, cx - 2 * step + 14, y + 14), fill=BLUE)
        d.ellipse((cx - 5 * step - 14, y - 14, cx - 5 * step + 14, y + 14), fill=ORANGE)

    msg = [
        "Start:  2 < 5   (2 sits to the LEFT of 5)",
        "Multiply BOTH sides by −1  ⇒  Reflects across the 0-mirror!",
        "5 reflects far left to −5, while 2 reflects to −2 (−5 is left of −2!)",
        "Therefore  −2 > −5  ⇒  × or ÷ by a negative ALWAYS flips < to >! ✓"
    ][s]
    badge(d, 78, 378, 808, 66, msg, GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 23)

def draw_s2_simultaneous(d, s, p):
    # Grid on left: 2x + y = 7 and x - y = 2 intersecting at (3, 1)
    ox, oy, u = 115, 385, 48
    arrow(d, ox - 20, oy, ox + 5.5 * u, oy, INK, 3)
    arrow(d, ox, oy + 20, ox, oy - 5.2 * u, INK, 3)
    # Line 1: (1, 5) to (3.5, 0)
    d.line((ox + 1 * u, oy - 5 * u, ox + 3.5 * u, oy), fill=BLUE, width=5)
    d.text((ox + 1.1 * u, oy - 4.8 * u), "2x + y = 7", font=fnt(20, True), fill=BLUE, anchor="lm")
    # Line 2: (0, -2 clipped to (2,0)) -> (0.5, -1.5) wait (1.5, -0.5) to (5, 3)
    d.line((ox + 1.6 * u, oy + 0.4 * u, ox + 5 * u, oy - 3 * u), fill=ORANGE, width=5)
    d.text((ox + 4.3 * u, oy - 2.7 * u), "x − y = 2", font=fnt(20, True), fill=ORANGE, anchor="lm")

    ix, iy = ox + 3 * u, oy - 1 * u
    if s >= 1:
        d.ellipse((ix - 12, iy - 12, ix + 12, iy + 12), fill=RED, outline=WHITE, width=3)
        d.text((ix + 16, iy - 16), "(3, 1)", font=fnt(24, True), fill=RED, anchor="lm")

    panel = [
        "Each line has infinitely many\n(x, y) points on its own...",
        "Intersection Point (3, 1)\nsatisfies BOTH equations\nat the same time!",
        "Elimination (消元法):\n(2x + y) + (x − y) = 7 + 2\n3x = 9  ⇒  x = 3,  y = 1",
        "✓ Unique intersection = (3, 1)\n(Note: Parallel lines never meet\n⇒ No solution!)"
    ][s]
    badge(d, 435, 165, 465, 205, panel, GREEN_SOFT if s >= 2 else BLUE_SOFT, GREEN if s >= 2 else BLUE, GREEN if s >= 2 else BLUE, 24)

def draw_s2_zero_neg_index(d, s, p):
    rows = [
        ("2³ = 8   →(÷2)→   2² = 4   →(÷2)→   2¹ = 2", BLUE_SOFT, BLUE),
        ("Step down once more (÷ 2):   2⁰ = 2 ÷ 2 = 1   (✗ NOT 0!)", GOLD_SOFT, INK),
        ("Step down again (÷ 2):   2⁻¹ = 1/2 ,    2⁻² = 1/4 = 1/2²", PURPLE_SOFT, PURPLE),
        ("General Laws (a ≠ 0):   a⁰ = 1    and    a⁻ⁿ = 1 / aⁿ   ✓", GREEN_SOFT, GREEN)
    ]
    for idx in range(s + 1):
        txt, bg, fg = rows[idx]
        badge(d, 85, 128 + idx * 82, 795, 68, txt, bg, fg, fg if fg != INK else GOLD, 25)

def draw_s2_ext_polygon(d, s, p):
    cx, cy = 320, 282
    rad = [108, 62, 18, 0][s]
    cols = [RED, ORANGE, GOLD, GREEN, BLUE]
    for k in range(5):
        a_deg = k * 72 - 90
        vx = cx + rad * math.cos(math.radians(a_deg))
        vy = cy + rad * math.sin(math.radians(a_deg))
        d.pieslice((vx - 62, vy - 62, vx + 62, vy + 62), start=a_deg, end=a_deg + 72, fill=cols[k], outline=WHITE, width=3)
    if rad > 0:
        pts = [(cx + rad * math.cos(math.radians(k * 72 - 90)), cy + rad * math.sin(math.radians(k * 72 - 90))) for k in range(5)]
        d.polygon(pts, fill=WHITE, outline=INK, width=4)

    notes = [
        "5 Exterior Turn Angles\naround an n-gon",
        "Zoom out / shrink edges\nkeeping directions fixed...",
        "All exterior wedges slide\ntogether around 1 vertex...",
        "They form 1 exact full turn\n= 360° for ANY polygon! ✓"
    ][s]
    badge(d, 515, 190, 385, 155, notes, GREEN_SOFT if s == 3 else PURPLE_SOFT, GREEN if s == 3 else PURPLE, GREEN if s == 3 else PURPLE, 24)

def draw_s2_overlap_similar(d, s, p):
    # Big triangle ABC on left
    A, B, C = (220, 148), (110, 380), (350, 380)
    D = (165, 264)
    E = (285, 264)
    d.polygon([A, B, C], fill=BLUE_SOFT, outline=BLUE, width=4)
    d.line((D, E), fill=RED, width=5)
    d.text((220, 126), "A", font=fnt(22, True), fill=INK, anchor="mm")
    d.text((92, 385), "B", font=fnt(22, True), fill=INK, anchor="mm")
    d.text((368, 385), "C", font=fnt(22, True), fill=INK, anchor="mm")
    d.text((142, 262), "D", font=fnt(22, True), fill=RED, anchor="mm")
    d.text((308, 262), "E", font=fnt(22, True), fill=RED, anchor="mm")
    d.text((230, 408), "BC = 12", font=fnt(22, True), fill=BLUE, anchor="mm")

    if s >= 1:
        # Separated small triangle ADE on right!
        off = 365
        A2, D2, E2 = (A[0] + off, A[1] + 40), (D[0] + off, D[1] + 40), (E[0] + off, E[1] + 40)
        d.polygon([A2, D2, E2], fill=ORANGE_SOFT, outline=RED, width=5)
        d.text((A2[0], A2[1] - 20), "A", font=fnt(22, True), fill=RED, anchor="mm")
        d.text((D2[0] - 18, D2[1]), "D", font=fnt(22, True), fill=RED, anchor="mm")
        d.text((E2[0] + 18, E2[1]), "E", font=fnt(22, True), fill=RED, anchor="mm")
        d.text(((D2[0] + E2[0]) / 2, D2[1] + 24), "DE = 6", font=fnt(22, True), fill=RED, anchor="mm")
    if s == 2:
        badge(d, 465, 345, 420, 62, "[!] Match AD with full AB (AD + DB), NOT DB!", RED_SOFT, RED, RED, 20)
    elif s == 3:
        badge(d, 455, 340, 440, 74, "△ADE ~ △ABC (AAA)\nAD / AB  =  DE / BC  =  AE / AC  ✓", GREEN_SOFT, GREEN, GREEN, 22)

def draw_s2_pythagoras(d, s, p):
    # Outer square side a+b = 140+100 = 240
    a, b = 140, 100
    S = a + b
    # Left square: tilted c^2
    x0, y0 = 120, 155
    d.rectangle((x0, y0, x0 + S, y0 + S), fill=GOLD_SOFT, outline=INK, width=4)
    t1 = [(x0, y0), (x0 + a, y0), (x0, y0 + b)]
    t2 = [(x0 + a, y0), (x0 + S, y0), (x0 + S, y0 + a)]
    t3 = [(x0 + S, y0 + a), (x0 + S, y0 + S), (x0 + b, y0 + S)]
    t4 = [(x0, y0 + b), (x0 + b, y0 + S), (x0, y0 + S)]
    for tri in (t1, t2, t3, t4):
        d.polygon(tri, fill=TEAL_SOFT, outline=TEAL, width=3)
    d.text((x0 + S / 2, y0 + S / 2), "c²", font=fnt(38, True), fill=GOLD, anchor="mm")

    if s >= 1:
        arrow(d, 385, 275, 465, 275, PURPLE, 6)
        # Right square: 4 triangles pushed into two rectangles leaving a^2 and b^2!
        rx = 495
        d.rectangle((rx, y0, rx + S, y0 + S), fill=WHITE, outline=INK, width=4)
        # Top-left a x a square!
        d.rectangle((rx, y0, rx + a, y0 + a), fill=BLUE_SOFT, outline=BLUE, width=4)
        # Bottom-right b x b square!
        d.rectangle((rx + a, y0 + a, rx + S, y0 + S), fill=ORANGE_SOFT, outline=ORANGE, width=4)
        # Two a x b rectangles each split into 2 right triangles (same 4 teal triangles!)
        d.rectangle((rx + a, y0, rx + S, y0 + a), fill=TEAL_SOFT, outline=TEAL, width=3)
        d.line((rx + a, y0, rx + S, y0 + a), fill=TEAL, width=3)
        d.rectangle((rx, y0 + a, rx + a, y0 + S), fill=TEAL_SOFT, outline=TEAL, width=3)
        d.line((rx, y0 + a, rx + a, y0 + S), fill=TEAL, width=3)
        if s >= 2:
            d.text((rx + a / 2, y0 + a / 2), "a²", font=fnt(36, True), fill=BLUE, anchor="mm")
            d.text((rx + a + b / 2, y0 + a + b / 2), "b²", font=fnt(32, True), fill=ORANGE, anchor="mm")
    if s == 3:
        badge(d, 200, 405, 560, 52, "Same 4 Triangles Subtracted  ⇒  a² + b² = c²  ✓", GREEN_SOFT, GREEN, GREEN, 26)

def draw_s2_cylinder_unroll(d, s, p):
    if s <= 1:
        cx, y_top, rx, ry, h = 285, 185, 95, 34, 155
        d.rectangle((cx - rx, y_top, cx + rx, y_top + h), fill=BLUE_SOFT, outline=BLUE, width=4)
        d.ellipse((cx - rx, y_top + h - ry, cx + rx, y_top + h + ry), fill=BLUE_SOFT, outline=BLUE, width=4)
        d.ellipse((cx - rx, y_top - ry, cx + rx, y_top + ry), fill=GOLD_SOFT, outline=RED, width=6)
        d.text((cx, y_top), "Top πr² (Rim = 2πr)", font=fnt(20, True), fill=RED, anchor="mm")
        d.text((cx + rx + 18, y_top + h / 2), "h", font=fnt(28, True), fill=BLUE, anchor="lm")
        if s == 1:
            d.line((cx, y_top + ry, cx, y_top + h + ry), fill=RED, width=4)
            badge(d, 475, 215, 415, 105, "Cut: Unzip vertical seam &\npop off the 2 circular lids!", ORANGE_SOFT, ORANGE, ORANGE, 24)
        else:
            badge(d, 475, 215, 415, 105, "Red rim wraps all the way\naround circle = 2πr", BLUE_SOFT, BLUE, BLUE, 24)
    else:
        # Unrolled net: top circle, 2*pi*r x h rectangle, bottom circle
        d.rectangle((225, 215, 685, 345), fill=BLUE_SOFT, outline=BLUE, width=4)
        d.line((225, 215, 685, 215), fill=RED, width=7)
        d.text((455, 280), "Curved Surface = 2πr × h", font=fnt(27, True), fill=BLUE, anchor="mm")
        d.text((455, 192), "Red Circle Rim Stretches Straight = 2πr", font=fnt(22, True), fill=RED, anchor="mm")
        d.ellipse((95, 132, 185, 222), fill=GOLD_SOFT, outline=GOLD, width=4)
        d.text((140, 177), "πr²", font=fnt(22, True), fill=INK, anchor="mm")
        d.ellipse((95, 338, 185, 428), fill=GOLD_SOFT, outline=GOLD, width=4)
        d.text((140, 383), "πr²", font=fnt(22, True), fill=INK, anchor="mm")
        if s == 3:
            badge(d, 235, 372, 650, 68, "Total Surface Area = 2πr² + 2πrh  ✓", GREEN_SOFT, GREEN, GREEN, 27)

def draw_s2_trig_scale(d, s, p):
    ox, oy = 115, 378
    scales = [1] if s == 0 else ([1, 2, 2.8] if s == 1 else [2.5])
    for sc in scales:
        adj = int(145 * sc)
        opp = int(84 * sc)
        d.polygon([(ox, oy), (ox + adj, oy), (ox + adj, oy - opp)], fill=BLUE_SOFT if sc == scales[-1] else None, outline=BLUE, width=4)
        d.rectangle((ox + adj - 18, oy - 18, ox + adj, oy), outline=INK, width=3)
    d.text((ox + 54, oy - 16), "θ=30°", font=fnt(21, True), fill=RED, anchor="mm")

    if s == 0:
        d.text((ox + 162, oy - 42), "Opp = 1", font=fnt(23, True), fill=ORANGE, anchor="lm")
        d.text((ox + 62, oy - 62), "Hyp = 2", font=fnt(23, True), fill=PURPLE, anchor="mm")
        badge(d, 480, 210, 415, 96, "30° Right Triangle:\nOpp / Hyp = 1 / 2 = 0.5", BLUE_SOFT, BLUE, BLUE, 25)
    elif s == 1:
        badge(d, 545, 165, 360, 160, "Scale 2×:  2 / 4 = 0.5\nScale 2.8×:  2.8 / 5.6 = 0.5\nSimilar triangles keep the\nEXACT same ratio!", GREEN_SOFT, GREEN, GREEN, 23)
    elif s == 2:
        d.text((ox + int(145 * 2.5) + 14, oy - int(42 * 2.5)), "Opposite (對邊)", font=fnt(24, True), fill=ORANGE, anchor="lm")
        d.text((ox + int(72 * 2.5), oy + 28), "Adjacent (鄰邊)", font=fnt(24, True), fill=TEAL, anchor="mm")
        d.text((ox + int(65 * 2.5) - 20, oy - int(48 * 2.5) - 16), "Hypotenuse (斜邊)", font=fnt(24, True), fill=PURPLE, anchor="mm")
    else:
        badge(d, 520, 155, 385, 225, "SOH · CAH · TOA\nsin θ = Opp / Hyp\ncos θ = Adj / Hyp\ntan θ = Opp / Adj ✓", GREEN_SOFT, GREEN, GREEN, 26)


# ==============================================================================
# Complete 36-GIF Storyboard Catalog Specification
# ==============================================================================

GIF_SPECS = [
    # --- 18 PRIMARY P.1 - P.6 GIFS ---
    {
        "id": "GIF-P1-Make10", "unitId": "P1-02", "gradeTag": "P.1 · MC 1A",
        "titleEn": "Number Bonds & Make-10 (9 + 6)", "titleZh": "數合分圖與湊十法",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "chii_beetle_suit.png", "mascotLabel": "Explorer Chiikawa",
        "mascotTips": ["9 in frame\n+ 6 outside!", "Split 6 into\n1 and 5!", "Hop 1 in\nto make 10!", "10 + 5 = 15!\nEasy!"],
        "captions": [
            ("9 counters fill 9 slots of the Ten-Frame, with 6 outside.", "十格陣入面有 9 粒，出面仲有 6 粒，差 1 格就湊夠 10。"),
            ("Use a Number Bond to split 6 into 1 and 5.", "用數合分圖（Number Bond）將 6 拆開做 1 同 5。"),
            ("1 hops into the empty slot to complete 1 full Ten!", "1 跳入最後一個空格，剛好湊成一整盒 10！"),
            ("10 plus the remaining 5 gives 15 instantly!", "10 加埋剩低嘅 5，一眼睇出等於 15！")
        ],
        "fn": draw_p1_make10
    },
    {
        "id": "GIF-P1-NonZeroRuler", "unitId": "P1-11", "gradeTag": "P.1 · MC 1B",
        "titleEn": "Measuring When Not Starting at 0", "titleZh": "唔由 0 開始度長度",
        "accent": TEAL, "soft": TEAL_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["Starts at 4,\nnot 0!", "Slide left\nto 0 cm!", "Count the\ngap: 16 − 4", "True length\nis 12 cm!"],
        "captions": [
            ("The ribbon runs from 4 cm to 16 cm — its length is NOT 16 cm!", "絲帶由 4 cm 去到 16 cm——因為唔係由 0 開始，長度唔係 16 cm！"),
            ("Sliding the ribbon left by 4 cm lines it up from 0 cm to 12 cm.", "將絲帶向左平移 4 cm 對齊 0 刻度，尾端剛好指住 12 cm。"),
            ("Without moving the ruler, we subtract: End mark − Start mark.", "唔使真係移把尺：直接用「尾刻度 − 頭刻度」（16 − 4）。"),
            ("16 cm − 4 cm = 12 cm.", "16 cm − 4 cm = 12 cm，呢個先係真正長度！")
        ],
        "fn": draw_p1_ruler
    },
    {
        "id": "GIF-P2-BorrowZero", "unitId": "P2-05", "gradeTag": "P.2 · MC 2A",
        "titleEn": "Subtracting Across Zero (503 − 278)", "titleZh": "隔零退位減法拆解",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_shisa_shopkeeper.png", "mascotLabel": "Shopkeeper Shisa",
        "mascotTips": ["Tens place\nis 0!", "1 Hundred\n= 10 Tens!", "1 Ten\n= 10 Ones!", "4|9|13 − 278\n= 225!"],
        "captions": [
            ("3 ones cannot subtract 8, and the Tens column has 0!", "個位 3 唔夠減 8，想向十位借但十位係 0！"),
            ("First unpack 1 Hundred into 10 Tens (5|0|3 becomes 4|10|3).", "先向百位借 1 百拆成 10 個十（5|0|3 變成 4 百 | 10 十 | 3 個一）。"),
            ("Now unpack 1 of those 10 Tens into 10 Ones (4|9|13)!", "再喺 10 個十入面借 1 個十拆成 10 個一（變成 4 | 9 | 13）！"),
            ("Subtract each column smoothly: 4−2=2, 9−7=2, 13−8=5 → 225.", "逐行相減：百位 2、十位 2、個位 5，答案係 225！")
        ],
        "fn": draw_p2_borrow_zero
    },
    {
        "id": "GIF-P2-ClockDrift", "unitId": "P2-12", "gradeTag": "P.2 · MC 2B",
        "titleEn": "Why 2:45 Is Not 3:45 (Hour-Hand Drift)", "titleZh": "時針隨分鐘慢慢移動（2:45 陷阱）",
        "accent": ORANGE, "soft": ORANGE_SOFT, "sprite": "math_usagi_sprinter.png", "mascotLabel": "Timekeeper Usagi",
        "mascotTips": ["2:00 starts\nat 2!", "At 2:30,\nhalfway!", "At 2:45,\nnear 3!", "Don't say\n3:45!"],
        "captions": [
            ("At 2:00, the short hour hand points straight at 2.", "2:00 正點時，短時針正正指住 2。"),
            ("By 2:30, the hour hand has drifted halfway between 2 and 3.", "去到 2:30，時針亦跟住走咗一半，去到 2 同 3 中間。"),
            ("At 2:45, the hour hand is 3/4 of the way toward 3 (looks close to 3!).", "去到 2:45，時針走咗四分三路程，好貼近 3 字但未過 3！"),
            ("Until the minute hand hits 12, it is still in the 2 o'clock hour: 2:45!", "分針未到 12 之前都仲係 2 點幾——所以係 2:45，千祈唔好讀錯 3:45！")
        ],
        "fn": draw_p2_clock
    },
    {
        "id": "GIF-P3-RemainderContext", "unitId": "P3-03", "gradeTag": "P.3 · MC 3A",
        "titleEn": "Remainders: Full Bags vs Seats (30 ÷ 4)", "titleZh": "餘數情境：裝滿袋 vs 坐車向上取整",
        "accent": GREEN, "soft": GREEN_SOFT, "sprite": "math_momonga_detective.png", "mascotLabel": "Detective Momonga",
        "mascotTips": ["30 ÷ 4 =\n7 R 2!", "Full bags?\nDrop R 2!", "Kids in taxis?\nCan't leave 2!", "7 + 1 =\n8 taxis!"],
        "captions": [
            ("30 ÷ 4 gives quotient 7 with remainder 2.", "30 ÷ 4 得出商係 7，餘數係 2。但答 7 定 8 要睇題目情境！"),
            ("Asking 'How many FULL bags of 4?': 2 apples can't fill a bag → 7.", "問「最多裝滿幾袋」：剩低 2 個裝唔滿一袋，答案係 7 袋。"),
            ("Asking 'How many 4-seat taxis for 30 children?': 2 children still need a ride!", "問「最少要幾架 4 人車載晒所有人」：剩低 2 個同學唔可以留低唔載！"),
            ("Add 1 more taxi for the remaining 2 children → 7 + 1 = 8 taxis!", "要開多 1 架車載埋最後 2 人 → 7 + 1 = 8 架車！")
        ],
        "fn": draw_p3_remainder
    },
    {
        "id": "GIF-P3-EquivFrac", "unitId": "P3-05", "gradeTag": "P.3 · MC 3B",
        "titleEn": "Equivalent Fractions by Equal Slicing", "titleZh": "切分圖解等值分數",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_rakko_master.png", "mascotLabel": "Master Rakko",
        "mascotTips": ["Start with\n1 / 2!", "Cut ×2 →\n2 / 4!", "Cut ×4 →\n4 / 8!", "Same size\namount!"],
        "captions": [
            ("Shade 1 out of 2 equal parts: that is 1/2 of the bar.", "將長條平均分 2 份塗色 1 份，就係 1/2。"),
            ("Cut every piece into 2 smaller equal pieces → 2 out of 4 (2/4).", "將每一份再平均切開 2 小份 → 塗色部分變成 4 份入面嘅 2 份（2/4）。"),
            ("Cut again into 8 equal pieces → 4 out of 8 (4/8).", "再平均切成 8 小份 → 塗色部分係 8 份入面嘅 4 份（4/8）。"),
            ("Multiplying numerator & denominator by the same number keeps value unchanged!", "塗色總長度完全冇變！分子分母同乘一個數，分數值不變。")
        ],
        "fn": draw_p3_equiv_frac
    },
    {
        "id": "GIF-P4-LShapePerim", "unitId": "P4-08", "gradeTag": "P.4 · MC 4A",
        "titleEn": "L-Shape Perimeter by Edge Pushing", "titleZh": "平移推邊法秒計 L 形周界",
        "accent": TEAL, "soft": TEAL_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["Missing inner\nlengths?", "Push horizontal\nstep UP!", "Push vertical\nstep RIGHT!", "2×(10+8)\n= 36 cm!"],
        "captions": [
            ("An L-shape only gives outer width 10 cm and height 8 cm.", "凹角 L 形只俾咗外闊 10 cm 同外高 8 cm，入面兩條短邊冇寫數字。"),
            ("Push the inner horizontal step UP to complete the 10 cm top edge!", "將凹入去嘅橫邊向上推到頂，同上面條邊剛好拼成完整 10 cm！"),
            ("Push the inner vertical step RIGHT to complete the 8 cm right edge!", "再將凹入去嘅直邊向右推到邊，同下面條邊剛好拼成完整 8 cm！"),
            ("The boundary equals the full 10 × 8 rectangle: 2 × (10 + 8) = 36 cm!", "周界同完整長方形一模一樣：2 × (10 + 8) = 36 cm！（注意：面積就唔同！）")
        ],
        "fn": draw_p4_lshape
    },
    {
        "id": "GIF-P4-BarCompare", "unitId": "P4-05", "gradeTag": "P.4 · MC 4A",
        "titleEn": "Singapore Comparison Bar Model (Sum & Difference)", "titleZh": "新加坡比較棒形圖（和差問題）",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Bar-Model Usagi",
        "mascotTips": ["Draw equal\n1-unit bars!", "Spot the\n+18 tail!", "Snip 18:\n86 − 18 = 68", "68 ÷ 2 =\n34 each!"],
        "captions": [
            ("Draw two equal '1 unit' bars, then attach '+18' onto Ken's bar.", "先畫兩條一樣長嘅「1 份」棒形圖，再喺 Ken 尾端加多一截「+18」。"),
            ("Total 86 = 2 equal units + 18 (dividing 86 by 2 right away is wrong!).", "總數 86 = 2 份 + 18（如果直接 86 ÷ 2 就會計錯！）。"),
            ("Snip off the extra 18 first: 86 − 18 = 68 leaves 2 equal units!", "用剪刀剪走多出嚟嘅 18：86 − 18 = 68，剩低剛好係 2 份一樣長嘅棒！"),
            ("1 unit = 68 ÷ 2 = 34 (May = 34, Ken = 34 + 18 = 52).", "1 份 = 68 ÷ 2 = 34 → May 有 34 張，Ken 有 34 + 18 = 52 張！")
        ],
        "fn": draw_p4_bar_compare
    },
    {
        "id": "GIF-P5-UnlikeFrac", "unitId": "P5-02", "gradeTag": "P.5 · MC 5A",
        "titleEn": "Why Unlike Fractions Need a Common Grid (1/3 + 1/4)", "titleZh": "點解異分母相加要先通分（1/3 + 1/4）",
        "accent": ORANGE, "soft": ORANGE_SOFT, "sprite": "math_shisa_shopkeeper.png", "mascotLabel": "Chef Shisa",
        "mascotTips": ["1/3 and 1/4\ndifferent size!", "Slice both\ninto 12ths!", "4/12 + 3/12\nsame grid!", "Total =\n7 / 12!"],
        "captions": [
            ("1/3 and 1/4 have different slice sizes — never add 1+1 over 3+4!", "1/3 同 1/4 每份大細唔同——千祈唔好分子加分子、分母加分母變 2/7！"),
            ("Overlay both squares with a 3 × 4 grid to make 12 equal twelfths.", "將兩個正方形都加上 3 × 4 網格，統一變成 12 等份（LCM = 12）。"),
            ("Now 1/3 = 4/12 and 1/4 = 3/12 — every small box is identical!", "通分之後 1/3 = 4/12，1/4 = 3/12，每一小格大細完全一樣！"),
            ("Combine the shaded twelfths: 4/12 + 3/12 = 7/12.", "將塗色格數加埋：4/12 + 3/12 = 7/12！")
        ],
        "fn": draw_p5_unlike_frac
    },
    {
        "id": "GIF-P5-FracDivide", "unitId": "P5-04", "gradeTag": "P.5 · MC 5A",
        "titleEn": "Why Dividing by 2/3 Multiplies by 3/2", "titleZh": "點解分數除法要「乘倒數」（2 ÷ 2/3）",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Alchemist Usagi",
        "mascotTips": ["How many 2/3\nin 2 wholes?", "Slice into\n2×3 = 6 thirds", "Group by 2:\n6 ÷ 2 = 3!", "That's why\n× 3/2 works!"],
        "captions": [
            ("2 ÷ 2/3 asks: 'How many scoops of size 2/3 fit inside 2 wholes?'", "2 ÷ 2/3 嘅真正意思係：「2 個完整長條入面，裝到幾多個 2/3？」"),
            ("First slice each whole into 3 thirds → 2 × 3 = 6 thirds.", "第一步（×3）：每個整體切成 3 份三分之一 → 共有 2 × 3 = 6 小格。"),
            ("Each scoop needs 2 thirds, so group by 2 → 6 ÷ 2 = 3 scoops!", "第二步（÷2）：每 2 小格裝成一勺 → 6 ÷ 2 = 剛好裝成 3 勺！"),
            ("Multiplying by 3 then dividing by 2 is multiplying by the reciprocal 3/2!", "先乘 3 再除 2，寫成一個分數就係「乘以倒數 3/2」！")
        ],
        "fn": draw_p5_frac_divide
    },
    {
        "id": "GIF-P5-BeforeAfterBar", "unitId": "P5-11", "gradeTag": "P.5 · MC 5B",
        "titleEn": "Before-and-After Internal Transfer Bar Model", "titleZh": "內部轉移前後棒形圖（總和與份數守恆）",
        "accent": GOLD, "soft": GOLD_SOFT, "sprite": "shisa_sparkle.png", "mascotLabel": "Ratio Coach Shisa",
        "mascotTips": ["3 units vs\n1 unit!", "Move 1 unit\ndown!", "Both become\n2 units!", "1 unit =\n$15!"],
        "captions": [
            ("Before: Usagi has 3 times Shisa's money (3 units vs 1 unit; total 4 units).", "轉移前：Usagi 係 Shisa 嘅 3 倍（3 份對 1 份，相差 2 份，合共 4 份）。"),
            ("When Usagi gives $15 to Shisa, 1 unit slides down (total stays 4 units!).", "Usagi 俾 $15 Shisa 之後兩人一樣多——只需移 1 份落去（唔係移 2 份！）。"),
            ("After: Both hold 2 equal units!", "轉移後：總份數仍然係 4 份，兩人平分各得 2 份！"),
            ("The transferred 1 unit equals $15 → Usagi originally had 3 × $15 = $45!", "移過去嗰 1 份就等於 $15 → Usagi 原本有 3 × $15 = $45！")
        ],
        "fn": draw_p5_before_after
    },
    {
        "id": "GIF-P5-ParaTriTrapArea", "unitId": "P5-09", "gradeTag": "P.5 · MC 5A",
        "titleEn": "Cut-and-Slide Area: Parallelogram, Triangle & Trapezium", "titleZh": "割補法推導平行四邊形、三角形及梯形面積",
        "accent": GREEN, "soft": GREEN_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["Use ⊥ height,\nNOT slant!", "Slide △ to\nmake b × h!", "Triangle is\nhalf: bh/2!", "2 Trapeziums\n= (a+b)h!"],
        "captions": [
            ("Always measure perpendicular height h (at 90° to base b), never the slant side!", "計面積一定要搵同底成直角（90°）嘅垂直高 h，斜邊係干擾數字！"),
            ("Cut off the left right-triangle and slide it right → forms a b × h rectangle!", "切開左邊直角三角形平移去右邊 → 完美拼成長方形，面積 = 底 × 高！"),
            ("A diagonal splits any parallelogram into 2 congruent triangles → ½ × b × h.", "一條對角線將平行四邊形平分做 2 個全等三角形 → 三角形面積 = 底 × 高 ÷ 2。"),
            ("Flip & join 2 identical trapeziums → parallelogram of base (a + b) → (a+b)h ÷ 2!", "兩個一模一樣嘅梯形倒轉拼埋 → 變成底長 (上底+下底) 嘅平行四邊形，再除以 2！")
        ],
        "fn": draw_p5_area_cut
    },
    {
        "id": "GIF-P5-NetFold3D", "unitId": "P5-07", "gradeTag": "P.5 · MC 5B",
        "titleEn": "3D Cube Net Folding & Opposite-Face Rule", "titleZh": "立體摺紙圖樣摺合與對面規律",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_rakko_master.png", "mascotLabel": "3D Master Rakko",
        "mascotTips": ["Skip 1 box\n= opposite!", "Fold 4 walls\nup 90°!", "6F · 12E\n· 8V!", "Same-side\nflaps crash!"],
        "captions": [
            ("On a straight strip of a cube net, opposite faces always skip 1 square.", "喺正方體摺紙圖樣同一行入面，每隔一格嘅兩個正方形摺起後必定係對面！"),
            ("Hinge the 4 surrounding squares upward by 90° around the base.", "以中間正方形做底，將四周嘅面向上摺起 90° 做四面牆。"),
            ("Fold the lid over the top → 6 Faces, 12 Edges, 8 Vertices!", "再將最頂一格蓋埋封頂 → 成為 6 個面、12 條棱、8 個頂點嘅正方體！"),
            ("Trap Net: If both side flaps sit on the SAME side of a 4-row, they collide!", "常見陷阱：4 格長條如果兩塊翼都喺同一邊，摺起會重疊相撞，另一邊會穿窿！")
        ],
        "fn": draw_p5_net_fold
    },
    {
        "id": "GIF-P6-CircleWedges", "unitId": "P6-04", "gradeTag": "P.6 · MC 6A",
        "titleEn": "Why Circle Area Equals πr² (Wedge Rearrangement)", "titleZh": "圓面積 πr² 扇形拼合推導",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["Rim = 2πr,\nhalf = πr!", "Slice into\n12 wedges!", "Interlock\nup & down!", "πr × r\n= πr²!"],
        "captions": [
            ("A circle of radius r has circumference C = 2πr (half-circumference = πr).", "半徑係 r 嘅圓，全條圓周長 2πr，即係半條圓周等於 πr。"),
            ("Slice the circle into equal alternating blue and gold sectors.", "將個圓好似切薄餅咁平均切成藍、金相間嘅等份扇形。"),
            ("Unroll and interlock the blue and gold wedges teeth-to-teeth!", "將藍色同金色扇形一上一下交錯扣埋一齊！"),
            ("It forms a near-rectangle of width πr and height r → Area = πr × r = πr²!", "拼出近似長方形：闊度係半圓周 πr，高度係半徑 r → 面積 = πr × r = πr²！")
        ],
        "fn": draw_p6_circle_wedges
    },
    {
        "id": "GIF-P6-WaterDisplace", "unitId": "P6-08", "gradeTag": "P.6 · MC 6B",
        "titleEn": "Water Displacement Method (1 cm³ = 1 mL)", "titleZh": "排水法求不規則立體體積",
        "accent": TEAL, "soft": TEAL_SOFT, "sprite": "math_chii_scientist.png", "mascotLabel": "Scientist Chiikawa",
        "mascotTips": ["Start depth\n= 8 cm", "Drop stone\nall the way!", "Use RISE 3 cm,\nnot 11 cm!", "20×15×3 =\n900 cm³!"],
        "captions": [
            ("Before dropping the stone, water in the 20 × 15 cm tank is 8 cm deep.", "放石頭之前，底面積 20 × 15 cm 嘅水缸水深係 8 cm。"),
            ("The submerged stone pushes water upward from 8 cm to 11 cm.", "石頭完全浸入水後，將水推高，水位由 8 cm 升到 11 cm。"),
            ("Trap Alert: Only the NEW risen layer (11 − 8 = 3 cm) equals the stone!", "防伏重點：石頭體積只等於「上升咗嗰一層水（11 − 8 = 3 cm）」，唔好乘 11！"),
            ("Stone Volume = Base × Rise = 20 × 15 × 3 = 900 cm³ (= 900 mL).", "石頭體積 = 底面積 × 水位升幅 = 20 × 15 × 3 = 900 cm³（即 900 mL）！")
        ],
        "fn": draw_p6_water_displace
    },
    {
        "id": "GIF-P6-TravelGraph", "unitId": "P6-09", "gradeTag": "P.6 · MC 6B",
        "titleEn": "Reading Travel Graphs & Average Speed Trap", "titleZh": "行程圖斜率、水平休息段與平均速率",
        "accent": ORANGE, "soft": ORANGE_SOFT, "sprite": "math_usagi_sprinter.png", "mascotLabel": "Sprinter Usagi",
        "mascotTips": ["Steep line\n= fast!", "Flat line\n= resting!", "Gentler\n= slower!", "Include rest\nin Total Time!"],
        "captions": [
            ("Steep upward line: covering 14 km in 1 hour (speed = 14 km/h).", "斜率愈斜代表跑得愈快：頭 1 小時行咗 14 km（速率 14 km/h）。"),
            ("Flat horizontal segment: time keeps ticking, distance stays 14 km = RESTING!", "水平橫線唔係勻速行緊，而係距離冇變過 = 停低休息緊！"),
            ("Gentler upward slope: +7 km over the next 1.5 hours.", "後面斜線較平緩：再用 1.5 小時行多 7 km（總距離 21 km）。"),
            ("Whole-trip Average Speed = Total Distance ÷ Total Time (including rest!).", "全程平均速率 = 總距離 ÷ 總時間（必須計埋中間休息嗰 1 小時！）= 21 ÷ 3.5 = 6 km/h。")
        ],
        "fn": draw_p6_travel_graph
    },
    {
        "id": "GIF-P6-BarToAlgebra", "unitId": "P6-10", "gradeTag": "P.6 → S.1 Bridge",
        "titleEn": "From Singapore Bar Model to Algebraic Equation", "titleZh": "由小學棒形圖無縫過渡到代數方程",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Wizard Usagi",
        "mascotTips": ["3 equal [?]\nbars + 8!", "Rename [?]\nas letter x!", "Take 8 off\nboth sides!", "21 ÷ 3\n⇒ x = 7!"],
        "captions": [
            ("In Primary 4–5, we draw 3 equal '[ ? ]' bars plus 8 making 29.", "小學棒形圖：3 格一樣大嘅「?」再加 8，總長等於 29。"),
            ("Algebra simply gives '[ ? ]' a short name x → 3x + 8 = 29!", "代數其實一啲都唔神秘：只係將每個「?」改名叫 x → 寫成 3x + 8 = 29！"),
            ("Remove 8 from both top and bottom to keep balance: 3x = 29 − 8 = 21.", "上下同時拎走 8 保持平衡（左右同減 8）：3x = 29 − 8 = 21。"),
            ("Split 21 equally among the 3 x-bars: x = 21 ÷ 3 = 7!", "將 21 平均分落 3 格 x：x = 21 ÷ 3 = 7！")
        ],
        "fn": draw_p6_bar_algebra
    },
    {
        "id": "GIF-P6-TruncatedAxis", "unitId": "P6-14", "gradeTag": "P.6 · MC 6B",
        "titleEn": "Misleading Statistics: Truncated Vertical Axis", "titleZh": "統計誤用：唔由 0 開始嘅縱軸陷阱",
        "accent": RED, "soft": RED_SOFT, "sprite": "math_momonga_detective.png", "mascotLabel": "Detective Momonga",
        "mascotTips": ["Aha! Axis\nstarts at 85!", "Zoom down\ntoward 0...", "90 vs 100 is\nalmost equal!", "Always check\nthe 0 mark!"],
        "captions": [
            ("Because the vertical axis starts at 85, Shop B (100) looks 3× Shop A (90)!", "因為縱軸由 85 開始截斷咗，令 100 睇落好似高過 90 足足三倍咁誇張！"),
            ("Extend the vertical axis back down toward zero...", "將鏡頭拉遠，還原由 0 開始嘅完整縱軸刻度……"),
            ("From baseline 0, 90 and 100 are nearly the same height (+11% only)!", "由 0 計起，90 同 100 兩條柱其實差唔多高（只係多約 11%，唔係 3 倍）！"),
            ("Always inspect the vertical axis start and scale interval first!", "睇統計圖第一眼，一定要檢查縱軸係咪由 0 開始同埋刻度間距有冇被扭曲！")
        ],
        "fn": draw_p6_truncated_axis
    },

    # --- 18 SECONDARY S.1 - S.2 GIFS ---
    {
        "id": "GIF-S1-NegMultiply", "unitId": "S1-01", "gradeTag": "S.1 · DM 1A",
        "titleEn": "Directed Numbers: Why (−3) × (−2) = +6", "titleZh": "點解「負負得正」：(−3) × (−2) = +6",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_usagi_sprinter.png", "mascotLabel": "Sprinter Usagi",
        "mascotTips": ["+3 × +2\nwalks right!", "−3 faces\nLEFT (−)!", "×(−2) walks\nBACKWARDS!", "Lands on\n+6!"],
        "captions": [
            ("(+3) × (+2): Face Right (+), walk forward 2 steps of 3 → lands at +6.", "(+3) × (+2)：面向右邊正方向，向前行 2 步（每步 3 格）→ 去到 +6。"),
            ("(−3) × (+2): First minus turns Usagi to face LEFT (−), walk forward → −6.", "(−3) × (+2)：第一個負號令 Usagi 轉身面向左邊負方向，向前行 2 步 → 去到 −6。"),
            ("(−3) × (−2): Facing LEFT (−), the second minus commands 'Walk BACKWARDS!'", "(−3) × (−2)：面向左邊時，乘以 (−2) 代表「倒後行 2 步」！"),
            ("Facing left while walking backwards moves RIGHT onto +6!", "面向左再倒後退，身體就會向右移返去正數區，停喺 +6（負負得正）！")
        ],
        "fn": draw_s1_neg_mul
    },
    {
        "id": "GIF-S1-VennHcfLcm", "unitId": "S1-02", "gradeTag": "S.1 · DM 1A",
        "titleEn": "Prime-Power Venn Diagram for HCF & LCM", "titleZh": "質因數溫氏圖秒懂 HCF（取小）與 LCM（取大）",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_rakko_master.png", "mascotLabel": "Master Rakko",
        "mascotTips": ["Factor into\nprimes!", "Overlap =\nHCF (12)!", "Outer wings\n×2 and ×3!", "All regions =\nLCM (72)!"],
        "captions": [
            ("Write prime factorizations: 24 = 2³ × 3¹ and 36 = 2² × 3².", "先做質因數分解：24 = 2³ × 3¹，36 = 2² × 3²。"),
            ("HCF is the Venn intersection (shared primes = lowest powers): 2² × 3¹ = 12.", "HCF 係兩圓重疊共有部分（每個共同質因數取較小次方）：2² × 3¹ = 12。"),
            ("Left wing keeps 24's extra ×2; right wing keeps 36's extra ×3.", "左邊月牙放 24 多出嚟嘅 ×2；右邊月牙放 36 多出嚟嘅 ×3。"),
            ("LCM multiplies ALL Venn regions without double-counting overlap: 2³ × 3² = 72!", "LCM 係三個區域乘晒（唔會重複乘中間！即取較大次方）：2³ × 3² = 72！")
        ],
        "fn": draw_s1_venn_hcflcm
    },
    {
        "id": "GIF-S1-LikeTermsDim", "unitId": "S1-03", "gradeTag": "S.1 · DM 1A",
        "titleEn": "Algebra Tiles: Why x² and x Cannot Combine", "titleZh": "代數方塊圖解：點解 x² 同 x 唔可以合併",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Wizard Usagi",
        "mascotTips": ["x² is a\n2D square!", "x is a\n1D rod!", "2D ≠ 1D\nCan't merge!", "Keep as\n2x² + 3x!"],
        "captions": [
            ("Picture x as a 1D rod of length x, and x² as a 2D square tile of area x × x.", "將 x 想像成一條長 x 嘅一維長條，而 x² 係邊長 x 嘅二維正方形面積磚。"),
            ("Identical shapes group cleanly: 2 squares = 2x², and 3 rods = 3x.", "同類形狀先可以數埋一齊：2 塊大正方形 = 2x²，3 條長條 = 3x。"),
            ("You can never merge a 1D length rod into a 2D area square (2x² + 3x ≠ 5x³!).", "一維長度同二維面積唔同維度，絕對唔可以夾硬加埋變 5x³！"),
            ("Only terms with the exact same letters AND powers are Like Terms!", "只有「字母完全相同」而且「次方完全一樣」先係同類項（Like Terms）！")
        ],
        "fn": draw_s1_like_terms
    },
    {
        "id": "GIF-S1-EqClearDenom", "unitId": "S1-04", "gradeTag": "S.1 · DM 1A",
        "titleEn": "Clearing Fractions & Invisible Bracket Sign-Flip", "titleZh": "解分數方程去分母與「隱形括號」變號陷阱",
        "accent": ORANGE, "soft": ORANGE_SOFT, "sprite": "math_momonga_detective.png", "mascotLabel": "Detective Momonga",
        "mascotTips": ["Denominators\n2 and 3!", "Multiply ALL\nterms by 6!", "Watch −2(x−3)\n→ +6!", "x = −3\nsolved!"],
        "captions": [
            ("Equation with fractional numerators: (x + 1)/2 − (x − 3)/3 = 1.", "遇到帶分數線嘅一元一次方程：(x + 1)/2 − (x − 3)/3 = 1。"),
            ("Multiply EVERY term on both sides (including RHS 1!) by LCM(2, 3) = 6.", "左右每一項（千祈唔好漏咗右邊個 1！）同乘分母 LCM = 6 去分母。"),
            ("Fraction bar acts as invisible brackets: −2(x − 3) expands to −2x + 6!", "分數線等於隱形括號：−2(x − 3) 拆括號時 −2 × (−3) 必須變正號 +6！"),
            ("Collect like terms: x + 9 = 6 ⇒ x = −3.", "合併同類項：x + 9 = 6 ⇒ x = −3（代入驗算左邊 (−1) − (−2) = 1 啱晒！）。")
        ],
        "fn": draw_s1_clear_denom
    },
    {
        "id": "GIF-S1-PctUpDownTrap", "unitId": "S1-06", "gradeTag": "S.1 · DM 1B",
        "titleEn": "Why +20% Then −20% Gives 96%, Not 100%", "titleZh": "點解先加 20% 再減 20% 會蝕咗變 96%？",
        "accent": GOLD, "soft": GOLD_SOFT, "sprite": "math_shisa_shopkeeper.png", "mascotLabel": "Shopkeeper Shisa",
        "mascotTips": ["Start at\n$100!", "+20% grows\nto $120!", "20% of $120\nis $24!", "Ends at $96\n(−4% loss)!"],
        "captions": [
            ("Start with an item priced at $100.", "假設貨品原本標價 $100。"),
            ("Increasing by 20% adds 20% of $100 (+$20), creating a NEW base of $120.", "先加價 20%（+$20），新價錢變成更大嘅基數 $120。"),
            ("Now −20% takes 20% of the LARGER $120 base (= −$24, not −$20!).", "之後再減 20%，係喺更大嘅 $120 入面扣走 20%（即扣 $24，唔係扣 $20！）。"),
            ("$120 − $24 = $96 (1.2 × 0.8 = 0.96) — a net 4% decrease!", "$120 − $24 = $96（1.2 × 0.8 = 0.96），結果比原價少咗 4%！")
        ],
        "fn": draw_s1_pct_updown
    },
    {
        "id": "GIF-S1-ParallelSlide", "unitId": "S1-08", "gradeTag": "S.1 · DM 1B",
        "titleEn": "Parallel Lines: Sliding Angle Proof of F, Z & C", "titleZh": "平行線同位角（F）、內錯角（Z）與同旁內角（C）",
        "accent": TEAL, "soft": TEAL_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["AB ∥ CD cut\nby line!", "Slide down →\nF equal!", "Flip across →\nZ equal!", "Pair on C →\nsum 180°!"],
        "captions": [
            ("Parallel lines AB ∥ CD have the exact same direction along the transversal.", "因為 AB ∥ CD 方向完全一致，截線穿過兩條線時傾斜度一模一樣。"),
            ("Slide the 65° wedge down the transversal: Corresponding ∠s (F) = 65°!", "將上面隻 65° 角沿截線滑落去完美重疊：同位角相等（corr. ∠s, AB ∥ CD）！"),
            ("Vertically opposite flip inside the parallel lines: Alternate ∠s (Z) = 65°!", "再對頂反過去平行線內側：內錯角相等（alt. ∠s, AB ∥ CD）= 65°！"),
            ("Adjacent on straight line (180° − 65° = 115°): Interior ∠s (C) sum to 180°!", "同一直線鄰角互補（180° − 65° = 115°）：同旁內角相加等於 180°（int. ∠s）！")
        ],
        "fn": draw_s1_parallel_slide
    },
    {
        "id": "GIF-S1-SSAAmbiguous", "unitId": "S1-09", "gradeTag": "S.1 · DM 1B",
        "titleEn": "Congruence Trap: Why SSA Swings into Two Triangles", "titleZh": "全等三角形陷阱：點解 SSA 鎖唔死唯一三角形",
        "accent": RED, "soft": RED_SOFT, "sprite": "math_momonga_detective.png", "mascotLabel": "Detective Momonga",
        "mascotTips": ["Fix angle &\n2 non-inc sides", "Hits base at\nobtuse C₁!", "Swings to\nacute C₂!", "SSA fails!\nUse SAS/RHS!"],
        "captions": [
            ("Fix ∠A = 33°, side AB, and opposite side BC (angle NOT between the 2 sides).", "固定左邊角 33°、鄰邊 AB 同對邊長度（注意隻角唔係夾喺兩條已知邊中間！）。"),
            ("Swinging the opposite arm like a compass hits the base at C₁ (obtuse △).", "好似圓規咁擺動對邊，第一次會落喺底線 C₁，砌出一個鈍角三角形。"),
            ("Keep swinging the SAME length arm — it hits the base AGAIN at C₂ (acute △)!", "同一條邊繼續擺過去，竟然會喺底線 C₂ 再撞多次，砌出另一個銳角三角形！"),
            ("Two non-congruent triangles share identical S-S-A → SSA is NOT a valid test!", "一模一樣嘅 SSA 條件可以畫出兩個唔同大細形狀嘅三角形，所以無 SSA 全等理由！")
        ],
        "fn": draw_s1_ssa_ambiguous
    },
    {
        "id": "GIF-S1-CoordTransform", "unitId": "S1-11", "gradeTag": "S.1 · DM 1A",
        "titleEn": "4-Quadrant Reflection & 90° L-Arm Rotation", "titleZh": "四象限坐標反射與「L 形手臂」90° 旋轉法",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["Draw L-arm\n(+4, +2)!", "Reflect y:\nflip x → −4!", "Rotate L-arm\n90°↺!", "(4, 2) →\n(−2, 4)!"],
        "captions": [
            ("Connect P(4, 2) to origin O with an L-arm: Right 4 along x, Up 2 along y.", "由原點 O 畫一條「L 形手臂」去 P(4, 2)：向右 4 格、向上 2 格。"),
            ("Reflecting across the y-axis flips Left/Right only → (−4, 2).", "沿 y 軸反射只會左右反轉，高度不變 → x 變負號得出 (−4, 2)。"),
            ("Rotating 90° anticlockwise turns 'Right 4' to 'Up 4' and 'Up 2' to 'Left 2'!", "逆時針轉 90° 時，成隻 L 手臂轉過去：「向右 4」變「向上 4」，「向上 2」變「向左 2」！"),
            ("Read off the rotated tip directly: (−2, 4) — zero formula confusion!", "直接讀出新位置 (−2, 4)——用 L 形手臂畫一畫，永遠唔會背錯正負號！")
        ],
        "fn": draw_s1_coord_transform
    },
    {
        "id": "GIF-S1-PrismUnroll", "unitId": "S1-10", "gradeTag": "S.1 · DM 1B",
        "titleEn": "Right Prism Volume & Lateral Surface Unrolling", "titleZh": "直立棱柱體積與側面展開「底周界 × 高」",
        "accent": GREEN, "soft": GREEN_SOFT, "sprite": "math_chii_scientist.png", "mascotLabel": "Scientist Chiikawa",
        "mascotTips": ["Base △ = 6,\nstack × 8!", "Unzip one\nside edge!", "3 walls make\n1 rectangle!", "2×Base +\nPerim × h!"],
        "captions": [
            ("Volume stacks the uniform base cross-section through height h: 6 × 8 = 48.", "直立棱柱體積好似疊麵包片：均勻底面積 (6) × 柱高 (8) = 48 cm³。"),
            ("To find Total Surface Area without missing faces, unzip one vertical edge.", "計總表面面積唔想數漏面？沿一條垂直棱剪開，將側面攤平！"),
            ("All lateral walls unroll into ONE rectangle of width = Base Perimeter (3+4+5=12)!", "所有側面展開後剛好拼成「一個大長方形」，闊度就係底周界 (3+4+5 = 12)！"),
            ("TSA = 2 × Base Area + (Base Perimeter × Height) = 2(6) + 12(8) = 108 cm².", "總表面面積 = 2 個底 + 底周界 × 高 = 2(6) + 12(8) = 108 cm²，快夾準！")
        ],
        "fn": draw_s1_prism_unroll
    },
    {
        "id": "GIF-S2-IdentitySquares", "unitId": "S2-02", "gradeTag": "S.2 · DM 2A",
        "titleEn": "Geometric Proof of (a + b)² and a² − b²", "titleZh": "面積圖解恆等式 (a+b)² 與平方差 a²−b²",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Wizard Usagi",
        "mascotTips": ["Side (a+b)\nsquare!", "See the TWO\nab strips!", "Cut b² from\na² corner!", "Snaps into\n(a+b)(a−b)!"],
        "captions": [
            ("Build a square of side (a + b): its total area is (a + b)².", "畫一個邊長係 (a + b) 嘅大正方形，總面積係 (a + b)²。"),
            ("Inside sit a², b², AND two green ab rectangles → (a+b)² = a² + 2ab + b²!", "入面除咗 a² 同 b²，仲有兩塊綠色長方形 ab → 所以 (a+b)² 絕對唔等於 a²+b²！"),
            ("For a² − b²: cut a b × b corner out of an a × a square.", "再睇 a² − b²：喺大正方形 a² 一角剪走細正方形 b²，剩低一個 L 形。"),
            ("Move the bottom strip to the side → forms rectangle (a + b)(a − b)!", "將下面長條搬去右邊拼合 → 剛好變成闊 (a + b)、高 (a − b) 嘅長方形！")
        ],
        "fn": draw_s2_identities
    },
    {
        "id": "GIF-S2-InequalityFlip", "unitId": "S2-04", "gradeTag": "S.2 · DM 2A",
        "titleEn": "Why Multiplying by a Negative Flips < to >", "titleZh": "點解不等式乘／除以負數一定要反轉符號？",
        "accent": ORANGE, "soft": ORANGE_SOFT, "sprite": "math_momonga_detective.png", "mascotLabel": "Detective Momonga",
        "mascotTips": ["2 is left\nof 5 (2 < 5)", "×(−1) mirrors\nacross 0!", "−5 lands left\nof −2!", "Sign flips:\n−2 > −5!"],
        "captions": [
            ("On the number line, 2 < 5 because 2 lies to the LEFT of 5.", "喺數線上「細過」代表喺左邊：2 喺 5 嘅左邊，所以 2 < 5。"),
            ("Multiplying by −1 reflects every point across 0 like a mirror!", "將兩邊同乘 −1，幾何上等於將成條數線以 0 做鏡面左右反轉！"),
            ("5 (further right) reflects to −5 (further left), while 2 reflects to −2.", "原本較右嘅 5 反過去變成更左嘅 −5，而 2 反過去變成較右嘅 −2。"),
            ("Now −2 is to the RIGHT of −5 (−2 > −5) — the inequality sign must flip!", "左右次序對調咗（−2 > −5）——所以乘或除以負數時，不等號必定要反轉！")
        ],
        "fn": draw_s2_ineq_flip
    },
    {
        "id": "GIF-S2-SimultaneousIntersect", "unitId": "S2-05", "gradeTag": "S.2 · DM 2A",
        "titleEn": "Simultaneous Equations: Line Intersection & Elimination", "titleZh": "聯立二元一次方程：直線交點與加減消元法",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Wizard Usagi",
        "mascotTips": ["Plot both\nlines!", "They cross\nat (3, 1)!", "Add eqns to\ncancel +y/−y!", "x = 3,\ny = 1!"],
        "captions": [
            ("Each two-unknown linear equation plots an entire straight line of solutions.", "每一條二元一次方程喺坐標平面上都代表一條有無限個解嘅直線。"),
            ("Their unique intersection point (3, 1) lies on BOTH lines simultaneously!", "兩條直線相交嗰一點 (3, 1)，同時滿足晒兩條方程，就係聯立方程嘅唯一解！"),
            ("Algebraically, adding (2x + y = 7) and (x − y = 2) eliminates y → 3x = 9.", "用代數消元法：兩式相加抵消 +y 同 −y，得出 3x = 9 ⇒ x = 3，代返入去得 y = 1。"),
            ("If two lines are parallel (same slope, different y-intercept), there is NO solution!", "如果兩條線平行永不相交，就代表聯立方程「無解（No solution）」！")
        ],
        "fn": draw_s2_simultaneous
    },
    {
        "id": "GIF-S2-ZeroNegIndex", "unitId": "S2-07", "gradeTag": "S.2 · DM 2B",
        "titleEn": "Division Pattern Proof: Why a⁰ = 1 and a⁻ⁿ = 1/aⁿ", "titleZh": "點解任何非零數嘅 0 次方係 1（唔係 0）？負指數係倒數？",
        "accent": PURPLE, "soft": PURPLE_SOFT, "sprite": "math_usagi_wizard.png", "mascotLabel": "Wizard Usagi",
        "mascotTips": ["Each step\ndivides by 2!", "2 ÷ 2 = 1,\nso 2⁰ = 1!", "1 ÷ 2 = 1/2\n= 2⁻¹!", "Neg index =\nreciprocal!"],
        "captions": [
            ("Follow the pattern: 2³ = 8 →(÷2) 2² = 4 →(÷2) 2¹ = 2.", "睇住指數每減 1 嘅規律：2³ = 8 →(÷2) 2² = 4 →(÷2) 2¹ = 2。"),
            ("Decrease the index by 1 again (÷ 2): 2⁰ = 2 ÷ 2 = 1 (NEVER 0!).", "指數再減 1（即再除以 2）：2⁰ = 2 ÷ 2 = 1！（千祈唔好寫錯做 0！）"),
            ("Keep dividing by 2 into negative indices: 2⁻¹ = 1/2,  2⁻² = 1/4 = 1/2².", "繼續再除以 2 進入負指數：2⁻¹ = 1/2，2⁻² = 1/4 = 1/2²。"),
            ("Negative index does NOT make a number negative — it takes the reciprocal 1/aⁿ!", "負指數唔係代表負數，而係代表「取倒數（1 / aⁿ）」！（其中底數 a ≠ 0）")
        ],
        "fn": draw_s2_zero_neg_index
    },
    {
        "id": "GIF-S2-ExtAnglePolygon", "unitId": "S2-08", "gradeTag": "S.2 · DM 2B",
        "titleEn": "Why Exterior Angles of Any Polygon Sum to 360°", "titleZh": "點解任何凸多邊形外角和永遠都係 360°？",
        "accent": GREEN, "soft": GREEN_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["Walk around\nthe edges!", "Shrink sides\ntoward center!", "Turn wedges\nslide in!", "1 full circle\n= 360°!"],
        "captions": [
            ("At each corner of a convex polygon, the exterior angle measures your turn.", "沿住多邊形行一圈，每個頂點嘅外角就係你轉彎嘅角度。"),
            ("Zoom way out so all side lengths shrink while keeping their directions fixed.", "保持每條邊方向不變，將成個多邊形慢慢縮小去中心一點……"),
            ("All exterior turn wedges slide together around a single vertex.", "所有外角扇形會聚埋喺同一個頂點周圍，一絲不漏。"),
            ("Walking around ANY polygon makes 1 complete turn = 360° (ext. ∠s of polygon)!", "行完一圈面向返原本方向，剛好轉足一個周角 = 360°（無論幾多邊形都一樣）！")
        ],
        "fn": draw_s2_ext_polygon
    },
    {
        "id": "GIF-S2-OverlapSimilar", "unitId": "S2-09", "gradeTag": "S.2 · DM 2B",
        "titleEn": "Separating Overlapping Similar Triangles Cleanly", "titleZh": "拆開重疊相似三角形對位求邊長",
        "accent": RED, "soft": RED_SOFT, "sprite": "math_rakko_master.png", "mascotLabel": "Master Rakko",
        "mascotTips": ["DE ∥ BC\ninside △ABC!", "Pull △ADE\nout beside it!", "Whole side\nAB = AD+DB!", "AD / AB =\nDE / BC!"],
        "captions": [
            ("△ADE sits nested inside △ABC with DE ∥ BC (sharing common ∠A).", "細三角形 △ADE 疊喺大三角形 △ABC 入面（DE ∥ BC，共用頂角 ∠A）。"),
            ("Pull a separate copy of △ADE out beside △ABC with matching angles aligned!", "做題秘訣：將細 △ADE 抽離畫喺大 △ABC 旁邊，對應角擺返同一個方向！"),
            ("Trap Alert: The big triangle's left side is FULL AB (= AD + DB), not DB!", "防伏重點：大三角形左邊係全條 AB（= AD + DB），千祈唔好寫錯做 AD / DB = DE / BC！"),
            ("Match corresponding sides directly: AD / AB = DE / BC = AE / AC.", "擺平對齊之後對應邊一目了然：AD / AB = DE / BC = AE / AC！")
        ],
        "fn": draw_s2_overlap_similar
    },
    {
        "id": "GIF-S2-PythagorasRearrange", "unitId": "S2-10", "gradeTag": "S.2 · DM 2B",
        "titleEn": "Pythagoras' Theorem Visual Rearrangement (a² + b² = c²)", "titleZh": "畢氏定理 a² + b² = c² 無字拼圖證明",
        "accent": TEAL, "soft": TEAL_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["(a+b) square\nwith 4 △s!", "Uncovered\narea = c²!", "Slide 4 △s\nto corners!", "Uncovered =\na² + b² = c²!"],
        "captions": [
            ("Place 4 identical right triangles (legs a, b; hyp c) inside an (a+b) square → inner tilted square is c².", "喺邊長 (a+b) 嘅大正方形入面放 4 個全等直角三角形，中間留空正正係斜邊正方形 c²。"),
            ("Slide those EXACT same 4 triangles into two a × b rectangles inside an identical (a+b) square.", "喺右邊同樣大細嘅 (a+b) 大正方形入面，將嗰 4 個三角形平移拼成兩個長方形。"),
            ("Now the uncovered empty space splits into two squares: a² and b²!", "因為大正方形同 4 個三角形面積都冇變，留空嘅面積必然相等，而家剛好係 a² 加 b²！"),
            ("Therefore a² + b² = c² for every right-angled triangle!", "一眼證出畢氏定理：直角三角形兩直角邊平方和 = 斜邊平方（a² + b² = c²）！")
        ],
        "fn": draw_s2_pythagoras
    },
    {
        "id": "GIF-S2-CylinderUnroll", "unitId": "S2-11", "gradeTag": "S.2 · DM 2B",
        "titleEn": "Unrolling a Cylinder's Curved Surface (2πrh)", "titleZh": "圓柱體曲面展開：點解闊度係圓周 2πr？",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_chii_scientist.png", "mascotLabel": "Scientist Chiikawa",
        "mascotTips": ["Red top rim\nis 2πr!", "Pop lids &\nunzip side!", "Red rim unrolls\nto width 2πr!", "2πr² +\n2πrh!"],
        "captions": [
            ("Trace the red rim around the circular top of radius r: its length is circumference 2πr.", "睇住圓柱頂部紅色邊圈：佢包住個圓一圈，長度就係圓周 2πr。"),
            ("Pop off the top & bottom circles (each πr²) and unzip the vertical side seam.", "打開上下兩個圓形底蓋（各 πr²），再沿住側面垂直線剪開攤平。"),
            ("The curved label unrolls flat into a rectangle whose top edge IS that red rim 2πr!", "曲面標籤攤平變成一個長方形——佢條頂邊正正就係頭先條紅色圓周 2πr！"),
            ("Curved Surface = 2πr × h, so Total Surface Area = 2πr² + 2πrh!", "曲面面積 = 2πrh，加埋上下兩個圓底：總表面面積 = 2πr² + 2πrh！")
        ],
        "fn": draw_s2_cylinder_unroll
    },
    {
        "id": "GIF-S2-TrigScaleInvariance", "unitId": "S2-12", "gradeTag": "S.2 · DM 2B",
        "titleEn": "Trigonometric Ratios: Scale Invariance & SOH-CAH-TOA", "titleZh": "點解同一個角 θ 嘅 sin / cos / tan 永遠不變？",
        "accent": BLUE, "soft": BLUE_SOFT, "sprite": "math_hachi_architect.png", "mascotLabel": "Architect Hachiware",
        "mascotTips": ["At 30°, ratio\n1 / 2 = 0.5!", "Zoom 2×, 3×:\nstill 0.5!", "Name Opp/Adj\nfrom angle θ!", "SOH · CAH\n· TOA!"],
        "captions": [
            ("In a 30° right-angled triangle of hyp 2, the opposite side is 1 (ratio = 1/2 = 0.5).", "喺 θ = 30° 嘅直角三角形入面，對邊 1、斜邊 2，比值係 1/2 = 0.5。"),
            ("Zoom the triangle 2× or 2.8×: by similar triangles (AAA), Opp / Hyp stays 0.5!", "將三角形放大 2 倍或 2.8 倍：因為相似三角形對應邊成比例，對邊 ÷ 斜邊永遠都係 0.5！"),
            ("Side names depend on θ: Opposite is across from θ; Hypotenuse is across from 90°.", "認邊口訣：90° 對面永遠係斜邊（Hyp）；角 θ 正對面係對邊（Opp），貼住 θ 係鄰邊（Adj）。"),
            ("sin θ = Opp/Hyp,  cos θ = Adj/Hyp,  tan θ = Opp/Adj  (SOH-CAH-TOA)!", "記住 SOH-CAH-TOA：sin θ = 對/斜，cos θ = 鄰/斜，tan θ = 對/鄰！")
        ],
        "fn": draw_s2_trig_scale
    },
]


def render_all():
    catalog_out = {}
    primary_thumbs = []
    sec_thumbs = []

    for idx, spec in enumerate(GIF_SPECS):
        gid = spec["id"]
        fn = spec["fn"]
        keyframe_imgs = []
        gif_frames = []
        durations = []

        for s in range(4):
            # Main crisp keyframe
            im_full, d = base_canvas(spec, s, phase_t=0.0)
            fn(d, s, 1.0)
            im_out = im_full.resize((OUT_W, OUT_H), Image.Resampling.LANCZOS).convert("RGB")
            f_rel = f"assets/gifs/frames/{gid}_f{s+1}.png"
            f_abs = os.path.join(SITE_DIR, f_rel)
            im_out.save(f_abs, format="PNG", optimize=True)
            keyframe_imgs.append(f_rel)

            # Second lively mascot-bounce beat on same step so looping GIF feels alive & readable!
            im_beat, d2 = base_canvas(spec, s, phase_t=0.5)
            fn(d2, s, 1.0)
            im_beat_out = im_beat.resize((OUT_W, OUT_H), Image.Resampling.LANCZOS).convert("RGB")

            gif_frames.append(im_out)
            durations.append(950)
            gif_frames.append(im_beat_out)
            durations.append(950 if s < 3 else 1350)

            if s == 3:
                thumb = im_out.resize((360, 190), Image.Resampling.LANCZOS)
                if idx < 18:
                    primary_thumbs.append((gid, thumb))
                else:
                    sec_thumbs.append((gid, thumb))

        # Quantize with shared adaptive palette for clean crisp vector lines in GIF
        pal_base = gif_frames[-1].quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        q_frames = [fr.quantize(palette=pal_base, dither=Image.Dither.NONE) for fr in gif_frames]

        gif_rel = f"assets/gifs/{gid}.gif"
        gif_abs = os.path.join(SITE_DIR, gif_rel)
        q_frames[0].save(
            gif_abs,
            save_all=True,
            append_images=q_frames[1:],
            duration=durations,
            loop=0,
            optimize=True
        )

        catalog_out[gid] = {
            "id": gid,
            "unitId": spec["unitId"],
            "gradeTag": spec["gradeTag"],
            "titleEn": spec["titleEn"],
            "titleZh": spec["titleZh"],
            "sprite": f"assets/chiikawa/{spec['sprite']}",
            "mascotLabel": spec["mascotLabel"],
            "gif": gif_rel,
            "frames": [
                {
                    "step": s + 1,
                    "img": keyframe_imgs[s],
                    "en": spec["captions"][s][0],
                    "zh": spec["captions"][s][1],
                }
                for s in range(4)
            ],
        }
        print(f"[{idx+1:02d}/36] Rendered {gid}.gif ({os.path.getsize(gif_abs)//1024} KB) + 4 PNG frames")

    # Write JS module `site/js/gif-catalog.js`
    by_unit = {v["unitId"]: k for k, v in catalog_out.items()}
    js_src = (
        "/** Auto-generated 36 Progressive Chiikawa Math Concept GIFs + 4-Frame Steppers (P.1–S.2). */\n\n"
        f"export const GIF_CATALOG = {json.dumps(catalog_out, ensure_ascii=False, indent=2)};\n\n"
        f"export const UNIT_DEFAULT_GIF = {json.dumps(by_unit, ensure_ascii=False, indent=2)};\n\n"
        "export function gifForUnit(unit) {\n"
        "  if (!unit) return null;\n"
        "  const gid = unit.gifId || UNIT_DEFAULT_GIF[unit.id];\n"
        "  return gid ? (GIF_CATALOG[gid] || null) : null;\n"
        "}\n"
    )
    with open(CATALOG_JS, "w", encoding="utf-8") as f:
        f.write(js_src)
    print("Wrote:", CATALOG_JS)

    # Save 3x6 visual QA contact sheets for Primary (18) and Secondary (18)
    for out_name, items in [("/tmp/gif_contact_primary.png", primary_thumbs), ("/tmp/gif_contact_secondary.png", sec_thumbs)]:
        sheet = Image.new("RGB", (3 * 372 + 12, 6 * 214 + 12), (241, 245, 249))
        sd = ImageDraw.Draw(sheet)
        for i, (gid, th) in enumerate(items):
            c, r = i % 3, i // 3
            ox, oy = 12 + c * 372, 12 + r * 214
            sheet.paste(th, (ox, oy))
            sd.text((ox + 6, oy + 193), gid, font=fnt(15, True), fill=(15, 23, 42))
        sheet.save(out_name)
        print("Saved QA contact sheet:", out_name)


if __name__ == "__main__":
    render_all()
