"""HiDPI Cartoon-Free Mathematical Scene Renderers for Upper Primary P.5 – P.6 (10 Scenes)."""

import math
from .core import (
    BLUE, BLUE_SOFT, BORDER_LIGHT, GOLD, GOLD_SOFT, GREEN, GREEN_SOFT, GRID_BG, INK, MUTED,
    ORANGE, ORANGE_SOFT, PANEL_BG, PURPLE, PURPLE_SOFT, RED, RED_SOFT, SLATE, TEAL, TEAL_SOFT, WHITE,
    arrow, card, dashed, dim_line, ledger, pill, right_angle, txt
)

def draw_p5_unlike_frac(d, s):
    card(d, 84, 220, 1726, 1072, "2D Area Grid Common Denominator:  1/3 + 1/4 = 4/12 + 3/12 = 7/12", border=ORANGE)
    bw = 408  # divisible by 3 (136) and 4 (102)
    for idx, (x0, col, bg, lbl) in enumerate([(134, BLUE, BLUE_SOFT, "1/3" if s == 0 else "4/12"), (694, ORANGE, ORANGE_SOFT, "1/4" if s == 0 else "3/12")]):
        y0 = 420
        if idx == 0:
            for c in range(3): d.rectangle((x0 + c * 136, y0, x0 + (c + 1) * 136, y0 + bw), fill=bg if c == 0 else WHITE, outline=INK, width=5)
            if s >= 1:
                for r in range(1, 4): d.line((x0, y0 + r * 102, x0 + bw, y0 + r * 102), fill=col, width=4)
        else:
            for r in range(4): d.rectangle((x0, y0 + r * 102, x0 + bw, y0 + (r + 1) * 102), fill=bg if r == 0 else WHITE, outline=INK, width=5)
            if s >= 1:
                for c in range(1, 3): d.line((x0 + c * 136, y0, x0 + c * 136, y0 + bw), fill=col, width=4)
        pill(d, x0 + 74, y0 + bw + 36, 260, 92, lbl, bg, col, col, 42)
    txt(d, 618, 624, "+", size=74, bold=True); txt(d, 1178, 624, "=", size=74, bold=True)
    rx, ry = 1254, 420
    for r in range(4):
        for c in range(3):
            k = r * 3 + c
            fl = BLUE_SOFT if (s >= 2 and k < 4) else (ORANGE_SOFT if (s >= 2 and 4 <= k < 7) else WHITE)
            d.rectangle((rx + c * 136, ry + r * 102, rx + (c + 1) * 136, ry + (r + 1) * 102), fill=fl, outline=INK, width=4)
    pill(d, rx + 64, ry + bw + 36, 280, 92, "7/12 ✓" if s >= 2 else "? / 12", GREEN_SOFT if s >= 2 else PANEL_BG, GREEN if s >= 2 else MUTED, GREEN if s >= 2 else SLATE, 42)
    pill(d, 160, 1020, 1570, 112, "✗ Trap: 1/3 + 1/4 ≠ 2/7!  Never add denominators — convert to LCM(3, 4) = 12 first.", RED_SOFT if s == 0 else GREEN_SOFT, RED if s == 0 else GREEN, RED if s == 0 else GREEN, 34)
    ledger(d, 1850, 220, 944, "Adding Unlike Fractions", [
        ("1. Compare Unit Slices", "1/3 ≠ 1/4 in size", RED, RED_SOFT), ("2. Find Common Multiple", "LCM(3, 4) = 12 equal twelfths", GOLD, GOLD_SOFT),
        ("3. Equivalent Numerators", "1/3 = 4/12,   1/4 = 3/12", BLUE, BLUE_SOFT), ("4. Sum Over Common Denom", "4/12 + 3/12 = 7/12  ✓", GREEN, GREEN_SOFT),
    ], s, accent=ORANGE)

