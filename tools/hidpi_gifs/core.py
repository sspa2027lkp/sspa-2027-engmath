#!/usr/bin/env python3
"""
HiDPI (2880x1560 -> 1920x1040) Cartoon-Free Mathematical Precision Canvas & Geometry Primitives.
Uses Arial Bold (for verified glyphs) + Arial Unicode (for math symbols & CJK) for zero tofu boxes,
and FASTOCTREE + Dither.NONE quantization for zero GIF background/vector speckles.
"""

import math
import os
from PIL import Image, ImageDraw, ImageFont

SITE_DIR = "/Users/aaron/Documents/antigravity/lesson manager/Math-Tutoring/MC-EngMath-P1-to-S2/site"
GIF_DIR = os.path.join(SITE_DIR, "assets", "gifs")
FRAME_DIR = os.path.join(GIF_DIR, "frames")
CATALOG_JS = os.path.join(SITE_DIR, "js", "gif-catalog.js")

W, H = 2880, 1560
OUT_W, OUT_H = 1920, 1040

FONT_UNICODE = "/Library/Fonts/Arial Unicode.ttf"
if not os.path.exists(FONT_UNICODE):
    FONT_UNICODE = "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"

FONT_BOLD = "/Library/Fonts/Supplemental/Arial Bold.ttf"
if not os.path.exists(FONT_BOLD):
    FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
if not os.path.exists(FONT_BOLD):
    FONT_BOLD = FONT_UNICODE

