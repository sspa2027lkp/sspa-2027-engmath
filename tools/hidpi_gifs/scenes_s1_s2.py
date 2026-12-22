"""HiDPI Cartoon-Free Mathematical Scene Renderers for Secondary S.1 – S.2 (18 Scenes)."""

import math
from .core import (
    BLUE, BLUE_SOFT, BORDER_LIGHT, GOLD, GOLD_SOFT, GREEN, GREEN_SOFT, GRID_BG, INK, MUTED,
    ORANGE, ORANGE_SOFT, PANEL_BG, PURPLE, PURPLE_SOFT, RED, RED_SOFT, SLATE, TEAL, TEAL_SOFT, WHITE,
    arrow, card, cartesian_grid, dashed, dim_line, ledger, number_line, pill, right_angle, txt
)

def draw_s1_neg_mul(d, s):
    card(d, 84, 220, 1726, 1072, "Directed Number Vector Scaling:  Why (−3) × (−2) = +6", border=PURPLE)
    cx, y, u = 945, 760, 112
    number_line(d, cx, y, u, -6, 6)
    if s == 0:
        for k in range(2): arrow(d, cx + k * 3 * u, y - 64, cx + (k + 1) * 3 * u, y - 64, color=BLUE, width=10)
        pill(d, 380, 420, 1130, 110, "(+3) × (+2) = +6   [2 vectors of +3 to the RIGHT]", BLUE_SOFT, BLUE, BLUE, 38)
    elif s == 1:
        for k in range(2): arrow(d, cx - k * 3 * u, y - 64, cx - (k + 1) * 3 * u, y - 64, color=ORANGE, width=10)
        pill(d, 340, 420, 1210, 110, "(−3) × (+2) = −6   [2 vectors of −3 to the LEFT]", ORANGE_SOFT, ORANGE, ORANGE, 38)
    else:
        for k in range(2): dashed(d, cx - k * 3 * u, y - 54, cx - (k + 1) * 3 * u, y - 54, color=SLATE, width=6)
        for k in range(2): arrow(d, cx + k * 3 * u, y - 115, cx + (k + 1) * 3 * u, y - 115, color=GREEN, width=12)
        d.ellipse((cx + 6 * u - 18, y - 18, cx + 6 * u + 18, y + 18), fill=GREEN)
        pill(d, 260, 400, 1370, 120, "(−3) × (−2) = −[(−3) × 2] = −(−6) = +6   [180° Vector Reversal!] ✓", GREEN_SOFT, GREEN, GREEN, 37)
    pill(d, 220, 990, 1450, 150, "Sign Multiplication Matrix:   (+)×(+) = +   |   (−)×(+) = −   |   (+)×(−) = −   |   (−)×(−) = +", PANEL_BG, INK, PURPLE, 34)
    ledger(d, 1850, 220, 944, "Directed Multiplication Proof", [
        ("1. Positive × Positive", "(+3) × (+2) = +6", BLUE, BLUE_SOFT), ("2. Negative × Positive", "(−3) × (+2) = −6", ORANGE, ORANGE_SOFT),
        ("3. Multiply by (−2) Reverses", "(−3) × (−2) = −[(−3) × 2]", PURPLE, PURPLE_SOFT), ("4. Double Reversal = Positive", "−(−6) = +6  ✓", GREEN, GREEN_SOFT),
    ], s, accent=PURPLE)

def draw_s1_venn_hcflcm(d, s):
    card(d, 84, 220, 1726, 1072, "Prime-Factor Venn Diagram:  24 = 2³ × 3¹  and  36 = 2² × 3²", border=BLUE)
    c1, c2, r = (735, 720), (1155, 720), 305
    d.ellipse((c1[0] - r, c1[1] - r, c1[0] + r, c1[1] + r), fill=BLUE_SOFT, outline=BLUE, width=7)
    d.ellipse((c2[0] - r, c2[1] - r, c2[0] + r, c2[1] + r), fill=GOLD_SOFT, outline=GOLD, width=7)
    # Highlight intersection lens via clean pill & arc boundary
    d.arc((c1[0] - r, c1[1] - r, c1[0] + r, c1[1] + r), start=-46, end=46, fill=BLUE, width=7)
    txt(d, 540, 375, "24 = 2³ × 3¹", size=42, bold=True, fill=BLUE); txt(d, 1350, 375, "36 = 2² × 3²", size=42, bold=True, fill=GOLD)
    if s >= 1: pill(d, 815, 635, 260, 170, "Shared HCF\n2² × 3¹ = 12", GREEN_SOFT, GREEN, GREEN, 36)
    if s >= 2:
        txt(d, 575, 720, "× 2", size=54, bold=True, fill=BLUE); txt(d, 1315, 720, "× 3", size=54, bold=True, fill=ORANGE)
    pill(d, 185, 1095, 1520, 126, "HCF = Overlap = 12   |   LCM = All Regions = 2 × 12 × 3 = 72   (12 × 72 = 24 × 36 = 864 ✓)", GREEN_SOFT if s == 3 else PANEL_BG, GREEN if s == 3 else INK, GREEN if s == 3 else BLUE, 34)
    ledger(d, 1850, 220, 944, "Prime-Power HCF & LCM", [
        ("1. Prime Factorization", "24 = 2³ × 3¹,   36 = 2² × 3²", BLUE, BLUE_SOFT), ("2. HCF (Intersection / Min Power)", "2^(min 3,2) × 3^(min 1,2) = 2²×3 = 12", GREEN, GREEN_SOFT),
        ("3. Outer Crescent Factors", "Left: 24÷12 = 2   |   Right: 36÷12 = 3", GOLD, GOLD_SOFT), ("4. LCM (Union / Max Power)", "2³ × 3² = 8 × 9 = 72  ✓", PURPLE, PURPLE_SOFT),
    ], s, accent=BLUE)