def draw_p5_frac_divide(d, s):
    card(d, 84, 220, 1726, 1072, "Measurement Division Model:  2 ÷ (2/3) = 2 × (3/2) = 3", border=PURPLE)
    cols, bds = [BLUE_SOFT, GREEN_SOFT, GOLD_SOFT], [BLUE, GREEN, GOLD]
    for w_i in range(2):
        x0, y0 = 204 + w_i * 744, 470
        txt(d, x0 + 372, 418, f"Whole #{w_i + 1}", size=36, bold=True, fill=INK)
        if s == 0:
            d.rectangle((x0, y0, x0 + 744, y0 + 180), fill=BLUE_SOFT, outline=INK, width=7)
            txt(d, x0 + 372, y0 + 90, "1 Whole", size=46, bold=True, fill=BLUE)
        else:
            for t in range(3):
                gid = (w_i * 3 + t) // 2
                d.rectangle((x0 + t * 248, y0, x0 + (t + 1) * 248, y0 + 180), fill=cols[gid] if s >= 2 else TEAL_SOFT, outline=bds[gid] if s >= 2 else TEAL, width=6)
                txt(d, x0 + t * 248 + 124, y0 + 90, f"1/3 (#{gid+1})" if s >= 2 else "1/3", size=30, bold=True, fill=INK)
            d.rectangle((x0, y0, x0 + 744, y0 + 180), outline=INK, width=8)
    if s >= 2:
        for sc_i, col in enumerate([BLUE, GREEN, GOLD]):
            sx0 = 204 + sc_i * 496
            dim_line(d, sx0 + 10, 745, sx0 + 486, 745, f"Scoop #{sc_i+1} = 2/3", color=col, size=34, offset_y=46)
    pill(d, 150, 995, 1590, 145, "2 wholes × 3 thirds/whole = 6 thirds   ⇒   6 thirds ÷ 2 thirds/scoop = 3 scoops\nTherefore:  2 ÷ (2/3)  =  2 × (3/2)  =  3  ✓", PURPLE_SOFT if s < 3 else GREEN_SOFT, PURPLE if s < 3 else GREEN, PURPLE if s < 3 else GREEN, 35)
    ledger(d, 1850, 220, 944, "Reciprocal Proof (Invert & Multiply)", [
        ("1. Division Question", "How many 2/3 fit inside 2?", PURPLE, PURPLE_SOFT), ("2. Subdivide into Thirds (×3)", "2 wholes = 2 × 3 = 6 thirds", TEAL, TEAL_SOFT),
        ("3. Group Pairs of Thirds (÷2)", "6 ÷ 2 = 3 groups of 2/3", BLUE, BLUE_SOFT), ("4. General Reciprocal Law", "a ÷ (b/c) = a × (c/b)  ✓", GREEN, GREEN_SOFT),
    ], s, accent=PURPLE)

def draw_p5_before_after(d, s):
    card(d, 84, 220, 1726, 1072, "Internal Transfer Conservation (Total = 4 Units Invariant)", border=GOLD)
    bx, uw = 340, 380
    txt(d, 210, 510, "Person A", size=40, bold=True, fill=BLUE)
    for u in range(3 if s == 0 else 2):
        pill(d, bx + u * uw, 450, uw - 14, 120, "1 unit = $15" if s == 3 else "1 unit", BLUE_SOFT, BLUE, BLUE, 38)
    if s >= 1:
        pill(d, bx + 2 * uw, 450, uw - 14, 120, "transferred ↓", PANEL_BG, SLATE, SLATE, 32)
        arrow(d, bx + 2.5 * uw, 580, bx + 1.5 * uw, 710, color=ORANGE, width=10)
    txt(d, 210, 775, "Person B", size=40, bold=True, fill=TEAL)
    pill(d, bx, 715, uw - 14, 120, "1 unit = $15" if s == 3 else "1 unit", TEAL_SOFT, TEAL, TEAL, 38)
    if s >= 1:
        pill(d, bx + uw, 715, uw - 14, 120, "+$15 (1 unit)", ORANGE_SOFT, ORANGE, ORANGE, 38)
    dashed(d, bx + 2 * uw - 7, 410, bx + 2 * uw - 7, 890, color=GREEN, width=7)
    pill(d, 150, 990, 1590, 145, "Initial Gap = 3u − 1u = 2 units.  To equalize, transfer HALF the gap = 1 unit ($15)!\n1 unit = $15   ⇒   Originally A = 3 × $15 = $45,  B = $15  (Total = $60 before & after) ✓", GOLD_SOFT if s < 3 else GREEN_SOFT, INK if s < 3 else GREEN, GOLD if s < 3 else GREEN, 33)
    ledger(d, 1850, 220, 944, "Internal Transfer Method", [
        ("1. Before Ratio (3 : 1)", "A = 3u,  B = 1u  (Total = 4u)", BLUE, BLUE_SOFT), ("2. EqualAfter Ratio (2 : 2)", "4u ÷ 2 = 2u each (Total stays 4u!)", GOLD, GOLD_SOFT),
        ("3. Match Transferred Unit", "3u − 2u = 1u = $15", ORANGE, ORANGE_SOFT), ("4. Original Amounts", "A = 3 × $15 = $45,  B = $15 ✓", GREEN, GREEN_SOFT),
    ], s, accent=GOLD)

