"""HiDPI Cartoon-Free Mathematical Scene Renderers for Primary P.1 – P.4 (8 Scenes)."""

from .core import (
    BLUE, BLUE_SOFT, BORDER_LIGHT, GOLD, GOLD_SOFT, GREEN, GREEN_SOFT, INK, MUTED,
    ORANGE, ORANGE_SOFT, PANEL_BG, PURPLE, PURPLE_SOFT, RED, RED_SOFT, SLATE, TEAL, TEAL_SOFT, WHITE,
    arrow, card, clock_face, dashed, dim_line, ledger, pill, right_angle, txt
)

def draw_p1_make10(d, s):
    card(d, 84, 220, 1726, 1072, "Double Ten-Frame Model · 雙十格陣湊十法", border=BLUE)
    cell = 138
    for f_idx, (fx, title, col) in enumerate([(130, "Ten-Frame 1 (First Ten)", BLUE), (980, "Ten-Frame 2 (Ones Overflow)", RED)]):
        txt(d, fx + 2.5 * cell, 344, title, size=32, bold=True, fill=col)
        for idx in range(10):
            r, c = idx // 5, idx % 5
            x0, y0 = fx + c * cell, 382 + r * cell
            d.rounded_rectangle((x0, y0, x0 + cell - 10, y0 + cell - 10), radius=18, fill=PANEL_BG, outline=INK, width=4)
            if f_idx == 0 and idx < 9:
                d.ellipse((x0 + 18, y0 + 18, x0 + cell - 28, y0 + cell - 28), fill=BLUE)
            elif f_idx == 0 and idx == 9 and s >= 2:
                d.ellipse((x0 + 18, y0 + 18, x0 + cell - 28, y0 + cell - 28), fill=RED, outline=GOLD, width=7)
            elif f_idx == 1 and idx < (6 if s < 2 else 5):
                d.ellipse((x0 + 18, y0 + 18, x0 + cell - 28, y0 + cell - 28), fill=RED)
            elif f_idx == 1 and idx == 5 and s >= 2:
                d.ellipse((x0 + 22, y0 + 22, x0 + cell - 32, y0 + cell - 32), outline=SLATE, width=4)
        if f_idx == 0 and s >= 2:
            d.rounded_rectangle((fx - 12, 370, fx + 5 * cell + 2, 382 + 2 * cell + 2), radius=24, outline=GREEN, width=7)
    if s >= 2:
        arrow(d, 980 + 40, 684, 130 + 4.5 * cell + 20, 684, color=GOLD, width=9)
        txt(d, 875, 684, "+1 hops to complete 10", size=30, bold=True, fill=GOLD, halo=True)
    # Bottom left: Number bond for 9 + 6 = 15; Bottom right: Exact 8 + 5 = 10 + 3 = 13 reference
    card(d, 120, 720, 810, 534, "Number Bond:  9 + 6 = 10 + 5 = 15", bg=BLUE_SOFT if s < 3 else GREEN_SOFT, border=BLUE if s < 3 else GREEN)
    pill(d, 200, 845, 190, 92, "9", WHITE, BLUE, BLUE, 46)
    txt(d, 435, 891, "+", size=48, bold=True)
    pill(d, 480, 845, 190, 92, "6", WHITE, RED, RED, 46)
    if s >= 1:
        d.line((545, 937, 485, 1020), fill=INK, width=6)
        d.line((605, 937, 665, 1020), fill=INK, width=6)
        pill(d, 415, 1020, 140, 84, "1", GOLD_SOFT, GOLD, GOLD, 42)
        pill(d, 595, 1020, 140, 84, "5", RED_SOFT, RED, RED, 42)
    txt(d, 525, 1178, "(9 + 1) + 5  =  10 + 5  =  15", size=38, bold=True, fill=GREEN if s >= 2 else INK)
    card(d, 960, 720, 810, 534, "Companion Bond:  8 + 5 = 10 + 3 = 13", bg=PANEL_BG, border=TEAL)
    for k in range(10):
        cx, cy = 1025 + (k % 5) * 66, 868 + (k // 5) * 66
        d.ellipse((cx, cy, cx + 50, cy + 50), fill=TEAL if k < 8 else ORANGE)
    for k in range(3):
        cx = 1420 + k * 66
        d.ellipse((cx, 868, cx + 50, 918), fill=ORANGE)
    txt(d, 1365, 1068, "8 needs 2 to make 10  (split 5 = 2 + 3)", size=32, bold=True, fill=TEAL)
    pill(d, 1035, 1125, 660, 88, "8 + 5  =  (8 + 2) + 3  =  10 + 3  =  13", TEAL_SOFT, TEAL, TEAL, 34)
    ledger(d, 1850, 220, 944, "Make-10 Derivation · 湊十法步驟", [
        ("1. Spot Complement to 10", "9 + □ = 10   ⇒   need 1", BLUE, BLUE_SOFT), ("2. Decompose Second Addend", "6 = 1 + 5     (for 8 + 5:  5 = 2 + 3)", GOLD, GOLD_SOFT),
        ("3. Associate to Complete 10", "9 + 6 = (9 + 1) + 5 = 10 + 5", PURPLE, PURPLE_SOFT), ("4. Place-Value Sum", "1 Ten + 5 Ones = 15  ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

def draw_p1_ruler(d, s):
    card(d, 84, 220, 1726, 1072, "Metric Centimeter & Millimeter Ruler (1 cm = 10 mm)", border=TEAL)
    rx, ry, cm_px = 132, 770, 88  # 0..18 cm = 1584 px; 1 mm = 8.8 px
    d.rounded_rectangle((rx - 28, ry, rx + 18 * cm_px + 28, ry + 210), radius=18, fill=GOLD_SOFT, outline=GOLD, width=5)
    for mm in range(181):
        x = rx + mm * (cm_px / 10.0)
        is_cm, is_half = (mm % 10 == 0), (mm % 5 == 0)
        th = 68 if is_cm else (44 if is_half else 24)
        d.line((x, ry, x, ry + th), fill=INK if is_cm else MUTED, width=5 if is_cm else (3 if is_half else 2))
        if is_cm:
            txt(d, x, ry + 112, str(mm // 10), size=36, bold=True, fill=RED if (mm // 10) in (0, 4, 12, 16) else INK)
    txt(d, rx + 9 * cm_px, ry + 172, "Centimeters (cm) with 1 mm subdivisions", size=30, bold=True, fill=MUTED)
    shift = 4 * cm_px if s == 1 else 0
    x_start, x_end = rx + 4 * cm_px - shift, rx + 16 * cm_px - shift
    if s == 1:
        d.rounded_rectangle((rx + 4 * cm_px, 535, rx + 16 * cm_px, 645), radius=18, outline=SLATE, width=4)
        arrow(d, rx + 10 * cm_px, 475, rx + 6 * cm_px, 475, color=TEAL, width=9)
        txt(d, rx + 8 * cm_px, 430, "Shift −4 cm to align start with 0 cm", size=34, bold=True, fill=TEAL)
    d.rounded_rectangle((x_start, 535, x_end, 645), radius=18, fill=TEAL_SOFT, outline=TEAL, width=6)
    txt(d, (x_start + x_end) / 2, 590, "Measured Object (Ribbon · 絲帶)", size=38, bold=True, fill=TEAL)
    dashed(d, x_start, 645, x_start, ry, color=RED, width=6)
    dashed(d, x_end, 645, x_end, ry, color=RED, width=6)
    if s == 0:
        pill(d, 280, 340, 1280, 108, "✗ Common Slip: Reading 16 cm directly (Start is at 4 cm, NOT 0 cm!)", RED_SOFT, RED, RED, 36)
    elif s >= 2:
        dim_line(d, rx + 4 * cm_px, 1075, rx + 16 * cm_px, 1075, "Length = 16 cm − 4 cm = 12 cm (120 mm)", color=BLUE if s == 2 else GREEN, size=40, offset_y=58)
    ledger(d, 1850, 220, 944, "Non-Zero Baseline Rule", [
        ("1. Read Both Endpoints", "Start x₁ = 4.0 cm,  End x₂ = 16.0 cm", TEAL, TEAL_SOFT), ("2. Zero-Shift Equivalence", "[4, 16] shifted by −4  ↦  [0, 12]", BLUE, BLUE_SOFT),
        ("3. Interval Difference", "Length = x₂ − x₁ = 16 − 4", PURPLE, PURPLE_SOFT), ("4. Exact Metric Result", "12 cm  (= 120 mm)  ✓", GREEN, GREEN_SOFT),
    ], s, accent=TEAL)

def draw_p2_borrow_zero(d, s):
    card(d, 84, 220, 860, 1072, "Column Subtraction · 直式退位", border=PURPLE)
    cols_x = [310, 520, 730]
    for cx, lb, c in zip(cols_x, ["H 百", "T 十", "O 個"], [BLUE, PURPLE, ORANGE]):
        pill(d, cx - 84, 330, 168, 74, lb, PANEL_BG, c, c, 34)
    top_d, sub_d = [5, 0, 3], [2, 7, 8]
    for i, cx in enumerate(cols_x):
        txt(d, cx, 560, str(top_d[i]), size=104, bold=True, fill=SLATE if (s >= 1 and i <= 1) or (s >= 2 and i == 2) else INK)
        txt(d, cx, 730, str(sub_d[i]), size=104, bold=True, fill=INK)
    txt(d, 175, 730, "−", size=104, bold=True, fill=INK)
    d.line((150, 825, 845, 825), fill=INK, width=8)
    if s >= 1:
        d.line((265, 605, 355, 515), fill=RED, width=7)
        d.line((475, 605, 565, 515), fill=RED, width=7)
        txt(d, 310, 448, "4", size=64, bold=True, fill=BLUE)
        txt(d, 520, 448, "10" if s == 1 else "9", size=64, bold=True, fill=PURPLE)
    if s >= 2:
        d.line((685, 605, 775, 515), fill=RED, width=7)
        txt(d, 730, 448, "13", size=64, bold=True, fill=ORANGE)
    if s == 3:
        for cx, ans in zip(cols_x, ["2", "2", "5"]):
            txt(d, cx, 935, ans, size=112, bold=True, fill=GREEN)
        pill(d, 160, 1080, 710, 110, "Check: 225 + 278 = 503  ✓", GREEN_SOFT, GREEN, GREEN, 38)
    # Middle: Base-10 Regrouping Table
    card(d, 974, 220, 840, 1072, "Place-Value Regrouping · 位值拆解", border=BLUE)
    vals = [(5, 0, 3), (4, 10, 3), (4, 9, 13), (2, 2, 5)][s]
    for i, (nm, v, sub_v, col, bg) in enumerate(zip(["Hundreds (×100)", "Tens (×10)", "Ones (×1)"], vals, [2, 7, 8], [BLUE, PURPLE, ORANGE], [BLUE_SOFT, PURPLE_SOFT, ORANGE_SOFT])):
        ry = 345 + i * 295
        d.rounded_rectangle((1016, ry, 1772, ry + 235), radius=24, fill=bg, outline=col, width=4)
        txt(d, 1056, ry + 54, nm, size=34, bold=True, fill=col, anchor="lm")
        txt(d, 1394, ry + 145, f"{v}   (− {sub_v})" if s < 3 else f"Remaining:  {v}", size=54, bold=True, fill=GREEN if s == 3 else INK)
    if s == 1:
        arrow(d, 1680, 560, 1680, 650, color=RED, width=10)
        pill(d, 1480, 565, 290, 74, "1H → 10T", RED_SOFT, RED, RED, 32)
    elif s == 2:
        arrow(d, 1680, 855, 1680, 945, color=RED, width=10)
        pill(d, 1480, 860, 290, 74, "1T → 10O", RED_SOFT, RED, RED, 32)
    ledger(d, 1850, 220, 944, "Regrouping Across Zero", [
        ("1. Ones Column Check", "3 < 8, and Tens digit = 0", RED, RED_SOFT), ("2. Unpack 1 Hundred", "503 = 400 + 100 + 3  (4 | 10 | 3)", BLUE, BLUE_SOFT),
        ("3. Unpack 1 Ten", "503 = 400 + 90 + 13  (4 | 9 | 13)", PURPLE, PURPLE_SOFT), ("4. Subtract Place by Place", "(4−2)H + (9−7)T + (13−8)O = 225 ✓", GREEN, GREEN_SOFT),
    ], s, accent=PURPLE)

def draw_p2_clock(d, s):
    card(d, 84, 220, 1726, 1072, "Continuous Hour-Hand Angular Drift (0.5° per minute)", border=ORANGE)
    mins = [0, 30, 45, 45][s]
    # Left clock: 2:00 -> 2:30 -> 2:45
    h1_deg, m1_deg = clock_face(d, 520, 680, 315, 2, mins, f"2:{mins:02d}  (Hour = {60 + mins*0.5:.1f}°)",
                                highlight_nums=(2, 3), sector_deg=(60, 60 + mins * 0.5) if mins > 0 else None)
    pill(d, 195, 1110, 650, 108, f"2:{mins:02d} → min {m1_deg:.0f}°, hr {h1_deg:.1f}°", BLUE_SOFT if s < 3 else GREEN_SOFT, BLUE if s < 3 else GREEN, BLUE if s < 3 else GREEN, 36)
    # Right clock: Exact 3:45 comparison (minute = 270° at 9, hour = 112.5° = 3/4 past 3 toward 4, NOT 90°!)
    h2_deg, m2_deg = clock_face(d, 1365, 680, 315, 3, 45, "Compare True 3:45 (Hour = 112.5°)",
                                highlight_nums=(3, 4), sector_deg=(90, 112.5))
    dashed(d, 1365, 680, 1365 + 240, 680, color=SLATE, width=5)
    txt(d, 1525, 642, "90° (at 3)", size=26, bold=True, fill=MUTED, halo=True)
    pill(d, 1030, 1110, 670, 108, f"True 3:45 → min {m2_deg:.0f}°, hr {h2_deg:.1f}° (¾ past 3!)", ORANGE_SOFT, ORANGE, ORANGE, 33)
    ledger(d, 1850, 220, 944, "Exact Clock Hand Kinematics", [
        ("1. At 2:00 (m = 0)", "min = 0° (12),  hour = 60.0° (at 2)", BLUE, BLUE_SOFT), ("2. At 2:30 (m = 30)", "min = 180° (6), hour = 60° + 15° = 75.0°", GOLD, GOLD_SOFT),
        ("3. At 2:45 (m = 45)", "min = 270° (9), hour = 60° + 22.5° = 82.5°", ORANGE, ORANGE_SOFT), ("4. Compare 2:45 vs 3:45", "2:45 → hr 82.5° (<90°) | 3:45 → hr 112.5° ✓", GREEN, GREEN_SOFT),
    ], s, accent=ORANGE)

def draw_p3_remainder(d, s):
    pill(d, 84, 220, 1726, 112, "Euclidean Division:   30 ÷ 4 = 7  Remainder 2     (30 = 4 × 7 + 2)", BLUE_SOFT, BLUE, BLUE, 42)
    # Case A: Floor
    card(d, 84, 358, 844, 934, "Case A: Full Bags of 4 (Round Down ⌊30/4⌋)", bg=ORANGE_SOFT if s >= 1 else WHITE, border=ORANGE)
    for g in range(8):
        bx, by = 124 + (g % 2) * 392, 478 + (g // 2) * 145
        full = g < 7
        d.rounded_rectangle((bx, by, bx + 356, by + 116), radius=18, fill=WHITE if full else RED_SOFT, outline=ORANGE if full else RED, width=4)
        cnt = 4 if full else 2
        for k in range(cnt):
            d.ellipse((bx + 20 + k * 52, by + 36, bx + 62 + k * 52, by + 78), fill=ORANGE if full else RED)
        txt(d, bx + 292, by + 58, "Full" if full else "R = 2", size=28, bold=True, fill=ORANGE if full else RED)
    if s >= 1:
        pill(d, 124, 1105, 764, 140, "2 apples cannot fill a bag of 4\n⇒  7 Full Bags", WHITE, ORANGE, ORANGE, 35)
    # Case B: Ceiling
    card(d, 966, 358, 844, 934, "Case B: 4-Seat Taxis for All 30 (Round Up ⌈30/4⌉)", bg=GREEN_SOFT if s >= 2 else WHITE, border=GREEN)
    for g in range(8):
        bx, by = 1006 + (g % 2) * 392, 478 + (g // 2) * 145
        extra = (g == 7)
        if extra and s < 2:
            continue
        d.rounded_rectangle((bx, by, bx + 356, by + 116), radius=18, fill=GOLD_SOFT if extra else WHITE, outline=RED if extra else GREEN, width=5 if extra else 4)
        cnt = 2 if extra else 4
        for k in range(cnt):
            d.ellipse((bx + 20 + k * 52, by + 36, bx + 62 + k * 52, by + 78), fill=RED if extra else GREEN)
        txt(d, bx + 288, by + 58, "Taxi #8" if extra else f"Taxi #{g+1}", size=27, bold=True, fill=RED if extra else GREEN)
    if s >= 2:
        pill(d, 1006, 1105, 764, 140, "Remaining 2 children need +1 taxi!\n⇒  7 + 1 = 8 Taxis  ✓", WHITE, GREEN if s == 3 else RED, GREEN if s == 3 else RED, 35)
    ledger(d, 1850, 220, 944, "Remainder Context Gate", [
        ("1. Compute Quotient & R", "30 ÷ 4 = 7  with  R = 2", BLUE, BLUE_SOFT), ("2. Packing 'Full' Groups", "Discard R=2  ⇒  Answer = 7", ORANGE, ORANGE_SOFT),
        ("3. Carrying Every Item", "R=2 cannot be left behind!", RED, RED_SOFT), ("4. Add 1 Extra Container", "7 + 1 = 8 taxis needed  ✓", GREEN, GREEN_SOFT),
    ], s, accent=GREEN)

def draw_p3_equiv_frac(d, s):
    card(d, 84, 220, 1726, 1072, "Equal-Length Fraction Strips · 等長分數條切分", border=BLUE)
    strips = [(2, 1, "1 / 2", BLUE, BLUE_SOFT), (4, 2, "2 / 4", TEAL, TEAL_SOFT),
              (6, 3, "3 / 6", PURPLE, PURPLE_SOFT), (8, 4, "4 / 8", GREEN, GREEN_SOFT)]
    shown = [1, 2, 4, 4][s]
    x0, bw = 140, 1340
    for idx in range(shown):
        den, num, lbl, col, bg = strips[idx]
        y0 = 355 + idx * 210
        pw = bw / den
        for k in range(den):
            d.rectangle((x0 + k * pw, y0, x0 + (k + 1) * pw, y0 + 136), fill=bg if k < num else WHITE, outline=INK, width=4)
            if k < num:
                d.rectangle((x0 + k * pw + 4, y0 + 4, x0 + (k + 1) * pw - 4, y0 + 132), fill=bg, outline=col, width=4)
        pill(d, 1525, y0 + 14, 235, 108, lbl, bg, col, col, 44)
    dashed(d, x0 + bw / 2, 320, x0 + bw / 2, 1210, color=RED, width=8)
    txt(d, x0 + bw / 2, 1245, "Exact Midpoint Alignment:  0.5 of Whole", size=34, bold=True, fill=RED)
    ledger(d, 1850, 220, 944, "Equivalent Fraction Identity", [
        ("1. Base Unit Strip", "1 out of 2 equal parts = 1/2", BLUE, BLUE_SOFT), ("2. Subdivide Each Part ×2", "(1 × 2) / (2 × 2) = 2/4", TEAL, TEAL_SOFT),
        ("3. Subdivide ×3 and ×4", "1/2 = 3/6 = 4/8", PURPLE, PURPLE_SOFT), ("4. Invariance Rule (k ≠ 0)", "a / b  =  (a × k) / (b × k)  ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

def draw_p4_lshape(d, s):
    card(d, 84, 220, 1726, 1072, "Orthogonal Edge Translation · 平移推邊求凹角周界", border=TEAL)
    sc = 74  # 10 cm x 8 cm -> 740 x 592; cut 4 cm x 3 cm -> 296 x 222
    x0, y0 = 420, 390
    W_px, H_px, cw, ch = 10 * sc, 8 * sc, 4 * sc, 3 * sc
    xi, yi = x0 + W_px - cw, y0 + ch
    poly = [(x0, y0), (xi, y0), (xi, yi), (x0 + W_px, yi), (x0 + W_px, y0 + H_px), (x0, y0 + H_px)]
    d.polygon(poly, fill=BLUE_SOFT, outline=INK, width=7)
    for vx, vy, u1, u2 in [(x0, y0, (1, 0), (0, 1)), (x0, y0 + H_px, (1, 0), (0, -1)),
                           (x0 + W_px, y0 + H_px, (-1, 0), (0, -1)), (xi, yi, (1, 0), (0, -1))]:
        right_angle(d, vx, vy, u1[0], u1[1], u2[0], u2[1], size=28, color=INK)
    dim_line(d, x0, y0 + H_px + 74, x0 + W_px, y0 + H_px + 74, "Outer Width = 10 cm", color=BLUE, size=38)
    dim_line(d, x0 - 95, y0, x0 - 95, y0 + H_px, "8 cm", color=ORANGE, size=38)
    # Inner edges & translations
    d.line((xi, yi, x0 + W_px, yi), fill=SLATE if s >= 1 else BLUE, width=10)
    d.line((xi, y0, xi, yi), fill=SLATE if s >= 2 else ORANGE, width=10)
    if s >= 1:
        d.line((xi, y0, x0 + W_px, y0), fill=BLUE, width=12)
        arrow(d, (xi + x0 + W_px) / 2, yi - 18, (xi + x0 + W_px) / 2, y0 + 22, color=BLUE, width=8)
        txt(d, (xi + x0 + W_px) / 2, y0 - 42, "4 cm pushed UP → 6 + 4 = 10 cm", size=32, bold=True, fill=BLUE)
    if s >= 2:
        d.line((x0 + W_px, y0, x0 + W_px, yi), fill=ORANGE, width=12)
        arrow(d, xi + 18, (y0 + yi) / 2, x0 + W_px - 22, (y0 + yi) / 2, color=ORANGE, width=8)
        txt(d, x0 + W_px + 42, (y0 + yi) / 2, "3 cm\npushed\nRIGHT", size=30, bold=True, fill=ORANGE, anchor="lm")
    if s == 3:
        pill(d, 230, 1140, 1410, 108, "Perimeter = 36 cm  (Caution: Area = 80 − 12 = 68 cm² ≠ 80 cm²!)", GREEN_SOFT, GREEN, GREEN, 35)
    ledger(d, 1850, 220, 944, "L-Shape Perimeter Proof", [
        ("1. Given Outer Dimensions", "Bottom = 10 cm,  Left = 8 cm", INK, PANEL_BG), ("2. Translate Horizontal Step ↑", "Top = 6 cm + 4 cm = 10 cm", BLUE, BLUE_SOFT),
        ("3. Translate Vertical Step →", "Right = 3 cm + 5 cm = 8 cm", ORANGE, ORANGE_SOFT), ("4. Bounding Rectangle Rule", "P = 2 × (10 + 8) = 36 cm  ✓", GREEN, GREEN_SOFT),
    ], s, accent=TEAL)

def draw_p4_bar_compare(d, s):
    card(d, 84, 220, 1726, 1072, "Exact Proportional Singapore Comparison Bar Model (34 : 18)", border=BLUE)
    txt(d, 134, 350, "Ken has 18 more stickers than May. Altogether they have 86 stickers.", size=36, bold=True, fill=INK, anchor="lm")
    bx, sc = 290, 22  # Exact scale: 34 * 22 = 748 px; 18 * 22 = 396 px!
    uw, dw = 34 * sc, 18 * sc
    txt(d, 200, 520, "Ken", size=44, bold=True, fill=BLUE)
    pill(d, bx, 462, uw, 116, "1 unit = 34" if s == 3 else "1 unit", BLUE_SOFT, BLUE, BLUE, 42)
    if s < 2:
        pill(d, bx + uw + 10, 462, dw, 116, "+ 18", ORANGE_SOFT, ORANGE, ORANGE, 42)
    else:
        pill(d, bx + uw + 10, 462, dw, 116, "− 18 removed", PANEL_BG, SLATE, SLATE, 34)
        d.line((bx + uw + 26, 476, bx + uw + dw - 6, 564), fill=RED, width=8)
    txt(d, 200, 720, "May", size=44, bold=True, fill=TEAL)
    pill(d, bx, 662, uw, 116, "1 unit = 34" if s == 3 else "1 unit", TEAL_SOFT, TEAL, TEAL, 42)
    dashed(d, bx + uw, 430, bx + uw, 830, color=RED, width=6)
    # Right total brace
    br_x = bx + uw + dw + 36
    d.line((br_x, 462, br_x + 24, 462, br_x + 24, 778, br_x, 778), fill=INK, width=6)
    txt(d, br_x + 40, 620, "Total = 86" if s < 2 else "68 (2u)", size=38, bold=True, fill=RED if s == 2 else INK, anchor="lm")
    if s == 3:
        pill(d, 180, 960, 1520, 128, "May = 34 stickers,   Ken = 34 + 18 = 52 stickers   (34 + 52 = 86 ✓)", GREEN_SOFT, GREEN, GREEN, 38)
    elif s == 1:
        pill(d, 180, 960, 1520, 128, "✗ Trap: 86 ÷ 2 = 43 is WRONG because the two bars are unequal!", RED_SOFT, RED, RED, 36)
    ledger(d, 1850, 220, 944, "Sum & Difference Method", [
        ("1. Model Equal Units + Diff", "Ken = 1 unit + 18,  May = 1 unit", BLUE, BLUE_SOFT), ("2. Write Total Relationship", "2 units + 18 = 86", GOLD, GOLD_SOFT),
        ("3. Remove Excess (+18) First", "2 units = 86 − 18 = 68", ORANGE, ORANGE_SOFT), ("4. Solve 1 Unit & Both Values", "1 unit = 68 ÷ 2 = 34  ⇒  Ken = 52 ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

SCENES_P1_P4 = {
    "GIF-P1-Make10": (draw_p1_make10, BLUE, BLUE_SOFT), "GIF-P1-NonZeroRuler": (draw_p1_ruler, TEAL, TEAL_SOFT),
    "GIF-P2-BorrowZero": (draw_p2_borrow_zero, PURPLE, PURPLE_SOFT), "GIF-P2-ClockDrift": (draw_p2_clock, ORANGE, ORANGE_SOFT),
    "GIF-P3-RemainderContext": (draw_p3_remainder, GREEN, GREEN_SOFT), "GIF-P3-EquivFrac": (draw_p3_equiv_frac, BLUE, BLUE_SOFT),
    "GIF-P4-LShapePerim": (draw_p4_lshape, TEAL, TEAL_SOFT), "GIF-P4-BarCompare": (draw_p4_bar_compare, BLUE, BLUE_SOFT),
}