def draw_s1_like_terms(d, s):
    card(d, 84, 220, 1726, 1072, "Geometric Algebra Tiles:  Dimensional Incompatibility of x² vs x", border=PURPLE)
    txt(d, 470, 365, "2D Area Squares (x × x = x²)", size=36, bold=True, fill=PURPLE)
    for k in range(2):
        x0 = 195 + k * 290
        d.rounded_rectangle((x0, 425, x0 + 240, 665), radius=16, fill=PURPLE_SOFT, outline=PURPLE, width=6)
        txt(d, x0 + 120, 545, "x²", size=56, bold=True, fill=PURPLE)
    txt(d, 1290, 365, "1D/Strip Tiles (x) & Unit Tiles (1)", size=36, bold=True, fill=TEAL)
    for k in range(3):
        y0 = 425 + k * 84
        d.rounded_rectangle((960, y0, 1340, y0 + 62), radius=12, fill=TEAL_SOFT, outline=TEAL, width=5)
        txt(d, 1150, y0 + 31, "x", size=38, bold=True, fill=TEAL)
    for k in range(4):
        x0, y0 = 1430 + (k % 2) * 105, 445 + (k // 2) * 105
        d.rounded_rectangle((x0, y0, x0 + 82, y0 + 82), radius=12, fill=GOLD_SOFT, outline=GOLD, width=5)
        txt(d, x0 + 41, y0 + 41, "1", size=36, bold=True, fill=GOLD)
    pill(d, 165, 800, 1560, 150, "✗ Common Trap:  2x² + 3x ≠ 5x³!  (Area tiles x² and strip tiles x have different powers!)", RED_SOFT if s == 2 else PANEL_BG, RED, RED, 36)
    pill(d, 165, 995, 1560, 140, "✓ Simplified Polynomial:  (x² + x²) + (x + x + x) + 4  =  2x² + 3x + 4", GREEN_SOFT, GREEN, GREEN, 38)
    ledger(d, 1850, 220, 944, "Like Terms Definition", [
        ("1. Geometric Dimensions", "x² is x×x square;  x is x×1 strip", PURPLE, PURPLE_SOFT), ("2. Group Identical Tiles", "2 tiles of x² = 2x²;  3 strips = 3x", TEAL, TEAL_SOFT),
        ("3. Degree Mismatch Check", "Power 2 ≠ Power 1  ⇒  Unlike Terms!", RED, RED_SOFT), ("4. Like-Term Criterion", "Exact same variables AND exponents ✓", GREEN, GREEN_SOFT),
    ], s, accent=PURPLE)

def draw_s1_clear_denom(d, s):
    card(d, 84, 220, 1726, 1072, "Clearing Denominators & Invisible Fraction-Bar Brackets", border=ORANGE)
    steps_box = [
        ("Given Fractional Equation:", "(x + 1) / 2   −   (x − 3) / 3   =   1", BLUE_SOFT, BLUE),
        ("Multiply EVERY Term by LCM(2, 3) = 6:", "6 · (x + 1)/2   −   6 · (x − 3)/3   =   6 · 1     [Don't forget RHS × 6!]", GOLD_SOFT, GOLD),
        ("Invisible Bracket Sign-Flip Trap:", "3(x + 1)  −  2(x − 3)  =  6    ⇒    3x + 3 − 2x + 6 = 6   [−2 × (−3) = +6!]", ORANGE_SOFT, RED),
        ("Collect Like Terms & Verify:", "x + 9 = 6   ⇒   x = −3     [Check: (−2)/2 − (−6)/3 = −1 − (−2) = +1 ✓]", GREEN_SOFT, GREEN),
    ]
    for i in range(s + 1):
        hd, eq, bg, col = steps_box[i]
        y = 335 + i * 228
        d.rounded_rectangle((135, y, 1760, y + 195), radius=24, fill=bg, outline=col, width=5)
        txt(d, 175, y + 52, hd, size=33, bold=True, fill=col, anchor="lm")
        txt(d, 175, y + 132, eq, size=39, bold=True, fill=INK, anchor="lm", max_w=1560)
    ledger(d, 1850, 220, 944, "Linear Fractional Equations", [
        ("1. Identify Denominators", "Denoms 2 and 3  ⇒  LCM = 6", BLUE, BLUE_SOFT), ("2. Balance Multiplication", "Multiply ALL terms on LHS & RHS by 6", GOLD, GOLD_SOFT),
        ("3. Wrap Numerators in ( )", "−2(x − 3) = −2x + 6  (NOT −6!)", RED, RED_SOFT), ("4. Solve & Substitute Back", "x = −3  ⇒  LHS = 1 = RHS  ✓", GREEN, GREEN_SOFT),
    ], s, accent=ORANGE)

def draw_s1_pct_updown(d, s):
    card(d, 84, 220, 1726, 1072, "Successive Percentage Change:  Why +20% Then −20% = 96% (−4%)", border=GOLD)
    bx, sc = 420, 10.5  # $100 = 1050 px, $120 = 1260 px, $96 = 1008 px!
    bars = [("Original (100%)", 100, "$100", BLUE_SOFT, BLUE), ("After +20% (×1.2)", 120, "$120  (+$20 on $100 base)", ORANGE_SOFT, ORANGE),
            ("After −20% (×0.8)", 96, "$96   (−$24 on LARGER $120 base!)", RED_SOFT, RED)]
    for i in range([1, 2, 3, 3][s]):
        lb, val, tag, bg, col = bars[i]
        y = 390 + i * 225; wp = int(val * sc)
        txt(d, 390, y + 66, lb, size=34, bold=True, fill=INK, anchor="rm")
        d.rounded_rectangle((bx, y, bx + wp, y + 132), radius=18, fill=bg, outline=col, width=6)
        txt(d, bx + 36, y + 66, tag, size=36, bold=True, fill=col, anchor="lm")
    dashed(d, bx + int(100 * sc), 350, bx + int(100 * sc), 1060, color=INK, width=7)
    txt(d, bx + int(100 * sc), 322, "$100 Reference", size=30, bold=True, fill=INK)
    if s >= 2:
        pill(d, 170, 1095, 1550, 128, "Multiplier Proof:  $100 × (1 + 20%) × (1 − 20%) = $100 × 1.2 × 0.8 = $96  (Net −4% decrease!) ✓", GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 34)
    ledger(d, 1850, 220, 944, "Successive Percentage Law", [
        ("1. Initial Base Value", "P₀ = $100", BLUE, BLUE_SOFT), ("2. First Change (+20%)", "P₁ = $100 × 1.20 = $120", ORANGE, ORANGE_SOFT),
        ("3. Second Change (−20% of $120!)", "P₂ = $120 × 0.80 = $120 − $24 = $96", RED, RED_SOFT), ("4. Net Percentage Factor", "1.20 × 0.80 = 0.96 = −4%  ✓", GREEN, GREEN_SOFT),
    ], s, accent=GOLD)

def draw_s1_parallel_slide(d, s):
    card(d, 84, 220, 1726, 1072, "Exact 65° Transversal Geometry on Parallel Lines (AB ∥ CD)", border=TEAL)
    y1, y2 = 520, 960
    tx, ty = 1090, y1
    bx, by = tx - (y2 - y1) / math.tan(math.radians(65.0)), y2  # Exact 65.0° transversal!
    for yy, nm in [(y1, "A"), (y2, "C")]:
        d.line((180, yy, 1660, yy), fill=INK, width=8)
        for ax in (540, 575): d.line((ax - 22, yy - 18, ax, yy, ax - 22, yy + 18), fill=BLUE, width=6)
        txt(d, 150, yy, nm, size=42, bold=True, fill=INK); txt(d, 1705, yy, "B" if nm == "A" else "D", size=42, bold=True, fill=INK)
    dx65, dy65 = math.cos(math.radians(65.0)), math.sin(math.radians(65.0))
    d.line((bx - 160 * dx65, by + 160 * dy65, tx + 210 * dx65, ty - 210 * dy65), fill=INK, width=8)
    # Exact 65° given angle at T (between +x [0°] and up-right [-65°])
    d.pieslice((tx - 115, ty - 115, tx + 115, ty + 115), start=-65, end=0, fill=BLUE_SOFT, outline=BLUE, width=6)
    txt(d, tx + 150, ty - 58, "65°", size=42, bold=True, fill=BLUE)
    if s >= 1:  # Corresponding F at B (-65..0)
        d.pieslice((bx - 115, by - 115, bx + 115, by + 115), start=-65, end=0, fill=BLUE_SOFT, outline=BLUE, width=6)
        txt(d, bx + 150, by - 58, "65° (corr. ∠s)", size=36, bold=True, fill=BLUE, anchor="lm")
    if s >= 2:  # Alternate interior Z at T (115..180)
        d.pieslice((tx - 115, ty - 115, tx + 115, ty + 115), start=115, end=180, fill=GREEN_SOFT, outline=GREEN, width=6)
        txt(d, tx - 145, ty + 56, "65° (alt. ∠s)", size=36, bold=True, fill=GREEN, anchor="rm")
    if s == 3:  # Co-interior C at T (0..115 = 115°) + 65° at B = 180°!
        d.pieslice((tx - 105, ty - 105, tx + 105, ty + 105), start=0, end=115, fill=ORANGE_SOFT, outline=ORANGE, width=6)
        txt(d, tx + 135, ty + 68, "115° (int. ∠s: 115° + 65° = 180° ✓)", size=35, bold=True, fill=ORANGE, anchor="lm")
    ledger(d, 1850, 220, 944, "Parallel Line Angle Theorems", [
        ("1. Parallel Direction AB ∥ CD", "Transversal cuts both at exact 65°", TEAL, TEAL_SOFT), ("2. Corresponding Angles (F)", "corr. ∠s, AB ∥ CD  ⇒  65°", BLUE, BLUE_SOFT),
        ("3. Alternate Interior Angles (Z)", "alt. ∠s, AB ∥ CD  ⇒  65°", GREEN, GREEN_SOFT), ("4. Interior Angles on Same Side (C)", "int. ∠s:  65° + 115° = 180°  ✓", ORANGE, ORANGE_SOFT),
    ], s, accent=TEAL)

def draw_s1_ssa_ambiguous(d, s):
    card(d, 84, 220, 1726, 1072, "Ambiguous SSA Compass Swing vs Valid Congruence Tests", border=RED)
    ax, ay = 200, 955
    ab = 720; ang = math.radians(33.0)
    bx, by = ax + ab * math.cos(ang), ay - ab * math.sin(ang)
    rc = 480; dx = math.sqrt(rc * rc - (ay - by) ** 2)
    c1x, c2x = bx - dx, bx + dx
    d.line((130, ay, 1320, ay), fill=SLATE, width=6)
    d.pieslice((ax - 125, ay - 125, ax + 125, ay + 125), start=-33, end=0, fill=BLUE_SOFT, outline=BLUE, width=5)
    txt(d, ax + 205, ay - 38, "∠A = 33°", size=34, bold=True, fill=BLUE, halo=True)
    d.line((ax, ay, bx, by), fill=BLUE, width=9); txt(d, (ax + bx) / 2 - 55, (ay + by) / 2 - 42, "Fixed AB", size=36, bold=True, fill=BLUE, halo=True)
    d.ellipse((ax - 11, ay - 11, ax + 11, ay + 11), fill=BLUE); txt(d, ax - 28, ay + 24, "A", size=36, bold=True, fill=BLUE, halo=True)
    d.ellipse((bx - 11, by - 11, bx + 11, by + 11), fill=BLUE); txt(d, bx, by - 36, "B", size=36, bold=True, fill=BLUE, halo=True)
    a_deg = math.degrees(math.atan2(ay - by, dx))
    d.arc((bx - rc, by - rc, bx + rc, by + rc), start=22, end=180 - a_deg + 8, fill=RED, width=6)
    if s >= 1:
        d.line((bx, by, c1x, ay), fill=ORANGE, width=9); d.line((ax, ay, c1x, ay), fill=ORANGE, width=8)
        d.ellipse((c1x - 12, ay - 12, c1x + 12, ay + 12), fill=ORANGE); txt(d, c1x - 36, ay + 122, "C₁ (Obtuse △ABC₁)", size=34, bold=True, fill=ORANGE, halo=True)
    if s >= 2:
        d.line((bx, by, c2x, ay), fill=PURPLE, width=9); d.line((c1x, ay, c2x, ay), fill=PURPLE, width=8)
        d.ellipse((c2x - 12, ay - 12, c2x + 12, ay + 12), fill=PURPLE); txt(d, c2x + 36, ay + 122, "C₂ (Acute △ABC₂)", size=34, bold=True, fill=PURPLE, halo=True)
    pill(d, 1270, 380, 495, 420, "Valid Congruence\nTests ONLY:\n• SSS\n• SAS (included ∠)\n• ASA / AAS\n• RHS (90°)\n✗ NEVER SSA!", GREEN_SOFT if s == 3 else PANEL_BG, GREEN if s == 3 else INK, GREEN if s == 3 else RED, 34)
    ledger(d, 1850, 220, 944, "Why SSA Fails Congruence", [
        ("1. Given Non-Included Angle", "Fixed ∠A = 33°, side AB, side BC", BLUE, BLUE_SOFT), ("2. First Intersection C₁", "Arc of radius BC cuts base at obtuse C₁", ORANGE, ORANGE_SOFT),
        ("3. Second Intersection C₂", "Same radius BC cuts base again at C₂!", PURPLE, PURPLE_SOFT), ("4. Two Non-Congruent △s", "△ABC₁ ≇ △ABC₂  ⇒  SSA is INVALID ✓", RED, RED_SOFT),
    ], s, accent=RED)

def draw_s1_coord_transform(d, s):
    card(d, 84, 220, 1726, 1072, "4-Quadrant Reflection & 90° Anticlockwise L-Arm Rotation", border=BLUE)
    ox, oy, u = 945, 800, 78
    cartesian_grid(d, ox, oy, u, -6, 6, -5, 6)
    px, py = ox + 4 * u, oy - 2 * u
    d.line((ox, oy, px, oy, px, py), fill=BLUE, width=9)
    d.ellipse((px - 13, py - 13, px + 13, py + 13), fill=BLUE); txt(d, px + 24, py - 18, "P(4, 2)", size=36, bold=True, fill=BLUE, anchor="lm", halo=True)
    if s >= 1:
        rx, ry = ox - 4 * u, oy - 2 * u
        dashed(d, px, py, rx, ry, color=ORANGE, width=6)
        d.ellipse((rx - 13, ry - 13, rx + 13, ry + 13), fill=ORANGE); txt(d, rx - 24, ry - 18, "P'(−4, 2) [Reflect y]", size=34, bold=True, fill=ORANGE, anchor="rm", halo=True)
    if s >= 2:
        qx, qy = ox - 2 * u, oy - 4 * u
        d.line((ox, oy, ox, qy, qx, qy), fill=GREEN, width=9)
        right_angle(d, ox, oy, 4, -2, -2, -4, size=34, color=PURPLE)
        d.ellipse((qx - 14, qy - 14, qx + 14, qy + 14), fill=GREEN); txt(d, qx - 24, qy - 12, "P''(−2, 4) [Rot 90°↺]", size=36, bold=True, fill=GREEN, anchor="rm", halo=True)
    ledger(d, 1850, 220, 944, "Coordinate Transformation Rules", [
        ("1. Anchor L-Arm from Origin", "P(4, 2):  Right 4,  Up 2", BLUE, BLUE_SOFT), ("2. Reflect Across y-Axis", "(x, y) ↦ (−x, y) = (−4, 2)", ORANGE, ORANGE_SOFT),
        ("3. Rotate L-Arm 90°↺ Around O", "Right 4 ↦ Up 4;   Up 2 ↦ Left 2", PURPLE, PURPLE_SOFT), ("4. 90°↺ Coordinate Formula", "(x, y) ↦ (−y, x) = (−2, 4)  ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

def draw_s1_prism_unroll(d, s):
    card(d, 84, 220, 1726, 1072, "3-4-5 Right Triangular Prism:  Volume & Unrolled Lateral Net", border=GREEN)
    # Left: 3D right prism
    b0 = [(180, 980), (470, 980), (275, 835)]
    t0 = [(x, y - 340) for (x, y) in b0]
    dashed(d, b0[0][0], b0[0][1], b0[2][0], b0[2][1], color=SLATE, width=5)
    dashed(d, b0[2][0], b0[2][1], t0[2][0], t0[2][1], color=SLATE, width=5)
    d.polygon([b0[0], b0[1], t0[1], t0[0]], fill=BLUE_SOFT, outline=BLUE, width=6)
    d.polygon([b0[1], b0[2], t0[2], t0[1]], fill=TEAL_SOFT, outline=TEAL, width=6)
    d.polygon(t0, fill=GOLD_SOFT, outline=GOLD, width=6)
    txt(d, 325, 1050, "Base △ (3, 4, 5): Area = ½×3×4 = 6", size=31, bold=True, fill=INK)
    txt(d, 500, 810, "h = 8", size=36, bold=True, fill=BLUE, anchor="lm")
    # Right: Exact scale unrolled net (widths 3, 4, 5 -> 12 x 8)
    if s >= 1:
        x0, y0, sc = 760, 560, 76  # 12 * 76 = 912 px wide; h = 360 px
        cur = x0
        for sw, bg, col in [(3, PURPLE_SOFT, PURPLE), (4, BLUE_SOFT, BLUE), (5, TEAL_SOFT, TEAL)]:
            wp = sw * sc
            d.rectangle((cur, y0, cur + wp, y0 + 360), fill=bg, outline=col, width=6)
            txt(d, cur + wp / 2, y0 + 180, f"{sw} × 8\n= {sw*8}", size=34, bold=True, fill=col)
            cur += wp
        # Top & bottom 3-4-5 right triangles attached to the 4-wide middle panel!
        mx = x0 + 3 * sc
        d.polygon([(mx, y0), (mx + 4 * sc, y0), (mx, y0 - 3 * 52)], fill=GOLD_SOFT, outline=GOLD, width=6)
        d.polygon([(mx, y0 + 360), (mx + 4 * sc, y0 + 360), (mx, y0 + 360 + 3 * 52)], fill=GOLD_SOFT, outline=GOLD, width=6)
        right_angle(d, mx, y0, 1, 0, 0, -1, size=26, color=RED); right_angle(d, mx, y0 + 360, 1, 0, 0, 1, size=26, color=RED)
        dim_line(d, x0, y0 - 195, cur, y0 - 195, "Lateral Width = Base Perimeter = 3 + 4 + 5 = 12 cm", color=INK, size=33)
    ledger(d, 1850, 220, 944, "Right Prism Mensuration", [
        ("1. Uniform Cross-Section Volume", "V = Base Area × h = 6 × 8 = 48 cm³", GOLD, GOLD_SOFT), ("2. Unzip Lateral Seam", "3 rectangular walls fold out flat", BLUE, BLUE_SOFT),
        ("3. Lateral Area Shortcut", "Perimeter × h = (3+4+5) × 8 = 96 cm²", TEAL, TEAL_SOFT), ("4. Total Surface Area (TSA)", "2(6) + 96 = 108 cm²  ✓", GREEN, GREEN_SOFT),
    ], s, accent=GREEN)

def draw_s2_identities(d, s):
    card(d, 84, 220, 844, 1072, "(a + b)² = a² + 2ab + b²", border=PURPLE)
    x0, y0, a, b = 210, 470, 360, 200
    d.rectangle((x0, y0, x0 + a, y0 + a), fill=BLUE_SOFT, outline=BLUE, width=6); txt(d, x0 + a / 2, y0 + a / 2, "a²", size=54, bold=True, fill=BLUE)
    d.rectangle((x0 + a, y0 + a, x0 + a + b, y0 + a + b), fill=GOLD_SOFT, outline=GOLD, width=6); txt(d, x0 + a + b / 2, y0 + a + b / 2, "b²", size=44, bold=True, fill=GOLD)
    ab_bg = GREEN_SOFT if s >= 1 else WHITE
    d.rectangle((x0 + a, y0, x0 + a + b, y0 + a), fill=ab_bg, outline=GREEN, width=6); txt(d, x0 + a + b / 2, y0 + a / 2, "ab", size=44, bold=True, fill=GREEN)
    d.rectangle((x0, y0 + a, x0 + a, y0 + a + b), fill=ab_bg, outline=GREEN, width=6); txt(d, x0 + a / 2, y0 + a + b / 2, "ab", size=44, bold=True, fill=GREEN)
    dim_line(d, x0, y0 - 46, x0 + a, y0 - 46, "a", color=BLUE, size=34); dim_line(d, x0 + a, y0 - 46, x0 + a + b, y0 - 46, "b", color=GOLD, size=34)
    pill(d, 130, 1095, 750, 130, "(a + b)² = a² + 2ab + b²\n(✗ Never drop +2ab!)", GREEN_SOFT if s >= 1 else PANEL_BG, GREEN if s >= 1 else INK, GREEN if s >= 1 else PURPLE, 33)
    card(d, 956, 220, 854, 1072, "a² − b² ≡ (a + b)(a − b)", border=BLUE)
    rx, ry, ra, rb = 1040, 490, 360, 150
    d.rectangle((rx, ry, rx + ra, ry + ra - rb), fill=BLUE_SOFT, outline=BLUE, width=6)
    if s <= 2:
        d.rectangle((rx, ry + ra - rb, rx + ra - rb, ry + ra), fill=PURPLE_SOFT, outline=PURPLE, width=6)
        d.rectangle((rx + ra - rb, ry + ra - rb, rx + ra, ry + ra), fill=RED_SOFT, outline=RED, width=5); txt(d, rx + ra - rb / 2, ry + ra - rb / 2, "−b²", size=34, bold=True, fill=RED)
    else:
        d.rectangle((rx + ra, ry, rx + ra + rb, ry + ra - rb), fill=PURPLE_SOFT, outline=PURPLE, width=6)
        dim_line(d, rx, ry - 48, rx + ra + rb, ry - 48, "Width = a + b", color=BLUE, size=34)
        dim_line(d, rx + ra + rb + 56, ry, rx + ra + rb + 56, ry + ra - rb, "a−b", color=PURPLE, size=32)
    pill(d, 1005, 1095, 755, 130, "a² − b² ≡ (a + b)(a − b)  ✓", GREEN_SOFT if s == 3 else PURPLE_SOFT, GREEN if s == 3 else PURPLE, GREEN if s == 3 else PURPLE, 36)
    ledger(d, 1850, 220, 944, "Algebraic Identities by Area", [
        ("1. Square of Side (a + b)", "Total Area = (a + b)²", BLUE, BLUE_SOFT), ("2. Sum 4 Sub-Regions", "a² + ab + ab + b² = a² + 2ab + b²", GREEN, GREEN_SOFT),
        ("3. Remove Corner Square b²", "Remaining L-Shape = a² − b²", PURPLE, PURPLE_SOFT), ("4. Rearrange Strip into Rectangle", "a² − b² ≡ (a + b)(a − b)  ✓", GOLD, GOLD_SOFT),
    ], s, accent=PURPLE)

def draw_s2_ineq_flip(d, s):
    card(d, 84, 220, 1726, 1072, "0-Mirror Reflection on Number Line:  Why ×(−1) Flips < to >", border=ORANGE)
    cx, y, u = 945, 740, 114
    number_line(d, cx, y, u, -6, 6)
    dashed(d, cx, 360, cx, 920, color=PURPLE, width=7); txt(d, cx, 332, "Reflection Axis x = 0", size=32, bold=True, fill=PURPLE)
    d.ellipse((cx + 2 * u - 18, y - 18, cx + 2 * u + 18, y + 18), fill=BLUE); d.ellipse((cx + 5 * u - 18, y - 18, cx + 5 * u + 18, y + 18), fill=ORANGE)
    if s >= 1:
        d.arc((cx - 2 * u, y - 140, cx + 2 * u, y + 140), start=180, end=360, fill=BLUE, width=7)
        d.arc((cx - 5 * u, y - 280, cx + 5 * u, y + 280), start=180, end=360, fill=ORANGE, width=7)
    if s >= 2:
        d.ellipse((cx - 2 * u - 18, y - 18, cx - 2 * u + 18, y + 18), fill=BLUE); d.ellipse((cx - 5 * u - 18, y - 18, cx - 5 * u + 18, y + 18), fill=ORANGE)
    pill(d, 165, 1015, 1560, 195, "Order Reversal:   2 < 5  (2 is LEFT of 5)   ⇒[× (−1)]⇒   −2 > −5  (−2 is RIGHT of −5!)\nWorked Example:   −2x + 1 < 7   ⇒   −2x < 6   ⇒[÷ (−2) FLIP!]⇒   x > −3  ✓", GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 34)
    ledger(d, 1850, 220, 944, "Inequality Sign-Flip Theorem", [
        ("1. Number-Line Order", "a < b  ⇔  a lies to the left of b", BLUE, BLUE_SOFT), ("2. Multiply by −1 (Reflect at 0)", "2 ↦ −2   and   5 ↦ −5", PURPLE, PURPLE_SOFT),
        ("3. Distance From 0 Preserved", "−5 lands further left than −2!", ORANGE, ORANGE_SOFT), ("4. Mandatory Sign Reversal", "a < b & c < 0  ⇒  ac > bc  ✓", GREEN, GREEN_SOFT),
    ], s, accent=ORANGE)

def draw_s2_simultaneous(d, s):
    card(d, 84, 220, 1726, 1072, "Cartesian Linear Graphs & Simultaneous Intersection (3, 1)", border=BLUE)
    ox, oy, u = 420, 980, 92
    cartesian_grid(d, ox, oy, u, -1, 6, -2, 6)
    # Exact L1: 2x + y = 7 -> (0.5, 6) to (4.5, -2); L2: x - y = 2 -> (0, -2) to (6, 4)
    d.line((ox + 0.5 * u, oy - 6 * u, ox + 4.5 * u, oy + 2 * u), fill=BLUE, width=8)
    txt(d, ox + 0.55 * u, oy - 4.3 * u, "2x + y = 7", size=33, bold=True, fill=BLUE, anchor="rm", halo=True)
    d.line((ox + 0 * u, oy + 2 * u, ox + 6 * u, oy - 4 * u), fill=ORANGE, width=8)
    txt(d, ox + 4.5 * u, oy - 3.3 * u, "x − y = 2", size=33, bold=True, fill=ORANGE, anchor="lm", halo=True)
    # Dashed reference line y = 2x - 1: (-0.5, -2) to (3.5, 6) passing through (1, 1)!
    dashed(d, ox - 0.5 * u, oy + 2 * u, ox + 3.5 * u, oy - 6 * u, color=TEAL, width=5)
    txt(d, ox + 3.3 * u, oy - 5.6 * u, "y = 2x − 1", size=30, bold=True, fill=TEAL, anchor="lm", halo=True)
    if s >= 1:
        ix, iy = ox + 3 * u, oy - 1 * u
        d.ellipse((ix - 16, iy - 16, ix + 16, iy + 16), fill=RED, outline=WHITE, width=4)
        txt(d, ix + 24, iy - 22, "Intersection (3, 1)", size=36, bold=True, fill=RED, anchor="lm", halo=True)
    pill(d, 1085, 420, 680, 660, "Algebraic Elimination:\n  (1)  2x + y = 7\n+ (2)   x − y = 2\n─────────────────\n       3x     = 9  ⇒  x = 3\nSub x = 3 into (2):\n  3 − y = 2  ⇒  y = 1\n\n• Unique Solution: (3, 1) ✓\n• Parallel (same m): No sol.", GREEN_SOFT if s >= 2 else PANEL_BG, INK, GREEN if s >= 2 else BLUE, 33)
    ledger(d, 1850, 220, 944, "Simultaneous Linear Systems", [
        ("1. Linear Graph Meaning", "Every point (x, y) on line solves eqn", BLUE, BLUE_SOFT), ("2. Graphical Solution", "Lines intersect uniquely at (3, 1)", RED, RED_SOFT),
        ("3. Elimination Method", "(2x+y) + (x−y) = 9 ⇒ x=3, y=1", GREEN, GREEN_SOFT), ("4. Parallel Slope Case", "Equal slopes m₁=m₂, c₁≠c₂ ⇒ No sol. ✓", PURPLE, PURPLE_SOFT),
    ], s, accent=BLUE)

def draw_s2_zero_neg_index(d, s):
    card(d, 84, 220, 1726, 1072, "Exponential Step-Down Pattern:  a⁰ = 1  and  a⁻ⁿ = 1 / aⁿ  (a ≠ 0)", border=PURPLE)
    items = [("2³", "8", 480, BLUE, BLUE_SOFT), ("2²", "4", 240, BLUE, BLUE_SOFT), ("2¹", "2", 120, BLUE, BLUE_SOFT),
             ("2⁰", "1", 60, GOLD, GOLD_SOFT), ("2⁻¹", "1/2", 30, PURPLE, PURPLE_SOFT), ("2⁻²", "1/4", 15, GREEN, GREEN_SOFT)]
    shown = [3, 4, 6, 6][s]
    base_y = 950
    for i in range(shown):
        pw, val, bh, col, bg = items[i]
        cx = 235 + i * 265
        d.rounded_rectangle((cx - 82, base_y - bh, cx + 82, base_y), radius=12, fill=bg, outline=col, width=5)
        txt(d, cx, base_y - bh - 42, f"{pw} = {val}", size=36, bold=True, fill=col)
        if i > 0:
            arrow(d, cx - 175, 380, cx - 85, 380, color=RED, width=7)
            txt(d, cx - 130, 342, "÷ 2", size=30, bold=True, fill=RED)
    pill(d, 155, 1035, 1580, 190, "✗ Traps Avoided:   2⁰ = 2 ÷ 2 = 1 (NEVER 0!)    |    2⁻² = +1/4 (Reciprocal, NOT −4!)\nLaws (a ≠ 0):   a⁰ = 1     and     a⁻ⁿ = 1 / aⁿ  ✓", GREEN_SOFT if s == 3 else GOLD_SOFT, GREEN if s == 3 else INK, GREEN if s == 3 else GOLD, 36)
    ledger(d, 1850, 220, 944, "Zero & Negative Indices", [
        ("1. Positive Index Halving", "2³=8  →(÷2)  2²=4  →(÷2)  2¹=2", BLUE, BLUE_SOFT), ("2. Zero Index Identity", "2⁰ = 2¹ ÷ 2 = 2 ÷ 2 = 1  (a⁰ = 1)", GOLD, GOLD_SOFT),
        ("3. Negative Index Steps", "2⁻¹ = 1÷2 = 1/2;   2⁻² = 1/2² = 1/4", PURPLE, PURPLE_SOFT), ("4. General Reciprocal Law", "a⁻ⁿ = 1 / aⁿ   for all a ≠ 0  ✓", GREEN, GREEN_SOFT),
    ], s, accent=PURPLE)

def draw_s2_ext_polygon(d, s):
    card(d, 84, 220, 1726, 1072, "Irregular Convex Pentagon Exterior Turn Angles:  82° + 68° + 75° + 65° + 70° = 360°", border=GREEN)
    cx, cy = 890, 740
    alphas = [0, 82, 150, 225, 290, 360]  # Exact irregular turns: 82°, 68°, 75°, 65°, 70° -> 360°!
    R = [205, 125, 48, 0][s]
    cols = [RED_SOFT, ORANGE_SOFT, GOLD_SOFT, GREEN_SOFT, BLUE_SOFT]
    bds = [RED, ORANGE, GOLD, GREEN, BLUE]
    verts = []
    for k in range(5):
        a1, a2 = alphas[k], alphas[k + 1]
        turn = a2 - a1
        mid = math.radians((a1 + a2) / 2.0)
        rv = R / math.cos(math.radians(turn / 2.0)) if R > 0 else 0
        vx, vy = cx + rv * math.cos(mid), cy + rv * math.sin(mid)
        verts.append((vx, vy))
        wr = 135 if R > 0 else 230
        d.pieslice((vx - wr, vy - wr, vx + wr, vy + wr), start=a1 + 90, end=a2 + 90, fill=cols[k], outline=bds[k], width=5)
        am = math.radians((a1 + a2) / 2.0 + 90)
        txt(d, vx + (wr * 0.62) * math.cos(am), vy + (wr * 0.62) * math.sin(am), f"{turn}°", size=31, bold=True, fill=INK, halo=True)
    if R > 0:
        d.polygon(verts, fill=WHITE, outline=INK, width=8)
        for k in range(5):
            v0, v1 = verts[(k - 1) % 5], verts[k]
            ux, uy = v1[0] - v0[0], v1[1] - v0[1]
            ln = math.hypot(ux, uy) or 1.0
            arrow(d, v1[0], v1[1], v1[0] + ux / ln * 145, v1[1] + uy / ln * 145, color=bds[k], width=6, head=22)
    pill(d, 175, 1125, 1540, 120, "Sum of Exterior Angles of ANY Convex n-gon = 82° + 68° + 75° + 65° + 70° = 360°  ✓", GREEN_SOFT, GREEN, GREEN, 35)
    ledger(d, 1850, 220, 944, "Polygon Exterior Angle Theorem", [
        ("1. Exterior Turn Angles", "Extend each side in cyclic order", BLUE, BLUE_SOFT), ("2. Homothetic Contraction", "Shrink edge lengths, keep ray bearings", GOLD, GOLD_SOFT),
        ("3. Translate Around 1 Point", "5 turn sectors meet without overlap", PURPLE, PURPLE_SOFT), ("4. Universal 360° Invariant", "Σ ext. ∠s of convex n-gon = 360°  ✓", GREEN, GREEN_SOFT),
    ], s, accent=GREEN)

def draw_s2_overlap_similar(d, s):
    card(d, 84, 220, 1726, 1072, "Separating Nested Similar Triangles (DE ∥ BC  ⇒  △ADE ~ △ABC)", border=RED)
    A, B, C = (450, 380), (210, 1020), (690, 1020)
    D, E = ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2), ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2)
    d.polygon([A, B, C], fill=BLUE_SOFT, outline=BLUE, width=7)
    d.line((D, E), fill=RED, width=9)
    for px, py in [(430, 700), (455, 700), (430, 1020), (455, 1020)]:
        d.line((px - 16, py - 14, px, py, px - 16, py + 14), fill=RED if py < 900 else BLUE, width=5)
    for pt, lb, dx_o, dy_o in [(A, "A", 0, -36), (B, "B", -26, 26), (C, "C", 26, 26), (D, "D", -32, 0), (E, "E", 32, 0)]:
        txt(d, pt[0] + dx_o, pt[1] + dy_o, lb, size=34, bold=True, fill=INK, halo=True)
    txt(d, 330, 535, "AD = 4", size=30, bold=True, fill=RED, anchor="rm", halo=True)
    txt(d, 250, 860, "DB = 4", size=30, bold=True, fill=BLUE, anchor="rm", halo=True)
    txt(d, 450, 1068, "BC = 12", size=34, bold=True, fill=BLUE); txt(d, 450, 656, "DE = 6", size=32, bold=True, fill=RED, halo=True)
    if s >= 1:
        A2, D2, E2 = (1050, 520), (930, 840), (1170, 840)
        A3, B3, C3 = (1490, 380), (1250, 1020), (1730, 1020)
        d.polygon([A2, D2, E2], fill=ORANGE_SOFT, outline=RED, width=7); txt(d, 1050, 888, "△ADE (AD=4, DE=6)", size=30, bold=True, fill=RED)
        d.polygon([A3, B3, C3], fill=BLUE_SOFT, outline=BLUE, width=7); txt(d, 1490, 1068, "△ABC (AB = 4+4 = 8, BC = 12)", size=30, bold=True, fill=BLUE)
    if s >= 2:
        pill(d, 860, 1125, 920, 120, "AD / AB = DE / BC  ⇒  4 / 8 = 6 / 12 = 1/2 ✓  (✗ NOT 4 / 4!)", GREEN_SOFT if s == 3 else RED_SOFT, GREEN if s == 3 else RED, GREEN if s == 3 else RED, 32)
    ledger(d, 1850, 220, 944, "Overlapping Similar Triangles", [
        ("1. Identify Parallel Base", "DE ∥ BC, common ∠A ⇒ △ADE ~ △ABC", BLUE, BLUE_SOFT), ("2. Draw Separated Copies", "Place △ADE beside △ABC aligned", ORANGE, ORANGE_SOFT),
        ("3. Full Side Length Trap", "AB = AD + DB = 4 + 4 = 8 (NOT 4!)", RED, RED_SOFT), ("4. Exact Side Ratios", "AD / AB = DE / BC = AE / AC  ✓", GREEN, GREEN_SOFT),
    ], s, accent=RED)

def draw_s2_pythagoras(d, s):
    card(d, 84, 220, 770, 1072, "Exact 3-4-5 Tilted 5×5 = 25 Square", border=TEAL)
    u = 50; cx, cy = 310, 880  # C=(310,880), A=(310,730) [a=3], B=(510,880) [b=4], hyp=5 (250 px)
    # 3x3 = 9 square on vertical leg a=3
    for r in range(3):
        for c in range(3): d.rectangle((cx - (c + 1) * u, cy - (r + 1) * u, cx - c * u, cy - r * u), fill=BLUE_SOFT, outline=BLUE, width=3)
    txt(d, cx - 1.5 * u, cy - 1.5 * u, "3²=9", size=34, bold=True, fill=BLUE, halo=True)
    # 4x4 = 16 square on horizontal leg b=4
    for r in range(4):
        for c in range(4): d.rectangle((cx + c * u, cy + r * u, cx + (c + 1) * u, cy + (r + 1) * u), fill=ORANGE_SOFT, outline=ORANGE, width=3)
    txt(d, cx + 2 * u, cy + 2 * u, "4²=16", size=36, bold=True, fill=ORANGE, halo=True)
    # Literal tilted 5x5 = 25 subdivided unit-grid square on hypotenuse AB!
    ax, ay, bx, by = cx, cy - 3 * u, cx + 4 * u, cy
    ux, uy = (bx - ax) / 5.0, (by - ay) / 5.0     # (+40, +30)
    nx, ny = (3 * u) / 5.0, (-4 * u) / 5.0        # (+30, -40) exact perpendicular!
    for i in range(5):
        for j in range(5):
            p0 = (ax + i * ux + j * nx, ay + i * uy + j * ny)
            p1 = (p0[0] + ux, p0[1] + uy); p2 = (p1[0] + nx, p1[1] + ny); p3 = (p0[0] + nx, p0[1] + ny)
            d.polygon([p0, p1, p2, p3], fill=GOLD_SOFT, outline=GOLD, width=3)
    txt(d, ax + 2.5 * ux + 2.5 * nx, ay + 2.5 * uy + 2.5 * ny, "5² = 25", size=40, bold=True, fill=GOLD, halo=True)
    d.polygon([(cx, cy), (ax, ay), (bx, by)], fill=WHITE, outline=INK, width=7)
    right_angle(d, cx, cy, 1, 0, 0, -1, size=26, color=RED)
    pill(d, 130, 1140, 680, 108, "9 + 16 = 25   (3² + 4² = 5²)  ✓", GREEN_SOFT, GREEN, GREEN, 36)
    # Right sub-card: General (a+b)^2 4-Triangle Rearrangement
    card(d, 880, 220, 930, 1072, "General Proof:  (a + b)² − 4(½ab)  ⇒  c² = a² + b²", border=BLUE)
    a, b = 200, 135; S = a + b; y0 = 490
    x1 = 930
    d.rectangle((x1, y0, x1 + S, y0 + S), fill=GOLD_SOFT, outline=INK, width=6)
    for tri in [[(x1, y0), (x1 + a, y0), (x1, y0 + b)], [(x1 + a, y0), (x1 + S, y0), (x1 + S, y0 + a)],
                [(x1 + S, y0 + a), (x1 + S, y0 + S), (x1 + b, y0 + S)], [(x1, y0 + b), (x1 + b, y0 + S), (x1, y0 + S)]]:
        d.polygon(tri, fill=TEAL_SOFT, outline=TEAL, width=5)
    txt(d, x1 + S / 2, y0 + S / 2, "c²", size=54, bold=True, fill=GOLD)
    if s >= 1:
        x2 = 1405
        d.rectangle((x2, y0, x2 + a, y0 + a), fill=BLUE_SOFT, outline=BLUE, width=6); txt(d, x2 + a / 2, y0 + a / 2, "a²", size=48, bold=True, fill=BLUE)
        d.rectangle((x2 + a, y0 + a, x2 + S, y0 + S), fill=ORANGE_SOFT, outline=ORANGE, width=6); txt(d, x2 + a + b / 2, y0 + a + b / 2, "b²", size=42, bold=True, fill=ORANGE)
        d.rectangle((x2 + a, y0, x2 + S, y0 + a), fill=TEAL_SOFT, outline=TEAL, width=5); d.line((x2 + a, y0, x2 + S, y0 + a), fill=TEAL, width=5)
        d.rectangle((x2, y0 + a, x2 + a, y0 + S), fill=TEAL_SOFT, outline=TEAL, width=5); d.line((x2, y0 + a, x2 + a, y0 + S), fill=TEAL, width=5)
        txt(d, 1345, y0 + S / 2, "=", size=60, bold=True, fill=INK)
    pill(d, 930, 1140, 830, 108, "Uncovered Area Equal:   a² + b² = c²  ✓", GREEN_SOFT if s == 3 else BLUE_SOFT, GREEN if s == 3 else BLUE, GREEN if s == 3 else BLUE, 36)
    ledger(d, 1850, 220, 944, "Pythagoras' Theorem (∠C = 90°)", [
        ("1. Left (a+b)² Square", "4 right △s surround tilted square c²", GOLD, GOLD_SOFT), ("2. Slide Same 4 Right △s", "Pair into two a × b rectangles", TEAL, TEAL_SOFT),
        ("3. Compare Uncovered Area", "Empty space splits into a² + b²", BLUE, BLUE_SOFT), ("4. 3-4-5 & Universal Identity", "3² + 4² = 9 + 16 = 25 = 5² (a²+b²=c²) ✓", GREEN, GREEN_SOFT),
    ], s, accent=TEAL)

def draw_s2_cylinder_unroll(d, s):
    card(d, 84, 220, 1726, 1072, "Cylinder Unrolling:  Curved Surface = 2πrh  &  TSA = 2πr² + 2πrh", border=BLUE)
    cx, yt, rx, ry, h = 380, 520, 175, 58, 410
    d.rectangle((cx - rx, yt, cx + rx, yt + h), fill=BLUE_SOFT, outline=BLUE, width=6)
    d.ellipse((cx - rx, yt + h - ry, cx + rx, yt + h + ry), fill=BLUE_SOFT, outline=BLUE, width=6)
    d.ellipse((cx - rx, yt - ry, cx + rx, yt + ry), fill=GOLD_SOFT, outline=RED, width=9)
    d.line((cx, yt, cx + rx, yt), fill=RED, width=6); txt(d, cx + rx / 2, yt - 24, "r", size=34, bold=True, fill=RED)
    txt(d, cx, yt + h + 98, "Red Rim = 2πr", size=34, bold=True, fill=RED); txt(d, cx + rx + 30, yt + h / 2, "h", size=44, bold=True, fill=BLUE, anchor="lm")
    if s >= 1:
        x0, y0, rw, rh, cr = 850, 620, 840, 290, 96
        d.rectangle((x0, y0, x0 + rw, y0 + rh), fill=BLUE_SOFT, outline=BLUE, width=6)
        d.line((x0, y0, x0 + rw, y0), fill=RED, width=12)
        txt(d, x0 + rw / 2, y0 + rh / 2, "Curved Surface = 2πr × h", size=42, bold=True, fill=BLUE)
        txt(d, x0 + rw / 2, y0 - 2 * cr - 34, "Unrolled Net (Width = Circumference 2πr)", size=34, bold=True, fill=RED)
        for cy_c in (y0 - cr, y0 + rh + cr):
            d.ellipse((x0 + rw / 2 - cr, cy_c - cr, x0 + rw / 2 + cr, cy_c + cr), fill=GOLD_SOFT, outline=GOLD, width=6)
            txt(d, x0 + rw / 2, cy_c, "πr²", size=36, bold=True, fill=INK)
    ledger(d, 1850, 220, 944, "Cylinder Volume & Surface Area", [
        ("1. Circular Base & Rim", "Base Area = πr²,   Rim C = 2πr", RED, RED_SOFT), ("2. Unzip Vertical Seam", "Pop off top & bottom πr² circles", GOLD, GOLD_SOFT),
        ("3. Rectangular Lateral Sheet", "Curved Surface Area = (2πr) × h", BLUE, BLUE_SOFT), ("4. Total Surface Area & Vol", "TSA = 2πr² + 2πrh  |  V = πr²h ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

def draw_s2_trig_scale(d, s):
    card(d, 84, 220, 1726, 1072, "Exact 30° Trigonometric Scale Invariance & SOH-CAH-TOA", border=BLUE)
    ox, oy = 210, 1020
    t30 = math.tan(math.radians(30.0))
    scales = [1.0] if s == 0 else ([1.0, 1.85, 2.65] if s == 1 else [2.55])
    for sc in scales:
        adj = int(340 * sc); opp = int(340 * sc * t30)
        d.polygon([(ox, oy), (ox + adj, oy), (ox + adj, oy - opp)], fill=BLUE_SOFT if sc == scales[-1] else None, outline=BLUE, width=7)
        right_angle(d, ox + adj, oy, -1, 0, 0, -1, size=32, color=RED)
    d.pieslice((ox - 150, oy - 150, ox + 150, oy + 150), start=-30, end=0, fill=RED_SOFT, outline=RED, width=6)
    txt(d, ox + 195, oy - 44, "θ = 30°", size=38, bold=True, fill=RED)
    adj_m = int(340 * scales[-1]); opp_m = int(340 * scales[-1] * t30)
    txt(d, ox + adj_m + 28, oy - opp_m / 2, "Opposite (對邊)\n(across from θ)", size=36, bold=True, fill=ORANGE, anchor="lm")
    txt(d, ox + adj_m / 2, oy + 62, "Adjacent (鄰邊)  [next to θ]", size=36, bold=True, fill=TEAL)
    txt(d, ox + adj_m / 2 - 115, oy - opp_m / 2 - 96, "Hypotenuse (斜邊) [across from 90°]", size=35, bold=True, fill=PURPLE, halo=True)
    pill(d, 1180, 350, 590, 340, "sin θ = Opp / Hyp\ncos θ = Adj / Hyp\ntan θ = Opp / Adj\n(At 30°: sin 30° = 1/2 = 0.5)", GREEN_SOFT if s == 3 else PANEL_BG, GREEN if s == 3 else INK, GREEN if s == 3 else BLUE, 36)
    ledger(d, 1850, 220, 944, "Right-Triangle Trigonometry", [
        ("1. Unit 30° Right Triangle", "Opp = 1,  Hyp = 2  ⇒  sin 30° = 0.5", BLUE, BLUE_SOFT), ("2. Similar Triangle Scaling", "Scale ×k:  (k·Opp)/(k·Hyp) = Opp/Hyp!", TEAL, TEAL_SOFT),
        ("3. Relative Side Labels", "Hyp (opp 90°), Opp (opp θ), Adj", ORANGE, ORANGE_SOFT), ("4. SOH · CAH · TOA Ratios", "sin=O/H,  cos=A/H,  tan=O/A  ✓", GREEN, GREEN_SOFT),
    ], s, accent=BLUE)

SCENES_S1_S2 = {
    "GIF-S1-NegMultiply": (draw_s1_neg_mul, PURPLE, PURPLE_SOFT), "GIF-S1-VennHcfLcm": (draw_s1_venn_hcflcm, BLUE, BLUE_SOFT),
    "GIF-S1-LikeTermsDim": (draw_s1_like_terms, PURPLE, PURPLE_SOFT), "GIF-S1-EqClearDenom": (draw_s1_clear_denom, ORANGE, ORANGE_SOFT),
    "GIF-S1-PctUpDownTrap": (draw_s1_pct_updown, GOLD, GOLD_SOFT), "GIF-S1-ParallelSlide": (draw_s1_parallel_slide, TEAL, TEAL_SOFT),
    "GIF-S1-SSAAmbiguous": (draw_s1_ssa_ambiguous, RED, RED_SOFT), "GIF-S1-CoordTransform": (draw_s1_coord_transform, BLUE, BLUE_SOFT),
    "GIF-S1-PrismUnroll": (draw_s1_prism_unroll, GREEN, GREEN_SOFT), "GIF-S2-IdentitySquares": (draw_s2_identities, PURPLE, PURPLE_SOFT),
    "GIF-S2-InequalityFlip": (draw_s2_ineq_flip, ORANGE, ORANGE_SOFT), "GIF-S2-SimultaneousIntersect": (draw_s2_simultaneous, BLUE, BLUE_SOFT),
    "GIF-S2-ZeroNegIndex": (draw_s2_zero_neg_index, PURPLE, PURPLE_SOFT), "GIF-S2-ExtAnglePolygon": (draw_s2_ext_polygon, GREEN, GREEN_SOFT),
    "GIF-S2-OverlapSimilar": (draw_s2_overlap_similar, RED, RED_SOFT), "GIF-S2-PythagorasRearrange": (draw_s2_pythagoras, TEAL, TEAL_SOFT),
    "GIF-S2-CylinderUnroll": (draw_s2_cylinder_unroll, BLUE, BLUE_SOFT), "GIF-S2-TrigScaleInvariance": (draw_s2_trig_scale, BLUE, BLUE_SOFT),
}