def draw_p5_area_cut(d, s):
    card(d, 84, 220, 1726, 1072, "Perpendicular Altitude h ⊥ b · 平面圖形割補與垂直高", border=GREEN)
    if s == 0:
        pts = [(480, 430), (1380, 430), (1180, 930), (280, 930)]
        d.polygon(pts, fill=BLUE_SOFT, outline=BLUE, width=7)
        dashed(d, 480, 430, 480, 930, color=RED, width=8)
        right_angle(d, 480, 930, 1, 0, 0, -1, size=38, color=RED)
        txt(d, 515, 680, "h = 8 cm (h ⊥ b)", size=40, bold=True, fill=RED, anchor="lm")
        dim_line(d, 280, 1010, 1180, 1010, "Base b = 12 cm", color=BLUE, size=40)
        txt(d, 1335, 680, "✗ Slant = 10 cm\n(NEVER multiply slant!)", size=34, bold=True, fill=RED, anchor="lm")
    elif s == 1:
        d.rectangle((480, 430, 1380, 930), fill=GREEN_SOFT, outline=GREEN, width=7)
        d.polygon([(1180, 930), (1380, 430), (1380, 930)], fill=ORANGE_SOFT, outline=ORANGE, width=7)
        right_angle(d, 1380, 930, -1, 0, 0, -1, size=38, color=RED)
        arrow(d, 380, 740, 1290, 740, color=ORANGE, width=9)
        txt(d, 860, 650, "Rectangle Area = b × h = 12 × 8 = 96 cm²", size=42, bold=True, fill=INK, halo=True)
    elif s == 2:
        pts = [(480, 430), (1380, 430), (1180, 930), (280, 930)]
        d.polygon([pts[0], pts[1], pts[2]], fill=PANEL_BG, outline=SLATE, width=5)
        d.polygon([pts[0], pts[2], pts[3]], fill=TEAL_SOFT, outline=TEAL, width=8)
        dashed(d, 480, 430, 480, 930, color=RED, width=8)
        right_angle(d, 480, 930, 1, 0, 0, -1, size=38, color=RED)
        txt(d, 505, 705, "h = 8 cm ⊥ b", size=38, bold=True, fill=RED, anchor="lm", halo=True)
        dim_line(d, 280, 1010, 1180, 1010, "Base b = 12 cm   ⇒   Area of △ = ½ × b × h = 48 cm²", color=TEAL, size=38)
    else:
        # Exact 180°-rotated congruent trapezium: top a+b = 440+700 = 1140, bottom b+a = 700+440 = 1140!
        t1, t2 = [(360, 450), (800, 450), (960, 930), (260, 930)], [(800, 450), (1500, 450), (1400, 930), (960, 930)]
        d.polygon(t1, fill=PURPLE_SOFT, outline=PURPLE, width=7); d.polygon(t2, fill=GOLD_SOFT, outline=GOLD, width=7)
        dashed(d, 800, 450, 800, 930, color=RED, width=8); right_angle(d, 800, 930, 1, 0, 0, -1, size=36, color=RED)
        txt(d, 824, 690, "h ⊥ b", size=36, bold=True, fill=RED, anchor="lm", halo=True)
        txt(d, 580, 402, "a", size=44, bold=True, fill=PURPLE); txt(d, 1150, 402, "b", size=44, bold=True, fill=GOLD)
        txt(d, 610, 968, "b", size=40, bold=True, fill=PURPLE); txt(d, 1180, 968, "a", size=40, bold=True, fill=GOLD)
        dim_line(d, 260, 1040, 1400, 1040, "Parallelogram Base = (a + b)   ⇒   Trapezium = ½ × (a + b) × h ✓", color=GREEN, size=36)
    ledger(d, 1850, 220, 944, "Area Formulas via Cut & Slide", [
        ("1. Perpendicular Rule", "Always measure h ⊥ base b (90°)", RED, RED_SOFT), ("2. Parallelogram", "Area = b × h = 12 × 8 = 96 cm²", BLUE, BLUE_SOFT),
        ("3. Triangle (½ Parallelogram)", "Area = ½ × b × h = 48 cm²", TEAL, TEAL_SOFT), ("4. Trapezium (½ Doubled)", "Area = ½ × (a + b) × h  ✓", GREEN, GREEN_SOFT),
    ], s, accent=GREEN)