# Empirically verified non-tofu glyph set in macOS Arial Bold.ttf
BOLD_SAFE = set(
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`"
    "abcdefghijklmnopqrstuvwxyz{|}~°¹²³×÷−πθΔ≡↑↓←→ⁿ½¼¾"
)

_FCACHE = {}
def get_font(size, use_bold_face=False):
    key = (int(size), bool(use_bold_face))
    if key not in _FCACHE:
        _FCACHE[key] = ImageFont.truetype(FONT_BOLD if use_bold_face else FONT_UNICODE, int(size))
    return _FCACHE[key]

# High-contrast academic textbook palette
PAPER = (252, 251, 247)
GRID_BG = (237, 242, 248)
WHITE = (255, 255, 255)
INK = (15, 23, 42)
MUTED = (71, 85, 105)
SLATE = (148, 163, 184)
PANEL_BG = (248, 250, 252)
BORDER_LIGHT = (203, 213, 225)

BLUE = (29, 78, 216)
BLUE_SOFT = (219, 234, 254)
TEAL = (15, 118, 110)
TEAL_SOFT = (204, 251, 241)
ORANGE = (194, 65, 12)
ORANGE_SOFT = (255, 237, 213)
PURPLE = (109, 40, 217)
PURPLE_SOFT = (237, 233, 254)
GREEN = (21, 128, 61)
GREEN_SOFT = (220, 252, 231)
RED = (185, 28, 28)
RED_SOFT = (254, 226, 226)
GOLD = (180, 83, 9)
GOLD_SOFT = (254, 243, 199)

def txt(d, x, y, s, size=44, bold=False, fill=INK, anchor="mm", max_w=None, halo=False):
    s = str(s)
    cur = int(size)
    safe = bold and all(ch in BOLD_SAFE for ch in s)
    if max_w:
        while cur > 22 and d.textlength(s, font=get_font(cur, safe)) > max_w:
            cur -= 2
    f = get_font(cur, safe)
    if halo:
        d.text((x, y), s, font=f, fill=WHITE, anchor=anchor, stroke_width=8, stroke_fill=WHITE)
    sw = 1 if (bold and not safe) else 0
    d.text((x, y), s, font=f, fill=fill, anchor=anchor, stroke_width=sw, stroke_fill=fill)

def card(d, x, y, w, h, title=None, bg=WHITE, border=BORDER_LIGHT, r=28, width=4, title_fg=INK):
    d.rounded_rectangle((x, y, x + w, y + h), radius=r, fill=bg, outline=border, width=width)
    if title:
        d.rounded_rectangle((x + 16, y + 16, x + w - 16, y + 86), radius=18, fill=PANEL_BG)
        txt(d, x + 36, y + 51, title, size=36, bold=True, fill=title_fg, anchor="lm", max_w=w - 72)

def pill(d, x, y, w, h, s, bg=BLUE_SOFT, fg=BLUE, border=BLUE, size=40, bold=True, r=22):
    d.rounded_rectangle((x, y, x + w, y + h), radius=r, fill=bg, outline=border, width=4)
    lines = str(s).split("\n")
    if len(lines) == 1:
        txt(d, x + w / 2, y + h / 2, lines[0], size=size, bold=bold, fill=fg, anchor="mm", max_w=w - 40)
    else:
        gap = size + 14
        y0 = y + h / 2 - gap * (len(lines) - 1) / 2
        for i, ln in enumerate(lines):
            txt(d, x + w / 2, y0 + i * gap, ln, size=size, bold=bold, fill=fg, anchor="mm", max_w=w - 40)

def ledger(d, x, y, w, title, rows, active_step, accent=BLUE):
    """Academic worked-derivation panel on right side of widescreen stage."""
    h = 112 + len(rows) * 188
    card(d, x, y, w, min(1080, h), title=title, bg=WHITE, border=accent, width=5, title_fg=accent)
    ry = y + 108
    row_h = min(168, (940 // max(1, len(rows))) - 16)
    for idx, (lbl, expr, col, bg) in enumerate(rows):
        shown = idx <= active_step
        c_bd = col if shown else BORDER_LIGHT
        c_bg = bg if shown else (248, 250, 252)
        d.rounded_rectangle((x + 24, ry, x + w - 24, ry + row_h), radius=20, fill=c_bg, outline=c_bd, width=4 if idx == active_step else 3)
        txt(d, x + 48, ry + 38, lbl, size=31, bold=True, fill=col if shown else SLATE, anchor="lm", max_w=w - 96)
        txt(d, x + 48, ry + row_h - 46, expr if shown else "⋯", size=40, bold=True, fill=INK if shown else SLATE, anchor="lm", max_w=w - 96)
        ry += row_h + 18

def arrow(d, x1, y1, x2, y2, color=BLUE, width=9, head=30, both=False):
    d.line((x1, y1, x2, y2), fill=color, width=width)
    ang = math.atan2(y2 - y1, x2 - x1)
    for px, py, a in ([(x2, y2, ang), (x1, y1, ang + math.pi)] if both else [(x2, y2, ang)]):
        p1 = (px - head * math.cos(a - 0.52), py - head * math.sin(a - 0.52))
        p2 = (px - head * math.cos(a + 0.52), py - head * math.sin(a + 0.52))
        d.polygon([(px, py), p1, p2], fill=color)

def dashed(d, x1, y1, x2, y2, color=SLATE, width=6, dash=22, gap=14):
    dist = math.hypot(x2 - x1, y2 - y1)
    if dist < 1:
        return
    ux, uy = (x2 - x1) / dist, (y2 - y1) / dist
    t = 0.0
    while t < dist:
        t2 = min(dist, t + dash)
        d.line((x1 + ux * t, y1 + uy * t, x1 + ux * t2, y1 + uy * t2), fill=color, width=width)
        t += dash + gap

def dim_line(d, x1, y1, x2, y2, label, color=INK, size=36, offset_y=0):
    arrow(d, x1, y1, x2, y2, color=color, width=6, head=22, both=True)
    txt(d, (x1 + x2) / 2, (y1 + y2) / 2 + offset_y, label, size=size, bold=True, fill=color, halo=True)

def right_angle(d, vx, vy, ux1, uy1, ux2, uy2, size=34, color=RED, width=5):
    """Exact perpendicular square marker aligned to unit direction vectors u1, u2."""
    n1 = math.hypot(ux1, uy1) or 1.0
    n2 = math.hypot(ux2, uy2) or 1.0
    e1x, e1y = ux1 / n1 * size, uy1 / n1 * size
    e2x, e2y = ux2 / n2 * size, uy2 / n2 * size
    pts = [(vx, vy), (vx + e1x, vy + e1y), (vx + e1x + e2x, vy + e1y + e2y), (vx + e2x, vy + e2y)]
    d.line(pts + [pts[0]], fill=color, width=width)

def number_line(d, cx, y, u_px, vmin, vmax, label_every=1, color=INK):
    arrow(d, cx + (vmin - 0.7) * u_px, y, cx + (vmax + 0.8) * u_px, y, color=color, width=7, head=28)
    for k in range(vmin, vmax + 1):
        x = cx + k * u_px
        h_tick = 24 if k == 0 else 16
        d.line((x, y - h_tick, x, y + h_tick), fill=RED if k == 0 else color, width=7 if k == 0 else 4)
        if k % label_every == 0:
            lbl = f"+{k}" if k > 0 else str(k)
            txt(d, x, y + 52, lbl, size=36, bold=(k == 0), fill=RED if k == 0 else INK)

def cartesian_grid(d, ox, oy, u_px, xmin, xmax, ymin, ymax, label_step=1):
    x0, x1 = ox + xmin * u_px, ox + xmax * u_px
    y0, y1 = oy - ymax * u_px, oy - ymin * u_px
    d.rectangle((x0, y0, x1, y1), fill=WHITE, outline=BORDER_LIGHT, width=3)
    for gx in range(xmin, xmax + 1):
        x = ox + gx * u_px
        d.line((x, y0, x, y1), fill=GRID_BG, width=3)
        if gx != 0 and gx % label_step == 0:
            txt(d, x, oy + 32, str(gx), size=28, bold=True, fill=MUTED)
    for gy in range(ymin, ymax + 1):
        y = oy - gy * u_px
        d.line((x0, y, x1, y), fill=GRID_BG, width=3)
        if gy != 0 and gy % label_step == 0:
            txt(d, ox - 26, y, str(gy), size=28, bold=True, fill=MUTED, anchor="rm")
    arrow(d, x0 - 18, oy, x1 + 32, oy, color=INK, width=6, head=24)
    arrow(d, ox, y1 + 18, ox, y0 - 32, color=INK, width=6, head=24)
    txt(d, x1 + 48, oy, "x", size=38, bold=True, fill=INK, anchor="lm")
    txt(d, ox + 22, y0 - 34, "y", size=38, bold=True, fill=INK, anchor="lm")
    txt(d, ox - 22, oy + 30, "O", size=30, bold=True, fill=INK)

def clock_face(d, cx, cy, r, hour_val, min_val, title_lbl=None, highlight_nums=(), sector_deg=None):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=WHITE, outline=INK, width=9)
    if sector_deg:
        d.pieslice((cx - int(r * 0.7), cy - int(r * 0.7), cx + int(r * 0.7), cy + int(r * 0.7)),
                   start=sector_deg[0] - 90, end=sector_deg[1] - 90, fill=GOLD_SOFT, outline=GOLD, width=3)
    for m in range(60):
        ang = math.radians(m * 6)
        major = (m % 5 == 0)
        r_in = r - (26 if major else 14)
        d.line((cx + r_in * math.sin(ang), cy - r_in * math.cos(ang),
                cx + (r - 4) * math.sin(ang), cy - (r - 4) * math.cos(ang)),
               fill=INK if major else SLATE, width=6 if major else 2)
    for n in range(1, 13):
        ang = math.radians(n * 30)
        rn = r - 58
        hi = n in highlight_nums
        txt(d, cx + rn * math.sin(ang), cy - rn * math.cos(ang), str(n), size=40, bold=True, fill=RED if hi else INK)
    h_deg = (hour_val % 12) * 30.0 + min_val * 0.5
    m_deg = min_val * 6.0
    arrow(d, cx, cy, cx + r * 0.80 * math.sin(math.radians(m_deg)), cy - r * 0.80 * math.cos(math.radians(m_deg)), color=BLUE, width=10, head=28)
    arrow(d, cx, cy, cx + r * 0.54 * math.sin(math.radians(h_deg)), cy - r * 0.54 * math.cos(math.radians(h_deg)), color=RED, width=15, head=32)
    d.ellipse((cx - 14, cy - 14, cx + 14, cy + 14), fill=INK)
    if title_lbl:
        txt(d, cx, cy + r + 52, title_lbl, size=38, bold=True, fill=INK)
    return h_deg, m_deg

def base_canvas(meta, step_idx, accent=BLUE, soft=BLUE_SOFT):
    """Full-widescreen 2880x1560 textbook canvas (ZERO cartoon character sidebar!)."""
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    for gx in range(72, W, 72):
        d.line((gx, 24, gx, H - 24), fill=GRID_BG, width=2)
    for gy in range(72, H, 72):
        d.line((24, gy, W - 24, gy), fill=GRID_BG, width=2)
    d.rounded_rectangle((22, 22, W - 22, H - 22), radius=38, outline=accent, width=8)
    # Header bar
    d.rounded_rectangle((46, 44, W - 46, 168), radius=26, fill=soft, outline=accent, width=4)
    d.rounded_rectangle((64, 60, 524, 152), radius=18, fill=accent)
    txt(d, 294, 106, f"{meta['gradeTag']}  ·  STEP {step_idx + 1}/4", size=33, bold=True, fill=WHITE)
    txt(d, 556, 106, f"{meta['titleEn']}   |   {meta['titleZh']}", size=43, bold=True, fill=INK, anchor="lm", max_w=1860)
    for k in range(4):
        cx = W - 360 + k * 84
        bg_c = accent if k == step_idx else (GREEN if k < step_idx else WHITE)
        fg_c = WHITE if k <= step_idx else accent
        d.ellipse((cx - 28, 78, cx + 28, 134), fill=bg_c, outline=accent, width=5)
        txt(d, cx, 106, str(k + 1), size=32, bold=True, fill=fg_c)
    # Full widescreen math stage: x in [46..2834], y in [188..1326] (2788 x 1138 px!)
    d.rounded_rectangle((46, 188, W - 46, 1326), radius=30, fill=WHITE, outline=BORDER_LIGHT, width=5)
    # Bottom bilingual step explanation strip
    d.rounded_rectangle((46, 1346, W - 46, H - 42), radius=26, fill=soft, outline=accent, width=4)
    fr = meta["frames"][step_idx]
    txt(d, 84, 1396, f"Step {step_idx + 1}:  {fr['en']}", size=40, bold=True, fill=INK, anchor="lm", max_w=2680)
    txt(d, 84, 1464, f"第 {step_idx + 1} 步：{fr['zh']}", size=38, bold=True, fill=accent, anchor="lm", max_w=2680)
    return im, d
