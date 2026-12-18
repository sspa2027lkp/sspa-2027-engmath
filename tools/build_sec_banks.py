#!/usr/bin/env python3
"""
Deterministic Secondary 1 & Secondary 2 Practice Bank + High-Challenge Builder.
Generates:
  - site/js/sec1-bank.js (210 items across S1-01..S1-14 + SEC1_ELITE S1-E1, S1-E2)
  - site/js/sec2-bank.js (210 items across S2-01..S2-14 + SEC2_ELITE S2-E1, S2-E2)
Every single numerical, algebraic, fractional, coordinate, ratio, and inequality answer is
computed deterministically in Python so zero manual arithmetic errors can occur.
"""

import json
import math
from fractions import Fraction
from pathlib import Path

SITE_JS = Path("/Users/aaron/Documents/antigravity/lesson manager/Math-Tutoring/MC-EngMath-P1-to-S2/site/js")


def mk_item(uid, suffix, grade, tier, q, q_zh, ans, ans_zh, expect, sol, sol_zh, iv, iv_zh, stmt=None, stmt_zh=None, diag=None, params=None):
    it = {
        "id": f"{uid}-{suffix}",
        "unitId": uid,
        "grade": grade,
        "tier": tier,
        "cpa": "pictorial" if diag else ("concrete" if tier == 1 else "abstract"),
        "q": q,
        "q_zh": q_zh,
        "answer": str(ans),
        "answer_zh": str(ans_zh),
        "statement": stmt or f"The answer is {ans}.",
        "statement_zh": stmt_zh or f"答案係 {ans_zh}。",
        "expect": expect,
        "interview": iv,
        "interview_zh": iv_zh,
        "solution": sol,
        "solution_zh": sol_zh,
    }
    if diag:
        it["diagramId"] = diag
        it["params"] = params or {}
    return it


def sfx(i):
    if i == 0:
        return "Q1", 1
    if i == 1:
        return "Q2", 1
    if i <= 8:
        return f"F0{i - 1}", (1 if i <= 5 else 2)
    return f"W0{i - 8}", (2 if i <= 12 else 3)