def draw_p5_net_fold(d, s):
    card(d, 84, 220, 1726, 1072, "3D Cuboid / Cube Net Folding & Opposite-Face Parity", border=BLUE)
    cs = 148
    net = [(1, 0, GREEN_SOFT, GREEN, "Back"), (1, 1, RED_SOFT, RED, "Base"), (1, 2, GREEN_SOFT, GREEN, "Front"),
           (1, 3, RED_SOFT, RED, "Top"), (0, 1, BLUE_SOFT, BLUE, "Left"), (2, 1, BLUE_SOFT, BLUE, "Right")]
    for gx, gy, bg, bd, lb in net:
        x, y = 175 + gx * cs, 430 + gy * cs
        d.rectangle((x, y, x + cs, y + cs), fill=bg, outline=bd, width=6)
        txt(d, x + cs / 2, y + cs / 2, lb, size=32, bold=True, fill=INK)
    if s <= 2:
        cx, cy = 1290, 740
        if s == 1:
            d.polygon([(cx, cy - 80), (cx + 210, cy), (cx, cy + 80), (cx - 210, cy)], fill=RED_SOFT, outline=RED, width=6)
            d.polygon([(cx - 210, cy), (cx, cy + 80), (cx - 80, cy - 135), (cx - 290, cy - 215)], fill=BLUE_SOFT, outline=BLUE, width=6)
            d.polygon([(cx + 210, cy), (cx, cy + 80), (cx + 80, cy - 135), (cx + 290, cy - 215)], fill=GREEN_SOFT, outline=GREEN, width=6)
            arrow(d, cx - 280, cy - 40, cx - 180, cy - 175, color=BLUE, width=8); arrow(d, cx + 280, cy - 40, cx + 180, cy - 175, color=GREEN, width=8)
        else:
            top = [(cx, cy - 230), (cx + 220, cy - 115), (cx, cy), (cx - 220, cy - 115)]
            left = [(cx - 220, cy - 115), (cx, cy), (cx, cy + 230), (cx - 220, cy + 115)]
            right = [(cx, cy), (cx + 220, cy - 115), (cx + 220, cy + 115), (cx, cy + 230)]
            d.polygon(top, fill=RED_SOFT, outline=RED, width=6); d.polygon(left, fill=BLUE_SOFT, outline=BLUE, width=6); d.polygon(right, fill=GREEN_SOFT, outline=GREEN, width=6)
            dashed(d, cx, cy - 230, cx, cy, color=SLATE, width=4); txt(d, cx, cy + 295, "6 Faces · 12 Edges · 8 Vertices", size=34, bold=True, fill=GREEN if s == 2 else INK)
    else:
        for idx, (gx, gy) in enumerate([(0, 0), (1, 0), (2, 0), (3, 0), (1, 1), (3, 1)]):
            x, y = 980 + gx * 145, 560 + gy * 145
            bad = idx >= 4
            d.rectangle((x, y, x + 145, y + 145), fill=RED_SOFT if bad else WHITE, outline=RED if bad else INK, width=6)
            txt(d, x + 72, y + 72, "CRASH!" if bad else f"Wall {idx+1}", size=28, bold=True, fill=RED if bad else INK)
        pill(d, 950, 930, 790, 125, "✗ Invalid Net: 2 flaps on SAME side overlap!", RED_SOFT, RED, RED, 34)
    ledger(d, 1850, 220, 944, "3D Net Folding Rules", [
        ("1. Skip-One Opposite Rule", "Back ↔ Front,  Base ↔ Top,  L ↔ R", BLUE, BLUE_SOFT), ("2. Hinge 90° Around Base", "4 adjacent squares form 4 vertical walls", GOLD, GOLD_SOFT),
        ("3. Euler Solid Count", "F = 6,  E = 12,  V = 8  (F − E + V = 2)", GREEN, GREEN_SOFT), ("4. Collision Trap Check", "Flaps on a 4-strip must sit on opposite sides ✓", RED, RED_SOFT),
    ], s, accent=BLUE)

def draw_p6_circle_wedges(d, s):
    card(d, 84, 220, 1726, 1072, "Unrolling Circumference C = 2πr & Sector Rearrangement A = πr²", border=BLUE)
    # Top strip: Exact unrolled circumference C = 2*pi*r
    r_sm = 72; c_len = int(2 * math.pi * r_sm)  # 452 px
    d.ellipse((180 - r_sm, 430 - 2 * r_sm, 180 + r_sm, 430), fill=BLUE_SOFT, outline=RED, width=6)
    d.line((180, 430 - r_sm, 180 + r_sm, 430 - r_sm), fill=RED, width=5); txt(d, 180 + r_sm / 2, 430 - r_sm - 22, "r", size=30, bold=True, fill=RED)
    arrow(d, 180, 436, 180 + c_len * 2.2, 436, color=RED, width=7)
    txt(d, 980, 385, "Unrolled Full Rim:  Circumference C = πd = 2πr   ⇒   Half-Rim = πr", size=35, bold=True, fill=RED)
    # Bottom main stage: 16-sector circle -> interlocking πr × r parallelogram/rectangle
    cx, cy, R = 420, 880, 230
    for k in range(16):
        a0, a1 = k * 22.5, (k + 1) * 22.5
        d.pieslice((cx - R, cy - R, cx + R, cy + R), start=a0, end=a1, fill=BLUE_SOFT if k % 2 == 0 else GOLD_SOFT, outline=BLUE if k % 2 == 0 else GOLD, width=4)
    if s >= 2:
        arrow(d, 690, 880, 810, 880, color=INK, width=9)
        x0, y0, w_one, h_r = 860, 745, 92, 240  # 8 * 92 = 736 px (~ pi * 234)
        for k in range(8):
            bx = x0 + k * w_one
            d.polygon([(bx, y0), (bx + w_one, y0), (bx + w_one / 2, y0 + h_r)], fill=BLUE_SOFT, outline=BLUE, width=4)
            d.polygon([(bx + w_one / 2, y0 + h_r), (bx + 1.5 * w_one, y0 + h_r), (bx + w_one, y0)], fill=GOLD_SOFT, outline=GOLD, width=4)
        if s == 3:
            d.rectangle((x0 + w_one / 2, y0, x0 + 8.5 * w_one, y0 + h_r), outline=RED, width=6)
            right_angle(d, x0 + 8.5 * w_one, y0 + h_r, -1, 0, 0, -1, size=30, color=RED)
            dim_line(d, x0 + w_one / 2, y0 - 52, x0 + 8.5 * w_one, y0 - 52, "Width = Half-Circumference = πr", color=BLUE, size=34)
            dim_line(d, x0 + 8.5 * w_one + 68, y0, x0 + 8.5 * w_one + 68, y0 + h_r, "r", color=RED, size=38)
            pill(d, 850, 1065, 880, 115, "Area = (πr) × r = πr²  ✓", GREEN_SOFT, GREEN, GREEN, 42)
    ledger(d, 1850, 220, 944, "Circle Area & Perimeter", [
        ("1. Circumference Identity", "C = 2πr   ⇒   ½C = πr", RED, RED_SOFT), ("2. Equal Sector Partition", "Slice circle into 16 congruent sectors", GOLD, GOLD_SOFT),
        ("3. Alternating Interlock", "8 top arcs (= πr) + 8 bottom arcs (= πr)", BLUE, BLUE_SOFT), ("4. Limit Rectangle Area", "A = Width × Height = πr × r = πr² ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

def draw_p6_water_displace(d, s):
    card(d, 84, 220, 1726, 1072, "Archimedes Water Displacement (1 cm³ = 1 mL)", border=TEAL)
    tx, by, tw, th = 310, 1060, 760, 560
    h8, h11 = 304, 418  # Exact 8:11 ratio (38 px/cm)
    d.rectangle((tx, by - h8, tx + tw, by), fill=BLUE_SOFT)
    if s >= 1:
        d.rectangle((tx, by - h11, tx + tw, by - h8), fill=RED_SOFT if s >= 2 else TEAL_SOFT, outline=RED if s >= 2 else TEAL, width=6)
        d.polygon([(tx + 290, by - 40), (tx + 350, by - 145), (tx + 470, by - 125), (tx + 505, by - 35)], fill=SLATE, outline=INK, width=6)
        txt(d, tx + 405, by - 80, "Stone", size=34, bold=True, fill=WHITE)
    d.line((tx, by - th, tx, by, tx + tw, by, tx + tw, by - th), fill=INK, width=9)
    dim_line(d, tx, by + 66, tx + tw, by + 66, "Base = 20 cm × 15 cm  (Area = 300 cm²)", color=INK, size=36)
    txt(d, tx - 32, by - h8, "h₀ = 8 cm", size=36, bold=True, fill=BLUE, anchor="rm")
    if s >= 1:
        txt(d, tx - 32, by - h11, "h₁ = 11 cm", size=36, bold=True, fill=RED, anchor="rm")
        dim_line(d, tx + tw + 74, by - h11, tx + tw + 74, by - h8, "Δh = 3 cm", color=RED, size=36)
    pill(d, 1180, 540, 580, 290, "V_stone = Base × Δh\n= 20 × 15 × (11 − 8)\n= 900 cm³ (= 900 mL) ✓" if s >= 2 else "Initial Water Depth\nh₀ = 8 cm\nBase = 20 × 15 cm", GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 36)
    ledger(d, 1850, 220, 944, "Displacement Volume Formula", [
        ("1. Initial Water Level", "h₀ = 8 cm  (Base = 20 × 15 = 300 cm²)", BLUE, BLUE_SOFT), ("2. Fully Submerge Solid", "New water level h₁ = 11 cm", TEAL, TEAL_SOFT),
        ("3. Isolate Water Rise Δh", "Δh = 11 − 8 = 3 cm  (✗ Do NOT × 11!)", RED, RED_SOFT), ("4. Displaced Slab Volume", "V = 300 × 3 = 900 cm³ = 900 mL ✓", GREEN, GREEN_SOFT),
    ], s, accent=TEAL)

def draw_p6_travel_graph(d, s):
    card(d, 84, 220, 1080, 1072, "Distance-Time Graph (Slope = Speed)", border=ORANGE)
    ox, oy, ux, uy = 220, 1100, 215, 32  # x: 0..4h, y: 0..22km
    for h_i in range(5):
        x = ox + h_i * ux; d.line((x, oy - 22 * uy, x, oy), fill=GRID_BG, width=3); txt(d, x, oy + 42, f"{h_i}h", size=30, bold=True, fill=MUTED)
    for k_i in [0, 7, 14, 21]:
        y = oy - k_i * uy; d.line((ox, y, ox + 4 * ux, y), fill=GRID_BG, width=3); txt(d, ox - 24, y, f"{k_i}", size=30, bold=True, fill=MUTED, anchor="rm")
    arrow(d, ox, oy, ox + 4.2 * ux, oy, color=INK, width=6); arrow(d, ox, oy, ox, oy - 23.5 * uy, color=INK, width=6)
    txt(d, ox - 20, oy - 23.8 * uy, "Dist (km)", size=30, bold=True, fill=INK, anchor="lm")
    pts = [(ox, oy), (ox + 1 * ux, oy - 14 * uy), (ox + 2 * ux, oy - 14 * uy), (ox + 3.5 * ux, oy - 21 * uy)]
    for k in range(min(3, s + 1)):
        c = [BLUE, RED, GREEN][k]
        d.line((pts[k], pts[k + 1]), fill=c, width=11)
        d.ellipse((pts[k + 1][0] - 14, pts[k + 1][1] - 14, pts[k + 1][0] + 14, pts[k + 1][1] + 14), fill=c)
    txt(d, ox + 1.5 * ux, oy - 14 * uy - 36, "REST (0 km/h)", size=30, bold=True, fill=RED)
    # Companion panel: Exact Meeting-Motion d = (v1 + v2)t
    card(d, 1190, 220, 620, 1072, "Speed & Meeting Motion", border=BLUE)
    pill(d, 1225, 360, 550, 190, "Whole-Trip Avg Speed\n= Total Dist ÷ Total Time\n= 21 ÷ 3.5 = 6 km/h ✓", GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 33)
    d.line((1245, 830, 1755, 830), fill=INK, width=7)
    arrow(d, 1245, 780, 1455, 780, color=BLUE, width=9); txt(d, 1350, 735, "v₁ →", size=34, bold=True, fill=BLUE)
    arrow(d, 1755, 780, 1545, 780, color=ORANGE, width=9); txt(d, 1650, 735, "← v₂", size=34, bold=True, fill=ORANGE)
    dim_line(d, 1245, 900, 1755, 900, "d = (v₁ + v₂) × t", color=PURPLE, size=34)
    pill(d, 1225, 1015, 550, 180, "Meeting Motion:\nClosing Speed = v₁ + v₂\nt = d ÷ (v₁ + v₂)", PURPLE_SOFT, PURPLE, PURPLE, 32)
    ledger(d, 1850, 220, 944, "Travel Graph & Rate Rules", [
        ("1. Stage 1 (0–1 h)", "Slope = 14 ÷ 1 = 14 km/h (Steep)", BLUE, BLUE_SOFT), ("2. Stage 2 (1–2 h Flat)", "Δd = 0 km  ⇒  Resting (1 hour!)", RED, RED_SOFT),
        ("3. Stage 3 (2–3.5 h)", "+7 km in 1.5 h  (Total = 21 km)", GREEN, GREEN_SOFT), ("4. Whole-Trip Average Speed", "21 km ÷ 3.5 h (incl. rest!) = 6 km/h ✓", GOLD, GOLD_SOFT),
    ], s, accent=ORANGE)

def draw_p6_bar_algebra(d, s):
    card(d, 84, 220, 1726, 1072, "Singapore Bar Model & Two-Pan Algebraic Balance:  3x + 8 = 29", border=PURPLE)
    bx, sc = 220, 44  # 7*44=308, 8*44=352 -> exact 7:7:7:8 proportion!
    uw, ew = 7 * sc, 8 * sc
    lbl = "?" if s == 0 else ("x = 7" if s == 3 else "x")
    for k in range(3): pill(d, bx + k * uw, 340, uw - 8, 104, lbl, GREEN_SOFT, GREEN, GREEN, 38)
    pill(d, bx + 3 * uw + 4, 340, ew, 104, "+ 8" if s < 2 else "− 8 removed", ORANGE_SOFT if s < 2 else PANEL_BG, ORANGE if s < 2 else SLATE, ORANGE if s < 2 else SLATE, 36)
    if s >= 2: d.line((bx + 3 * uw + 20, 355, bx + 3 * uw + ew - 12, 430), fill=RED, width=7)
    tot_w = 3 * uw + (ew + 4 if s < 2 else -8)
    pill(d, bx, 468, tot_w, 96, "Total = 29" if s < 2 else "29 − 8 = 21", BLUE_SOFT, BLUE, BLUE, 38)
    # Bottom: Exact Two-Pan Algebraic Balance Scale
    cx, by = 945, 1170
    d.polygon([(cx - 85, by), (cx + 85, by), (cx, by - 140)], fill=SLATE, outline=INK, width=5)
    d.line((cx - 520, by - 140, cx + 520, by - 140), fill=INK, width=12)
    for px, txt_pan, bg, col in [(cx - 520, "3x + 8" if s < 2 else ("3x" if s == 2 else "x"), GREEN_SOFT, GREEN),
                                  (cx + 520, "29" if s < 2 else ("21" if s == 2 else "7"), BLUE_SOFT, BLUE)]:
        d.line((px, by - 140, px, by - 210), fill=INK, width=7)
        d.line((px - 220, by - 210, px + 220, by - 210), fill=INK, width=9)
        pill(d, px - 190, by - 340, 380, 116, txt_pan, bg, col, col, 46)
    txt(d, cx, by - 250, "=" if s < 3 else "Balanced: x = 7 ✓", size=44, bold=True, fill=PURPLE if s < 3 else GREEN)
    ledger(d, 1850, 220, 944, "Bar-to-Algebra Balance Method", [
        ("1. Primary Bar Model", "3 equal [ ? ] bars + 8 = 29", BLUE, BLUE_SOFT), ("2. Form Linear Equation", "Let [ ? ] = x   ⇒   3x + 8 = 29", PURPLE, PURPLE_SOFT),
        ("3. Subtract 8 Both Sides", "3x = 29 − 8 = 21", ORANGE, ORANGE_SOFT), ("4. Divide Both Sides by 3", "x = 21 ÷ 3 = 7  ✓", GREEN, GREEN_SOFT),
    ], s, accent=PURPLE)

def draw_p6_truncated_axis(d, s):
    card(d, 84, 220, 1040, 1072, "Vertical Axis Baseline: 85 vs True 0", border=RED)
    y_min = [85, 40, 0, 0][s]
    gx, gy, gh = 260, 1090, 680
    d.line((gx, gy - gh, gx, gy, gx + 740, gy), fill=INK, width=7)
    for frac in [0.0, 0.5, 1.0]:
        val = int(round(y_min + frac * (100 - y_min)))
        yy = gy - int(frac * gh)
        d.line((gx - 14, yy, gx + 720, yy), fill=GRID_BG if frac > 0 else INK, width=3)
        txt(d, gx - 26, yy, str(val), size=34, bold=True, fill=RED if (frac == 0 and y_min > 0) else INK, anchor="rm")
    for idx, (nm, v, col, bg) in enumerate([("Shop A (90)", 90, BLUE, BLUE_SOFT), ("Shop B (100)", 100, ORANGE, ORANGE_SOFT)]):
        hp = int(gh * (v - y_min) / max(1, 100 - y_min))
        bx = gx + 120 + idx * 320
        d.rectangle((bx, gy - hp, bx + 180, gy), fill=bg, outline=col, width=6)
        txt(d, bx + 90, gy - hp - 34, str(v), size=36, bold=True, fill=col)
        txt(d, bx + 90, gy + 48, nm, size=32, bold=True, fill=INK)
    # Right companion: Exact 360° Central-Angle Pie Chart
    card(d, 1150, 220, 660, 1072, "True Proportion Pie (Σθ = 360°)", border=TEAL)
    pcx, pcy, pr = 1480, 650, 220
    slices = [(-90, 60, BLUE_SOFT, BLUE, "150°"), (60, 180, GOLD_SOFT, GOLD, "120°"), (180, 270, GREEN_SOFT, GREEN, "90°")]
    for a0, a1, bg, col, lb in slices:
        d.pieslice((pcx - pr, pcy - pr, pcx + pr, pcy + pr), start=a0, end=a1, fill=bg, outline=col, width=5)
        am = math.radians((a0 + a1) / 2)
        txt(d, pcx + 125 * math.cos(am), pcy + 125 * math.sin(am), lb, size=32, bold=True, fill=INK, halo=True)
    pill(d, 1190, 965, 580, 220, "Honest Visual Rules:\n• Bar Chart: Start y-axis at 0!\n• Pie Chart: θ = (Part/Total)×360°\n  150° + 120° + 90° = 360° ✓", TEAL_SOFT, TEAL, TEAL, 30)
    ledger(d, 1850, 220, 944, "Statistical Integrity Check", [
        ("1. Truncated Axis Illusion", "At y₀=85: heights 5 vs 15 look 1 : 3!", RED, RED_SOFT), ("2. Restore Zero Baseline", "Extend vertical scale down to y = 0", GOLD, GOLD_SOFT),
        ("3. True Ratio Comparison", "90 vs 100 = 9 : 10 (+11.1% only!)", BLUE, BLUE_SOFT), ("4. Proportional Central Angles", "Bars from 0 & Pie Σθ = 360°  ✓", GREEN, GREEN_SOFT),
    ], s, accent=RED)

SCENES_P5_P6 = {
    "GIF-P5-UnlikeFrac": (draw_p5_unlike_frac, ORANGE, ORANGE_SOFT), "GIF-P5-FracDivide": (draw_p5_frac_divide, PURPLE, PURPLE_SOFT),
    "GIF-P5-BeforeAfterBar": (draw_p5_before_after, GOLD, GOLD_SOFT), "GIF-P5-ParaTriTrapArea": (draw_p5_area_cut, GREEN, GREEN_SOFT),
    "GIF-P5-NetFold3D": (draw_p5_net_fold, BLUE, BLUE_SOFT), "GIF-P6-CircleWedges": (draw_p6_circle_wedges, BLUE, BLUE_SOFT),
    "GIF-P6-WaterDisplace": (draw_p6_water_displace, TEAL, TEAL_SOFT), "GIF-P6-TravelGraph": (draw_p6_travel_graph, ORANGE, ORANGE_SOFT),
    "GIF-P6-BarToAlgebra": (draw_p6_bar_algebra, PURPLE, PURPLE_SOFT), "GIF-P6-TruncatedAxis": (draw_p6_truncated_axis, RED, RED_SOFT),
}