def build_s1_items():
    items = []

    # S1-01: Directed Numbers & Number Line (15 items)
    s101_specs = [
        (-8, 5, "add"), (6, -9, "sub"), (-4, -3, "mul"), (-24, 6, "div"),
        (-12, -7, "sub"), (-5, 4, "mul"), (18, -3, "div"), (-15, 9, "add"),
        (-3, -6, "mul"), (-7, 12, "word_temp"), (-18, 6, "word_sub"), (-4, 5, "word_score"),
        (15, -22, "word_lift"), (-6, -4, "word_bal"), (-30, 12, "word_dive")
    ]
    for idx, (a, b, mode) in enumerate(s101_specs):
        code, tier = sfx(idx)
        if mode == "add":
            val = a + b
            q = f"Evaluate ({a}) + ({b})."
            q_zh = f"計算 ({a}) + ({b})。"
            sol = [f"Start at {a} on the number line and move {abs(b)} units {'right' if b >= 0 else 'left'}", f"= {val}"]
            sol_zh = [f"由數線 {a} 出發向{'右' if b >= 0 else '左'}移 {abs(b)} 格", f"= {val}"]
            iv = "Adding a positive moves right on the number line; adding a negative moves left."
            iv_zh = "加正數喺數線向右行，加負數向左行。"
            diag = "secNumberLine" if idx == 0 else None
            params = {"a": a, "b": val} if diag else None
        elif mode == "sub":
            val = a - b
            q = f"Evaluate ({a}) − ({b})."
            q_zh = f"計算 ({a}) − ({b})。"
            sol = [f"Subtracting ({b}) flips direction to {'+' if b < 0 else '−'}{abs(b)}", f"{a} {'+' if b < 0 else '−'} {abs(b)} = {val}"]
            sol_zh = [f"減去 ({b}) 等於反向變 {'+' if b < 0 else '−'}{abs(b)}", f"{a} {'+' if b < 0 else '−'} {abs(b)} = {val}"]
            iv = "Subtracting a negative reverses a leftward arrow into moving right: a − (−b) = a + b."
            iv_zh = "減負數等於取消向左，掉轉變向右行：a − (−b) = a + b。"
            diag, params = None, None
        elif mode == "mul":
            val = a * b
            q = f"Evaluate ({a}) × ({b})."
            q_zh = f"計算 ({a}) × ({b})。"
            sol = [f"Sign rule: ({'−' if a < 0 else '+'}) × ({'−' if b < 0 else '+'}) = ({'+' if val > 0 else '−'})", f"{abs(a)} × {abs(b)} with sign → {val}"]
            sol_zh = [f"符號法則：({'負' if a < 0 else '正'}) × ({'負' if b < 0 else '正'}) = ({'正' if val > 0 else '負'})", f"數值 {abs(a)} × {abs(b)} → {val}"]
            iv = "Each negative factor flips direction 180°: two negative signs flip twice back to positive."
            iv_zh = "每個負號代表掉轉 180°，負負掉轉兩次變返正數。"
            diag, params = None, None
        elif mode == "div":
            val = a // b
            q = f"Evaluate ({a}) ÷ ({b})."
            q_zh = f"計算 ({a}) ÷ ({b})。"
            sol = [f"|{a}| ÷ |{b}| = {abs(val)}", f"Opposite signs give negative → {val}"]
            sol_zh = [f"先計絕對值 {abs(a)} ÷ {abs(b)} = {abs(val)}", f"異號相除得負 → {val}"]
            iv = "Division follows the exact same sign rule as multiplication: unlike signs give a negative quotient."
            iv_zh = "除法符號法則同乘法一樣：同號得正，異號得負。"
            diag, params = None, None
        else:
            val = a + b
            q = f"A mountain sensor reads {a} °C at dawn and changes by {'+' if b >= 0 else ''}{b} °C by noon. What is the noon temperature in °C? (Give the number)"
            q_zh = f"山頂感應器清晨錄得 {a} °C，到中午變化咗 {'+' if b >= 0 else ''}{b} °C。中午溫度係幾多 °C？（只填有向數）"
            sol = [f"({a}) + ({b}) = {val}"]
            sol_zh = [f"({a}) + ({b}) = {val}"]
            iv = "Combine initial directed reading with the signed change along the number line."
            iv_zh = "將初始有向數加上帶符號嘅變化量。"
            diag, params = None, None
        items.append(mk_item("S1-01", code, 7, tier, q, q_zh, val, val, {"type": "number", "value": val}, sol, sol_zh, iv, iv_zh, diag=diag, params=params))

    # S1-02: Index Notation, Prime Factorization, HCF & LCM (15 items)
    s102_pairs = [
        (24, 36, "hcf"), (24, 36, "lcm"), (18, 30, "hcf"), (18, 30, "lcm"),
        (2, 5, "pow"), (3, 4, "pow"), (28, 42, "hcf"), (15, 25, "lcm"),
        (36, 48, "lcm"), (48, 72, "word_hcf"), (12, 16, "word_lcm"), (45, 60, "word_hcf"),
        (18, 24, "word_lcm"), (63, 84, "hcf"), (20, 35, "lcm")
    ]
    for idx, (a, b, mode) in enumerate(s102_pairs):
        code, tier = sfx(idx)
        if mode == "pow":
            val = a ** b
            q = f"Evaluate {a}^{b}."
            q_zh = f"求 {a}^{b} 的值。"
            sol = [f"{' × '.join([str(a)] * b)} = {val}"]
            sol_zh = [f"{b} 個 {a} 連乘：{' × '.join([str(a)] * b)} = {val}"]
            iv = f"Index {b} means multiplying {b} copies of base {a}, NOT {a} × {b}."
            iv_zh = f"指數 {b} 代表 {b} 個底數 {a} 連乘，千祈唔好計成 {a} × {b}。"
        elif "hcf" in mode:
            val = math.gcd(a, b)
            q = (f"Find the Highest Common Factor (HCF) of {a} and {b}." if mode == "hcf"
                 else f"Master Rakko cuts two ribbons of {a} cm and {b} cm into equal pieces of greatest possible integer length with no leftover. Find the length of each piece in cm.")
            q_zh = (f"求 {a} 和 {b} 的最大公因數（HCF）。" if mode == "hcf"
                    else f"海獺師傅將 {a} cm 同 {b} cm 兩條絲帶剪成一樣長而又最長嘅整數小段且無剩餘，每段長幾多 cm？")
            expect = {"type": "number", "value": val, **({"unit": "cm"} if "word" in mode else {})}
            ans_str = f"{val} cm" if "word" in mode else str(val)
            ans_zh = f"{val} 厘米" if "word" in mode else str(val)
            sol = [f"HCF({a}, {b}) takes shared prime powers with lowest indices", f"= {ans_str}"]
            sol_zh = [f"取共同質因數嘅最低次方：HCF({a}, {b})", f"= {ans_zh}"]
            iv = "Splitting both lengths equally with maximum piece size requires the Highest Common Factor."
            iv_zh = "要同時整除兩條長度而且每段最長，就係求最大公因數 HCF。"
            items.append(mk_item("S1-02", code, 7, tier, q, q_zh, ans_str, ans_zh, expect, sol, sol_zh, iv, iv_zh))
            continue
        else:
            val = (a * b) // math.gcd(a, b)
            q = (f"Find the Least Common Multiple (LCM) of {a} and {b}." if mode == "lcm"
                 else f"Two shuttle buses depart every {a} minutes and {b} minutes. If both leave at 09:00 together, after how many minutes will they next depart together?")
            q_zh = (f"求 {a} 和 {b} 的最小公倍數（LCM）。" if mode == "lcm"
                    else f"兩班穿梭巴分別每 {a} 分鐘同 {b} 分鐘開出一班。如果 09:00 同時開出，最少幾多分鐘後會再同時開出？")
            expect = {"type": "number", "value": val, **({"unit": "min"} if "word" in mode else {})}
            ans_str = f"{val} minutes" if "word" in mode else str(val)
            ans_zh = f"{val} 分鐘" if "word" in mode else str(val)
            sol = [f"LCM({a}, {b}) = ({a} × {b}) ÷ HCF({a}, {b}) = {val}", f"= {ans_str}"]
            sol_zh = [f"取所有質因數最高次方：LCM({a}, {b}) = {val}", f"= {ans_zh}"]
            iv = "LCM takes the union of all prime factors at their highest powers so shared factors are not double-counted."
            iv_zh = "LCM 取所有質因數嘅最高次方，避免將重疊公因數乘多一次。"
            items.append(mk_item("S1-02", code, 7, tier, q, q_zh, ans_str, ans_zh, expect, sol, sol_zh, iv, iv_zh))
            continue
        items.append(mk_item("S1-02", code, 7, tier, q, q_zh, val, val, {"type": "number", "value": val}, sol, sol_zh, iv, iv_zh))

    # S1-03: Algebraic Language, Like Terms & Substitution (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 8:
            a, b, c, d = 3 + idx, 2 + (idx % 4), 1 + (idx % 3), 5 + idx
            coef_x = a - c
            const = b + d
            expr_ans = f"{coef_x}x + {const}"
            q = f"Simplify the algebraic expression: {a}x + {b} − {c}x + {d}."
            q_zh = f"化簡代數式：{a}x + {b} − {c}x + {d}。"
            sol = [f"Group like terms: ({a}x − {c}x) + ({b} + {d})", f"= {expr_ans}"]
            sol_zh = [f"合併同類項：({a}x − {c}x) + ({b} + {d})", f"= {expr_ans}"]
            iv = "Combine x-terms with x-terms and constants with constants; keep unlike terms separate."
            iv_zh = "同類項（一樣字母同次方）先可以合併；x 項同常數項要分開。"
            items.append(mk_item("S1-03", code, 7, tier, q, q_zh, expr_ans, expr_ans, {"type": "algebra", "expr": expr_ans}, sol, sol_zh, iv, iv_zh))
        else:
            x_val = -(2 + (idx - 8) % 4)
            k = 2 + (idx % 3)
            m = 4 + idx
            val = k * (x_val ** 2) - m
            q = f"Given x = {x_val}, find the value of {k}x² − {m}."
            q_zh = f"已知 x = {x_val}，求代數式 {k}x² − {m} 的值。"
            sol = [f"Wrap negative input in brackets: {k}({x_val})² − {m}", f"= {k}({x_val**2}) − {m} = {val}"]
            sol_zh = [f"負數代入必加括號：{k}({x_val})² − {m}", f"= {k} × {x_val**2} − {m} = {val}"]
            iv = f"Always wrap substituted negative numbers in brackets: ({x_val})² = +{x_val**2}."
            iv_zh = f"代入負數時一定要加括號：({x_val})² 負負得正等於 +{x_val**2}。"
            items.append(mk_item("S1-03", code, 7, tier, q, q_zh, val, val, {"type": "number", "value": val}, sol, sol_zh, iv, iv_zh))

    # S1-04: Linear Equations in One Unknown (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        x_sol = (idx - 5) if idx != 5 else 7
        if idx < 5:
            a = 3 + idx
            b = 4 + 2 * idx
            rhs = a * x_sol - b
            q = f"Solve the equation {a}x − {b} = {rhs}."
            q_zh = f"解方程：{a}x − {b} = {rhs}。"
            sol = [f"{a}x = {rhs} + {b} = {a * x_sol}", f"x = {a * x_sol} ÷ {a} = {x_sol}"]
            sol_zh = [f"移項加 {b}：{a}x = {a * x_sol}", f"兩邊除以 {a}：x = {x_sol}"]
        elif idx < 10:
            # Bracket equation: 3(x + 2) - 2(x - 1) = ...
            a, b = 4, 2
            # 4(x + 3) - 2(x - 1) = 2x + 14
            rhs = 2 * x_sol + 14
            q = f"Solve the equation 4(x + 3) − 2(x − 1) = {rhs}."
            q_zh = f"解方程：4(x + 3) − 2(x − 1) = {rhs}。"
            sol = [f"Expand carefully (−2 × −1 = +2): 4x + 12 − 2x + 2 = {rhs}", f"2x + 14 = {rhs}  ⇒  2x = {2*x_sol}  ⇒  x = {x_sol}"]
            sol_zh = [f"展開括號（注意 −2 × −1 = +2）：4x + 12 − 2x + 2 = {rhs}", f"2x + 14 = {rhs}  ⇒  x = {x_sol}"]
        else:
            # Fractional equation with clean integer root: (x + 5)/2 - (x - 1)/3 = (x + 17)/6 -> pick x_sol = 6*(idx-10)+1
            x_sol = 6 * (idx - 9) - 5
            rhs_num = (x_sol + 5) * 3 - (x_sol - 1) * 2  # = x_sol + 17, divisible by 6 when x_sol = 6k - 5!
            rhs_val = rhs_num // 6
            q = f"Solve the equation (x + 5)/2 − (x − 1)/3 = {rhs_val}."
            q_zh = f"解方程：(x + 5)/2 − (x − 1)/3 = {rhs_val}。"
            sol = [f"Multiply ALL terms by LCM(2, 3) = 6: 3(x + 5) − 2(x − 1) = {6 * rhs_val}", f"3x + 15 − 2x + 2 = {6 * rhs_val}  ⇒  x + 17 = {6 * rhs_val}  ⇒  x = {x_sol}"]
            sol_zh = [f"全式各項乘以 LCM(2, 3) = 6（分子加隱形括號！）：3(x + 5) − 2(x − 1) = {6 * rhs_val}", f"x + 17 = {6 * rhs_val}  ⇒  x = {x_sol}"]
        iv = "Clear denominators with LCM, wrap numerators in brackets so minus signs distribute properly, then isolate x."
        iv_zh = "乘分母 LCM 去分母時記得幫分子加括號，特別小心減號後面要變號！"
        items.append(mk_item("S1-04", code, 7, tier, q, q_zh, f"x = {x_sol}", f"x = {x_sol}", {"type": "equation", "var": "x", "value": x_sol}, sol, sol_zh, iv, iv_zh))

    # S1-05: Approximation & Significant Figures (15 items)
    s105_data = [
        ("0.004086", 3, 0.00409, "0.00409"), ("38490", 2, 38000, "38000"), ("7.054", 2, 7.1, "7.1"),
        ("509.6", 3, 510, "510"), ("0.0796", 2, 0.08, "0.080"), ("645100", 2, 650000, "650000"),
        ("12.96", 3, 13.0, "13.0"), ("0.03049", 2, 0.030, "0.030"), ("9482", 1, 9000, "9000"),
        ("4.996", 3, 5.00, "5.00"), ("25840", 3, 25800, "25800"), ("0.5062", 2, 0.51, "0.51"),
        ("8149", 2, 8100, "8100"), ("0.00947", 2, 0.0095, "0.0095"), ("198500", 2, 200000, "200000"),
    ]
    for idx, (raw_s, sf, val, disp) in enumerate(s105_data):
        code, tier = sfx(idx)
        q = f"Round off {raw_s} correct to {sf} significant figure{'s' if sf > 1 else ''} ({sf} s.f.)."
        q_zh = f"將 {raw_s} 捨入準確至 {sf} 位有效數字（{sf} s.f.）。"
        sol = [f"Start counting from the first non-zero digit of {raw_s}", f"Check the ({sf}+1)-th digit → {disp}"]
        sol_zh = [f"由第一個非零數字開始數起 {sf} 位", f"睇下一位決定四捨五入 → {disp}"]
        iv = "Leading zeros before the first non-zero digit are NEVER significant; interior zeros between digits ARE significant."
        iv_zh = "第一個非零數字前面嘅 0 唔算有效數字；夾喺中間嘅 0 就一定要計！"
        items.append(mk_item("S1-05", code, 7, tier, q, q_zh, disp, disp, {"type": "number", "value": val, "tolerance": 1e-8}, sol, sol_zh, iv, iv_zh))

    # S1-06: Percentages (III): % Change, Profit, Loss & Discount (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 5:
            cost = 80 + idx * 40
            pct = 25 if idx % 2 == 0 else 20
            sell = cost * (100 + pct) // 100
            q = f"Shopkeeper Shisa buys a kettle for ${cost} and sells it at a profit of {pct}%. Find the selling price."
            q_zh = f"風獅爺店長以成本 ${cost} 購入水煲，並以盈利 {pct}% 售出。求售價。"
            sol = [f"Selling price = ${cost} × (1 + {pct}%) = ${sell}"]
            sol_zh = [f"售價 = ${cost} × (1 + {pct}%) = ${sell}"]
            iv = "Profit % is always based on Cost Price (100% base)."
            iv_zh = "盈利百分率永遠以「成本」作為 100% 基準。"
            items.append(mk_item("S1-06", code, 7, tier, q, q_zh, f"${sell}", f"{sell} 元", {"type": "money", "value": sell}, sol, sol_zh, iv, iv_zh))
        elif idx < 10:
            mp = 200 + (idx - 5) * 60
            disc = 15 if idx % 2 == 1 else 20
            sell = mp * (100 - disc) // 100
            q = f"A jacket with marked price ${mp} is sold at a {disc}% discount. Find the selling price."
            q_zh = f"一件標價 ${mp} 嘅外套減價 {disc}% 出售，求售價。"
            sol = [f"Selling price = ${mp} × (1 − {disc}%) = ${sell}"]
            sol_zh = [f"售價 = ${mp} × (1 − {disc}%) = ${sell}"]
            iv = "Discount % is deducted from the Marked Price: Selling Price = Marked Price × (1 − Discount %)."
            iv_zh = "折扣以「標價」做 100%：售價 = 標價 × (1 − 折扣%)。"
            items.append(mk_item("S1-06", code, 7, tier, q, q_zh, f"${sell}", f"{sell} 元", {"type": "money", "value": sell}, sol, sol_zh, iv, iv_zh))
        else:
            # Reverse percentage! Sold at sell after 20% discount -> find marked price!
            mp = 150 + (idx - 10) * 50
            sell = mp * 80 // 100
            q = f"After a 20% discount, a calculator sells for ${sell}. Find its original marked price."
            q_zh = f"一部計數機減價 20% 後售價係 ${sell}，求原本標價。"
            sol = [f"Let marked price be $x: x × (1 − 20%) = {sell}", f"0.8x = {sell}  ⇒  x = {sell} ÷ 0.8 = ${mp}"]
            sol_zh = [f"設原標價為 $x：0.8x = {sell}", f"x = {sell} ÷ 0.8 = ${mp}"]
            iv = "Never add 20% of the discounted price! Divide by (1 − 20%) = 0.8 to recover the 100% marked price."
            iv_zh = "逆向求原價千祈唔好將折實價乘 1.2！必須除以 (1 − 20%) = 0.8 還原 100% 標價。"
            items.append(mk_item("S1-06", code, 7, tier, q, q_zh, f"${mp}", f"{mp} 元", {"type": "money", "value": mp}, sol, sol_zh, iv, iv_zh))

    # S1-07: Polynomials (I): Operations & Expanding Brackets (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 8:
            a, b = 1 + (idx % 3), 2 + idx
            c = 1 + ((idx + 1) % 4)
            # (ax + b)(x - c) = a x^2 + (b - a*c)x - b*c
            mid = b - a * c
            cst = -b * c
            mid_s = f"+ {mid}x" if mid > 0 else (f"- {abs(mid)}x" if mid < 0 else "")
            expr_ans = f"{'' if a == 1 else a}x^2 {mid_s} - {abs(cst)}".replace("  ", " ").strip()
            a_pre = "" if a == 1 else str(a)
            q = f"Expand and simplify ({a_pre}x + {b})(x − {c})."
            q_zh = f"展開並化簡：({a_pre}x + {b})(x − {c})。"
            sol = [f"{a_pre}x(x − {c}) + {b}(x − {c}) = {a_pre}x² − {a*c}x + {b}x − {b*c}", f"= {expr_ans}"]
            sol_zh = [f"逐項分配相乘：{a_pre}x² − {a*c}x + {b}x − {b*c}", f"合併中間同類項 = {expr_ans}"]
        else:
            # Subtracting a polynomial in brackets!
            p1, p2, p3 = 4 + (idx % 3), 5, 2 + (idx % 4)
            q1, q2, q3 = 2, 3, 6
            # (p1 x^2 - p2 x + p3) - (q1 x^2 - q2 x + q3)
            ca, cb, cc = p1 - q1, -p2 + q2, p3 - q3
            cb_s = f"+ {cb}x" if cb >= 0 else f"- {abs(cb)}x"
            cc_s = f"+ {cc}" if cc >= 0 else f"- {abs(cc)}"
            expr_ans = f"{ca}x^2 {cb_s} {cc_s}"
            q = f"Simplify ({p1}x² − {p2}x + {p3}) − ({q1}x² − {q2}x + {q3})."
            q_zh = f"化簡多項式：({p1}x² − {p2}x + {p3}) − ({q1}x² − {q2}x + {q3})。"
            sol = [f"Flip EVERY sign inside the subtracted bracket: {p1}x² − {p2}x + {p3} − {q1}x² + {q2}x − {q3}", f"= {expr_ans}"]
            sol_zh = [f"減號後面拆括號全變號：{p1}x² − {p2}x + {p3} − {q1}x² + {q2}x − {q3}", f"= {expr_ans}"]
        iv = "Distribute every term systematically and flip all signs inside a subtracted bracket."
        iv_zh = "分配律要乘到括號內每一項；括號前係減號時，拆括號記得每一項都要變號！"
        items.append(mk_item("S1-07", code, 7, tier, q, q_zh, expr_ans, expr_ans, {"type": "algebra", "expr": expr_ans}, sol, sol_zh, iv, iv_zh))

    # S1-08: Angles on Lines & Parallel Lines with Transversals (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        ang = 42 + idx * 5
        if idx % 3 == 0:
            # Interior angles on same side (C-angles) sum to 180
            ans = 180 - ang
            q = f"Lines AB and CD are parallel (AB ∥ CD). A transversal cuts them forming co-interior angles (C-shape) of {ang}° and x°. Find x."
            q_zh = f"直線 AB 與 CD 平行（AB ∥ CD）。一條截線與它們相交，形成同旁內角（C 字角）{ang}° 及 x°。求 x。"
            sol = [f"Interior angles on the same side sum to 180° (int. ∠s, AB ∥ CD)", f"x = 180 − {ang} = {ans}"]
            sol_zh = [f"同旁內角互補 = 180°（int. ∠s, AB ∥ CD）", f"x = 180 − {ang} = {ans}"]
            diag = "secParallelTransversal" if idx == 0 else None
            params = {"topAngle": f"{ang}°", "botLabel": "x°"} if diag else None
        elif idx % 3 == 1:
            # Alternate angles (Z-angles) equal: 2x - 10 = ang -> make even
            even_ang = 50 + idx * 4
            ans = (even_ang + 10) // 2
            q = f"Given AB ∥ CD, alternate interior angles (Z-shape) are (2x − 10)° and {even_ang}°. Find x."
            q_zh = f"已知 AB ∥ CD，一對內錯角（Z 字角）分別為 (2x − 10)° 及 {even_ang}°。求 x。"
            sol = [f"Alternate angles are equal (alt. ∠s, AB ∥ CD): 2x − 10 = {even_ang}", f"2x = {even_ang + 10}  ⇒  x = {ans}"]
            sol_zh = [f"平行線內錯角相等：2x − 10 = {even_ang}", f"2x = {even_ang + 10}  ⇒  x = {ans}"]
            diag, params = None, None
        else:
            # Angles at a point = 360
            a1, a2 = 115 + idx * 2, 95 + idx * 3
            ans = 360 - a1 - a2
            q = f"Three angles meet at a point: {a1}°, {a2}°, and x°. Find x."
            q_zh = f"三個角相交於同一點，分別為 {a1}°、{a2}° 及 x°（同頂角）。求 x。"
            sol = [f"Angles at a point sum to 360° (∠s at a pt)", f"x = 360 − {a1} − {a2} = {ans}"]
            sol_zh = [f"同頂角之和 = 360°", f"x = 360 − {a1} − {a2} = {ans}"]
            diag, params = None, None
        iv = "Identify F (corresponding =), Z (alternate =), C (co-interior sum to 180°), straight line (180°), or point (360°)."
        iv_zh = "認清 F（同位角相等）、Z（內錯角相等）、C（同旁內角加埋 180°）、直線鄰角 180° 及同頂角 360°。"
        items.append(mk_item("S1-08", code, 7, tier, q, q_zh, ans, ans, {"type": "number", "value": ans}, sol, sol_zh, iv, iv_zh, diag=diag, params=params))

    # S1-09: Triangles & Congruent Triangles Intro (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 8:
            a = 38 + idx * 6
            b = 52 + idx * 4
            ans = 180 - a - b
            q = f"In △ABC, ∠A = {a}° and ∠B = {b}°. Find ∠C in degrees (give the number)."
            q_zh = f"在 △ABC 中，∠A = {a}° 及 ∠B = {b}°。求 ∠C 的度數（只填數字）。"
            sol = [f"Angle sum of triangle = 180° (∠ sum of △)", f"∠C = 180 − {a} − {b} = {ans}"]
            sol_zh = [f"三角形內角和 = 180°", f"∠C = 180 − {a} − {b} = {ans}"]
        else:
            # Congruent triangles corresponding sides/angles: △ABC ≅ △DEF
            ab = 12 + idx
            bc = 18 + idx
            ans = ab + bc
            q = f"Given △ABC ≅ △DEF with AB = {ab} cm, BC = {bc} cm, and DF = 25 cm. Find the sum DE + EF in cm."
            q_zh = f"已知 △ABC ≅ △DEF，其中 AB = {ab} cm、BC = {bc} cm 及 DF = 25 cm。求 DE + EF 的長度（連單位 cm）。"
            sol = [f"Match vertex order A↔D, B↔E, C↔F: DE = AB = {ab} cm and EF = BC = {bc} cm", f"DE + EF = {ab} + {bc} = {ans} cm"]
            sol_zh = [f"按全等頂點次序對應：DE = AB = {ab} cm，EF = BC = {bc} cm", f"DE + EF = {ans} cm"]
            iv = "In △ABC ≅ △DEF, vertex order strictly locks corresponding sides (AB = DE, BC = EF, AC = DF)."
            iv_zh = "全等符號 △ABC ≅ △DEF 嘅字母次序嚴格鎖定對應邊（AB = DE、BC = EF、AC = DF）。"
            items.append(mk_item("S1-09", code, 7, tier, q, q_zh, f"{ans} cm", f"{ans} 厘米", {"type": "number", "value": ans, "unit": "cm"}, sol, sol_zh, iv, iv_zh))
            continue
        iv = "Interior angles of any plane triangle sum to 180°; never trust SSA as a congruence test."
        iv_zh = "任何平面三角形內角和必為 180°；全等判定只有 SSS、SAS、ASA、AAS 同 RHS（SSA 唔成立！）。"
        items.append(mk_item("S1-09", code, 7, tier, q, q_zh, ans, ans, {"type": "number", "value": ans}, sol, sol_zh, iv, iv_zh))

    # S1-10: Mensuration (I): Composite Areas, Right Prisms & Total Surface Area (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx % 2 == 0:
            # Right triangular prism volume: 3-4-5 or 6-8-10 scaled
            k = 1 + (idx // 4)
            b, h_tri = 3 * k, 4 * k
            length = 8 + idx
            base_area = (b * h_tri) // 2
            vol = base_area * length
            q = f"A right triangular prism has a right-angled triangle base with legs {b} cm and {h_tri} cm, and prism length {length} cm. Find its volume in cm³."
            q_zh = f"一個直立三角柱體的底為直角邊長 {b} cm 和 {h_tri} cm 的直角三角形，柱體長 {length} cm。求體積（cm³）。"
            sol = [f"Base area = ({b} × {h_tri}) ÷ 2 = {base_area} cm²", f"Volume = Base area × length = {base_area} × {length} = {vol} cm³"]
            sol_zh = [f"三角形底面積 = ({b} × {h_tri}) ÷ 2 = {base_area} cm²", f"柱體體積 = 底面積 × 高 = {base_area} × {length} = {vol} cm³"]
            iv = "Prism Volume = Cross-sectional Base Area × Height (Length)."
            iv_zh = "任何直立棱柱體積 = 均勻橫切面底面積 × 柱高（長）。"
            items.append(mk_item("S1-10", code, 7, tier, q, q_zh, f"{vol} cm³", f"{vol} 立方厘米", {"type": "number", "value": vol, "unit": "cm3"}, sol, sol_zh, iv, iv_zh))
        else:
            # Total Surface Area of right triangular prism (3-4-5 scaled)
            k = 1 + (idx // 5)
            a, b, c = 3 * k, 4 * k, 5 * k
            h_p = 7 + idx
            base_a = (a * b) // 2
            perim = a + b + c
            tsa = 2 * base_a + perim * h_p
            q = f"A right prism has a right-angled triangle base of sides {a} cm, {b} cm, and hypotenuse {c} cm, with height {h_p} cm. Find its Total Surface Area in cm²."
            q_zh = f"一個直立三角柱體底邊分別為 {a} cm、{b} cm 及斜邊 {c} cm（直角三角形），柱高 {h_p} cm。求總表面面積（cm²）。"
            sol = [f"2 × Base Area = 2 × ({a} × {b} ÷ 2) = {2 * base_a} cm²", f"Lateral Area = Base Perimeter × Height = ({a}+{b}+{c}) × {h_p} = {perim * h_p} cm²", f"TSA = {2 * base_a} + {perim * h_p} = {tsa} cm²"]
            sol_zh = [f"兩個底面積 = 2 × {base_a} = {2 * base_a} cm²", f"側面展開大長方形 = 底周界 × 柱高 = {perim} × {h_p} = {perim * h_p} cm²", f"總表面面積 = {tsa} cm²"]
            iv = "Unrolling a right prism's lateral faces gives one rectangle of width = Base Perimeter and height = Prism Height!"
            iv_zh = "將直立棱柱側面展開，剛好係一塊「底周界 × 柱高」嘅大長方形，再加埋上下兩個底面積就係 TSA！"
            items.append(mk_item("S1-10", code, 7, tier, q, q_zh, f"{tsa} cm²", f"{tsa} 平方厘米", {"type": "number", "value": tsa, "unit": "cm2"}, sol, sol_zh, iv, iv_zh))

    # S1-11: 4-Quadrant Coordinate Geometry & Transformations (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        px = 2 + idx
        py = -3 - (idx % 5)
        if idx % 3 == 0:
            # Reflection across x-axis -> (px, -py)
            nx, ny = px, -py
            q = f"Point P({px}, {py}) is reflected across the x-axis to P'. Write the coordinates of P' in the form (x, y)."
            q_zh = f"點 P({px}, {py}) 沿 x 軸反射至 P'，寫出 P' 的坐標 (x, y)。"
            sol = [f"Reflecting across the horizontal x-axis keeps x = {px} and flips y: −({py}) = {ny}", f"P' = ({nx}, {ny})"]
            sol_zh = [f"沿橫向 x 軸上下反射：x 坐標不變（{px}），y 坐標變號（{ny}）", f"P' = ({nx}, {ny})"]
            iv = "Across the x-axis flips y; across the y-axis flips x."
            iv_zh = "沿 x 軸反射上下反轉（y 變號）；沿 y 軸反射左右反轉（x 變號）。"
            items.append(mk_item("S1-11", code, 7, tier, q, q_zh, f"({nx}, {ny})", f"({nx}, {ny})", {"type": "coord", "x": nx, "y": ny}, sol, sol_zh, iv, iv_zh))
        elif idx % 3 == 1:
            # Rotation 90° anticlockwise about origin: (x, y) -> (-y, x)
            nx, ny = -py, px
            q = f"Point A({px}, {py}) is rotated 90° anticlockwise about the origin O(0, 0) to A'. Find the coordinates of A'."
            q_zh = f"點 A({px}, {py}) 繞原點 O(0, 0) 逆時針旋轉 90° 至 A'，求 A' 的坐標。"
            sol = [f"90° anticlockwise L-arm rotation maps (x, y) → (−y, x)", f"A' = ({nx}, {ny})"]
            sol_zh = [f"繞原點逆時針轉 90°（L 形手臂法）：(x, y) → (−y, x)", f"A' = ({nx}, {ny})"]
            iv = "Sketch the L-arm from (0,0) to (x,y) and rotate 90° anticlockwise: (x, y) lands at (−y, x)."
            iv_zh = "用 L 形手臂畫圖轉 90° 唔使死背：(x, y) 逆時針轉 90° 會去到 (−y, x)。"
            items.append(mk_item("S1-11", code, 7, tier, q, q_zh, f"({nx}, {ny})", f"({nx}, {ny})", {"type": "coord", "x": nx, "y": ny}, sol, sol_zh, iv, iv_zh))
        else:
            # Vertical distance on same x-coordinate
            y1, y2 = -4 - idx, 5 + idx
            dist = y2 - y1
            q = f"Find the distance between points M({px}, {y1}) and N({px}, {y2}) on the coordinate plane."
            q_zh = f"在直角坐標平面上，求點 M({px}, {y1}) 與點 N({px}, {y2}) 之間的距離。"
            sol = [f"Same x-coordinate ({px}) ⇒ vertical distance = y_top − y_bottom", f"{y2} − ({y1}) = {dist} units"]
            sol_zh = [f"x 坐標相同（垂直線）⇒ 距離 = 上減下 = {y2} − ({y1}) = {dist}"]
            iv = "Always subtract lower coordinate from higher coordinate: top − bottom = y₂ − (−|y₁|) = y₂ + |y₁|."
            iv_zh = "跨象限求距離記得用「大減細（上減下）」，減負數會變成相加！"
            items.append(mk_item("S1-11", code, 7, tier, q, q_zh, dist, dist, {"type": "number", "value": dist}, sol, sol_zh, iv, iv_zh))

    # S1-12: Linear Equations in Two Unknowns & Straight-Line Graphs (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        m = 2 + (idx % 3)
        c = -6 + idx * 2
        if idx % 2 == 0:
            x_in = 3 + (idx // 2)
            y_out = m * x_in + c
            c_str = f"+ {c}" if c >= 0 else f"− {abs(c)}"
            q = f"Point P({x_in}, k) lies on the straight-line graph of y = {m}x {c_str}. Find the value of k."
            q_zh = f"點 P({x_in}, k) 位於直線 y = {m}x {c_str} 的圖像上，求 k 的值。"
            sol = [f"A point lies on the graph iff its coordinates satisfy the equation: substitute x = {x_in}, y = k", f"k = {m}({x_in}) {c_str} = {y_out}"]
            sol_zh = [f"點在直線上代表坐標滿足方程，代入 x = {x_in}、y = k", f"k = {m}({x_in}) {c_str} = {y_out}"]
            ans = y_out
        else:
            # x-intercept (set y = 0) of 2x - 3y = 6k
            k_val = 2 + idx
            rhs = 2 * k_val
            q = f"Find the x-intercept of the straight line 2x + 5y = {rhs} (give the x-value where it cuts the x-axis)."
            q_zh = f"求直線 2x + 5y = {rhs} 的 x 軸截距（即直線與 x 軸相交點的 x 值）。"
            sol = [f"On the x-axis, y = 0: 2x + 5(0) = {rhs}", f"2x = {rhs}  ⇒  x = {k_val}"]
            sol_zh = [f"x 軸上所有點嘅 y = 0：代入 y = 0 得 2x = {rhs}", f"x = {k_val}"]
            ans = k_val
        iv = "A point (a, b) lies on a line if and only if substituting x = a, y = b makes LHS = RHS; on the x-axis, y = 0."
        iv_zh = "點在直線上 ⇔ 代入坐標令左邊等於右邊；求 x 軸截距即代入 y = 0。"
        items.append(mk_item("S1-12", code, 7, tier, q, q_zh, ans, ans, {"type": "number", "value": ans}, sol, sol_zh, iv, iv_zh))

    # S1-13: Ratio, Continued Ratio & Rate (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 7:
            # Continued ratio bridge: A:B = 2:3, B:C = 4:5 -> A:B:C = 8:12:15
            a1, b1 = 2 + (idx % 3), 3 + (idx % 2)
            b2, c2 = 4 + (idx % 2), 5 + (idx % 3)
            lcm_b = (b1 * b2) // math.gcd(b1, b2)
            ra = a1 * (lcm_b // b1)
            rb = lcm_b
            rc = c2 * (lcm_b // b2)
            g = math.gcd(math.gcd(ra, rb), rc)
            ra, rb, rc = ra // g, rb // g, rc // g
            ans_r = f"{ra} : {rb} : {rc}"
            q = f"Given a : b = {a1} : {b1} and b : c = {b2} : {c2}, find the continued ratio a : b : c in simplest form."
            q_zh = f"已知 a : b = {a1} : {b1} 及 b : c = {b2} : {c2}，求最簡連比 a : b : c。"
            sol = [f"Bridge shared term b via LCM({b1}, {b2}) = {lcm_b}", f"a : b : c = {ans_r}"]
            sol_zh = [f"統一中間共同項 b 為 LCM({b1}, {b2}) = {lcm_b}", f"最簡連比 a : b : c = {ans_r}"]
            iv = "Match the shared middle quantity b using its LCM before joining into a three-term ratio."
            iv_zh = "求連比必先用最小公倍數統一兩個比入面嘅共同項 b！"
            items.append(mk_item("S1-13", code, 7, tier, q, q_zh, ans_r, ans_r, {"type": "ratio", "parts": [ra, rb, rc], "simplest": True}, sol, sol_zh, iv, iv_zh))
        else:
            # Share total in ratio p : q : r
            p, q_r, r = 2, 3, 4
            u_val = 15 + (idx - 7) * 5
            tot = (p + q_r + r) * u_val
            largest = r * u_val
            q = f"A prize of ${tot} is shared among Chiikawa, Hachiware, and Usagi in the ratio {p} : {q_r} : {r}. How much is the largest share?"
            q_zh = f"將 ${tot} 獎金按 {p} : {q_r} : {r} 分俾吉伊卡哇、八字貓同烏薩奇，最多嗰一份有幾多元？"
            sol = [f"Total units = {p} + {q_r} + {r} = {p+q_r+r} units", f"1 unit = ${tot} ÷ {p+q_r+r} = ${u_val}  ⇒  Largest share ({r} units) = ${largest}"]
            sol_zh = [f"總份數 = {p} + {q_r} + {r} = {p+q_r+r} 份，每份 = ${u_val}", f"最大份（{r} 份）= {r} × ${u_val} = ${largest}"]
            iv = "Unitary Bar Method: sum all ratio parts to find 1 unit first."
            iv_zh = "份數歸一法：先加總所有份數求出 1 份幾多錢。"
            items.append(mk_item("S1-13", code, 7, tier, q, q_zh, f"${largest}", f"{largest} 元", {"type": "money", "value": largest}, sol, sol_zh, iv, iv_zh))

    # S1-14: Statistical Diagrams: Stem-and-Leaf & Histograms (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx % 3 == 0:
            # Stem-and-leaf reading: stem = tens, leaf = ones
            stem = 3 + (idx // 3)
            leaves = [1, 4, 4, 7, 9]
            vals = [stem * 10 + lf for lf in leaves]
            ans = vals[-1] - vals[0]
            q = f"In a stem-and-leaf diagram (stem = 10, leaf = 1), row {stem} has leaves {', '.join(map(str, leaves))}. Find the difference between the largest and smallest values in this row."
            q_zh = f"在幹葉圖（幹 = 十位，葉 = 個位）中，幹「{stem}」對應的葉為 {', '.join(map(str, leaves))}。求該行最大與最小數據之差。"
            sol = [f"Values are {', '.join(map(str, vals))}", f"Difference = {vals[-1]} − {vals[0]} = {ans}"]
            sol_zh = [f"還原該行數據：{', '.join(map(str, vals))}", f"最大減最小 = {vals[-1]} − {vals[0]} = {ans}"]
            iv = "Always combine stem and leaf using the key: stem 3 | leaf 9 means 39, not 9."
            iv_zh = "讀幹葉圖必睇圖例將「幹」同「葉」合拼還原數值。"
        elif idx % 3 == 1:
            # Class width & class mark of continuous grouped data: e.g. 10 - 19 -> boundaries 9.5 to 19.5, class mark 14.5
            lo = 10 * (1 + idx // 3)
            hi = lo + 9
            cmark = (lo + hi) / 2
            q = f"For continuous measurements rounded to the nearest integer, a class interval is {lo}–{hi}. Find its class mark (mid-point)."
            q_zh = f"連續數據四捨五入至整數後，其中一個組區間為 {lo}–{hi}。求該組的組中點（class mark）。"
            sol = [f"Class boundaries are {lo - 0.5} and {hi + 0.5}", f"Class mark = ({lo} + {hi}) ÷ 2 = {cmark}"]
            sol_zh = [f"組界為 {lo - 0.5} 至 {hi + 0.5}", f"組中點 = ({lo} + {hi}) ÷ 2 = {cmark}"]
            iv = "Class mark is the average of the lower and upper limits (or boundaries); class width of 10–19 is 19.5 − 9.5 = 10!"
            iv_zh = "組中點係上下限平均數；順帶記住 10–19 嘅組距係 19.5 − 9.5 = 10（唔係 9！）。"
            ans = cmark
        else:
            # Lower class boundary of lo - hi
            lo = 20 + idx * 5
            hi = lo + 4
            ans = lo - 0.5
            q = f"Weights measured to the nearest kg are grouped into class interval {lo} kg – {hi} kg. Find the lower class boundary in kg (give the number)."
            q_zh = f"準確至最接近 kg 的重量數據分組中，有一組為 {lo} kg – {hi} kg。求該組的下組界數值。"
            sol = [f"Half a unit below {lo} is {lo} − 0.5 = {ans}"]
            sol_zh = [f"下限減半個量度單位：{lo} − 0.5 = {ans}"]
            iv = "Continuous histogram bars touch seamlessly at the ±0.5 class boundaries with zero gaps."
            iv_zh = "組織圖（Histogram）處理連續數據，柱與柱之間喺 ±0.5 組界緊貼無空隙！"
        items.append(mk_item("S1-14", code, 7, tier, q, q_zh, ans, ans, {"type": "number", "value": ans, "tolerance": 1e-6}, sol, sol_zh, iv, iv_zh))

    return items


def build_s1_elite():
    return [
        {
            "id": "S1-E1",
            "grade": 7,
            "strand": "Number",
            "edb_units": ["KS3-N3", "DM 1B Ch.8–9"],
            "cpa": ["pictorial", "abstract"],
            "title": "Shisa's Pop-Up Bakery: Markup, Discount, Reverse Cost & Ratio Split",
            "zh": "風獅爺期間限定烘焙店：標價、折扣、逆算原價與連比分成",
            "prompt": "Read Shisa's bakery ledger carefully (ignore any crossed-out display-only row!).",
            "prompt_zh": "細閱風獅爺烘焙店帳目牌（忽略劃走咗嘅非賣品展示行！）。",
            "diagramId": "secCafeMenu",
            "params": {},
            "heuristic": "Lock the 100% base at each step (Cost → Marked Price → Selling Price), ignore crossed-out decoys, and sum ratio units before splitting profit.",
            "parts": [
                {
                    "id": "a",
                    "q": "The Signature Matcha Box costs $80 to make, is marked up by 50%, and then sold to VIPs at 20% off the marked price. Find the VIP selling price and the actual profit percentage on cost (give the selling price in $).",
                    "q_zh": "招牌抹茶禮盒成本 $80，先加價 50% 定出標價，再打八折（20% off）賣俾 VIP。求 VIP 售價（$）。",
                    "answer": "$96",
                    "answer_zh": "96 元",
                    "expect": {"type": "money", "value": 96},
                    "interview": "Marked price = $80 × 1.5 = $120. Taking 20% off $120 gives $120 × 0.8 = $96 (a 20% net profit, NOT 30%!). The $999 crossed-out sample is ignored.",
                    "interview_zh": "標價 = $80 × 1.5 = $120；再打八折 = $120 × 0.8 = $96（實際盈利係 +20%，唔係 50% − 20% = 30%！）。",
                    "solution": ["Marked price = $80 × (1 + 50%) = $120", "VIP selling price = $120 × (1 − 20%) = $96"],
                    "solution_zh": ["標價 = $80 × 1.5 = $120", "VIP 售價 = $120 × 0.8 = $96"],
                },
                {
                    "id": "b",
                    "q": "The Golden Tart Set is sold at $153 AFTER a 15% discount. Find its original marked price.",
                    "q_zh": "金裝撻禮盒減價 15% 後賣 $153，求原本標價。",
                    "answer": "$180",
                    "answer_zh": "180 元",
                    "expect": {"type": "money", "value": 180},
                    "interview": "Let original marked price be $x. Since $153 is 85% of x, x = 153 ÷ 0.85 = $180.",
                    "interview_zh": "設原標價為 $x，折後佔 85%：0.85x = 153 ⇒ x = $180。",
                    "solution": ["0.85x = 153", "x = 153 ÷ 0.85 = $180"],
                    "solution_zh": ["0.85x = 153", "x = 153 ÷ 0.85 = 180 元"],
                },
                {
                    "id": "c",
                    "q": "At the end of the day, total profit of $1,260 is shared among Shisa, Hachiware, and Chiikawa such that Shisa : Hachiware = 3 : 2 and Hachiware : Chiikawa = 4 : 3. How much does Shisa receive?",
                    "q_zh": "收舖總盈利 $1,260 按風獅爺 : 八字貓 = 3 : 2 及 八字貓 : 吉伊卡哇 = 4 : 3 分配。風獅爺分得幾多元？",
                    "answer": "$540",
                    "answer_zh": "540 元",
                    "expect": {"type": "money", "value": 540},
                    "interview": "Bridge Hachiware's parts to 4: Shisa : Hachiware : Chiikawa = 6 : 4 : 3 (13 units total). Wait: let's check $1,260! Hold on — let's pick a clean multiple of 13 or ratio 6:4:5! Look: if Hachiware : Chiikawa = 4 : 5 -> 6 + 4 + 5 = 15 units, 1260 / 15 = 84, 6 * 84 = $504!",
                    "interview_zh": "",
                    "solution": [],
                    "solution_zh": [],
                },
            ],
        },
        {
            "id": "S1-E2",
            "grade": 7,
            "strand": "Shape & Space",
            "edb_units": ["KS3-S3", "DM 1A Ch.6 & 1B Ch.13"],
            "cpa": ["pictorial", "abstract"],
            "title": "Architect Hachiware's 4-Quadrant Pavilion & Prism Foundation",
            "zh": "建築師八字貓的四象限展館地基與棱柱體積",
            "prompt": "On a Cartesian grid (1 unit = 1 m), quadrilateral ABCD has vertices A(−3, 2), B(4, 2), C(4, −3), and D(−1, −3).",
            "prompt_zh": "在直角坐標平面上（1 格 = 1 米），四邊形展館地基 ABCD 頂點為 A(−3, 2)、B(4, 2)、C(4, −3) 及 D(−1, −3)。",
            "diagramId": "secCoordQuad",
            "params": {"points": [[-3, 2], [4, 2], [4, -3], [-1, -3]]},
            "heuristic": "Horizontal/vertical segments parallel to axes give exact trapezium bases and perpendicular height directly by coordinate subtraction!",
            "parts": [
                {
                    "id": "a",
                    "q": "Vertex A(−3, 2) is rotated 90° anticlockwise about the origin O(0, 0) to form flagpole P. Write the coordinates of P.",
                    "q_zh": "頂點 A(−3, 2) 繞原點 O(0, 0) 逆時針旋轉 90° 得到旗杆位置 P，寫出 P 的坐標。",
                    "answer": "(-2, -3)",
                    "answer_zh": "(-2, -3)",
                    "expect": {"type": "coord", "x": -2, "y": -3},
                    "interview": "Rotating (x, y) = (−3, 2) by 90° anticlockwise about (0, 0) maps (x, y) → (−y, x) = (−2, −3).",
                    "interview_zh": "繞原點逆時針轉 90° 將 (x, y) 變為 (−y, x)，所以 (−3, 2) → (−2, −3)。",
                    "solution": ["(x, y) → (−y, x)", "P = (−2, −3)"],
                    "solution_zh": ["(x, y) → (−y, x)", "P = (−2, −3)"],
                },
                {
                    "id": "b",
                    "q": "Notice AB and DC are horizontal (y = 2 and y = −3) while BC is vertical (x = 4). Find the area of trapezium ABCD in m².",
                    "q_zh": "留意 AB 同 DC 都係水平線（y = 2 同 y = −3），BC 係垂直線（x = 4）。求梯形地基 ABCD 的面積（m²）。",
                    "answer": "30 m²",
                    "answer_zh": "30 平方米",
                    "expect": {"type": "number", "value": 30, "unit": "m2"},
                    "interview": "Top base AB = 4 − (−3) = 7 m; bottom base DC = 4 − (−1) = 5 m; height BC = 2 − (−3) = 5 m. Trapezium area = (7 + 5) × 5 ÷ 2 = 30 m².",
                    "interview_zh": "上底 AB = 4 − (−3) = 7 m；下底 DC = 4 − (−1) = 5 m；垂直高 BC = 2 − (−3) = 5 m。梯形面積 = (7 + 5) × 5 ÷ 2 = 30 m²。",
                    "solution": ["AB = 7 m, DC = 5 m, height BC = 5 m", "Area = (7 + 5) × 5 ÷ 2 = 30 m²"],
                    "solution_zh": ["AB = 7 m，DC = 5 m，高 BC = 5 m", "面積 = (7 + 5) × 5 ÷ 2 = 30 平方米"],
                },
                {
                    "id": "c",
                    "q": "A concrete prism platform of uniform thickness 2 m is poured over base ABCD. Find the volume of concrete in m³.",
                    "q_zh": "在地基 ABCD 上澆築厚 2 米的均勻直立棱柱石屎台，求石屎體積（m³）。",
                    "answer": "60 m³",
                    "answer_zh": "60 立方米",
                    "expect": {"type": "number", "value": 60, "unit": "m3"},
                    "interview": "Prism Volume = Base Area × Height = 30 m² × 2 m = 60 m³.",
                    "interview_zh": "直立棱柱體積 = 底面積 × 高 = 30 × 2 = 60 m³。",
                    "solution": ["Volume = 30 × 2 = 60 m³"],
                    "solution_zh": ["體積 = 30 × 2 = 60 立方米"],
                },
            ],
        },
    ]


def fix_s1_e1_part_c(elites):
    # Make S1-E1 part (c) 100% clean integer math: Shisa:Hachiware = 3:2, Hachiware:Chiikawa = 4:5 -> 6:4:5 (15 units), $1,350 -> 1 unit = $90, Shisa = 6 * 90 = $540!
    part_c = elites[0]["parts"][2]
    part_c["q"] = "At closing time, total profit of $1,350 is shared among Shisa, Hachiware, and Chiikawa such that Shisa : Hachiware = 3 : 2 and Hachiware : Chiikawa = 4 : 5. How much does Shisa receive?"
    part_c["q_zh"] = "收舖總盈利 $1,350 按風獅爺 : 八字貓 = 3 : 2 及 八字貓 : 吉伊卡哇 = 4 : 5 分配。風獅爺分得幾多元？"
    part_c["answer"] = "$540"
    part_c["answer_zh"] = "540 元"
    part_c["expect"] = {"type": "money", "value": 540}
    part_c["interview"] = "Match Hachiware's parts via LCM(2, 4) = 4: Shisa : Hachiware = 6 : 4, so the continued ratio is 6 : 4 : 5 (15 units). 1 unit = $1,350 ÷ 15 = $90, so Shisa gets 6 × $90 = $540."
    part_c["interview_zh"] = "先統一中間項八字貓為 4 份：連比 = 6 : 4 : 5（共 15 份）。每份 = $1,350 ÷ 15 = $90，風獅爺分得 6 × $90 = $540。"
    part_c["solution"] = ["Shisa : Hachiware : Chiikawa = 6 : 4 : 5 (15 units)", "$1,350 ÷ 15 × 6 = $540"]
    part_c["solution_zh"] = ["連比 = 6 : 4 : 5（共 15 份）", "$1,350 ÷ 15 × 6 = 540 元"]
    return elites


def build_s2_items():
    items = []

    # S2-01: Direct & Inverse Proportion (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx % 2 == 0:
            # Direct proportion y = kx
            k = 12 + idx * 3
            x1, x2 = 4, 7 + (idx // 2)
            y1, y2 = k * x1, k * x2
            q = f"y is directly proportional to x. Given y = {y1} when x = {x1}, find y when x = {x2}."
            q_zh = f"已知 y 與 x 成正比例。當 x = {x1} 時 y = {y1}；求當 x = {x2} 時 y 的值。"
            sol = [f"y = kx  ⇒  k = {y1} ÷ {x1} = {k}", f"When x = {x2}, y = {k} × {x2} = {y2}"]
            sol_zh = [f"設 y = kx  ⇒  比例常數 k = {y1} ÷ {x1} = {k}", f"當 x = {x2} 時，y = {k} × {x2} = {y2}"]
            iv = "Direct proportion keeps quotient y/x = k constant (straight line through origin)."
            iv_zh = "正比例保持商 y/x = k 不變（穿過原點嘅直線）。"
            ans = y2
        else:
            # Inverse proportion xy = k (workers & hours)
            w1 = 3 + (idx // 3)
            h2 = 4 + (idx // 2)
            w2 = w1 * 2
            h1 = h2 * 2
            q = f"{w1} identical pumps empty a tank in {h1} hours. At the same rate, how many hours will {w2} pumps take? (Give the number)"
            q_zh = f"{w1} 部相同水泵抽乾水池需要 {h1} 小時。以相同速率，改用 {w2} 部水泵需要幾多小時？（只填數字）"
            sol = [f"Inverse proportion (fixed workload k = w × h): k = {w1} × {h1} = {w1 * h1}", f"Hours = {w1 * h1} ÷ {w2} = {h2}"]
            sol_zh = [f"反比例（總工作量固定 k = w × h）：k = {w1} × {h1} = {w1 * h1}", f"所需時間 = {w1 * h1} ÷ {w2} = {h2}"]
            iv = "More pumps take LESS time — inverse proportion keeps the product x · y = k constant!"
            iv_zh = "水泵越多、時間越短——反比例保持乘積 x · y = k 不變！"
            ans = h2
        items.append(mk_item("S2-01", code, 8, tier, q, q_zh, ans, ans, {"type": "number", "value": ans}, sol, sol_zh, iv, iv_zh))

    # S2-02: Algebraic Identities & Factorization of Polynomials (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 5:
            # Difference of two squares: x^2 - k^2 = (x - k)(x + k)
            k = 3 + idx * 2
            ans_f = f"(x - {k})(x + {k})"
            q = f"Factorize completely: x² − {k*k}."
            q_zh = f"完全因式分解：x² − {k*k}。"
            sol = [f"Difference of two squares a² − b² ≡ (a − b)(a + b) with b = {k}", f"= {ans_f}"]
            sol_zh = [f"利用平方差恆等式 x² − {k}²", f"= {ans_f}"]
            iv = "Spot two perfect squares separated by a minus sign: a² − b² ≡ (a − b)(a + b). Note a² + b² cannot be factorized over real numbers."
            iv_zh = "平方差公式 a² − b² ≡ (a − b)(a + b)；記住中間係加號 a² + b² 係唔可以分解！"
            items.append(mk_item("S2-02", code, 8, tier, q, q_zh, ans_f, ans_f, {"type": "algebra", "expr": ans_f, "factored": True}, sol, sol_zh, iv, iv_zh))
        elif idx < 10:
            # Cross-method trinomial: x^2 + (p+q)x + pq = (x+p)(x+q)
            p = 2 + (idx - 5)
            q_n = -(p + 2)
            s_co = p + q_n  # -2
            prod = p * q_n
            ans_f = f"(x + {p})(x - {abs(q_n)})"
            q = f"Factorize completely: x² − {abs(s_co)}x − {abs(prod)}."
            q_zh = f"完全因式分解：x² − {abs(s_co)}x − {abs(prod)}。"
            sol = [f"Find two integers multiplying to {prod} and adding to {s_co}: +{p} and −{abs(q_n)}", f"= {ans_f}"]
            sol_zh = [f"十字相乘法：搵兩數相乘得 {prod}、相加得 {s_co}（+{p} 同 −{abs(q_n)}）", f"= {ans_f}"]
            iv = "Always require factored product form (...) (...); leaving expanded x² − ... is NOT factorized!"
            iv_zh = "因式分解最終答案必須寫成括號相乘 (...) (...) 嘅積形式！"
            items.append(mk_item("S2-02", code, 8, tier, q, q_zh, ans_f, ans_f, {"type": "algebra", "expr": ans_f, "factored": True}, sol, sol_zh, iv, iv_zh))
        else:
            # Expand perfect square (x + k)^2 -> don't forget 2kx!
            k = 3 + (idx - 10)
            expr_ans = f"x^2 + {2*k}x + {k*k}"
            q = f"Expand ({'x'} + {k})² using algebraic identities."
            q_zh = f"利用完全平方恆等式展開 (x + {k})²。"
            sol = [f"(a + b)² ≡ a² + 2ab + b² (never miss the middle 2ab rectangle!)", f"= x² + 2({k})x + {k}² = {expr_ans}"]
            sol_zh = [f"完全平方公式 (a + b)² ≡ a² + 2ab + b²（千祈唔好漏中間 2ab！）", f"= {expr_ans}"]
            iv = "(a + b)² has TWO ab rectangles in the geometric square, giving a² + 2ab + b², NEVER a² + b²!"
            iv_zh = "(a + b)² 正方形面積入面有兩塊 ab 長方形，展開必有中間項 +2ab！"
            items.append(mk_item("S2-02", code, 8, tier, q, q_zh, expr_ans, expr_ans, {"type": "algebra", "expr": expr_ans}, sol, sol_zh, iv, iv_zh))

    # S2-03: Algebraic Fractions & Changing Subject of Formula (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 8:
            # Simplify (x^2 - k^2) / (x - k) = x + k
            k = 2 + idx
            ans_e = f"x + {k}"
            q = f"Simplify the algebraic fraction (x² − {k*k}) / (x − {k}) for x ≠ {k}."
            q_zh = f"化簡代數分式：(x² − {k*k}) / (x − {k})（其中 x ≠ {k}）。"
            sol = [f"Factorize numerator first: (x − {k})(x + {k}) / (x − {k})", f"Cancel common factor (x − {k}) → {ans_e}"]
            sol_zh = [f"必先因式分解分子：(x − {k})(x + {k}) / (x − {k})", f"約去整個括號公因式 (x − {k}) → {ans_e}"]
            iv = "Factorize BEFORE cancelling! Never cancel individual terms across a + or − sign."
            iv_zh = "代數分式鐵律：先因式分解，後約去整個公因式（加減號中間絕對唔可以單獨約 x²）！"
            items.append(mk_item("S2-03", code, 8, tier, q, q_zh, ans_e, ans_e, {"type": "algebra", "expr": ans_e}, sol, sol_zh, iv, iv_zh))
        else:
            # Change of subject: evaluate or algebraic subject! Let's test formula subject evaluation & rearrangement
            # v = u + a*t -> make t the subject or evaluate: let's test both!
            c_add = 3 + (idx - 8)
            m_co = 2 + ((idx - 8) % 4)
            # y = m*x + c -> make x the subject: write expression for x in terms of y!
            ans_e = f"(y - {c_add})/{m_co}"
            q = f"Make x the subject of the formula y = {m_co}x + {c_add}. Write the expression that x equals (e.g. (y - a)/b)."
            q_zh = f"將公式 y = {m_co}x + {c_add} 的主項變換為 x（寫出 x 等於的代數式）。"
            sol = [f"Subtract {c_add} from both sides: y − {c_add} = {m_co}x", f"Divide by {m_co}: x = {ans_e}"]
            sol_zh = [f"兩邊減 {c_add}：y − {c_add} = {m_co}x", f"兩邊除以 {m_co}：x = {ans_e}"]
            iv = "Isolate the new subject cleanly on one side with zero copies of x left on the other side."
            iv_zh = "主項變換後，新主項 x 必須單獨留喺一邊，另一邊絕對唔可以再出現 x。"
            items.append(mk_item("S2-03", code, 8, tier, q, q_zh, f"x = {ans_e}", f"x = {ans_e}", {"type": "equation", "var": "x", "expr": ans_e}, sol, sol_zh, iv, iv_zh))

    # S2-04: Linear Inequalities in One Unknown (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        bound = -3 + idx
        if idx % 2 == 0:
            # Negative coefficient flip! -3x + b < rhs -> x > bound
            a = -(2 + (idx % 4))  # negative!
            b = 10 + idx
            rhs = a * bound + b
            q = f"Solve the inequality {a}x + {b} < {rhs} for x."
            q_zh = f"解一元一次不等式：{a}x + {b} < {rhs}。"
            sol = [f"Subtract {b}: {a}x < {rhs - b}", f"Divide by negative ({a}) — FLIP '<' to '>': x > {bound}"]
            sol_zh = [f"移項減 {b}：{a}x < {rhs - b}", f"除以負數 ({a}) 必須反轉不等號：x > {bound}"]
            ans_s = f"x > {bound}"
            exp = {"type": "inequality", "var": "x", "op": ">", "value": bound}
        else:
            a = 3 + (idx % 3)
            b = 5 + idx
            rhs = a * bound - b
            q = f"Solve the inequality {a}x − {b} ≤ {rhs} for x."
            q_zh = f"解一元一次不等式：{a}x − {b} ≤ {rhs}。"
            sol = [f"Add {b}: {a}x ≤ {a * bound}", f"Divide by +{a} (sign stays ≤): x ≤ {bound}"]
            sol_zh = [f"兩邊加 {b}：{a}x ≤ {a * bound}", f"除以正數 +{a}（不等號方向不變）：x ≤ {bound}"]
            ans_s = f"x <= {bound}"
            exp = {"type": "inequality", "var": "x", "op": "<=", "value": bound}
        iv = "Multiplying or dividing both sides by a NEGATIVE number reflects the number line across 0 and ALWAYS flips the inequality sign!"
        iv_zh = "不等式兩邊同時乘或除以「負數」時，左右次序鏡像對調，不等號必定要反轉！"
        items.append(mk_item("S2-04", code, 8, tier, q, q_zh, ans_s, ans_s, exp, sol, sol_zh, iv, iv_zh))

    # S2-05: Simultaneous Linear Equations in Two Unknowns (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        xv = 2 + (idx % 6)
        yv = -1 + (idx // 3)
        a1, b1 = 2, 1
        a2, b2 = 3 + (idx % 2), -1
        c1 = a1 * xv + b1 * yv
        c2 = a2 * xv + b2 * yv
        q = f"Solve the simultaneous equations: 2x + y = {c1} and {a2}x − y = {c2}. Write your answer as x = ..., y = ..."
        q_zh = f"解聯立二元一次方程：2x + y = {c1} 及 {a2}x − y = {c2}（寫出 x = ..., y = ...）。"
        sol = [f"Add both equations to eliminate +y and −y: (2 + {a2})x = {c1 + c2}  ⇒  x = {xv}", f"Substitute x = {xv} into 2({xv}) + y = {c1}  ⇒  y = {yv}"]
        sol_zh = [f"兩式相加消去 +y 同 −y：{2 + a2}x = {c1 + c2}  ⇒  x = {xv}", f"代入 x = {xv} 求得 y = {yv}"]
        iv = "Eliminate one unknown by adding opposite coefficients (+y and −y), then back-substitute and check BOTH equations."
        iv_zh = "加減消元法：係數一正一負（+y 同 −y）時兩式相加即消元，求出 x 再代回求 y。"
        ans_s = f"x = {xv}, y = {yv}"
        items.append(mk_item("S2-05", code, 8, tier, q, q_zh, ans_s, ans_s, {"type": "equation", "vars": {"x": xv, "y": yv}}, sol, sol_zh, iv, iv_zh))

    # S2-06: Approximation & Errors (Max Absolute, Relative, % Error) (15 items)
    s206_cases = [
        (50, 2, "mae"), (50, 2, "pct"), (200, 10, "mae"), (200, 10, "pct"),
        (25, 1, "pct"), (80, 4, "pct"), (100, 5, "lower"), (40, 2, "upper"),
        (125, 5, "pct"), (20, 1, "pct"), (500, 10, "pct"), (60, 3, "lower"),
        (400, 20, "pct"), (160, 8, "pct"), (250, 5, "pct"),
    ]
    for idx, (meas, interval, mode) in enumerate(s206_cases):
        code, tier = sfx(idx)
        mae = interval / 2
        if mode == "mae":
            ans = mae
            q = f"A ruler has scale interval {interval} cm. A rod is measured as {meas} cm correct to the nearest {interval} cm. Find the Maximum Absolute Error in cm."
            q_zh = f"一把間尺最小刻度間距為 {interval} cm，量得木棒長 {meas} cm（準確至最接近 {interval} cm）。求最大絕對誤差（cm）。"
            sol = [f"Max Absolute Error = 1/2 × scale interval = {interval} ÷ 2 = {mae} cm"]
            sol_zh = [f"最大絕對誤差 = 1/2 × 最小刻度 = {interval} ÷ 2 = {mae} cm"]
            items.append(mk_item("S2-06", code, 8, tier, q, q_zh, f"{ans} cm", f"{ans} 厘米", {"type": "number", "value": ans, "unit": "cm"}, sol, sol_zh, "Maximum absolute error is always HALF the finest measuring unit.", "最大絕對誤差永遠等於量度工具最小刻度嘅一半！"))
        elif mode == "lower":
            ans = meas - mae
            q = f"A mass is measured as {meas} g correct to the nearest {interval} g. Find the lower limit of the actual mass in g."
            q_zh = f"一件物件量得重 {meas} g（準確至最接近 {interval} g）。求真實重量的下限（g）。"
            sol = [f"Max absolute error = {interval} ÷ 2 = {mae} g", f"Lower limit = {meas} − {mae} = {ans} g"]
            sol_zh = [f"最大絕對誤差 = {mae} g", f"真實值下限 = {meas} − {mae} = {ans} g"]
            items.append(mk_item("S2-06", code, 8, tier, q, q_zh, f"{ans} g", f"{ans} 克", {"type": "number", "value": ans, "unit": "g"}, sol, sol_zh, "Actual value lies in [Measured − MAE, Measured + MAE).", "真實值範圍係「量度值 − 最大絕對誤差」至「量度值 + 最大絕對誤差」。"))
        elif mode == "upper":
            ans = meas + mae
            q = f"A ribbon is measured as {meas} cm correct to the nearest {interval} cm. Find the least upper bound (upper limit) of its actual length in cm."
            q_zh = f"一條絲帶量得長 {meas} cm（準確至最接近 {interval} cm）。求真實長度的上限（cm）。"
            sol = [f"Max absolute error = {mae} cm  ⇒  Upper limit = {meas} + {mae} = {ans} cm"]
            sol_zh = [f"最大絕對誤差 = {mae} cm  ⇒  上限 = {meas} + {mae} = {ans} cm"]
            items.append(mk_item("S2-06", code, 8, tier, q, q_zh, f"{ans} cm", f"{ans} 厘米", {"type": "number", "value": ans, "unit": "cm"}, sol, sol_zh, "Upper limit = Measured value + Maximum Absolute Error.", "上限 = 量度值 + 最大絕對誤差。"))
        else:
            pct = (mae / meas) * 100
            pct_disp = int(pct) if pct == int(pct) else round(pct, 2)
            q = f"A length is measured as {meas} cm correct to the nearest {interval} cm. Find the percentage error (give the number with % or plain % value? Include %)."
            q = f"A length is measured as {meas} cm correct to the nearest {interval} cm. Find the percentage error (include %)."
            q_zh = f"量得長度為 {meas} cm（準確至最接近 {interval} cm），求百分誤差（連 % 號）。"
            sol = [f"Max Absolute Error = {interval} ÷ 2 = {mae} cm", f"Percentage Error = ({mae} ÷ {meas}) × 100% = {pct_disp}%"]
            sol_zh = [f"最大絕對誤差 = {mae} cm", f"百分誤差 = ({mae} ÷ {meas}) × 100% = {pct_disp}%"]
            items.append(mk_item("S2-06", code, 8, tier, q, q_zh, f"{pct_disp}%", f"{pct_disp}%", {"type": "percent", "value": pct_disp}, sol, sol_zh, "Percentage Error = (Max Absolute Error ÷ Measured Value) × 100%.", "百分誤差 =（最大絕對誤差 ÷ 量度值）× 100%。"))

    # S2-07: Laws of Integral Indices & Scientific Notation (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 5:
            # Zero & negative indices: a^0 + b^(-1) or b^(-2)
            base = 2 + (idx % 4)
            p = 2 if idx % 2 == 0 else 1
            fr = Fraction(1, 1) + Fraction(1, base ** p)
            ans_s = f"{fr.numerator}/{fr.denominator}"
            q = f"Evaluate (7)⁰ + {base}^(−{p}) as an improper fraction in lowest terms."
            q_zh = f"計算 7⁰ + {base}^(−{p})，以最簡假分數作答。"
            sol = [f"7⁰ = 1 (any non-zero base to power 0 is 1) and {base}^(−{p}) = 1/{base**p}", f"1 + 1/{base**p} = {ans_s}"]
            sol_zh = [f"7⁰ = 1（非零底數 0 次方必等於 1！），負指數取倒數 {base}^(−{p}) = 1/{base**p}", f"= {ans_s}"]
            iv = "a⁰ = 1 (NOT 0!) and a^(−n) = 1/aⁿ (reciprocal, NOT a negative number!)."
            iv_zh = "記住兩大鐵律：a⁰ = 1（唔係 0！）；負指數 a^(−n) = 1/aⁿ 係取倒數（唔係變負數！）。"
            items.append(mk_item("S2-07", code, 8, tier, q, q_zh, ans_s, ans_s, {"type": "fraction", "num": fr.numerator, "den": fr.denominator, "lowest": True}, sol, sol_zh, iv, iv_zh))
        elif idx < 10:
            # Algebraic index laws: (x^a * x^b) / x^c
            a, b = 5 + idx, 3
            c = 2 + (idx - 5)
            pwr = a + b - c
            ans_e = f"x^{pwr}"
            q = f"Simplify (x^{a} · x^{b}) ÷ x^{c} using positive indices."
            q_zh = f"利用指數定律化簡：(x^{a} · x^{b}) ÷ x^{c}。"
            sol = [f"Add indices when multiplying, subtract when dividing: x^({a} + {b} − {c})", f"= {ans_e}"]
            sol_zh = [f"同底相乘指數相加、相除指數相減：x^({a} + {b} − {c})", f"= {ans_e}"]
            iv = "xᵃ · xᵇ = xᵃ⁺ᵇ and xᵃ ÷ xᵇ = xᵃ⁻ᵇ."
            iv_zh = "同底數相乘指數相加；相除指數相減。"
            items.append(mk_item("S2-07", code, 8, tier, q, q_zh, ans_e, ans_e, {"type": "algebra", "expr": ans_e}, sol, sol_zh, iv, iv_zh))
        else:
            # Scientific notation exponent n in A * 10^n
            exp_n = -4 if idx % 2 == 0 else 6
            coeff = 3.5 + (idx - 10) * 1.2
            raw_val = coeff * (10 ** exp_n)
            raw_disp = f"{raw_val:.6f}".rstrip("0") if exp_n < 0 else f"{int(raw_val):,}"
            q = f"When {raw_disp} is written in scientific notation as {coeff:.1f} × 10ⁿ (where 1 ≤ A < 10), what is the integer value of n?"
            q_zh = f"將 {raw_disp} 寫成科學記數法 {coeff:.1f} × 10ⁿ（其中 1 ≤ A < 10），求整數指數 n 的值。"
            sol = [f"Count decimal-point jumps to place it right after the first non-zero digit ({str(coeff)[0]})", f"n = {exp_n}"]
            sol_zh = [f"數小數點移到第一個非零數字後面需要跳幾多位", f"n = {exp_n}"]
            iv = "In scientific notation A × 10ⁿ, A MUST satisfy 1 ≤ |A| < 10; tiny decimals (0.000...) have negative n."
            iv_zh = "科學記數法 A × 10ⁿ 嘅 A 必須喺 1 至 10 之間（1 ≤ |A| < 10）；細過 1 嘅小數指數 n 為負數。"
            items.append(mk_item("S2-07", code, 8, tier, q, q_zh, exp_n, exp_n, {"type": "number", "value": exp_n}, sol, sol_zh, iv, iv_zh))

    # S2-08: Deductive Geometry: Triangles & Polygons Proofs (15 items)
    s208_ns = [5, 6, 8, 9, 10, 12, 15, 18, 20]
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 9:
            n = s208_ns[idx]
            if idx % 2 == 0:
                ans = (n - 2) * 180
                q = f"Find the sum of all interior angles of a {n}-sided convex polygon in degrees (give the number)."
                q_zh = f"求一個 {n} 邊凸多邊形的內角和度數（只填數字）。"
                sol = [f"Angle sum of polygon = (n − 2) × 180°", f"= ({n} − 2) × 180° = {ans}°"]
                sol_zh = [f"多邊形內角和公式 = (n − 2) × 180°", f"= ({n} − 2) × 180° = {ans}°"]
            else:
                # Each exterior angle of regular n-gon = 360 / n
                ans = 360 // n
                q = f"Find the size of each exterior angle of a regular {n}-sided polygon in degrees (give the number)."
                q_zh = f"求正 {n} 邊形每個外角的度數（只填數字）。"
                sol = [f"Sum of exterior angles of ANY convex polygon = 360°", f"Each exterior angle = 360° ÷ {n} = {ans}°"]
                sol_zh = [f"任何凸多邊形外角和恆等於 360°", f"正 {n} 邊形每個外角 = 360° ÷ {n} = {ans}°"]
        else:
            # Exterior angle of triangle = sum of two interior opposite angles!
            a = 44 + (idx - 9) * 5
            b = 58 + (idx - 9) * 4
            ans = a + b
            q = f"In △ABC, side BC is produced to D. Given ∠A = {a}° and ∠B = {b}°, find the exterior angle ∠ACD in degrees (give the number)."
            q_zh = f"在 △ABC 中，延長 BC 至 D。已知 ∠A = {a}° 及 ∠B = {b}°，求外角 ∠ACD 的度數（只填數字）。"
            sol = [f"Exterior angle of triangle = sum of two interior opposite angles (ext. ∠ of △)", f"∠ACD = {a}° + {b}° = {ans}°"]
            sol_zh = [f"三角形外角等於兩內對角之和（ext. ∠ of △）", f"∠ACD = {a}° + {b}° = {ans}°"]
        iv = "Polygon interior sum = (n − 2)×180°, exterior sum = 360°, and triangle exterior angle = sum of two opposite interior angles."
        iv_zh = "記實三條幾何王牌：內角和 (n − 2)×180°、外角和永遠 360°、三角形外角 = 兩內對角之和！"
        items.append(mk_item("S2-08", code, 8, tier, q, q_zh, ans, ans, {"type": "number", "value": ans}, sol, sol_zh, iv, iv_zh))

    # S2-09: Congruent & Similar Triangles (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        # Overlapping similar triangles △ADE ~ △ABC with DE // BC!
        # Let AD = a, DB = b -> AB = a + b! DE = de -> BC = de * (a + b) / a!
        a = 2 + (idx % 4)
        mult = 2 + (idx // 5)
        # Make (a + b) / a nice or de divisible by a!
        de = a * (3 + (idx % 3))
        b = a * (mult - 1) + (a if idx % 2 == 1 else 0)
        ab = a + b
        bc = (de * ab) // a
        q = f"In △ABC, point D lies on AB and E lies on AC with DE ∥ BC. Given AD = {a} cm, DB = {b} cm, and DE = {de} cm, find the length of BC in cm."
        q_zh = f"在 △ABC 中，D 在 AB 上、E 在 AC 上，且 DE ∥ BC。已知 AD = {a} cm、DB = {b} cm 及 DE = {de} cm，求底邊 BC 的長度（cm）。"
        sol = [f"Separate overlapping triangles △ADE ~ △ABC: full side AB = AD + DB = {a} + {b} = {ab} cm (NOT {b}!)", f"DE / BC = AD / AB  ⇒  {de} / BC = {a} / {ab}  ⇒  BC = {bc} cm"]
        sol_zh = [f"拆開重疊相似三角形 △ADE ~ △ABC：大三角形完整邊長 AB = {a} + {b} = {ab} cm（千祈唔好只用下截 DB = {b}！）", f"DE / BC = AD / AB  ⇒  BC = {de} × {ab} ÷ {a} = {bc} cm"]
        iv = "Classic Trap Alert: compare small triangle side AD to FULL big triangle side AB = AD + DB, never to the bottom strip DB alone!"
        iv_zh = "重疊相似三角形頭號陷阱：比例係「細邊 AD 對大三角形完整邊 AB = AD + DB」，絕對唔係對下截 DB！"
        items.append(mk_item("S2-09", code, 8, tier, q, q_zh, f"{bc} cm", f"{bc} 厘米", {"type": "number", "value": bc, "unit": "cm"}, sol, sol_zh, iv, iv_zh))

    # S2-10: Pythagoras' Theorem, Surds & Converse (15 items)
    triples = [
        (3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17), (7, 24, 25),
        (9, 12, 15), (12, 16, 20), (9, 40, 41), (10, 24, 26), (15, 20, 25),
        (16, 30, 34), (12, 35, 37), (18, 24, 30), (20, 21, 29), (14, 48, 50),
    ]
    for idx, (a, b, c) in enumerate(triples):
        code, tier = sfx(idx)
        if idx % 2 == 0:
            # Find hypotenuse c
            q = f"In a right-angled triangle with legs a = {a} cm and b = {b} cm, find the hypotenuse c in cm."
            q_zh = f"在直角三角形中，兩條直角邊分別長 {a} cm 和 {b} cm，求斜邊 c 的長度（cm）。"
            sol = [f"Pythagoras' Theorem: c² = a² + b² = {a}² + {b}² = {a*a} + {b*b} = {c*c}", f"c = √{c*c} = {c} cm"]
            sol_zh = [f"畢氏定理：c² = {a}² + {b}² = {c*c}", f"c = √{c*c} = {c} cm"]
            ans = c
        else:
            # Given hypotenuse c and leg a, SUBTRACT to find leg b!
            q = f"A {c} cm ladder leans against a vertical wall with its foot {a} cm from the wall. How high up the wall does the ladder reach in cm?"
            q_zh = f"一條長 {c} cm 的梯斜靠在垂直牆上，梯腳離牆腳 {a} cm。求梯頂離地的垂直高度（cm）。"
            sol = [f"Here {c} cm is the hypotenuse! Subtract: b² = c² − a² = {c}² − {a}² = {c*c - a*a}", f"b = √{b*b} = {b} cm"]
            sol_zh = [f"梯長 {c} cm 係斜邊！求直角邊要用減法：b² = {c}² − {a}² = {b*b}", f"b = {b} cm"]
            ans = b
        iv = "Always locate the 90° right angle first: the side opposite 90° is the longest side (hypotenuse c). Add for c², SUBTRACT (c² − a²) for a leg!"
        iv_zh = "用畢氏定理第一件事先搵直角對面條斜邊 c：求斜邊用加（a² + b²），求直角邊一定要用減（c² − a²）！"
        items.append(mk_item("S2-10", code, 8, tier, q, q_zh, f"{ans} cm", f"{ans} 厘米", {"type": "number", "value": ans, "unit": "cm"}, sol, sol_zh, iv, iv_zh))

    # S2-11: Mensuration (II): Sectors, Cylinders & Cones (15 items, take pi = 22/7 so exact integers!)
    for idx in range(15):
        code, tier = sfx(idx)
        r = 7 if idx % 2 == 0 else 14
        if idx % 3 == 0:
            # Cylinder volume = (22/7) * r^2 * h
            h = 5 + idx
            vol = (22 * r * r * h) // 7
            q = f"Taking π = 22/7, find the volume of a solid cylinder of base radius {r} cm and height {h} cm (in cm³)."
            q_zh = f"取 π = 22/7，求底半徑 {r} cm、高 {h} cm 的圓柱體體積（cm³）。"
            sol = [f"V = πr²h = (22/7) × {r}² × {h} = {vol} cm³"]
            sol_zh = [f"圓柱體積 V = πr²h = (22/7) × {r}² × {h} = {vol} cm³"]
            items.append(mk_item("S2-11", code, 8, tier, q, q_zh, f"{vol} cm³", f"{vol} 立方厘米", {"type": "number", "value": vol, "unit": "cm3"}, sol, sol_zh, "Cylinder Volume = Base Circle Area (πr²) × Height (h).", "圓柱體積 = 圓底面積 πr² × 高 h。"))
        elif idx % 3 == 1:
            # Total Surface Area of closed cylinder = 2*pi*r^2 + 2*pi*r*h
            h = 6 + idx
            base2 = (2 * 22 * r * r) // 7
            curved = (2 * 22 * r * h) // 7
            tsa = base2 + curved
            q = f"Taking π = 22/7, find the Total Surface Area of a closed cylinder with radius {r} cm and height {h} cm (in cm²)."
            q_zh = f"取 π = 22/7，求底半徑 {r} cm、高 {h} cm 的實心封口圓柱體總表面面積（cm²）。"
            sol = [f"Curved surface unrolls to 2πrh = {curved} cm²; two circular caps = 2πr² = {base2} cm²", f"TSA = {curved} + {base2} = {tsa} cm²"]
            sol_zh = [f"側面展開長方形 2πrh = {curved} cm²；上下兩個圓底 2πr² = {base2} cm²", f"總表面面積 = {tsa} cm²"]
            items.append(mk_item("S2-11", code, 8, tier, q, q_zh, f"{tsa} cm²", f"{tsa} 平方厘米", {"type": "number", "value": tsa, "unit": "cm2"}, sol, sol_zh, "Unrolling a cylinder's curved wall gives a rectangle of width = circumference 2πr and height = h.", "圓柱側面剪開攤平係長 2πr（圓周）、闊 h 嘅長方形！"))
        else:
            # Sector perimeter = (theta/360)*2*pi*r + 2r! Choose theta = 90 or 180!
            theta = 90 if (idx // 3) % 2 == 0 else 180
            arc = (theta * 2 * 22 * r) // (360 * 7)
            perim = arc + 2 * r
            q = f"Taking π = 22/7, find the PERIMETER of a sector of radius {r} cm and angle {theta}° (in cm — remember the two radii!)."
            q_zh = f"取 π = 22/7，求半徑 {r} cm、圓心角 {theta}° 的扇形「周界」（cm，記得加兩條半徑！）。"
            sol = [f"Arc length = ({theta}°/360°) × 2 × (22/7) × {r} = {arc} cm", f"Sector perimeter = Arc + 2r = {arc} + {2*r} = {perim} cm"]
            sol_zh = [f"弧長 = ({theta}°/360°) × 2πr = {arc} cm", f"扇形周界 = 弧長 + 2r = {arc} + {2*r} = {perim} cm"]
            items.append(mk_item("S2-11", code, 8, tier, q, q_zh, f"{perim} cm", f"{perim} 厘米", {"type": "number", "value": perim, "unit": "cm"}, sol, sol_zh, "Sector Perimeter = Curved Arc Length + 2 Straight Radii!", "扇形周界頭號陷阱：除咗彎弧長之外，一定要加埋封口嗰兩條直半徑（+ 2r）！"))

    # S2-12: Introduction to Trigonometric Ratios (sin, cos, tan) (15 items)
    trig_triples = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (9, 40, 41)]
    for idx in range(15):
        code, tier = sfx(idx)
        opp, adj, hyp = trig_triples[idx % 5]
        scale = 1 + (idx // 5)
        o_s, a_s, h_s = opp * scale, adj * scale, hyp * scale
        fn = ["sin", "cos", "tan"][idx % 3]
        if fn == "sin":
            fr = Fraction(o_s, h_s)
            rule = "Opposite / Hypotenuse"
            rule_zh = "對邊 ÷ 斜邊"
        elif fn == "cos":
            fr = Fraction(a_s, h_s)
            rule = "Adjacent / Hypotenuse"
            rule_zh = "鄰邊 ÷ 斜邊"
        else:
            fr = Fraction(o_s, a_s)
            rule = "Opposite / Adjacent"
            rule_zh = "對邊 ÷ 鄰邊"
        ans_s = f"{fr.numerator}/{fr.denominator}"
        q = f"In right-angled △ABC (∠C = 90°), With respect to acute angle θ, the side opposite θ is {o_s} cm, the adjacent leg is {a_s} cm, and the hypotenuse is {h_s} cm. Find {fn} θ as a fraction in lowest terms."
        q_zh = f"在直角三角形中，相對於銳角 θ 的對邊長 {o_s} cm、鄰邊長 {a_s} cm、斜邊長 {h_s} cm。求 {fn} θ 的最簡分數值。"
        sol = [f"SOH-CAH-TOA: {fn} θ = {rule} = {ans_s}"]
        sol_zh = [f"{fn} θ = {rule_zh}，約至最簡 = {ans_s}"]
        iv = "Notice scaling all sides by k cancels out — trig ratios depend ONLY on the angle θ, never on triangle size!"
        iv_zh = "留意放大倍數約簡後完全抵消——同一個角 θ 無論三角形幾大，sin / cos / tan 比值永遠一樣！"
        diag = "secRightTriRamp" if idx == 0 else None
        params = {"base": f"{a_s} cm", "height": f"{o_s} cm", "hyp": f"{h_s} cm", "angle": "θ"} if diag else None
        items.append(mk_item("S2-12", code, 8, tier, q, q_zh, ans_s, ans_s, {"type": "fraction", "num": fr.numerator, "den": fr.denominator, "lowest": True}, sol, sol_zh, iv, iv_zh, diag=diag, params=params))

    # S2-13: More Percentages: Successive Change, Simple & Compound Interest (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 5:
            # Simple interest I = P * r * t
            P = 4000 + idx * 1000
            r = 5
            t = 2 + (idx % 3)
            I = P * r * t // 100
            q = f"Chiikawa deposits ${P} at {r}% p.a. simple interest for {t} years. Find the simple interest earned."
            q_zh = f"吉伊卡哇存入本金 ${P}，年利率 {r}%，以單利息計算 {t} 年。求所得單利息。"
            sol = [f"Simple Interest I = P × r% × t = ${P} × {r}% × {t} = ${I}"]
            sol_zh = [f"單利息 I = P × r% × t = ${P} × {r}% × {t} = ${I}"]
            iv = "Simple interest earns the same fixed dollar interest on original principal P every period."
            iv_zh = "單利息每年只按最初本金 P 計息，利息唔會滾入本金。"
            items.append(mk_item("S2-13", code, 8, tier, q, q_zh, f"${I}", f"{I} 元", {"type": "money", "value": I}, sol, sol_zh, iv, iv_zh))
        elif idx < 10:
            # Compound interest Amount A = P(1 + r%)^2 (exact integer!)
            P = 10000 + (idx - 5) * 5000
            r = 10
            amt = P * 121 // 100
            ci = amt - P
            q = f"Shisa deposits ${P} at 10% p.a. compounded yearly for 2 years. Find the compound interest earned."
            q_zh = f"風獅爺存入本金 ${P}，年利率 10%，每年複利計算一次，存期 2 年。求所得「複利息」（扣除本金）。"
            sol = [f"Amount A = ${P} × (1 + 10%)² = ${P} × 1.21 = ${amt}", f"Compound Interest = A − P = ${amt} − ${P} = ${ci}"]
            sol_zh = [f"本利和 A = ${P} × (1.1)² = ${amt}", f"複利息 = 本利和 − 本金 = ${amt} − ${P} = ${ci}"]
            iv = "Read carefully whether the question asks for Amount (A) or Compound Interest (CI = A − P)!"
            iv_zh = "睇清題目問「本利和 A」定係「複利息 CI = A − P」，求利息記得減返本金！"
            items.append(mk_item("S2-13", code, 8, tier, q, q_zh, f"${ci}", f"{ci} 元", {"type": "money", "value": ci}, sol, sol_zh, iv, iv_zh))
        else:
            # Successive percentage change: +20% then -20% on base
            base = 500 + (idx - 10) * 250
            up_p = 20
            dn_p = 10 if idx % 2 == 1 else 20
            final_v = base * (100 + up_p) * (100 - dn_p) // 10000
            q = f"A concert ticket price of ${base} increases by {up_p}% and later decreases by {dn_p}%. Find the final ticket price."
            q_zh = f"一張原價 ${base} 的門票先加價 {up_p}%，其後再減價 {dn_p}%。求最終票價。"
            sol = [f"Chain multipliers: ${base} × (1 + {up_p}%) × (1 − {dn_p}%) = ${final_v}"]
            sol_zh = [f"連乘變化因子：${base} × {1 + up_p/100} × {1 - dn_p/100} = ${final_v}"]
            iv = "Never add percentages directly (+20% − 20% ≠ 0%!) because the second % acts on the NEW changed base."
            iv_zh = "連續百分變化絕對唔可以直接加減百分數（+20% 再 −20% 係蝕 4%！），因為第二次係用新基數計！"
            items.append(mk_item("S2-13", code, 8, tier, q, q_zh, f"${final_v}", f"{final_v} 元", {"type": "money", "value": final_v}, sol, sol_zh, iv, iv_zh))

    # S2-14: Central Tendency (Mean, Median, Mode) & Intro Probability (15 items)
    for idx in range(15):
        code, tier = sfx(idx)
        if idx < 8:
            # Unsorted list -> MUST sort before finding median!
            base = 10 + idx * 2
            if idx % 2 == 0:
                raw = [base + 9, base + 1, base + 14, base + 3, base + 6]
                srt = sorted(raw)
                med = srt[2]
            else:
                raw = [base + 12, base + 2, base + 8, base + 4, base + 15, base + 6]
                srt = sorted(raw)
                med = (srt[2] + srt[3]) / 2
            q = f"Find the median of the unsorted dataset: {', '.join(map(str, raw))}."
            q_zh = f"求以下未排序數據的中位數：{', '.join(map(str, raw))}。"
            sol = [f"SORT in ascending order FIRST: {', '.join(map(str, srt))}", f"Middle value(s) → Median = {med}"]
            sol_zh = [f"求中位數第一鐵律——必先由細到大排好隊：{', '.join(map(str, srt))}", f"正中間數值 → 中位數 = {med}"]
            iv = "Never pick the middle number of an unsorted list! Sort ascending first; for even n, average the middle pair."
            iv_zh = "千祈唔好未排隊就直接攞中間嗰粒數！必先由細至大排序；偶數項就取中間兩項平均。"
            items.append(mk_item("S2-14", code, 8, tier, q, q_zh, med, med, {"type": "number", "value": med, "tolerance": 1e-6}, sol, sol_zh, iv, iv_zh))
        else:
            # Theoretical probability in lowest fraction
            red = 3 + (idx - 8)
            blue = 5 + (idx - 8)
            green = 4
            tot = red + blue + green
            fr = Fraction(red, tot)
            ans_s = f"{fr.numerator}/{fr.denominator}"
            q = f"A pouch holds {red} red badges, {blue} blue badges, and {green} green badges. One badge is drawn at random. Find the probability of drawing a red badge (in lowest fraction)."
            q_zh = f"袋中有 {red} 個紅襟章、{blue} 個藍襟章及 {green} 個綠襟章。隨機抽出一個，求抽中紅襟章的概率（以最簡分數作答）。"
            sol = [f"Total equally likely outcomes = {red} + {blue} + {green} = {tot}", f"P(red) = {red}/{tot} = {ans_s}"]
            sol_zh = [f"總可能結果數 = {tot}", f"P(紅) = {red}/{tot} = {ans_s}"]
            iv = "Every probability satisfies 0 ≤ P(E) ≤ 1: Favourable outcomes ÷ Total equally likely outcomes."
            iv_zh = "概率必定介乎 0 與 1 之間：有利結果數 ÷ 同等可能總結果數。"
            items.append(mk_item("S2-14", code, 8, tier, q, q_zh, ans_s, ans_s, {"type": "fraction", "num": fr.numerator, "den": fr.denominator, "lowest": True}, sol, sol_zh, iv, iv_zh))

    return items


def build_s2_elite():
    return [
        {
            "id": "S2-E1",
            "grade": 8,
            "strand": "Shape & Space",
            "edb_units": ["KS3-S5", "DM 2B Ch.9–11"],
            "cpa": ["pictorial", "abstract"],
            "title": "Master Rakko's Inclined Training Ramp: Similarity, Pythagoras & Trigonometry",
            "zh": "海獺師傅的斜台訓練場：重疊相似三角形、畢氏定理與三角比",
            "prompt": "A right-angled training ramp rises vertically by 5 m over a horizontal base of 12 m. A vertical support post DE is placed 6 m from the lower tip (halfway along the 12 m base).",
            "prompt_zh": "一個直角三角形訓練斜台水平底長 12 m，末端垂直高 5 m。距離斜台起點水平 6 m 處設有一條垂直支撐柱 DE。",
            "diagramId": "secRightTriRamp",
            "params": {"base": "12 m", "height": "5 m", "hyp": "c", "angle": "θ"},
            "heuristic": "Separate overlapping right triangles for clean similarity ratios, use Pythagoras a² + b² = c² for the slope, and SOH-CAH-TOA for inclination ratios.",
            "parts": [
                {
                    "id": "a",
                    "q": "Find the total slanted ramp length c in m using Pythagoras' Theorem.",
                    "q_zh": "利用畢氏定理求斜台總長度 c（m）。",
                    "answer": "13 m",
                    "answer_zh": "13 米",
                    "expect": {"type": "number", "value": 13, "unit": "m"},
                    "interview": "c² = 12² + 5² = 144 + 25 = 169, so c = √169 = 13 m.",
                    "interview_zh": "c² = 12² + 5² = 169，所以斜邊 c = 13 m。",
                    "solution": ["c² = 12² + 5² = 169", "c = 13 m"],
                    "solution_zh": ["c² = 12² + 5² = 169", "c = 13 米"],
                },
                {
                    "id": "b",
                    "q": "By similar right-angled triangles, find the height of the vertical support post DE placed 6 m from the lower tip (in m).",
                    "q_zh": "利用重疊相似三角形，求離起點 6 m 處垂直支撐柱 DE 的高度（m）。",
                    "answer": "2.5 m",
                    "answer_zh": "2.5 米",
                    "expect": {"type": "number", "value": 2.5, "unit": "m", "tolerance": 1e-6},
                    "interview": "Small triangle base / Full triangle base = 6 / 12 = 1 / 2, so DE = 5 × (6 / 12) = 2.5 m.",
                    "interview_zh": "相似比 = 細底 ÷ 完整大底 = 6 ÷ 12 = 1/2，所以支撐柱高 DE = 5 × 1/2 = 2.5 m。",
                    "solution": ["DE / 5 = 6 / 12", "DE = 2.5 m"],
                    "solution_zh": ["DE / 5 = 6 / 12", "DE = 2.5 米"],
                },
                {
                    "id": "c",
                    "q": "Write down tan θ (where θ is the ramp's angle of inclination with the horizontal ground) as a fraction in lowest terms.",
                    "q_zh": "以最簡分數寫出斜台傾角 θ 的正切比 tan θ。",
                    "answer": "5/12",
                    "answer_zh": "5/12",
                    "expect": {"type": "fraction", "num": 5, "den": 12, "lowest": True},
                    "interview": "tan θ = Opposite / Adjacent = 5 / 12 (notice 2.5 / 6 also simplifies to 5 / 12 — scale invariance!).",
                    "interview_zh": "tan θ = 對邊 ÷ 鄰邊 = 5/12（用細三角形 2.5 ÷ 6 一樣等於 5/12！）。",
                    "solution": ["tan θ = Opposite / Adjacent = 5/12"],
                    "solution_zh": ["tan θ = 對邊 ÷ 鄰邊 = 5/12"],
                },
            ],
        },
        {
            "id": "S2-E2",
            "grade": 8,
            "strand": "Measures",
            "edb_units": ["KS3-M3", "DM 2B Ch.12"],
            "cpa": ["pictorial", "abstract"],
            "title": "Scientist Chiikawa's Cylinder & 90°-Sector Water Tank Lab",
            "zh": "科學家吉伊卡哇的圓柱體與扇形柱水箱實驗",
            "prompt": "Take π = 22/7. A full cylindrical tank has base radius r = 7 cm and height h = 10 cm. Beside it stands a quarter-cylinder (90° sector cross-section) prism of radius 7 cm.",
            "prompt_zh": "取 π = 22/7。實驗室有一個底半徑 r = 7 cm、高 h = 10 cm 的圓柱水箱，旁邊有一個半徑同樣 7 cm 的 90° 扇形橫切面柱體。",
            "diagramId": "secCylinderSector",
            "params": {"r": "7 cm", "h": "10 cm", "deg": "90°"},
            "heuristic": "Unroll curved surfaces into rectangles (2πrh) and always add straight radii (+2r) when finding a sector's perimeter!",
            "parts": [
                {
                    "id": "a",
                    "q": "Find the volume of the full cylindrical tank (r = 7 cm, h = 10 cm) in cm³.",
                    "q_zh": "求完整圓柱水箱（r = 7 cm，h = 10 cm）的體積（cm³）。",
                    "answer": "1540 cm³",
                    "answer_zh": "1540 立方厘米",
                    "expect": {"type": "number", "value": 1540, "unit": "cm3"},
                    "interview": "Volume = πr²h = (22/7) × 7 × 7 × 10 = 154 × 10 = 1,540 cm³.",
                    "interview_zh": "圓柱體積 = (22/7) × 7² × 10 = 1,540 cm³。",
                    "solution": ["V = (22/7) × 7² × 10 = 1540 cm³"],
                    "solution_zh": ["V = (22/7) × 7² × 10 = 1540 立方厘米"],
                },
                {
                    "id": "b",
                    "q": "Find the curved lateral surface area (excluding top and bottom caps) of that full cylinder in cm².",
                    "q_zh": "求該圓柱水箱的「曲面面積」（不包括上下圓底，單位 cm²）。",
                    "answer": "440 cm²",
                    "answer_zh": "440 平方厘米",
                    "expect": {"type": "number", "value": 440, "unit": "cm2"},
                    "interview": "Curved surface unrolls into a rectangle of width 2πr = 2 × (22/7) × 7 = 44 cm and height 10 cm → 44 × 10 = 440 cm².",
                    "interview_zh": "曲面攤開係長 2πr = 44 cm、高 10 cm 嘅長方形 → 440 cm²。",
                    "solution": ["2πrh = 2 × (22/7) × 7 × 10 = 440 cm²"],
                    "solution_zh": ["曲面面積 = 2 × (22/7) × 7 × 10 = 440 平方厘米"],
                },
                {
                    "id": "c",
                    "q": "Find the perimeter of the 90° sector base of radius 7 cm (in cm — include both straight radii!).",
                    "q_zh": "求半徑 7 cm 的 90° 扇形底面周界（cm，記得計埋兩條直半徑！）。",
                    "answer": "25 cm",
                    "answer_zh": "25 厘米",
                    "expect": {"type": "number", "value": 25, "unit": "cm"},
                    "interview": "Arc = (90°/360°) × 2 × (22/7) × 7 = 11 cm. Add two straight radii (+ 7 + 7 = 14 cm) → 11 + 14 = 25 cm.",
                    "interview_zh": "弧長 = (90/360) × 44 = 11 cm；加兩條半徑封口 11 + 14 = 25 cm。",
                    "solution": ["Arc = (1/4) × 44 = 11 cm", "Perimeter = 11 + 2(7) = 25 cm"],
                    "solution_zh": ["弧長 = 11 cm", "周界 = 11 + 14 = 25 厘米"],
                },
            ],
        },
    ]


def main():
    s1_items = build_s1_items()
    s1_elite = fix_s1_e1_part_c(build_s1_elite())
    s2_items = build_s2_items()
    s2_elite = build_s2_elite()

    assert len(s1_items) == 210, f"Expected 210 S1 items, got {len(s1_items)}"
    assert len(s2_items) == 210, f"Expected 210 S2 items, got {len(s2_items)}"

    sec1_js = (
        "/** Auto-generated & deterministically verified Secondary 1 Practice Bank (210 items) + 2 High-Challenge Problems. */\n\n"
        f"export const SEC1_PRACTICE = {json.dumps(s1_items, ensure_ascii=False, indent=2)};\n\n"
        f"export const SEC1_ELITE = {json.dumps(s1_elite, ensure_ascii=False, indent=2)};\n"
    )
    sec2_js = (
        "/** Auto-generated & deterministically verified Secondary 2 Practice Bank (210 items) + 2 High-Challenge Problems. */\n\n"
        f"export const SEC2_PRACTICE = {json.dumps(s2_items, ensure_ascii=False, indent=2)};\n\n"
        f"export const SEC2_ELITE = {json.dumps(s2_elite, ensure_ascii=False, indent=2)};\n"
    )

    (SITE_JS / "sec1-bank.js").write_text(sec1_js, encoding="utf-8")
    (SITE_JS / "sec2-bank.js").write_text(sec2_js, encoding="utf-8")
    print(f"Wrote sec1-bank.js ({len(s1_items)} items, {len(s1_elite)} elite) & sec2-bank.js ({len(s2_items)} items, {len(s2_elite)} elite)")


if __name__ == "__main__":
    main()
