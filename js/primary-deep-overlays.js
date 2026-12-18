/**
 * 5-Layer Marshall Cavendish & HK EDB Deep Concept Enrichment Overlays (P.1–P.6 · All 77 Units).
 * Layer 1: In Focus (Chiikawa / classroom real-life anchor dilemma before any formula)
 * Layer 2: Progressive GIF ID hook (18 Primary core transformation GIFs)
 * Layer 3: CPA & Singapore Bar-Model Bridge + Interactive Bar-Model Studio preset
 * Layer 4: Colour-linked step-by-step Worked Examples
 * Layer 5: Trap Radar (Wrong vs Right + visual explanation of why the slip fails)
 */

export const PRIMARY_DEEP_OVERLAYS = {
  "P1-01": {
    mc_ref: "MC 1A",
    gifId: null,
    mascot: {
      sprite: "hachi_pea_pod.png",
      costumeEn: "Pea-Pod Counter Hachiware",
      costumeZh: "豆莢點算師八字貓",
      actionEn: "Fills one 10-slot pod first so teen numbers pop out at a glance!"
    },
    deep: {
      inFocusEn: "Hachiware packs star candies into a 10-slot tray: one full tray of 10, 4 loose candies beside it, and 1 cracked candy crossed out on the mat. How many good candies are there altogether?",
      inFocusZh: "八字貓將星星糖放落十格盒：裝滿一盒 10 粒、旁邊仲有 4 粒散裝，另外墊上面有 1 粒爛咗劃走咗。好嘅星星糖一共有幾多粒？",
      bridgeEn: "Concrete candies move into a Pictorial Ten-Frame: 1 full frame is locked as 10, so you never recount from 1. Then Number Bond 10 and 4 joins into Abstract 14 (skipping crossed-out items).",
      bridgeZh: "實物糖果放進圖像「十格陣」（Ten-Frame）：滿一格陣即鎖定係 10，唔使由 1 重新數起；再用新加坡「分合圖」（Number Bond）將 10 同 4 合埋寫成抽象數字 14（劃走咗嘅唔計）。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Teen Number Ten-Frame Part-Whole (10 and 4 make 14)",
        total: 14,
        diff: 0,
        bars: [
          { label: "Full Ten-Frame (10)", units: 10, extra: 0, color: "#1d4ed8" },
          { label: "Loose Candies (4)", units: 4, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Lock full Ten-Frame", labelZh: "鎖定滿十格陣", expr: "1 full frame = 10", color: "#1d4ed8" },
        { labelEn: "Count uncrossed extras", labelZh: "數未劃走嘅散粒", expr: "4 more good candies (skip 1 crossed-out)", color: "#0f766e" },
        { labelEn: "Join Number Bond", labelZh: "分合圖合埋", expr: "10 and 4 make 14 (14 > 12)", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Counting every picture drawn: 10 + 4 + 1 = 15.",
        wrongZh: "見圖就照數晒：10 + 4 + 1 = 15。",
        rightEn: "Skip crossed-out items: 10 + 4 = 14.",
        rightZh: "跳過劃走咗嘅物件：10 + 4 = 14。",
        whyEn: "A slash or cross over an object means it is removed or excluded from the set.",
        whyZh: "圖上面打咗交叉代表已經拎走或者唔計入呢組，點算前一定要先睇清楚有冇劃走記號。"
      }
    }
  },

  "P1-02": {
    mc_ref: "MC 1A",
    gifId: "GIF-P1-Make10",
    mascot: {
      sprite: "math_usagi_wizard.png",
      costumeEn: "Number-Bond Wizard Usagi",
      costumeZh: "湊十魔法師烏薩奇",
      actionEn: "Splits the second number with a wand to fill 10 in a flash!"
    },
    deep: {
      inFocusEn: "Usagi has 9 blue badges in a 10-slot case and wins 6 red badges at a game stall. Instead of counting fingers one by one, how can Usagi snap them into 10 plus extras?",
      inFocusZh: "烏薩奇個十格盒入面已經有 9 個藍襟章，玩攤位再贏多 6 個紅襟章。唔靠逐隻手指數，點樣一秒湊夠 10 再睇總數？",
      bridgeEn: "Marshall Cavendish Make-10 Bridge: 9 needs 1 more to fill the Ten-Frame. Use a Number Bond to split 6 into (1 and 5). Slide 1 into the frame to make 10, then 10 + 5 = 15!",
      bridgeZh: "新加坡 MC「湊十法」橋樑：9 爭 1 先滿十格陣。用分合圖（Number Bond）將 6 拆成（1 同 5），撥 1 過去湊成 10，即刻睇到 10 + 5 = 15！",
      barPreset: {
        mode: "partwhole",
        titleEn: "Make-10 Number Bond Split (9 + 6 = 10 + 5 = 15)",
        total: 15,
        diff: 0,
        bars: [
          { label: "9 + 1 Makes Full 10", units: 10, extra: 0, color: "#1d4ed8" },
          { label: "Remaining Part of 6", units: 5, extra: 0, color: "#dc2626" }
        ]
      },
      workedLines: [
        { labelEn: "Spot gap to 10", labelZh: "睇爭幾多滿十", expr: "9 needs 1 more to make 10", color: "#1d4ed8" },
        { labelEn: "Number-Bond split", labelZh: "分合圖拆數", expr: "Split 6 → 1 and 5", color: "#dc2626" },
        { labelEn: "Complete 10 & add", labelZh: "湊十再加尾數", expr: "(9 + 1) + 5 = 10 + 5 = 15", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Seeing 9 and 6 in a 'how many left' story and still adding 9 + 6 = 15.",
        wrongZh: "題目問「還剩幾多」，一望見數字就照加 9 + 6 = 15。",
        rightEn: "Check part-whole role: if 13 stickers, 5 used → 13 − 5 = 8 left.",
        rightZh: "先分清整體定部分：原有 13 張貼紙，用咗 5 張 → 13 − 5 = 剩下 8 張。",
        whyEn: "Addition joins two parts into a whole; subtraction removes a known part from the whole.",
        whyZh: "「合共」係將兩部分合埋用加；「用咗／剩下」係由整體拆走一部分，一定要用減。"
      }
    }
  },

  "P1-03": {
    mc_ref: "MC 1B",
    gifId: null,
    mascot: {
      sprite: "shisa_sparkle.png",
      costumeEn: "Ten-Bundle Keeper Shisa",
      costumeZh: "十枝紮管理員獅薩",
      actionEn: "Bundles every 10 straws with a rubber band so place value never scrambles!"
    },
    deep: {
      inFocusEn: "Shisa packs ramen chopsticks into bundles of 10. Tray A has 4 bundles and 6 single sticks; Tray B has 7 bundles and 0 single sticks. How do we write and compare both numbers?",
      inFocusZh: "獅薩將拉麵筷子每 10 枝紮成一束。A 盤有 4 束同 6 枝散裝；B 盤有 7 束同 0 枝散裝。呢兩個數點寫同點比較大細？",
      bridgeEn: "Concrete bundles of 10 become Pictorial Ten-Rods and Ones-Cubes, then map into the Abstract T|O place-value chart: 4 tens 6 ones = 46, while 7 tens 0 ones needs '0' as a placeholder = 70.",
      bridgeZh: "實物「十枝一束」化成圖像「十位棒」同「個位粒」，再對準抽象「十位｜個位」表：4 個十 6 個一寫成 46；7 個十 0 個一必須用 0 霸住個位寫成 70。",
      barPreset: {
        mode: "comparison",
        titleEn: "Comparing Tens & Ones (70 vs 46)",
        total: 116,
        diff: 24,
        bars: [
          { label: "Tray B (7 Tens, 0 Ones)", units: 7, extra: 0, color: "#1d4ed8" },
          { label: "Tray A (4 Tens, 6 Ones)", units: 4, extra: 6, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Write Tray A (T|O)", labelZh: "寫出 A 盤位值", expr: "4 tens + 6 ones = 46", color: "#0f766e" },
        { labelEn: "Hold empty ones with 0", labelZh: "個位空缺補 0", expr: "7 tens + 0 ones = 70 (not 7!)", color: "#1d4ed8" },
        { labelEn: "Compare tens first", labelZh: "先比較十位", expr: "7 tens > 4 tens ⇒ 70 > 46", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Dropping the zero in 7 tens 0 ones → writing 7; or flipping 6 tens 8 ones into 86.",
        wrongZh: "7 個十 0 個一漏寫個 0 變咗 7；或者將 6 個十 8 個一倒轉寫成 86。",
        rightEn: "Keep tens on the left, ones on the right: 70 and 68.",
        rightZh: "左邊永遠係十位、右邊係個位：寫成 70 同 68。",
        whyEn: "Without the placeholder 0 in the ones column, the digit 7 slides right and shrinks from 70 to 7.",
        whyZh: "如果個位唔寫 0 霸位，7 就會滑落個位，數值由 70 縮細十倍變咗 7。"
      }
    }
  },

  "P1-04": {
    mc_ref: "MC 1B",
    gifId: null,
    mascot: {
      sprite: "math_shisa_shopkeeper.png",
      costumeEn: "Sticker Shopkeeper Shisa",
      costumeZh: "貼紙店長獅薩",
      actionEn: "Trades 10 loose ones for 1 fresh ten-rod whenever the ones tray overflows!"
    },
    deep: {
      inFocusEn: "Chiikawa has 27 forest stickers and Hachiware brings 35 more. When they pour the single stickers together, 7 ones and 5 ones make 12 ones! Where does that new bundle of 10 go?",
      inFocusZh: "吉伊卡哇有 27 張森林貼紙，八字貓再帶多 35 張嚟。將散裝個位倒埋一齊，7 粒加 5 粒變成 12 粒！新湊夠嗰 10 粒應該點擺？",
      bridgeEn: "Concrete 12 ones regroup into 1 Ten-Rod + 2 Ones. In the Pictorial Part-Whole Bar & Place-Value columns, that +1 ten marches into the tens column: (2 + 3 + 1) tens = 6 tens → 62!",
      bridgeZh: "實物 12 粒個位滿十「換一束十」，喺位值表個位留 2、向十位進 1；十位變成 (2 + 3 + 1) = 6 個十，清楚得出 62！（一年級減法如 68 − 24 則每位夠減唔退位。）",
      barPreset: {
        mode: "partwhole",
        titleEn: "2-Digit Addition with Regrouping (27 + 35 = 62)",
        total: 62,
        diff: 0,
        bars: [
          { label: "Chiikawa (27)", units: 27, extra: 0, color: "#1d4ed8" },
          { label: "Hachiware (35)", units: 35, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Add ones & regroup", labelZh: "先加個位滿十進一", expr: "7 + 5 = 12 ones → write 2, carry 1 ten", color: "#dc2626" },
        { labelEn: "Add tens + carry", labelZh: "十位連進位相加", expr: "2 + 3 + 1 (carried) = 6 tens", color: "#1d4ed8" },
        { labelEn: "Combine T|O sum", labelZh: "合併十位與個位", expr: "27 + 35 = 62 (stays < 100)", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Forgetting the carried ten: 27 + 35 → writing 52 (or 512).",
        wrongZh: "唔記得加進上去嗰 1 個十：27 + 35 計成 52（或者直寫 512）。",
        rightEn: "Park the tiny '+1' above the tens column immediately: 2 + 3 + 1 = 6 → 62.",
        rightZh: "個位滿十即刻喺十位頂頭寫細細個「1」：2 + 3 + 1 = 6 → 62。",
        whyEn: "12 ones is 1 ten and 2 ones; throwing away the 1 loses an entire bundle of 10.",
        whyZh: "12 個一等於 1 個十加 2 個一，漏咗進位就憑空唔見咗整整 10 張貼紙。"
      }
    }
  },

  "P1-05": {
    mc_ref: "MC 1A",
    gifId: null,
    mascot: {
      sprite: "math_hachi_architect.png",
      costumeEn: "Block Builder Hachiware",
      costumeZh: "積木建築師八字貓",
      actionEn: "Tests every solid on a wooden ramp to see if it rolls, slides, or stacks!"
    },
    deep: {
      inFocusEn: "Hachiware wants to build a sturdy tower base using toy blocks: a dice (cube), a soup tin (cylinder), a party hat (cone), and a ball (sphere). Which blocks stack flat, and which roll away?",
      inFocusZh: "八字貓想用積木砌一座穩陣高塔：有骰仔（立方體）、罐頭（圓柱）、派對帽（圓錐）同波（球）。邊啲可以平穩疊高？邊啲一放斜台就會滾走？",
      bridgeEn: "Concrete ramp test → Pictorial face scan: flat faces let a solid slide and stack; curved surfaces let it roll. A cylinder has BOTH (curved wall rolls; 2 flat circular ends stack!).",
      bridgeZh: "實物斜台測試 → 圖像觀察表面：有「平面」就可以滑動同疊高；有「曲面」就可以滾動。圓柱兩樣都有（側面彎曲識滾，上下兩個平底可以疊）！",
      barPreset: {
        mode: "partwhole",
        titleEn: "Sorting 10 Classroom Solids by Flat vs Curved Surfaces",
        total: 10,
        diff: 0,
        bars: [
          { label: "Flat Faces Only (Cubes/Cuboids)", units: 4, extra: 0, color: "#1d4ed8" },
          { label: "Has Curved Surface (Can Roll)", units: 6, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Cube (flat faces only)", labelZh: "立方體（全平面）", expr: "Slides & stacks firmly; cannot roll", color: "#1d4ed8" },
        { labelEn: "Cylinder (flat + curved)", labelZh: "圓柱（兩平底＋曲面）", expr: "Rolls on side AND stacks on flat ends", color: "#0f766e" },
        { labelEn: "Cone vs Sphere", labelZh: "圓錐與球體", expr: "Cone has 1 flat base + 1 point; Sphere is curved all over", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Saying a cylinder cannot stack because it rolls, or calling a cone a cylinder.",
        wrongZh: "以為圓柱識滾就一定疊唔到，或者將有尖頂嘅圓錐叫錯做圓柱。",
        rightEn: "Stand a cylinder upright on its flat circular end — it stacks; a cone tapers to 1 sharp point.",
        rightZh: "圓柱企直用平底就可以疊高；圓錐只有一個底而且收窄去一個尖頂，頂部疊唔到嘢。",
        whyEn: "How a solid behaves depends on which surface touches the table: flat face stacks, curved wall rolls.",
        whyZh: "立體識滾定識疊，睇佢掂住枱面嗰一塊係平面定曲面。"
      }
    }
  },

  "P1-06": {
    mc_ref: "MC 1A",
    gifId: null,
    mascot: {
      sprite: "chii_beetle_suit.png",
      costumeEn: "Shape Scout Chiikawa",
      costumeZh: "圖形小偵探吉伊卡哇",
      actionEn: "Traces every boundary with a finger to feel straight sides and sharp corners!"
    },
    deep: {
      inFocusEn: "Chiikawa stamps blocks into ink to print flat footprints on paper: a 3-sided flag, a 4-equal-sided tile, a long envelope, and a round coin print. How do we tell each 2D figure apart?",
      inFocusZh: "吉伊卡哇用積木印出平面腳印：有三條邊嘅旗仔、四邊一樣長嘅方磚、長長嘅信封同圓碌碌嘅硬幣印。點樣一眼認出每種平面圖形？",
      bridgeEn: "Concrete 3D block faces leave Pictorial 2D footprints. Count straight sides and corners: Triangle = 3, Square = 4 equal sides, Rectangle = 4 sides (long & short pairs), Circle = 0 straight sides & 0 corners.",
      bridgeZh: "實物立體嘅面印出平面圖形，靠數「直邊」同「角」去分辨：三角形有 3 條直邊、正方形 4 條直邊一樣長、長方形有長短對邊、圓形係一條封閉曲線（0 條直邊、0 個角）。",
      barPreset: {
        mode: "comparison",
        titleEn: "Straight Sides Count: Square (4) vs Triangle (3)",
        total: 7,
        diff: 1,
        bars: [
          { label: "Square / Rectangle Sides", units: 4, extra: 0, color: "#1d4ed8" },
          { label: "Triangle Sides", units: 3, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Count Triangle", labelZh: "數三角形", expr: "3 straight sides, 3 corners", color: "#0f766e" },
        { labelEn: "Square vs Rectangle", labelZh: "分正方形與長方形", expr: "Both 4 corners; Square has all 4 sides equal", color: "#1d4ed8" },
        { labelEn: "Check Circle", labelZh: "檢查圓形", expr: "1 curved boundary → 0 straight sides, 0 corners", color: "#dc2626" }
      ],
      trapRadar: {
        wrongEn: "Saying a tilted square is 'not a square', or saying a circle has 1 straight side.",
        wrongZh: "見到打斜擺嘅正方形就話唔係正方形，或者話圓形有 1 條直邊。",
        rightEn: "Turn your head or paper: 4 equal straight sides with square corners is still a square; a circle has 0 straight sides.",
        rightZh: "側一側頭睇：4 條直邊一樣長配四個方角依然係正方形；圓形全條都係曲線，直邊數目係 0。",
        whyEn: "Rotating a shape never changes its side lengths or corners.",
        whyZh: "圖形轉咗方向唔會改變佢嘅邊長同角，唔好俾擺位呃到。"
      }
    }
  },

  "P1-07": {
    mc_ref: "MC 1A",
    gifId: null,
    mascot: {
      sprite: "math_usagi_sprinter.png",
      costumeEn: "Line-Up Captain Usagi",
      costumeZh: "排隊隊長烏薩奇",
      actionEn: "Checks which end the arrow starts from before calling left, right, or between!"
    },
    deep: {
      inFocusEn: "On the classroom stage bench, from OUR left to right sit Ken, May, Leo, and Zoe. Who sits between Ken and Leo, and who is 2nd from the right?",
      inFocusZh: "課室台上面張長凳，由「我哋嘅左至右」坐住 Ken、May、Leo 同 Zoe。邊個坐喺 Ken 同 Leo 中間？由右邊數起第 2 個又係邊個？",
      bridgeEn: "Concrete classroom row → Pictorial labelled bench with L/R anchor arrows → Abstract positional words ('left', 'right', 'between', 'in front of', 'behind') locked to the stated viewpoint.",
      bridgeZh: "實物排隊 → 圖像畫出「左 ← → 右」箭嘴標記 → 抽象方位詞（左、右、中間、前、後），最緊要先鎖定題目講緊由邊一邊開始數。",
      barPreset: {
        mode: "partwhole",
        titleEn: "4 Seats in a Row (Left-to-Right Bench)",
        total: 4,
        diff: 0,
        bars: [
          { label: "Left Pair (Ken, May)", units: 2, extra: 0, color: "#1d4ed8" },
          { label: "Right Pair (Leo, Zoe)", units: 2, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Mark Left & Right ends", labelZh: "標出左右兩端", expr: "[Left] Ken — May — Leo — Zoe [Right]", color: "#1d4ed8" },
        { labelEn: "Find 'between'", labelZh: "搵出「中間」", expr: "May has Ken on one side and Leo on the other", color: "#0f766e" },
        { labelEn: "Count from named end", labelZh: "由指定一端數起", expr: "From Right: 1st Zoe → 2nd is Leo", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Counting from the left (May) when the question asks '2nd from the right' (Leo).",
        wrongZh: "題目問「由右邊數起第 2 個」（Leo），慣手勢由左邊數咗 May。",
        rightEn: "Circle the starting end word ('from the right') and draw an arrow before counting 1st, 2nd.",
        rightZh: "先圈住起點字眼（「由右邊」），喺圖邊畫支箭嘴先開始數第 1、第 2。",
        whyEn: "Ordinal position reverses completely when the starting end changes from left to right.",
        whyZh: "起點由左轉右，次序會完全掉轉，畫箭嘴係最穩陣嘅防錯法。"
      }
    }
  },

  "P1-08": {
    mc_ref: "MC 1A",
    gifId: null,
    mascot: {
      sprite: "math_hachi_architect.png",
      costumeEn: "Ruler Inspector Hachiware",
      costumeZh: "間尺檢驗員八字貓",
      actionEn: "Slides a straightedge against every stroke to separate straight lines from curves!"
    },
    deep: {
      inFocusEn: "Hachiware draws a badge made of a triangle touching a circle, plus one loose wavy ribbon whose ends do not meet. How many straight lines are in the badge, and which drawing is closed?",
      inFocusZh: "八字貓畫咗個由「三角形貼住圓形」組成嘅徽章，旁邊再畫一條兩頭冇連埋嘅波浪絲帶。個徽章入面有幾多條直線？邊幅圖先係密封圖形？",
      bridgeEn: "Concrete ruler test: if a stroke hugs a straight ruler edge, it is a straight line; if it bends away, it is a curve. If walking along the boundary returns home with no gap, it is closed.",
      bridgeZh: "實物間尺測試：貼實間尺邊嘅係「直線」，彎開嘅係「曲線」；沿住邊界行一圈冇缺口返到起點就係「密封圖形」，有缺口就係開放線。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Strokes in Badge Drawing (3 Straight + 1 Curved)",
        total: 4,
        diff: 0,
        bars: [
          { label: "Straight Sides (Triangle)", units: 3, extra: 0, color: "#1d4ed8" },
          { label: "Curved Boundary (Circle)", units: 1, extra: 0, color: "#dc2626" }
        ]
      },
      workedLines: [
        { labelEn: "Test triangle edges", labelZh: "測試三角形邊", expr: "3 ruler-straight segments → 3 straight lines", color: "#1d4ed8" },
        { labelEn: "Test circle boundary", labelZh: "測試圓形邊界", expr: "Bends all around → 1 curve (0 straight lines)", color: "#dc2626" },
        { labelEn: "Check closed vs open", labelZh: "分辨密封與開放", expr: "Triangle & circle are closed; loose ribbon is open", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Counting the circle next to the triangle as a 4th straight side.",
        wrongZh: "將三角形旁邊個圓形都計埋落去，話有 4 條直邊。",
        rightEn: "Count ONLY what the question names: 3 straight sides (circle adds 0 straight sides).",
        rightZh: "只數題目指定嗰種線：直邊得 3 條（圓形係曲線，直邊數目加 0）。",
        whyEn: "A circle has no straight portion at all, so adding a circle never increases the straight-line count.",
        whyZh: "圓形無任何一段係直嘅，擺喺旁邊都唔會增加直邊嘅數量。"
      }
    }
  },

  "P1-09": {
    mc_ref: "MC 1B",
    gifId: null,
    mascot: {
      sprite: "kuri_cup.png",
      costumeEn: "Paper-Clip Measurer Kurimanju",
      costumeZh: "萬字夾量度師栗子饅頭",
      actionEn: "Lines up identical paper clips end-to-end with zero gaps and zero overlaps!"
    },
    deep: {
      inFocusEn: "Kurimanju measures two bookmark ribbons using identical paper clips laid end to end: the blue ribbon matches 6 paper clips, and the green ribbon matches 4 paper clips. Which is longer, and by how many clips?",
      inFocusZh: "栗子饅頭用同一款萬字夾頭尾相接度兩條書籤絲帶：藍絲帶長 6 個萬字夾，綠絲帶長 4 個萬字夾。邊條長啲？長幾多個萬字夾？",
      bridgeEn: "Concrete identical clips → Pictorial Comparison Bar Model (6 units vs 4 units) → Abstract subtraction 6 − 4 = 2 paper clips (keeping the exact improvised unit, never guessing 'cm'!).",
      bridgeZh: "實物同款萬字夾 → 圖像「比較棒形圖」（6 格對 4 格） → 抽象減式 6 − 4 = 長 2 個萬字夾（必須跟返題目自訂單位，未學厘米前千祈唔好亂寫 cm！）。",
      barPreset: {
        mode: "comparison",
        titleEn: "Comparing Lengths in Paper Clips (6 vs 4)",
        total: 10,
        diff: 2,
        bars: [
          { label: "Blue Ribbon (6 clips)", units: 6, extra: 0, color: "#1d4ed8" },
          { label: "Green Ribbon (4 clips)", units: 4, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Verify same unit", labelZh: "確認同一單位", expr: "Both measured with identical paper clips, end-to-end", color: "#1d4ed8" },
        { labelEn: "Compare counts", labelZh: "比較數量大細", expr: "6 > 4 ⇒ Blue ribbon is longer", color: "#0f766e" },
        { labelEn: "Subtract for difference", labelZh: "相減求相差", expr: "6 − 4 = 2 paper clips longer", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Comparing 4 giant paper clips against 5 tiny paper clips and claiming 5 is longer.",
        wrongZh: "一條用 4 個大萬字夾、另一條用 5 個迷你萬字夾，見 5 大過 4 就話 5 嗰條長啲。",
        rightEn: "Only compare counts when both objects use the exact same unit size.",
        rightZh: "兩件物件必須用「同一款大細」嘅單位去度，數目先至可以直接比較。",
        whyEn: "If the unit size changes halfway, 1 giant clip can outmeasure 2 tiny clips.",
        whyZh: "單位大細唔同就冇公平標準，一個大夾已經長過兩個細夾。"
      }
    }
  },

  "P1-10": {
    mc_ref: "MC 1B",
    gifId: null,
    mascot: {
      sprite: "math_shisa_shopkeeper.png",
      costumeEn: "Coin Cashier Shisa",
      costumeZh: "硬幣收銀員獅薩",
      actionEn: "Sorts Hong Kong coins from largest value down before counting up to $10!"
    },
    deep: {
      inFocusEn: "At Shisa's stationery tray, a notebook sign says '$7'. Chiikawa opens a coin pouch containing one $5 coin, one $2 coin, and one $1 coin. How much money is in the pouch, and is it enough?",
      inFocusZh: "獅薩文具攤個價錢牌寫住「記事簿 $7」。吉伊卡哇打開散紙包，入面有 1 個五蚊、1 個兩蚊同 1 個一蚊硬幣。散紙包一共有幾多錢？夠唔夠買？",
      bridgeEn: "Concrete HK coins → Pictorial value bars sorted high-to-low ($5, then +$2 → $7, then +$1 → $8) → Abstract comparison $8 > $7 (Note: P.1 counts coins & exchanges up to $10; giving change waits for P.2!).",
      bridgeZh: "實物香港硬幣 → 圖像由大至細排列累加（$5 → 加 $2 變 $7 → 加 $1 變 $8） → 抽象比較 $8 > $7 夠買（注意：一年級只數硬幣同兌換，唔使計找贖！）。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Counting HK Dollar Coins in Pouch ($5 + $2 + $1 = $8)",
        total: 8,
        diff: 0,
        bars: [
          { label: "$5 Coin", units: 5, extra: 0, color: "#1d4ed8" },
          { label: "$2 + $1 Coins", units: 3, extra: 0, color: "#b45309" }
        ]
      },
      workedLines: [
        { labelEn: "Ignore price board first", labelZh: "先撇開價錢牌", expr: "Count only coins inside the pouch", color: "#64748b" },
        { labelEn: "Add from largest coin", labelZh: "由最大面額加起", expr: "$5 + $2 + $1 = $8", color: "#1d4ed8" },
        { labelEn: "Compare or exchange", labelZh: "比較或同組兌換", expr: "$8 > $7 (enough!); also five 20¢ coins = $1", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Adding the $7 sign on the board to the $8 coins ($7 + $8 = $15), or counting 3 coins as '$3'.",
        wrongZh: "將牌上面個 $7 加埋落散紙包度（$7 + $8 = $15），或者見 3 個銀仔就話係「$3」。",
        rightEn: "Sum each coin's printed value only: $5 + $2 + $1 = $8.",
        rightZh: "只加每個硬幣上面印住嘅面值：$5 + $2 + $1 = $8。",
        whyEn: "Coin count (3 coins) is not dollar value ($8), and a shop's price tag is not money inside your purse.",
        whyZh: "硬幣「個數」（3 個）唔等於「面值」（8 蚊），而價錢牌更加唔係你銀包入面嘅錢。"
      }
    }
  },

  "P1-11": {
    mc_ref: "MC 1B",
    gifId: "GIF-P1-NonZeroRuler",
    mascot: {
      sprite: "math_momonga_detective.png",
      costumeEn: "Zero-Mark Detective Momonga",
      costumeZh: "零刻度神探飛鼠",
      actionEn: "Spots broken rulers that don't start at 0 cm and catches end-mark traps!"
    },
    deep: {
      inFocusEn: "Momonga places a crayon along a rulerwhose left tip is chipped: the crayon starts at the 4 cm mark and ends at the 16 cm mark. Momonga shouts '16 cm!' — why is that wrong?",
      inFocusZh: "飛鼠用一把崩咗頭嘅間尺度蠟筆：蠟筆左端對住 4 cm 刻度，右端指住 16 cm 刻度。飛鼠大叫「長 16 cm！」——點解錯咗？",
      bridgeEn: "Slide the crayon left by 4 cm in your mind so its start hits 0 cm: the right tip slides from 16 cm to 12 cm! Pictorial interval spaces = Abstract End − Start = 16 − 4 = 12 cm.",
      bridgeZh: "想像將蠟筆向左平移 4 cm 對返正 0 cm：右端就會由 16 cm 退到 12 cm！圖像數中間有幾多格 1 cm，就等於抽象「尾刻度 − 頭刻度」= 16 − 4 = 12 cm。",
      barPreset: {
        mode: "comparison",
        titleEn: "Non-Zero Ruler Interval (End 16 cm − Start 4 cm = 12 cm)",
        total: 16,
        diff: 12,
        bars: [
          { label: "End Mark on Ruler (16 cm)", units: 16, extra: 0, color: "#1d4ed8" },
          { label: "Empty Gap Before Start (4 cm)", units: 4, extra: 0, color: "#dc2626" }
        ]
      },
      workedLines: [
        { labelEn: "Read both end marks", labelZh: "讀出頭尾兩個刻度", expr: "Start = 4 cm, End = 16 cm", color: "#1d4ed8" },
        { labelEn: "Remove unused 0..4 gap", labelZh: "扣走前面冇用嘅 4 cm", expr: "16 − 4 = 12", color: "#dc2626" },
        { labelEn: "Write unit cm", labelZh: "寫埋單位 cm", expr: "Actual length = 12 cm", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Reading only the right-hand mark: Answer = 16 cm.",
        wrongZh: "淨係望右邊尾端指住幾多就寫：16 cm。",
        rightEn: "Always check where the left end starts: 16 − 4 = 12 cm.",
        rightZh: "每次度長度必睇左端係咪對住 0：唔係 0 就要相減 16 − 4 = 12 cm。",
        whyEn: "The first 4 cm of the ruler had no crayon on it, so counting to 16 includes 4 cm of empty air.",
        whyZh: "間尺頭 0 至 4 cm 嗰段根本冇擺蠟筆，直讀 16 cm 會連空氣都計埋入去。"
      }
    }
  },

  "P1-12": {
    mc_ref: "MC 1B",
    gifId: null,
    mascot: {
      sprite: "usagi_gold_happy.png",
      costumeEn: "Clockwork Keeper Usagi",
      costumeZh: "報時鐘錶匠烏薩奇",
      actionEn: "Watches the short hour hand stroll halfway between numbers at half past!"
    },
    deep: {
      inFocusEn: "Library storytime finishes when the long minute hand points straight down at 6, and the short hour hand sits halfway between 4 and 5. What time is it, and how long from 2 o'clock to 6 o'clock?",
      inFocusZh: "圖書館講故事時間完畢時，長分針直指下面 6 字，短時針行到 4 同 5 正中間。而家係幾點？另外由 2 點正去到 6 點正一共隔咗幾多個鐘？",
      bridgeEn: "Pictorial clock gears: when the long minute hand travels half a circle to 6 ('half past'), the short hour hand travels half a step past 4 (still in the 4 o'clock hour → half past 4 / 4:30!).",
      bridgeZh: "圖像睇指針聯動：長分針行咗半圈指住 6（即「…點半」），短時針亦同步行咗半格過咗 4 字（仲喺 4 點嘅時段入面 → 4 點半 / 4:30！）。",
      barPreset: {
        mode: "comparison",
        titleEn: "Whole-Hour Duration (From 2 o'clock to 6 o'clock = 4 hours)",
        total: 6,
        diff: 4,
        bars: [
          { label: "End Time (6 o'clock)", units: 6, extra: 0, color: "#1d4ed8" },
          { label: "Start Time (2 o'clock)", units: 2, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Check long minute hand", labelZh: "先睇長分針", expr: "On 12 → o'clock; on 6 → half past", color: "#1d4ed8" },
        { labelEn: "Read short hour hand", labelZh: "再睇短時針過咗邊格", expr: "Halfway between 4 and 5 → half past 4 (4:30)", color: "#0f766e" },
        { labelEn: "Whole-hour interval", labelZh: "整點時段相減", expr: "From 2 o'clock to 6 o'clock: 6 − 2 = 4 hours", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Seeing the hour hand near 5 at half past 4 and calling it 'half past 5'.",
        wrongZh: "見短時針移近 5 字，將 4 點半讀錯做「5 點半」。",
        rightEn: "Take the number the hour hand has ALREADY passed (4), not the next number (5): half past 4.",
        rightZh: "時針喺兩個數字中間時，讀佢「剛剛行過咗」嗰個細數（4），所以係 4 點半。",
        whyEn: "The hour hand only reaches 5 when the minute hand finishes the full hour back at 12.",
        whyZh: "要等長分針行完一圈返到 12，短時針先至真正踏正 5 點。"
      }
    }
  },

  "P2-01": {
    mc_ref: "MC 2A",
    gifId: null,
    mascot: {
      sprite: "hachi_pea_pod.png",
      costumeEn: "Hundred-Flat Builder Hachiware",
      costumeZh: "百格板工程師八字貓",
      actionEn: "Stacks 10 ten-rods into a 100-flat and guards every empty zero column!"
    },
    deep: {
      inFocusEn: "Two school houses collect bottle caps: Blue House has 5 hundred-flats, 8 ten-rods, and 0 ones; Green House has 5 hundred-flats, 0 ten-rods, and 8 ones. Who collected more?",
      inFocusZh: "兩社收集膠樽蓋：藍社有 5 塊百格板、8 條十位棒同 0 粒個位；綠社有 5 塊百格板、0 條十位棒同 8 粒個位。邊一社收得多啲？",
      bridgeEn: "Concrete Base-10 blocks → Pictorial H|T|O chart (5|8|0 vs 5|0|8) → Abstract left-to-right place comparison: hundreds tie at 500, then 8 tens (80) beats 0 tens (0), so 580 > 508!",
      bridgeZh: "實物百格板積木 → 圖像「百｜十｜個」位值表（5|8|0 對 5|0|8） → 抽象由左至右比大細：百位同係 500 打和，跟住十位 8 個十（80）贏 0 個十，所以 580 > 508！",
      barPreset: {
        mode: "comparison",
        titleEn: "Comparing 3-Digit Place Value (580 vs 508)",
        total: 1088,
        diff: 72,
        bars: [
          { label: "Blue House (580 = 5H 8T 0O)", units: 5, extra: 80, color: "#1d4ed8" },
          { label: "Green House (508 = 5H 0T 8O)", units: 5, extra: 8, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Write H|T|O digits", labelZh: "對位寫出三位數", expr: "5H 8T 0O = 580;  5H 0T 8O = 508", color: "#1d4ed8" },
        { labelEn: "Compare Hundreds", labelZh: "先比百位", expr: "5 hundreds = 5 hundreds (tie)", color: "#64748b" },
        { labelEn: "Compare Tens next", labelZh: "再比十位決勝", expr: "8 tens (80) > 0 tens (0) ⇒ 580 > 508", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Writing 'four hundred and six' as 46, or thinking 508 = 580 because both use digits 5, 8, 0.",
        wrongZh: "將「四百零六」漏寫零變咗 46，或者見 508 同 580 都係嗰三個數字就當一樣大。",
        rightEn: "Keep 0 in the empty tens place: 406; compare column by column from hundreds down.",
        rightZh: "十位空缺一定要補 0 寫成 406；比較大細由最左邊百位一路向右睇。",
        whyEn: "An 8 in the tens place is worth 80, ten times larger than an 8 in the ones place.",
        whyZh: "擺喺十位嘅 8 值 80，足足係個位 8 嘅十倍！"
      }
    }
  },

  "P2-02": {
    mc_ref: "MC 2A",
    gifId: null,
    mascot: {
      sprite: "math_shisa_shopkeeper.png",
      costumeEn: "Bakery Tally Shisa",
      costumeZh: "麵包店盤點員獅薩",
      actionEn: "Joins morning and afternoon trays with a Part-Whole Bar and double-checks every carry!"
    },
    deep: {
      inFocusEn: "Shisa's bakery baked 246 melon buns in the morning and 175 in the afternoon (a note mentions 30 buns were baked yesterday). How many melon buns were baked TODAY altogether?",
      inFocusZh: "獅薩麵包店朝早焗咗 246 個蜜瓜包，晏晝焗咗 175 個（紙仔寫住尋日剩低紀錄係 30 個）。今日一共焗咗幾多個蜜瓜包？",
      bridgeEn: "Marshall Cavendish Part-Whole Bar Model: Today's Whole = [Morning 246] + [Afternoon 175] (cross out yesterday's decoy 30!). Regroup 11 ones → 1 ten + 1 one, then 12 tens → 1 hundred + 2 tens = 421.",
      bridgeZh: "新加坡 MC「部分－整體棒形圖」：今日總數 = [朝早 246] + [晏晝 175]（剔走尋日干擾數 30！）。個位 11 進 1 個十，十位 12 再進 1 個百，得出 421。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Part-Whole Bar Model: Today's Melon Buns (246 + 175 = 421)",
        total: 421,
        diff: 0,
        bars: [
          { label: "Morning Batch (246)", units: 246, extra: 0, color: "#1d4ed8" },
          { label: "Afternoon Batch (175)", units: 175, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Filter decoy & add ones", labelZh: "剔走干擾數並加個位", expr: "Skip yesterday's 30; ones: 6 + 5 = 11 (write 1, carry 1T)", color: "#dc2626" },
        { labelEn: "Add tens & carry to H", labelZh: "加十位並向百位進一", expr: "4 + 7 + 1 = 12 tens (write 2, carry 1H)", color: "#1d4ed8" },
        { labelEn: "Add hundreds + carry", labelZh: "加百位連進位", expr: "2 + 1 + 1 = 4 hundreds ⇒ 421 buns", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Forgetting the second carry into hundreds (246 + 175 = 321), or adding yesterday's 30.",
        wrongZh: "記得個位進位但漏咗十位進百位（計錯成 321），或者連尋日個 30 都加埋。",
        rightEn: "Mark carries above BOTH tens and hundreds columns: 246 + 175 = 421.",
        rightZh: "十位滿十一樣要喺百位頂寫進位「1」：246 + 175 = 421。",
        whyEn: "12 tens equals 120, which packs 1 full hundred-flat (100) into the hundreds place.",
        whyZh: "12 個十即係 120，入面夠換 1 塊完整百格板進上百位。"
      }
    }
  },

  "P2-03": {
    mc_ref: "MC 2A",
    gifId: null,
    mascot: {
      sprite: "usagi_gold_happy.png",
      costumeEn: "Equal-Groups Captain Usagi",
      costumeZh: "等組隊長烏薩奇",
      actionEn: "Arranges marbles into neat equal rows so multiplication tables shine!"
    },
    deep: {
      inFocusEn: "Usagi packs prize marbles into 6 gift bags, putting exactly 7 marbles into each bag (leaving 2 spare empty bags on the shelf unused). How many marbles are packed altogether?",
      inFocusZh: "烏薩奇將獎品波子裝入 6 個禮物袋，每袋剛好裝 7 粒（架上面仲有 2 個空袋冇用到）。一共裝咗幾多粒波子？",
      bridgeEn: "Concrete 6 bags of 7 → Pictorial MC Equal-Unit Bar Model `[7][7][7][7][7][7]` → Abstract multiplication `6 × 7 = 42` (6 equal groups of 7, skipping unused spare bags).",
      bridgeZh: "實物 6 袋每袋 7 粒 → 圖像新加坡「等份棒形圖」6 格一樣長嘅 `[7]` → 抽象乘式 `6 × 7 = 42`（跳過架上冇用過嘅空袋）。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Multiplicative Equal-Groups Bar (6 Bags × 7 Marbles = 42)",
        total: 42,
        diff: 0,
        bars: [
          { label: "First 3 Bags (3 × 7)", units: 21, extra: 0, color: "#1d4ed8" },
          { label: "Next 3 Bags (3 × 7)", units: 21, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Identify groups & size", labelZh: "認清組數與每組數量", expr: "6 filled bags, 7 marbles per bag (ignore 2 empty bags)", color: "#1d4ed8" },
        { labelEn: "Draw equal-unit bar", labelZh: "畫等份棒形圖", expr: "6 equal units of 7 → 6 × 7", color: "#0f766e" },
        { labelEn: "Recall table fact", labelZh: "運用乘法口訣", expr: "6 × 7 = 42 marbles", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Adding 6 + 7 = 13, or multiplying the unused 2 empty bags as well.",
        wrongZh: "見兩個數就加埋 6 + 7 = 13，或者連冇裝嘢嗰 2 個空袋都計埋落去。",
        rightEn: "Equal groups repeat: 7 + 7 + 7 + 7 + 7 + 7 = 6 × 7 = 42.",
        rightZh: "每袋數量相同係重複相加：6 個 7 相加 = 6 × 7 = 42。",
        whyEn: "6 + 7 would mean one bag of 6 and one bag of 7, missing the other four bags of 7!",
        whyZh: "6 + 7 只係一袋 6 粒加一袋 7 粒，漏計咗其餘四袋波子！"
      }
    }
  },

  "P2-04": {
    mc_ref: "MC 2A",
    gifId: null,
    mascot: {
      sprite: "math_usagi_wizard.png",
      costumeEn: "Place-Value Wizard Usagi",
      costumeZh: "千位魔法師烏薩奇",
      actionEn: "Zooms into each digit of a 4-digit number to reveal its true value!"
    },
    deep: {
      inFocusEn: "The school read-a-thon counter displays `3725` pages read! Chiikawa asks: 'Does the digit 7 mean 7 pages, 70 pages, or 700 pages?'",
      inFocusZh: "學校閱讀馬拉松計數器顯示讀咗 `3725` 頁！吉伊卡哇問：「入面個數字 7 究竟代表 7 頁、70 頁定係 700 頁？」",
      bridgeEn: "Concrete 10 hundred-flats stack into 1 Thousand-Cube (1000). In the Th|H|T|O chart `3|7|2|5`, digit 7 sits in the Hundreds column, so its place value is `7 × 100 = 700`!",
      bridgeZh: "10 塊百格板疊成 1 個千位大正方體（1000）。放入「千｜百｜十｜個」表 `3|7|2|5`，數字 7 坐喺百位，所以佢嘅「數值」（value）係 `7 × 100 = 700`！",
      barPreset: {
        mode: "partwhole",
        titleEn: "4-Digit Place-Value Partition (3000 + 700 + 25 = 3725)",
        total: 3725,
        diff: 0,
        bars: [
          { label: "Thousands (3000)", units: 3000, extra: 0, color: "#1d4ed8" },
          { label: "Hundreds + Tens + Ones (725)", units: 725, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Map Th | H | T | O", labelZh: "對準千、百、十、個", expr: "3 thousands | 7 hundreds | 2 tens | 5 ones", color: "#1d4ed8" },
        { labelEn: "Distinguish place vs value", labelZh: "分清「數位」與「數值」", expr: "Place = hundreds place (百位); Value = 700", color: "#0f766e" },
        { labelEn: "Expanded Number Bond", labelZh: "展開式核對", expr: "3000 + 700 + 20 + 5 = 3725", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Answering '7' when asked for the value of digit 7 in 3725, or writing 'hundreds' when asked for a number value.",
        wrongZh: "問 3725 入面 7 嘅「數值」（value）卻答咗「7」，或者將「數位」同「數值」撈亂。",
        rightEn: "Digit = 7; Place = hundreds place (百位); Value = 700.",
        rightZh: "數字係 7；數位係「百位」；數值（位值）係「700」。",
        whyEn: "A digit's true value equals the digit multiplied by the size of its column (7 × 100 = 700).",
        whyZh: "同一個數字坐喺唔同格，身價唔同：百位每一格值 100，7 格就係 700。"
      }
    }
  },

  "P2-05": {
    mc_ref: "MC 2A",
    gifId: "GIF-P2-BorrowZero",
    mascot: {
      sprite: "math_shisa_shopkeeper.png",
      costumeEn: "Change Master Shisa",
      costumeZh: "找贖掌櫃獅薩",
      actionEn: "Unpacks 1 hundred into 9 tens and 10 ones smoothly across a zero!"
    },
    deep: {
      inFocusEn: "Shisa has 503 loyalty stamps on the shop roll and redeems 278 stamps for a prize kettle. With 0 tens sitting in the middle of 503, how do we borrow to subtract 8 ones?",
      inFocusZh: "獅薩舖頭印仔卷有 503 個印仔，換禮物水煲用咗 278 個。503 中間個十位係 0 冇得借，個位 3 唔夠減 8 點算好？",
      bridgeEn: "Relay Regrouping Across Zero: 3 ones can't borrow from 0 tens, so knock on Hundreds! 1 hundred unpacks into 10 tens (`4|10|3`), then 1 ten unpacks into 10 ones (`4|9|13`). Now every column subtracts cleanly!",
      bridgeZh: "跨零接力退位：個位 3 向十位借唔到（因為係 0），就先向百位借！1 個百拆成 10 個十（變成 `4|10|3`），再由 10 個十撥 1 個十拆成 10 個一（變成 `4|9|13`），即刻逐位輕鬆減！（找贖 = 付錢 − 售價，例如 $50 − $36 = $14。）",
      barPreset: {
        mode: "partwhole",
        titleEn: "Subtraction & Shopkeeper Change Bar (503 − 278 = 225)",
        total: 503,
        diff: 0,
        bars: [
          { label: "Redeemed / Spent (278)", units: 278, extra: 0, color: "#dc2626" },
          { label: "Remaining / Change (225)", units: 225, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Unpack 1H → 10T", labelZh: "百位退一當十個十", expr: "5 hundreds 0 tens → 4 hundreds 10 tens", color: "#1d4ed8" },
        { labelEn: "Unpack 1T → 10O", labelZh: "十位再退一當十個一", expr: "4 | 10 | 3 → 4 hundreds | 9 tens | 13 ones", color: "#b45309" },
        { labelEn: "Subtract each column", labelZh: "三位逐欄相減", expr: "(13−8)=5, (9−7)=2, (4−2)=2 ⇒ 225", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Borrowing from 500 straight to 13 ones while leaving tens as 10 (or 0): getting 235 or 325.",
        wrongZh: "百位退咗 1 俾個位變 13，但中間個 0 寫錯做 10（或者唔記得百位變 4），計出 235 或 325。",
        rightEn: "Cross out '50' tens together as '49' tens, giving +10 to ones → 4 | 9 | 13.",
        rightZh: "可以將百同十合睇成「50 個十」，借走 1 個十即刻變「49 個十」，頂頭寫 `4 | 9 | 13` 零失誤！",
        whyEn: "503 = 500 + 3 = 490 + 13 (4 hundreds, 9 tens, 13 ones).",
        whyZh: "503 拆開就係 490 + 13，即 4 個百、9 個十同 13 個一，總值絲毫不變。"
      }
    }
  },

  "P2-06": {
    mc_ref: "MC 2A",
    gifId: null,
    mascot: {
      sprite: "kuri_cup.png",
      costumeEn: "Packing Inspector Kurimanju",
      costumeZh: "分裝督察栗子饅頭",
      actionEn: "Packs full boxes of 4 and checks what the leftover remainder really means!"
    },
    deep: {
      inFocusEn: "Kurimanju packs 30 apples into gift bags of 4 apples each. How many FULL bags can be packed, and how many apples are left over?",
      inFocusZh: "栗子饅頭將 30 個蘋果每 4 個裝一袋。最多可以裝滿幾多袋？仲剩低幾多個蘋果？",
      bridgeEn: "Concrete grouping of 4s → Pictorial Bar of 7 equal `[4]` blocks + leftover tail `[2]` → Abstract `30 ÷ 4 = 7 ... 2` (Quotient = 7 full bags, Remainder = 2 apples < divisor 4!).",
      bridgeZh: "實物每 4 個一袋 → 圖像 7 格 `[4]` 加尾數 `[2]` → 抽象除式 `30 ÷ 4 = 7 餘 2`（商 = 7 滿袋，餘數 2 必定細過除數 4！）。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Division with Remainder Bar (30 = 7 × 4 + 2)",
        total: 30,
        diff: 0,
        bars: [
          { label: "7 Full Bags of 4 (28)", units: 28, extra: 0, color: "#1d4ed8" },
          { label: "Remainder Left Over (2)", units: 2, extra: 0, color: "#dc2626" }
        ]
      },
      workedLines: [
        { labelEn: "Closest multiple ≤ 30", labelZh: "搵唔超過 30 嘅最大倍數", expr: "4 × 7 = 28 (4 × 8 = 32 is too big)", color: "#1d4ed8" },
        { labelEn: "Find remainder", labelZh: "相減求餘數", expr: "30 − 28 = 2 (check: 2 < 4)", color: "#dc2626" },
        { labelEn: "Answer full-bag question", labelZh: "按題意答裝滿袋數", expr: "7 full bags, 2 apples left", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Rounding up to 8 bags when the question specifically asks for FULL bags, or leaving remainder ≥ 4.",
        wrongZh: "題目明明問「裝滿幾多袋」卻進一答咗 8 袋；或者計出餘數大過除數（例如 6 餘 6）。",
        rightEn: "2 leftover apples cannot fill a 4-apple bag → 7 full bags (round up ONLY when everyone needs a seat!).",
        rightZh: "剩低 2 個蘋果裝唔滿一袋 4 個 → 答 7 袋（只有坐車坐船人人要有位先至加 1！）。",
        whyEn: "A remainder equal to or bigger than 4 means at least one more full group of 4 can still be formed.",
        whyZh: "如果餘數仲有 4 或以上，代表仲可以再裝多一袋；而唔夠 4 個就唔算「裝滿一袋」。"
      }
    }
  },

  "P2-07": {
    mc_ref: "MC 2B",
    gifId: null,
    mascot: {
      sprite: "math_hachi_architect.png",
      costumeEn: "3D Roof Architect Hachiware",
      costumeZh: "立體屋頂建築師八字貓",
      actionEn: "Checks whether a solid has two matching bases (prism) or one base meeting at a tip (pyramid)!"
    },
    deep: {
      inFocusEn: "Hachiware inspects two tent models: Model A has two matching triangle ends joined by rectangular walls; Model B has one square floor and four triangle walls meeting at one top point. Name both solids!",
      inFocusZh: "八字貓檢查兩個帳幕模型：A 模型前後有兩個一樣嘅三角形底、側面係長方形；B 模型只有一個正方形底，四塊三角形斜壁收聚去頂頭一個尖點。佢哋分別叫咩立體？",
      bridgeEn: "Two-Step Naming Key: (1) Count bases — 2 matching parallel bases = Prism (`柱體`), 1 base tapering to 1 apex = Pyramid (`錐體`); (2) Name it after the base shape (triangular prism vs square pyramid).",
      bridgeZh: "兩步命名口訣：(1) 先睇有兩個底定一個尖頂 —— 上下兩個相同底係「柱體」，一個底收去一個尖頂係「錐體」；(2) 再睇個底係咩形狀（三角柱體 vs 四角／方錐體）。",
      barPreset: {
        mode: "comparison",
        titleEn: "Comparing Matching Bases: Prism (2 Bases) vs Pyramid (1 Base)",
        total: 3,
        diff: 1,
        bars: [
          { label: "Prism (Two Matching Bases)", units: 2, extra: 0, color: "#1d4ed8" },
          { label: "Pyramid (One Base + Apex)", units: 1, extra: 0, color: "#b45309" }
        ]
      },
      workedLines: [
        { labelEn: "Check Model A ends", labelZh: "檢查 A 模型兩端", expr: "2 matching triangle bases + rectangle sides → Triangular prism", color: "#1d4ed8" },
        { labelEn: "Check Model B top", labelZh: "檢查 B 模型頂部", expr: "1 square base + meets at 1 point → Square pyramid", color: "#b45309" },
        { labelEn: "Curved cousins", labelZh: "對照曲面拍檔", expr: "Circular prism-like = Cylinder; Circular base + point = Cone", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Calling a triangular prism a 'pyramid' just because its end face is a triangle!",
        wrongZh: "一見到個底或者側面有三角形，就將「三角柱體」叫錯做「錐體」！",
        rightEn: "Look for two matching ends vs one single sharp apex: 2 triangle ends = triangular prism.",
        rightZh: "唔好單睇有冇三角形，要睇係「兩頭一樣粗」（柱體）定係「收聚去一個尖點」（錐體）。",
        whyEn: "A prism keeps the exact same cross-section from one base to the other without narrowing to a point.",
        whyZh: "柱體由底到頂粗幼一致有兩個底；錐體只有一個底，向上收窄成一點。"
      }
    }
  },

  "P2-08": {
    mc_ref: "MC 2B",
    gifId: null,
    mascot: {
      sprite: "rakko_cape1.png",
      costumeEn: "Square-Corner Master Rakko",
      costumeZh: "方角劍師海獺勇者",
      actionEn: "Holds a crisp right-angle card into every corner to judge acute, right, or obtuse!"
    },
    deep: {
      inFocusEn: "Rakko folds a paper corner into a crisp square corner (right angle) to test three fan openings: Fan A hides inside the square corner, Fan B matches it exactly, and Fan C opens wider. Name the three angles!",
      inFocusZh: "海獺勇者摺出一個方正嘅「直角」紙角去度三把扇嘅張開程度：A 扇窄過個方角、B 扇同方角完全貼合、C 扇張開得闊過方角。呢三隻角叫咩名？",
      bridgeEn: "Concrete square corner of an index card → Pictorial corner-overlay test (no protractor or `°` degree numbers in P.2!) → Abstract classification: narrower = Acute (`銳角`), exact = Right (`直角`), wider = Obtuse (`鈍角`).",
      bridgeZh: "實物書角／紙角做標準 → 圖像疊角比較（二年級唔用量角器同度數 `°`！） → 抽象分類：比直角尖細係「銳角」，貼合係「直角」，比直角張得更開係「鈍角」。",
      barPreset: {
        mode: "comparison",
        titleEn: "Angle Opening Width Compared Against a Right Angle",
        total: 6,
        diff: 2,
        bars: [
          { label: "Obtuse Angle (Wider than Right ∠)", units: 3, extra: 0, color: "#dc2626" },
          { label: "Right Angle Benchmark (Square Corner)", units: 2, extra: 0, color: "#1d4ed8" },
          { label: "Acute Angle (Sharper than Right ∠)", units: 1, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Align vertex & one arm", labelZh: "對齊頂點與一條邊", expr: "Tuck square-corner tester into the vertex", color: "#1d4ed8" },
        { labelEn: "Judge sharper vs wider", labelZh: "睇另一條邊收入定張開", expr: "Inside tester = Acute (銳角); Exact match = Right (直角)", color: "#0f766e" },
        { labelEn: "Wider opening", labelZh: "張開超過方角", expr: "Outside tester (still < straight line) = Obtuse (鈍角)", color: "#dc2626" }
      ],
      trapRadar: {
        wrongEn: "Thinking an angle with longer drawn arms is bigger than an angle with short arms.",
        wrongZh: "以為畫出嚟兩條邊越長，隻角就越大。",
        rightEn: "Angle size depends ONLY on how wide the two arms open at the vertex, never arm length!",
        rightZh: "角嘅大細只睇兩條邊「張開幾闊」，同兩條邊畫得長定短完全無關！",
        whyEn: "Extending the sides of a book cover to the ceiling still keeps the exact same right-angle corner.",
        whyZh: "就算將書角兩條邊無限延長，頂點張開嘅方角大細一啲都冇變過。"
      }
    }
  },

  "P2-09": {
    mc_ref: "MC 2B",
    gifId: null,
    mascot: {
      sprite: "math_usagi_sprinter.png",
      costumeEn: "Compass Navigator Usagi",
      costumeZh: "指南針領航員烏薩奇",
      actionEn: "Turns clockwise N → E → S → W in crisp right-angle steps!"
    },
    deep: {
      inFocusEn: "On the school playground map (North at top), Usagi stands at the fountain facing West, then turns LEFT through one right angle. Which direction is Usagi facing now?",
      inFocusZh: "喺操場地圖（北方喺正上方），烏薩奇企喺噴水池面向「西」，然後向「左」轉一個直角。烏薩奇而家面向邊個方向？",
      bridgeEn: "Concrete body turn → Pictorial 4-point Compass Rose (`N → E → S → W` clockwise like 12, 3, 6, 9 on a clock). Facing West (9 o'clock), turning LEFT rotates anticlockwise one quarter-turn to South (6 o'clock)!",
      bridgeZh: "實物轉身 → 圖像四方指南針（順時針順序 `北 → 東 → 南 → 西`，好似鐘面 12、3、6、9）。面向西（9 點位）再向自己左邊轉一個直角（逆時針一格），就面向南（6 點位）！",
      barPreset: {
        mode: "partwhole",
        titleEn: "4 Quarter-Turns Around the Compass (4 Right Angles = Full Turn)",
        total: 4,
        diff: 0,
        bars: [
          { label: "Half Turn (2 Right Angles: N ↔ S)", units: 2, extra: 0, color: "#1d4ed8" },
          { label: "Other Half (2 Right Angles: E ↔ W)", units: 2, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Lock clockwise order", labelZh: "記實順時針四方", expr: "North (top) → East (right) → South (bottom) → West (left)", color: "#1d4ed8" },
        { labelEn: "Point nose West", labelZh: "先面向西方", expr: "Facing West: right hand is North, left hand is South", color: "#b45309" },
        { labelEn: "Turn left 1 right angle", labelZh: "向左轉一個直角", expr: "Quarter-turn toward left hand ⇒ Facing South", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Confusing 'turn left while facing West' with 'go to the left of the page', or swapping East and West.",
        wrongZh: "面向西時唔識跟角色轉身而照睇紙嘅左邊，或者畫十字時將東、西左右調轉。",
        rightEn: "Remember clockwise N-E-S-W ('Never Eat Sour Watermelon') and imagine YOUR nose pointing West first!",
        rightZh: "順時針記實「北、東、南、西」（上北下南左西右東），先幻想自己個鼻指住西，再舉左手就知係南！",
        whyEn: "Left and right turns are relative to the direction the character is currently facing.",
        whyZh: "向左轉定向右轉係跟角色當時面向嘅方向計，面向南或西時同我哋望紙嘅左右唔同。"
      }
    }
  },

  "P2-10": {
    mc_ref: "MC 2B",
    gifId: null,
    mascot: {
      sprite: "math_hachi_architect.png",
      costumeEn: "Frame Carpenter Hachiware",
      costumeZh: "畫框木匠八字貓",
      actionEn: "Matches opposite wooden strips and checks all 4 corners with a carpenter's square!"
    },
    deep: {
      inFocusEn: "Hachiware builds a rectangular photo frame whose top strip is 12 cm and left strip is 7 cm. Without measuring again, how long must the bottom strip and right strip be?",
      inFocusZh: "八字貓砌一個長方形相架，頂頭條木邊長 12 cm，左邊條木邊長 7 cm。唔使再攞間尺度，底邊同右邊分別係幾長？",
      bridgeEn: "Concrete folding/stick test → Pictorial Rectangle & Square property diagram: a rectangle has 4 right angles and equal OPPOSITE sides (`12 ↔ 12`, `7 ↔ 7`); a square has 4 right angles and ALL 4 sides equal.",
      bridgeZh: "實物對摺測試 → 圖像長方形與正方形性質圖：長方形有 4 個直角而且「對邊相等」（上 12 對下 12、左 7 對右 7）；正方形除咗 4 個直角，仲要「四條邊全部相等」。",
      barPreset: {
        mode: "comparison",
        titleEn: "Rectangle Opposite Sides Pair Up (Long 12 cm vs Short 7 cm)",
        total: 19,
        diff: 5,
        bars: [
          { label: "Top & Bottom Opposite Pair (12 cm each)", units: 12, extra: 0, color: "#1d4ed8" },
          { label: "Left & Right Opposite Pair (7 cm each)", units: 7, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Copy top to bottom", labelZh: "頂邊對底邊相等", expr: "Opposite of top (12 cm) = Bottom is 12 cm", color: "#1d4ed8" },
        { labelEn: "Copy left to right", labelZh: "左邊對右邊相等", expr: "Opposite of left (7 cm) = Right is 7 cm", color: "#0f766e" },
        { labelEn: "Contrast with Square", labelZh: "對比正方形", expr: "If Square of side 7 cm → all 4 sides are 7 cm", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Copying 12 cm onto a neighbouring side of a rectangle, or saying 4 equal sides alone guarantees a square.",
        wrongZh: "將長方形嘅 12 cm 抄咗去隔籬鄰邊，或者以為「四邊相等」唔使睇直角就一定係正方形。",
        rightEn: "Rectangles match OPPOSITE sides; Squares require BOTH 4 equal sides AND 4 right angles.",
        rightZh: "長方形只係「對邊」相等；正方形必須同時滿足「四邊相等」加「四個直角」兩個條件。",
        whyEn: "A tilted diamond frame (rhombus) has 4 equal sides too, yet its corners are not right angles!",
        whyZh: "打斜咗嘅菱形一樣四條邊等長，但冇四個直角就唔係正方形。"
      }
    }
  },

  "P2-11": {
    mc_ref: "MC 2A",
    gifId: null,
    mascot: {
      sprite: "math_chii_scientist.png",
      costumeEn: "Metre-Stick Scientist Chiikawa",
      costumeZh: "米尺研究員吉伊卡哇",
      actionEn: "Lines up a 100 cm classroom metre ruler to bridge metres and centimetres!"
    },
    deep: {
      inFocusEn: "Chiikawa's ribbon is 2 m 5 cm long, and Hachiware's ribbon is 195 cm long. At a quick glance '195' looks huge next to '2' and '5' — whose ribbon is actually longer?",
      inFocusZh: "吉伊卡哇條絲帶長 2 m 5 cm，八字貓條絲帶長 195 cm。驟眼睇「195」好似大過「2」同「5」好多——究竟邊個條絲帶真係長啲？",
      bridgeEn: "Concrete 1-metre ruler holds 100 centimetre ticks (`1 m = 100 cm`). Pictorial Bar converts `2 m 5 cm` into `[100 cm][100 cm] + [5 cm] = 205 cm`. Now same-unit comparison `205 cm > 195 cm` is crystal clear!",
      bridgeZh: "實物一把 1 米尺剛好有 100 格厘米（`1 m = 100 cm`）。圖像棒將 `2 m 5 cm` 換成 `[100 cm][100 cm] + [5 cm] = 205 cm`，統一單位後一比就知 `205 cm > 195 cm`！",
      barPreset: {
        mode: "comparison",
        titleEn: "Convert to Centimetres Before Comparing (205 cm vs 195 cm)",
        total: 400,
        diff: 10,
        bars: [
          { label: "Chiikawa (2 m 5 cm = 205 cm)", units: 205, extra: 0, color: "#1d4ed8" },
          { label: "Hachiware (195 cm)", units: 195, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Recall metre bridge", labelZh: "記實米與厘米關係", expr: "1 m = 100 cm ⇒ 2 m = 200 cm", color: "#1d4ed8" },
        { labelEn: "Add remaining cm", labelZh: "加埋零頭厘米", expr: "2 m 5 cm = 200 cm + 5 cm = 205 cm (not 25 cm!)", color: "#dc2626" },
        { labelEn: "Compare in same unit", labelZh: "同單位比較", expr: "205 cm > 195 cm ⇒ Chiikawa's ribbon is 10 cm longer", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Converting 2 m 5 cm into 25 cm (dropping the zero), or comparing 2 against 195 without converting units.",
        wrongZh: "將 2 m 5 cm 寫錯做 25 cm（漏咗十位個 0），或者未轉同單位就拿 2 同 195 比。",
        rightEn: "1 m = 100 cm has TWO zeros, so 2 m + 5 cm = 200 + 5 = 205 cm.",
        rightZh: "1 m = 100 cm 係百位，200 加 5 中間十位係 0，必定係 205 cm。",
        whyEn: "25 cm is shorter than a school ruler (30 cm), whereas 2 metres is taller than an adult door!",
        whyZh: "25 cm 仲短過一把 30 cm 書包尺，而 2 米已經高過課室度門，諗一諗實物即刻發現有冇漏零。"
      }
    }
  },

  "P2-12": {
    mc_ref: "MC 2B",
    gifId: "GIF-P2-ClockDrift",
    mascot: {
      sprite: "math_momonga_detective.png",
      costumeEn: "Hour-Drift Detective Momonga",
      costumeZh: "時針漂移神探飛鼠",
      actionEn: "Zooms in on the hour hand at 2:45 so nobody gets tricked into saying 3:45!"
    },
    deep: {
      inFocusEn: "Momonga glances at the wall clock during afternoon snack: the long minute hand points at 9, and the short hour hand is super close to 3! Is snack time 2:45 p.m. or 3:45 p.m.?",
      inFocusZh: "飛鼠食下午茶時望一望掛牆鐘：長分針指住 9 字，短時針已經好貼近 3 字！究竟而家係下午 2:45 定係 3:45？",
      bridgeEn: "Pictorial Gear-Drift Law: at `2:45`, 45 out of 60 minutes (`3/4` of an hour) have passed, so the hour hand has drifted `3/4` of the way from 2 toward 3 — it has NOT reached 3 yet! Still the `2` o'clock hour: `2:45`.",
      bridgeZh: "時針同步漂移原理：去到 `45 分` 已經過咗一小時嘅四分之三，所以短時針會由 2 行咗四分之三格去貼近 3，但「未踏正 3」！未過 12 都仲係 2 點幾，即 `2:45 p.m.`。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Splitting a 45-Minute Interval Within 1 Hour (2:10 → 2:55)",
        total: 45,
        diff: 0,
        bars: [
          { label: "2:10 to 2:30 (20 min)", units: 20, extra: 0, color: "#1d4ed8" },
          { label: "2:30 to 2:55 (25 min)", units: 25, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Count minutes by 5s", labelZh: "五個五個數分鐘", expr: "Minute hand on 9 → 9 × 5 = 45 minutes", color: "#1d4ed8" },
        { labelEn: "Check hour-hand gap", labelZh: "睇時針過咗 3 未", expr: "Just before 3 (still between 2 and 3) → 2:45 p.m.", color: "#dc2626" },
        { labelEn: "Find duration (≤ 60 min)", labelZh: "計一小時內時段", expr: "2:50 to 3:15 → (10 min to 3:00) + 15 min = 25 min", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Reading 2:45 or 2:55 as 3:45 or 3:55 because the hour hand looks almost on 3!",
        wrongZh: "喺 45 分或 55 分時，見短時針好近 3 字就讀錯做 3:45 或 3:55！",
        rightEn: "When minutes are 40..59, the hour hand is ALWAYS just BEFORE the next hour number → take the earlier hour!",
        rightZh: "凡係 40 至 59 分，短時針一定好貼近下一個字但「未到」，記得讀前一個鐘數！",
        whyEn: "At 3:45, the hour hand would already have moved three-quarters past 3, standing close to 4!",
        whyZh: "如果真係 3:45，短時針早就過咗 3 字去貼近 4 字喇！"
      }
    }
  },

  "P2-13": {
    mc_ref: "MC 2B",
    gifId: null,
    mascot: {
      sprite: "shisa_sparkle.png",
      costumeEn: "Banknote Teller Shisa",
      costumeZh: "紙幣兌換員獅薩",
      actionEn: "Exchanges crisp $100 red notes into equal stacks of $20 blue notes!"
    },
    deep: {
      inFocusEn: "Rakko brings a red $100 HK banknote to Shisa's booth to exchange it all into blue $20 banknotes for game tokens, and also counts a wallet holding $500, $100, $50, and $20. How many $20 notes equal $100?",
      inFocusZh: "海獺勇者攞住一張紅色 $100 港幣去搵獅薩全部唱散做藍色 $20 紙幣，順手點算銀包入面一張 $500、一張 $100、一張 $50 同一張 $20。一張 $100 可以換幾多張 $20？",
      bridgeEn: "Pictorial Equal-Value Exchange Bar: one `$100` whole bar aligns exactly with five `$20` unit bars (`20, 40, 60, 80, 100`). Note exchange preserves total value (`= $100`), unlike shopkeeper's change (`找贖`).",
      bridgeZh: "圖像「等值兌換棒」：一條 `$100` 總棒剛好對齊 5 格 `$20`（20、40、60、80、100）。注意「兌換」係總金額不變（一換五都係 $100），唔係買嘢扣錢嘅「找贖」。",
      barPreset: {
        mode: "partwhole",
        titleEn: "HK Banknotes in Wallet ($500 + $100 + $50 + $20 = $670)",
        total: 670,
        diff: 0,
        bars: [
          { label: "$500 + $100 Notes", units: 600, extra: 0, color: "#1d4ed8" },
          { label: "$50 + $20 Notes", units: 70, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Sum wallet high-to-low", labelZh: "由大面額加到細面額", expr: "$500 + $100 + $50 + $20 = $670 (≤ $1000)", color: "#1d4ed8" },
        { labelEn: "Skip-count $20s to $100", labelZh: "二十二十數到一百", expr: "$20 × 5 = $100 ⇒ exchanges for five $20 notes", color: "#0f766e" },
        { labelEn: "Verify equal value", labelZh: "核對兌換前後等值", expr: "Before = $100, After = 5 × $20 = $100", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Subtracting $100 − $20 = $80 when asked 'How many $20 notes can a $100 note exchange for?'",
        wrongZh: "題目問「一張 $100 可兌換幾多張 $20」，卻當成買 $20 嘢計減數 $100 − $20 = 80。",
        rightEn: "Exchange asks how many $20s pack into $100: 100 ÷ 20 (or 20 × 5 = 100) → 5 notes.",
        rightZh: "兌換係問幾多張 $20 加埋等於 $100：20 × 5 = 100 → 答 5 張。",
        whyEn: "Exchanging currency swaps one large note for smaller notes of the exact same total value.",
        whyZh: "唱錢兌換冇買嘢使錢，換完出嚟嘅紙幣加埋一定要等返原來張大銀紙嘅面值。"
      }
    }
  },

  "P2-14": {
    mc_ref: "MC 2B",
    gifId: null,
    mascot: {
      sprite: "chii_beetle_suit.png",
      costumeEn: "Chart Sticker Chiikawa",
      costumeZh: "象形圖貼紙員吉伊卡哇",
      actionEn: "Checks the '1 icon = 1' key first and lines icons up neatly to compare rows!"
    },
    deep: {
      inFocusEn: "Class 2A votes for favourite fruit in a pictogram (`Key: Each fruit icon stands for 1 pupil`): Apple has 5 icons, Pear has 3 icons, and Mango has 6 icons. How many more votes did Mango get than Pear?",
      inFocusZh: "2A 班投選最喜愛生果畫成象形圖（圖例：每個生果圖案代表 1 人）：蘋果有 5 個圖、梨有 3 個圖、芒果有 6 個圖。芒果比梨多幾多票？",
      bridgeEn: "Pictorial 1-to-1 icon rows act directly as a Comparison Bar Model! Draw a vertical match-line after Pear's 3rd icon: Mango sticks out by 3 extra icons (`6 − 3 = 3 votes`), and total class votes = `5 + 3 + 6 = 14`.",
      bridgeZh: "一對一象形圖本身就係一條「比較棒形圖」！喺梨第 3 個圖後面畫條對齊虛線，即見芒果突咗 3 個圖出嚟（`6 − 3 = 多 3 票`），全班總票數 = `5 + 3 + 6 = 14`。",
      barPreset: {
        mode: "comparison",
        titleEn: "1-to-1 Pictogram Row Comparison (Mango 6 vs Pear 3)",
        total: 9,
        diff: 3,
        bars: [
          { label: "Mango Icons (6 votes)", units: 6, extra: 0, color: "#d97706" },
          { label: "Pear Icons (3 votes)", units: 3, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Read the Key first", labelZh: "第一步必睇圖例", expr: "1 icon = 1 pupil (P.2 one-to-one key)", color: "#1d4ed8" },
        { labelEn: "Compare Mango vs Pear", labelZh: "兩行相減求差距", expr: "6 − 3 = 3 more votes", color: "#d97706" },
        { labelEn: "Find total votes", labelZh: "求全班總人數", expr: "5 + 3 + 6 = 14 pupils altogether", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Adding 6 + 3 = 9 when asked 'How many MORE votes did Mango get than Pear?'",
        wrongZh: "題目問「芒果比梨多幾票」，見到個「多」字就走去加 6 + 3 = 9。",
        rightEn: "'How many more / fewer' compares two rows → subtract: 6 − 3 = 3.",
        rightZh: "凡係問「多幾多／少幾多」都係比較差距 → 用大減細：6 − 3 = 3。",
        whyEn: "The first 3 Mango votes match Pear's 3 votes; only the extra overhang beyond 3 is the difference.",
        whyZh: "頭 3 票大家打和，只有突出嚟嗰截先係多出嘅票數。"
      }
    }
  },

  "P3-01": {
    mc_ref: "MC 3A",
    gifId: null,
    mascot: {
      sprite: "math_usagi_wizard.png",
      costumeEn: "Ten-Thousand Wizard Usagi",
      costumeZh: "萬位魔法師烏薩奇",
      actionEn: "Guards interior zeros inside 5-digit stadium numbers so columns never collapse!"
    },
    deep: {
      inFocusEn: "An athletics stadium scoreboard shows `3 ten-thousands, 0 thousands, 5 hundreds, 0 tens, and 7 ones` spectators. How do we write this 5-digit number in figures and words without dropping zeros?",
      inFocusZh: "運動場大銀幕顯示入場人數係「3 個萬、0 個千、5 個百、0 個十同 7 個一」。點樣用阿拉伯數字同文字準確寫出呢個五位數而唔漏零？",
      bridgeEn: "Pictorial 5-column Place-Value Frame `TTh | Th | H | T | O` (`萬｜千｜百｜十｜個`): fill every slot first (`3 | 0 | 5 | 0 | 7` → `30 507`), so no empty column vanishes!",
      bridgeZh: "先畫五格位值框 `萬｜千｜百｜十｜個`，逐格填落去（`3 | 0 | 5 | 0 | 7` → `30 507`），有框托住就永遠唔會寫少個零變成四位數！",
      barPreset: {
        mode: "partwhole",
        titleEn: "5-Digit Place-Value Partition (30 000 + 500 + 7 = 30 507)",
        total: 30507,
        diff: 0,
        bars: [
          { label: "3 Ten-Thousands (30 000)", units: 30000, extra: 0, color: "#1d4ed8" },
          { label: "5 Hundreds + 7 Ones (507)", units: 507, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Draw 5 slots TTh..O", labelZh: "畫齊萬至個五格", expr: "_ _ _ _ _  →  3  0  5  0  7", color: "#1d4ed8" },
        { labelEn: "Check interior zeros", labelZh: "核對中間佔位零", expr: "0 in thousands + 0 in tens → 30 507 (5 digits!)", color: "#dc2626" },
        { labelEn: "Compare from left", labelZh: "由最左萬位比大細", expr: "30 507 > 29 999 (since 3 ten-thousands > 2 ten-thousands)", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Dropping interior zeros: writing 'thirty thousand, five hundred and seven' as 3507 or 3057.",
        wrongZh: "漏寫中間霸位嘅零：將「三萬零五百零七」寫成 3507 或 3057。",
        rightEn: "A number in the ten-thousands MUST have 5 digits: 30 507.",
        rightZh: "去到「萬位」必定有齊 5 個數字位，寫完數一數夠唔夠 5 個位：30 507。",
        whyEn: "3057 has only 4 digits — its '3' slid down to the thousands place (three thousand, not thirty thousand!).",
        whyZh: "3057 得四個位，個 3 跌咗落千位變成三千幾，足足少咗兩萬七千幾人！"
      }
    }
  },

  "P3-02": {
    mc_ref: "MC 3A",
    gifId: null,
    mascot: {
      sprite: "usagi_gold_happy.png",
      costumeEn: "Area-Box Multiplier Usagi",
      costumeZh: "面積分拆乘數師烏薩奇",
      actionEn: "Splits 3-digit numbers into H + T + O boxes so every carry lands cleanly!"
    },
    deep: {
      inFocusEn: "The school orders 3 cartons of exercise books, with 246 books in each carton (plus 15 loose display books not in cartons — wait, the question asks ONLY for the books inside the 3 cartons!). How many books in the cartons?",
      inFocusZh: "學校訂咗 3 箱練習簿，每箱有 246 本（展覽枱另有 15 本樣本唔喺箱入面——留意題目只問「3 箱入面共有幾多本」！）。箱入面有幾多本？",
      bridgeEn: "Marshall Cavendish Place-Value Area Model splits `246 × 3` into three crystal-clear boxes: `[200 × 3 = 600] + [40 × 3 = 120] + [6 × 3 = 18] = 738`, showing *why* column carries work!",
      bridgeZh: "新加坡 MC「位值面積分拆圖」將 `246 × 3` 拆成三格：`[200 × 3 = 600] + [40 × 3 = 120] + [6 × 3 = 18] = 738`，一眼睇穿直式進位背後嘅道理！",
      barPreset: {
        mode: "partwhole",
        titleEn: "3-Digit × 1-Digit Place-Value Split (246 × 3 = 600 + 120 + 18 = 738)",
        total: 738,
        diff: 0,
        bars: [
          { label: "Hundreds Part (200 × 3)", units: 600, extra: 0, color: "#1d4ed8" },
          { label: "Tens + Ones Part (46 × 3)", units: 138, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Multiply ones", labelZh: "先乘個位", expr: "6 × 3 = 18 → write 8, carry 1 ten", color: "#dc2626" },
        { labelEn: "Multiply tens + carry", labelZh: "再乘十位加進位", expr: "4 × 3 + 1 = 13 tens → write 3, carry 1 hundred", color: "#1d4ed8" },
        { labelEn: "Multiply hundreds + carry", labelZh: "最後乘百位加進位", expr: "2 × 3 + 1 = 7 hundreds ⇒ 738", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "In 204 × 3: writing 6 × ... wait: 4×3=12, then doing (0+1)×3 = 3 to get 632 instead of 612!",
        wrongZh: "計 `204 × 3` 時：個位 4×3=12 進 1，十位竟然將 (0+1)×3 計成 3 得出 632（正確係 0×3+1 = 1 → 612）！",
        rightEn: " ALWAYS multiply first, THEN add the carried digit: (0 × 3) + 1 = 1 → 612.",
        rightZh: "鐵律永遠係「先乘、後加進位」：(0 × 3) + 1 = 1 → 612。",
        whyEn: "The carried 1 ten was already produced by 4 × 3 = 12; multiplying it by 3 again triples it illegally!",
        whyZh: "進上去嗰 1 個十已經係乘完出嚟嘅結果，再乘多次 3 就無端端變大咗三倍！"
      }
    }
  },

  "P3-03": {
    mc_ref: "MC 3A",
    gifId: "GIF-P3-RemainderContext",
    mascot: {
      sprite: "math_momonga_detective.png",
      costumeEn: "Remainder Judge Momonga",
      costumeZh: "餘數判官飛鼠",
      actionEn: "Decides whether leftover items stay behind (full boxes) or need +1 extra van!"
    },
    deep: {
      inFocusEn: "Same division `100 ÷ 8 = 12 R 4`, two different real-life stories! Story A: Packing 100 badges into FULL boxes of 8. Story B: Putting 100 students into 8-seat vans for a picnic. Why are the two final answers 12 and 13?",
      inFocusZh: "同一條除式 `100 ÷ 8 = 12 餘 4`，兩個唔同故事！故事 A：100 個襟章每 8 個裝滿一盒，可裝滿幾盒？故事 B：100 個學生坐 8 人小巴去旅行，最少要幾架車？點解答案一個係 12、一個係 13？",
      bridgeEn: "Pictorial Split-Screen Bar: `12` full blocks of `8` (`96`) + remainder `[4]`. For FULL boxes, `4` badges cannot fill a box → `12`. For VANS/SEATS, you cannot leave `4` children behind → `12 + 1 = 13` vans!",
      bridgeZh: "圖像雙鏡對照：12 格滿 `[8]`（共 96）加尾數 `[4]`。問「裝滿幾盒」時 4 個裝唔滿一盒 → 答 `12`；問「要幾架車／幾張枱」時唔可以丟低 4 個同學唔理 → 必須加多 1 架答 `13`！",
      barPreset: {
        mode: "partwhole",
        titleEn: "Remainder Context Bar: 100 ÷ 8 = 12 Full Groups + 4 Leftover",
        total: 100,
        diff: 0,
        bars: [
          { label: "12 Full Vans × 8 Seats (96)", units: 96, extra: 0, color: "#1d4ed8" },
          { label: "4 Remaining Pupils (Need 13th Van!)", units: 4, extra: 0, color: "#dc2626" }
        ]
      },
      workedLines: [
        { labelEn: "Divide from the left", labelZh: "由高位開始做短除／長除", expr: "100 ÷ 8 = 12 remainder 4", color: "#1d4ed8" },
        { labelEn: "Case A: Full containers", labelZh: "情況 A：問裝滿容器", expr: "Keep quotient only → 12 full boxes", color: "#0f766e" },
        { labelEn: "Case B: Vehicles / seats", labelZh: "情況 B：人人要有車坐", expr: "Remainder > 0 → 12 + 1 = 13 vans needed", color: "#dc2626" }
      ],
      trapRadar: {
        wrongEn: "Answering '12 vans' for 100 children in 8-seat vans (stranding 4 children at school!).",
        wrongZh: "100 個學生坐 8 人車照寫商數「12 架」（留低 4 個學生喺校門冇車上！）。",
        rightEn: "Check what happens to the remainder: people/fragile cargo round UP to 12 + 1 = 13 vans.",
        rightZh: "做完除法必問自己「餘數點處理？」——載人載貨一有餘數就要加 1 變 13 架。",
        whyEn: "12 vans hold at most 12 × 8 = 96 pupils, which is 4 seats short of 100.",
        whyZh: "12 架車最多只載到 96 人，未夠 100 個位。"
      }
    }
  },

  "P3-04": {
    mc_ref: "MC 3A",
    gifId: null,
    mascot: {
      sprite: "rakko_cape1.png",
      costumeEn: "Order-of-Ops Knight Rakko",
      costumeZh: "四則劍客海獺勇者",
      actionEn: "Clears brackets with first strike, ×/÷ second, and +/− last!"
    },
    deep: {
      inFocusEn: "Chiikawa buys 1 pencil case for $4 and 3 notebooks at $6 each: `4 + 6 × 3`. Momonga calculates left-to-right `(4 + 6) × 3 = $30`, while Rakko gets `$22`. Who paid the right bill?",
      inFocusZh: "吉伊卡哇買咗 1 個 $4 筆袋同 3 本每本 $6 嘅簿，列式 `4 + 6 × 3`。飛鼠由左至右順算 `(4 + 6) × 3 = $30`，海獺勇者計出 `$22`。邊個先啱？",
      bridgeEn: "Draw the Bar Model of the shopping basket: `[ $4 ] + [ $6 ][ $6 ][ $6 ]`. You clearly see ONE `$4` item and THREE `$6` items (`$18`), making `$22`! Doing `4 + 6` first falsely turns it into 3 pencil cases AND 3 notebooks (`$30`)!",
      bridgeZh: "畫出購物籃棒形圖：`[ $4 ] + [ $6 ][ $6 ][ $6 ]`，一眼見到只有 1 件 $4 加 3 件 $6（$18）合共 `$22`！如果先加 `4 + 6` 再乘 3，就會變成買咗 3 套「筆袋連簿」（$30），完全錯晒！",
      barPreset: {
        mode: "partwhole",
        titleEn: "Why × Comes Before + : 1 Pencil Case ($4) + 3 Notebooks (3 × $6)",
        total: 22,
        diff: 0,
        bars: [
          { label: "1 Single Item ($4)", units: 4, extra: 0, color: "#b45309" },
          { label: "Bundle of 3 × $6 ($18)", units: 18, extra: 0, color: "#1d4ed8" }
        ]
      },
      workedLines: [
        { labelEn: "Priority 1: Brackets ( )", labelZh: "第一優先：先計括號", expr: "In (18 + 6) ÷ 3 − 2 → 24 ÷ 3 − 2", color: "#7c3aed" },
        { labelEn: "Priority 2: × and ÷", labelZh: "第二優先：先乘除", expr: "In 4 + 6 × 3 → bundle 6 × 3 = 18 first", color: "#1d4ed8" },
        { labelEn: "Priority 3: + and − (L→R)", labelZh: "第三優先：後加減（左至右）", expr: "4 + 18 = 22", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Blindly calculating left-to-right: 4 + 6 × 3 → 10 × 3 = 30; or in 20 − 8 + 5 doing 8 + 5 first (= 7).",
        wrongZh: "不理乘除優先盲目由左算到右：`4 + 6 × 3 = 30`；或者喺同級加減 `20 − 8 + 5` 先計咗 `8 + 5` 得 `7`。",
        rightEn: "×/÷ before +/− (`4 + 18 = 22`); when ONLY + and − remain, work strictly left-to-right (`20 − 8 + 5 = 12 + 5 = 17`).",
        rightZh: "先乘除後加減（`4 + 18 = 22`）；剩返同級加減（或同級乘除）時，必須由左至右算（`12 + 5 = 17`）。",
        whyEn: "Multiplication is a bundled group, whereas −8 and +5 are separate steps starting from 20.",
        whyZh: "乘號代表幾組捆綁一齊所以要先拆；而 `− 8 + 5` 係減完 8 再加返 5，唔係減去 (8+5)。"
      }
    }
  },

  "P3-05": {
    mc_ref: "MC 3B",
    gifId: "GIF-P3-EquivFrac",
    mascot: {
      sprite: "hachi_pea_pod.png",
      costumeEn: "Fraction Slicer Hachiware",
      costumeZh: "分數切餅師八字貓",
      actionEn: "Aligns equal-length chocolate bars to prove 1/2, 2/4, and 4/8 cover the exact same length!"
    },
    deep: {
      inFocusEn: "Usagi eats 1/2 of a melon roll, and Chiikawa cuts an identical roll into 8 equal slices and eats 4/8. Momonga claims Chiikawa ate four times as much because '4 is bigger than 1'. Is Momonga right?",
      inFocusZh: "烏薩奇食咗條蜜瓜卷嘅 1/2，吉伊卡哇將另一條一模一樣嘅卷切成 8 等份食咗 4/8。飛鼠話 4 大過 1 所以吉伊卡哇食多四倍——飛鼠講得啱唔啱？",
      bridgeEn: "Pictorial Aligned Fraction Strips: slice the `1/2` bar in half twice — the shaded zone never grows or shrinks, yet the cuts turn `1/2` into `2/4` and `4/8`! Same-denominator addition `3/8 + 2/8 = 5/8` counts eighths (slice size `/8` stays fixed).",
      bridgeZh: "圖像對齊分數帶：將 `1/2` 嗰條每格再對切，塗色長度完全冇變過，只係格數變細咗，所以 `1/2 = 2/4 = 4/8` 一樣咁多！同分母加法 `3/8 + 2/8 = 5/8` 係數緊幾多件「八分之一」，分母（每件大細）唔會變。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Like-Denominator Fraction Bar (3/8 + 2/8 = 5/8 of 8 Equal Slices)",
        total: 8,
        diff: 0,
        bars: [
          { label: "Shaded Slices (3/8 + 2/8 = 5/8)", units: 5, extra: 0, color: "#1d4ed8" },
          { label: "Unshaded Slices Left (3/8)", units: 3, extra: 0, color: "#cbd5e1" }
        ]
      },
      workedLines: [
        { labelEn: "Check equal parts of 1 whole", labelZh: "確認同一整體等份", expr: "Denominator 8 = 8 equal slices in 1 whole roll", color: "#1d4ed8" },
        { labelEn: "Visual equivalence", labelZh: "對齊分數帶睇等值", expr: "1/2 = 2/4 = 4/8 (same shaded length!)", color: "#0f766e" },
        { labelEn: "Add numerators only", labelZh: "同分母只加減分子", expr: "3/8 + 2/8 = (3 + 2)/8 = 5/8 (≤ 1)", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Adding denominators too: 3/8 + 2/8 = 5/16; or thinking 1/8 > 1/4 because 8 > 4.",
        wrongZh: "連分母都照加：`3/8 + 2/8 = 5/16`；或者見 8 大過 4 就以為 `1/8 > 1/4`。",
        rightEn: "Keep denominator 8 fixed (`3/8 + 2/8 = 5/8`); same numerator means MORE cuts = SMALLER piece (`1/8 < 1/4`).",
        rightZh: "同分母加減分母不變（`5/8`）；分子相同時，分母越大代表切得越碎，每件越細（`1/8 < 1/4`）。",
        whyEn: "Sharing 1 cake among 8 people gives each person half as much as sharing among 4 people!",
        whyZh: "同一個蛋糕 8 個人分，每人分到嗰件當然細過 4 個人分！"
      }
    }
  },

  "P3-06": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "math_hachi_architect.png",
      costumeEn: "Rail-Track Architect Hachiware",
      costumeZh: "平行路軌建築師八字貓",
      actionEn: "Uses twin arrow chevrons for parallel pairs and square corners for perpendicular lines!"
    },
    deep: {
      inFocusEn: "Hachiware designs three road signs with 4 straight sides: Sign A has ONLY the top and bottom edges parallel; Sign B has TWO pairs of parallel opposite sides; Sign C has 4 equal slanted sides. Name each quadrilateral!",
      inFocusZh: "八字貓設計三塊四邊形路牌：A 牌「只有」上下一組對邊平行；B 牌有「兩組」對邊平行；C 牌四條斜邊一樣長。呢三種四邊形英文同中文叫咩名？",
      bridgeEn: "Concrete train-track test (parallel lines stay a fixed distance apart and never meet; perpendicular lines meet at a `∟` right angle) → Count parallel pairs: `1 pair ONLY` = Trapezium (`梯形`), `2 pairs` = Parallelogram (`平行四邊形`), `4 equal sides` = Rhombus (`菱形`).",
      bridgeZh: "火車軌測試（平行線永不相交；垂直線相交成直角 `∟`） → 數有幾多組平行對邊：「只有 1 組」係梯形（Trapezium）、「有 2 組」係平行四邊形（Parallelogram）、「四邊相等」係菱形（Rhombus）。",
      barPreset: {
        mode: "comparison",
        titleEn: "Parallel Opposite-Side Pairs: Parallelogram (2 Pairs) vs Trapezium (1 Pair)",
        total: 3,
        diff: 1,
        bars: [
          { label: "Parallelogram / Rhombus (2 Parallel Pairs)", units: 2, extra: 0, color: "#1d4ed8" },
          { label: "Trapezium (Exactly 1 Parallel Pair)", units: 1, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Check perpendicular (⊥)", labelZh: "檢查垂直線", expr: "Lines meeting at a right angle (∟) are perpendicular", color: "#64748b" },
        { labelEn: "1 pair parallel only", labelZh: "只有一組對邊平行", expr: "Trapezium (梯形) — use UK/HK spelling 'trapezium'", color: "#0f766e" },
        { labelEn: "2 pairs parallel", labelZh: "兩組對邊分別平行", expr: "Parallelogram (平行四邊形); if all 4 sides equal → Rhombus (菱形)", color: "#1d4ed8" }
      ],
      trapRadar: {
        wrongEn: "Calling a parallelogram a trapezium, or writing US 'trapezoid' in HK exams.",
        wrongZh: "將有兩組平行邊嘅平行四邊形當成梯形，或者寫咗美式英文 `trapezoid`。",
        rightEn: "In HK/MC syllabus, a trapezium has EXACTLY ONE pair of parallel sides (and is spelled 'trapezium').",
        rightZh: "香港及新加坡課程規定：梯形「只有一組」對邊平行，英文統一用 `trapezium`。",
        whyEn: "Once the second pair of sides also becomes parallel, the shape graduates from trapezium to parallelogram.",
        whyZh: "一旦連左右嗰組邊都平行埋，就有兩組平行對邊，屬於平行四邊形而唔係梯形。"
      }
    }
  },

  "P3-07": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "chii_beetle_suit.png",
      costumeEn: "Triangle Ranger Chiikawa",
      costumeZh: "三角形巡邏員吉伊卡哇",
      actionEn: "Checks tick marks on all 3 sides AND tests the widest corner against a right angle!"
    },
    deep: {
      inFocusEn: "Chiikawa folds a square origami sheet diagonally in half! The resulting triangle has a crisp square corner AND two equal shorter sides. Can one triangle belong to TWO families at once?",
      inFocusZh: "吉伊卡哇將一張正方形摺紙沿對角線對摺成三角形！呢個三角形既有一個方角，又有兩條一樣長嘅短邊。一個三角形可唔可以同時有兩個身份？",
      bridgeEn: "Dual-Lens Classification (no protractor needed!): Lens 1 counts equal sides (`3` equilateral `等邊`, `2+` isosceles `等腰`, `0` scalene `不等邊`); Lens 2 tests the biggest corner against a square card (`∟` right-angled `直角`, wider = obtuse, all sharper = acute). Origami half-square = Right-angled Isosceles Triangle!",
      bridgeZh: "雙重分類眼鏡（唔使量角器！）：第一副睇「邊長」（三邊等長＝等邊、兩邊等長＝等腰、三邊唔同＝不等邊）；第二副用方角卡度最大嗰隻角（有方角＝直角三角形）。正方形對摺出嚟嗰個同時係「等腰直角三角形」！",
      barPreset: {
        mode: "comparison",
        titleEn: "Equal-Sides Count Across Triangle Types (3 vs 2)",
        total: 5,
        diff: 1,
        bars: [
          { label: "Equilateral Triangle (3 Equal Sides)", units: 3, extra: 0, color: "#1d4ed8" },
          { label: "Isosceles Triangle (2 Equal Sides)", units: 2, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Lens 1: Compare 3 sides", labelZh: "按邊長分類", expr: "3 equal = Equilateral; 2 equal = Isosceles; 0 equal = Scalene", color: "#1d4ed8" },
        { labelEn: "Lens 2: Test widest corner", labelZh: "按直角卡比角", expr: "1 right angle = Right-angled; 1 wider = Obtuse-angled", color: "#0f766e" },
        { labelEn: "Combine both labels", labelZh: "雙重身份合一", expr: "1 square corner + 2 equal legs = Right-angled isosceles △", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Thinking a triangle with 1 acute angle is automatically an 'acute-angled triangle', or thinking equilateral cannot be isosceles.",
        wrongZh: "見到有一隻銳角就即刻話係銳角三角形（其實每個三角形都至少有兩隻銳角！）。",
        rightEn: "Always test the LARGEST angle of the triangle: ALL THREE angles must be acute for an acute-angled triangle!",
        rightZh: "一定要搵出三角形入面「最大嗰隻角」嚟試：三隻角全部細過直角，先至係銳角三角形！",
        whyEn: "Even an obtuse or right-angled triangle still has two acute angles at its tips.",
        whyZh: "就算係直角或鈍角三角形，另外兩個尖角一樣係銳角，所以唔可以淨睇一隻角就落結論。"
      }
    }
  },

  "P3-08": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "math_usagi_sprinter.png",
      costumeEn: "1000m Track Sprinter Usagi",
      costumeZh: "一千米飛毛腿烏薩奇",
      actionEn: "Runs 1000 metres to complete 1 km and zooms down to tiny 1 mm ruler ticks!"
    },
    deep: {
      inFocusEn: "Usagi jogs `3 km 45 m` along the river trail, while Rakko sprints `3450 m` on the stadium track. Who ran further, and how many millimetres thick is a `4 cm` dictionary?",
      inFocusZh: "烏薩奇沿河畔跑咗 `3 km 45 m`，海獺勇者喺運動場跑咗 `3450 m`。邊個跑得遠啲？另外一本厚 `4 cm` 嘅字典即係厚幾多毫米（mm）？",
      bridgeEn: "Metric Bridge of 1000s (plus the 10-step inside a cm): `1 km = 1000 m`, `1 m = 1000 mm`, and `1 cm = 10 mm`. So `3 km 45 m = 3000 m + 45 m = 3045 m` (watch the tens-hundreds placeholder zero!), meaning `3450 m > 3045 m`.",
      bridgeZh: "千進與十進度量橋：`1 km = 1000 m`、`1 m = 1000 mm`，而間尺每一小格 `1 cm = 10 mm`。所以 `3 km 45 m = 3000 + 45 = 3045 m`（百位要補 0！），一比就知 `3450 m > 3045 m`。",
      barPreset: {
        mode: "comparison",
        titleEn: "Comparing Distances in Metres (Rakko 3450 m vs Usagi 3045 m)",
        total: 6495,
        diff: 405,
        bars: [
          { label: "Rakko (3450 m)", units: 3450, extra: 0, color: "#1d4ed8" },
          { label: "Usagi (3 km 45 m = 3045 m)", units: 3045, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Convert km → m (×1000)", labelZh: "公里轉米乘一千", expr: "1 km = 1000 m ⇒ 3 km 45 m = 3000 + 45 = 3045 m", color: "#1d4ed8" },
        { labelEn: "Compare in metres", labelZh: "同以米作比較", expr: "3450 m > 3045 m (Rakko ran 405 m further)", color: "#0f766e" },
        { labelEn: "cm ↔ mm & m ↔ mm", labelZh: "厘米與毫米換算", expr: "1 cm = 10 mm (4 cm = 40 mm); 1 m = 1000 mm", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Using ×100 for km→m (`3 km = 300 m`) because P.2 taught `1 m = 100 cm`, or writing `3 km 45 m = 345 m`.",
        wrongZh: "記慣二年級 `1 m = 100 cm` 就將 `1 km` 當成 `100 m`，或者將 `3 km 45 m` 漏零寫成 `345 m` 或 `3450 m`。",
        rightEn: "'kilo-' always means 1000 (3 zeros!): 3 km + 45 m = 3000 + 45 = 3045 m.",
        rightZh: "`kilo-`（千）永遠代表 1000（三個零！）：`3000 + 45 = 3045 m`。",
        whyEn: "45 m has 0 hundreds of metres, so the hundreds place in 3_45 m must be held by 0.",
        whyZh: "45 米唔夠一百米，所以百位必須由 0 守住寫成 3045 m。"
      }
    }
  },

  "P3-09": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "kuri_cup.png",
      costumeEn: "24-Hour Stationmaster Kurimanju",
      costumeZh: "廿四小時站長栗子饅頭",
      actionEn: "Translates afternoon railway digital boards by adding or subtracting 12 hours!"
    },
    deep: {
      inFocusEn: "The train departure board flashes `16:40`, and a sprint stopwatch reads `3 minutes 15 seconds`. What time is `16:40` on a 12-hour a.m./p.m. clock, and how many seconds was the sprint?",
      inFocusZh: "火車站電子牌顯示開車時間 `16:40`，而跑錶顯示 `3 分 15 秒`。`16:40` 用十二小時制（上／下午）應該點讀？跑錶又即係幾多秒？",
      bridgeEn: "Pictorial 00:00–24:00 Timeline Ribbon: `00:00..11:59` is morning (`a.m.`); from `13:00..23:59`, hours keep counting past 12 noon, so subtract 12 from the hour (`16 − 12 = 4` → `4:40 p.m.`). And `1 min = 60 s` (not 100 s!).",
      bridgeZh: "圖像 24 小時時間軸：過咗中午 `12:00` 之後時數繼續由 13 數到 23，所以 `16:40` 將小時減 12（`16 − 12 = 4`）就變返 `下午 4:40 (4:40 p.m.)`；秒數換算記實 `1 分鐘 = 60 秒`！",
      barPreset: {
        mode: "partwhole",
        titleEn: "Converting Minutes & Seconds (3 min 15 s = 180 s + 15 s = 195 s)",
        total: 195,
        diff: 0,
        bars: [
          { label: "3 Minutes (3 × 60 s = 180 s)", units: 180, extra: 0, color: "#1d4ed8" },
          { label: "Extra Seconds (15 s)", units: 15, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "24-hour → 12-hour p.m.", labelZh: "廿四小時轉下午時間", expr: "16:40 → 16 − 12 = 4 ⇒ 4:40 p.m.", color: "#1d4ed8" },
        { labelEn: "Morning leading zero", labelZh: "上午補零寫法", expr: "7:25 a.m. in 24-hour time = 07:25 (4 digits)", color: "#b45309" },
        { labelEn: "Minutes to seconds (×60)", labelZh: "分鐘轉秒乘六十", expr: "3 × 60 + 15 = 180 + 15 = 195 seconds", color: "#0f766e" }
      ],
      trapRadar: {
        wrongEn: "Writing '16:40 p.m.' (mixing 24-hour digits with p.m.!), or converting 3 min 15 s into 315 s.",
        wrongZh: "寫出「16:40 p.m.」呢種四不像（廿四小時制唔加 a.m./p.m.！），或者當一分鐘有 100 秒寫成 315 秒。",
        rightEn: "Either `16:40` (no p.m.) OR `4:40 p.m.`; and `3 × 60 + 15 = 195 s`.",
        rightZh: "廿四小時制寫 `16:40`（唔寫 p.m.），十二小時制寫 `4:40 p.m.`；秒數以 60 進位：`180 + 15 = 195 秒`。",
        whyEn: "Time runs in cycles of 60 seconds and 12/24 hours, never base-100; and '16' already encodes afternoon.",
        whyZh: "`16` 本身已經代表下午 4 點，再加 `p.m.` 就重複咗；而一分鐘只有 60 秒唔係 100 秒。"
      }
    }
  },

  "P3-10": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "math_chii_scientist.png",
      costumeEn: "Beaker Scientist Chiikawa",
      costumeZh: "量杯實驗員吉伊卡哇",
      actionEn: "Reads the water meniscus at eye level where 1000 mL fills 1 L!"
    },
    deep: {
      inFocusEn: "Chiikawa pours a 750 mL carton of apple juice and a 250 mL cup of sparkling water into a large graduated jug marked in divisions. How many litres of drink are in the jug, and how do we read a 1 L beaker split into 5 equal intervals?",
      inFocusZh: "吉伊卡哇將 750 mL 蘋果汁同 250 mL 梳打水倒落大刻度量杯。量杯入面共有幾多升（L）飲品？如果一個 1 L 量杯分成 5 大格，每一格代表幾多 mL？",
      bridgeEn: "Concrete graduated beaker (`1 L = 1000 mL`): if `1000 mL` is divided into `5` equal gaps, `1 gap = 1000 ÷ 5 = 200 mL`! Pictorial Part-Whole Bar joins `750 mL + 250 mL = 1000 mL = 1 L`.",
      bridgeZh: "實物刻度量杯（`1 L = 1000 mL`）：如果 `1 L`（即 `1000 mL`）平均分成 `5` 格，每格就係 `1000 ÷ 5 = 200 mL`！部分－整體棒合埋 `750 mL + 250 mL = 1000 mL = 1 L`。",
      barPreset: {
        mode: "partwhole",
        titleEn: "Capacity Part-Whole Bar (750 mL + 250 mL = 1000 mL = 1 L)",
        total: 1000,
        diff: 0,
        bars: [
          { label: "Apple Juice (750 mL)", units: 750, extra: 0, color: "#d97706" },
          { label: "Sparkling Water (250 mL)", units: 250, extra: 0, color: "#0284c7" }
        ]
      },
      workedLines: [
        { labelEn: "Convert 1 L to 1000 mL", labelZh: "一升等於一千毫升", expr: "1 L = 1000 mL (2 L 50 mL = 2050 mL)", color: "#1d4ed8" },
        { labelEn: "Find value of 1 tick gap", labelZh: "先計量杯每小格代表幾多", expr: "1000 mL ÷ 5 equal gaps = 200 mL per tick", color: "#0f766e" },
        { labelEn: "Add & convert if asked", labelZh: "相加並按要求轉單位", expr: "750 mL + 250 mL = 1000 mL = 1 L", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Assuming every tick mark on a beaker is 100 mL without counting the intervals, or writing 2 L 50 mL = 250 mL.",
        wrongZh: "唔數格數就亂估量杯每格係 100 mL，或者將 `2 L 50 mL` 漏零寫成 `250 mL`。",
        rightEn: "Count the GAPS between 0 and 1 L (`1000 ÷ gaps`); keep hundreds zero in `2 L 50 mL = 2050 mL`.",
        rightZh: "必先數 0 至 1 L 中間有幾多「格」（`1000 ÷ 格數`）；`2 L 50 mL` 百位補零係 `2050 mL`。",
        whyEn: "Beakers often divide 1000 mL into 4 gaps (250 mL each) or 5 gaps (200 mL each)!",
        whyZh: "量杯好常將 1000 mL 分成 4 格（每格 250 mL）或 5 格（每格 200 mL），唔數清楚格數就會讀錯晒。"
      }
    }
  },

  "P3-11": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "shisa_sparkle.png",
      costumeEn: "Balance-Scale Grocer Shisa",
      costumeZh: "天秤果欄店長獅薩",
      actionEn: "Compares melons on pan balances and reads spring-scale dials in kg and g!"
    },
    deep: {
      inFocusEn: "On Shisa's two-pan balance, a watermelon pushes its pan DOWN while a 1 kg weight sits higher on the other pan; on the spring scale, a pineapple points 2 small ticks past 1 kg (10 ticks per kg). Compare their weights!",
      inFocusZh: "喺獅薩個天秤度，西瓜嗰邊沉落去、1 kg 砝碼嗰邊升起；放菠蘿上磅重計，指針指過 1 kg 之後第 2 小格（每 1 kg 分 10 格）。點讀同比較佢哋嘅重量？",
      bridgeEn: "Concrete pan balance (heavier side sinks!) + spring dial (`1 kg = 1000 g`, so `10 ticks` per kg means `1 tick = 100 g` → `1 kg 200 g = 1200 g`) → Pictorial Comparison Bar in grams (no algebra letters in P.3!).",
      bridgeZh: "實物天秤（重嗰邊沉低！）加彈弓磅面（`1 kg = 1000 g`，分 10 格即每格 `100 g` → 菠蘿重 `1 kg 200 g = 1200 g`） → 統一轉做克（g）畫比較棒（三年級用文字比較，唔用代數字母 x）。",
      barPreset: {
        mode: "comparison",
        titleEn: "Comparing Mass in Grams (Pineapple 1200 g vs Melon Box 850 g)",
        total: 2050,
        diff: 350,
        bars: [
          { label: "Pineapple (1 kg 200 g = 1200 g)", units: 1200, extra: 0, color: "#1d4ed8" },
          { label: "Melon Box (850 g)", units: 850, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Read dial interval", labelZh: "先計磅面每格克數", expr: "1 kg = 1000 g; 1000 g ÷ 10 gaps = 100 g per tick", color: "#1d4ed8" },
        { labelEn: "Convert to grams", labelZh: "統一換成克（g）", expr: "1 kg + 2 × 100 g = 1200 g (compare with 850 g)", color: "#0f766e" },
        { labelEn: "Balance pan logic", labelZh: "天秤高低判輕重", expr: "Lower pan = heavier; level pans = equal weight", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Thinking the HIGHER pan on a balance is heavier, or thinking 850 g > 1 kg because 850 > 1.",
        wrongZh: "見天秤高咗嗰邊以為重啲，或者未轉單位見 850 大過 1 就話 `850 g > 1 kg`。",
        rightEn: "Gravity pulls the HEAVIER object DOWN; and 1 kg = 1000 g, which is heavier than 850 g.",
        rightZh: "重嘅物件會壓低天秤沉落下面；而且 `1 kg = 1000 g`，明顯重過 `850 g`。",
        whyEn: "Just like a playground seesaw, the heavier side always goes down toward the ground.",
        whyZh: "天秤同公園搖搖板一樣，重嗰邊一定向下沉。"
      }
    }
  },

  "P3-12": {
    mc_ref: "MC 3B",
    gifId: null,
    mascot: {
      sprite: "math_momonga_detective.png",
      costumeEn: "Scale & Tally Detective Momonga",
      costumeZh: "正字比例神探飛鼠",
      actionEn: "Counts 5 strokes per 正 character and multiplies grid squares by the axis scale!"
    },
    deep: {
      inFocusEn: "Class 3B records library books borrowed using `正` tallies (`正丅` for Comics) and draws a Bar Chart (`棒形圖（一）`) where 1 grid square stands for 2 books. If the Storybooks bar is 6 squares tall, how many Storybooks vs Comics were borrowed?",
      inFocusZh: "3B 班用「正」字記錄借書數量（漫畫係 `正丅`），再畫成棒形圖（一），每 1 格代表 2 本書。如果故事書條柱高 6 格，故事書同漫畫分別借咗幾多本？",
      bridgeEn: "Concrete stroke tallies (`正 = 5`, `丅 = 2` → `5 + 2 = 7` Comics) → Pictorial scaled Bar Chart (`1 square = 2 books`, so `6 squares = 6 × 2 = 12` Storybooks; `3.5` squares = `7` Comics) → Abstract difference `12 − 7 = 5`.",
      bridgeZh: "實物「正」字筆劃（一個「正」字 5 劃，`正丅 = 5 + 2 = 7` 本漫畫） → 圖像有比例嘅棒形圖（一格代表 2 本，6 格高即 `6 × 2 = 12` 本故事書） → 抽象比較 `12 − 7 = 多 5 本`。",
      barPreset: {
        mode: "comparison",
        titleEn: "Scaled Bar Chart Reading (Storybooks 6×2=12 vs Comics 正丅=7)",
        total: 19,
        diff: 5,
        bars: [
          { label: "Storybooks (6 squares × scale 2)", units: 12, extra: 0, color: "#1d4ed8" },
          { label: "Comics (Tally 正丅 = 5 + 2)", units: 7, extra: 0, color: "#0f766e" }
        ]
      },
      workedLines: [
        { labelEn: "Decode 正 tally", labelZh: "拆解正字筆劃", expr: "正 (5) + 丅 (2) = 7 comics", color: "#0f766e" },
        { labelEn: "Check axis scale FIRST", labelZh: "讀柱前必睇軸上比例", expr: "1 grid square = 2 books → 6 squares × 2 = 12 storybooks", color: "#1d4ed8" },
        { labelEn: "Half-square check", labelZh: "半格代表比例一半", expr: "When 1 square = 2, half a square = 1 (7 books = 3.5 squares)", color: "#b45309" }
      ],
      trapRadar: {
        wrongEn: "Counting 6 grid squares and answering '6 books' while ignoring the axis scale 0, 2, 4, 6, 8...",
        wrongZh: "唔睇縱軸刻度（0, 2, 4, 6...），見條柱有 6 格高就直寫「6 本」。",
        rightEn: "Read the axis number aligned with the bar top (or multiply squares × scale: 6 × 2 = 12 books).",
        rightZh: "由柱頂打橫對過去讀軸上面個數字（或者用格數 × 每格比例：`6 × 2 = 12` 本）。",
        whyEn: "In Bar Charts (I), scales can jump by 1, 2, or 5 per square — counting raw squares misses the multiplier!",
        whyZh: "三年級棒形圖（一）一格可以代表 1、2 或 5，淨數格數唔乘比例就會縮細晒啲數據。"
      }
    }
  },

  "P4-01": {
    mc_ref: "MC 4A", gifId: null,
    mascot: { sprite: "math_shisa_shopkeeper.png", costumeEn: "Box-Grid Shopkeeper Shisa", costumeZh: "面積格乘法店長風獅爺", actionEn: "Splits 2-digit multipliers into tens and ones boxes so partial products never lose their zero!" },
    deep: {
      inFocusEn: "Shisa packs 24 crates of pineapple buns, with 36 buns in each crate. If you multiply 36 × 4 = 144 and 36 × 2 = 72, why is the total 864 instead of 144 + 72 = 216?",
      inFocusZh: "風獅爺裝 24 箱菠蘿包，每箱 36 個。如果計 36 × 4 = 144 同 36 × 2 = 72，點解總數係 864，而唔係 144 + 72 = 216？",
      bridgeEn: "Area-Model Split: 24 is (20 + 4). The second row is 36 × 20 = 720 (72 tens), NOT 36 × 2 = 72 ones! Shifting left one column (or writing the placeholder 0) preserves the tens place.",
      bridgeZh: "面積分拆模型：24 其實係 (20 + 4)。第二行係 36 × 20 = 720（72 個十），唔係 36 × 2 = 72 個一！直式第二行向左移一位（補 0 佔位），就係守住十位嘅價值。",
      barPreset: { mode: "partwhole", partA: 144, partB: 720 },
      workedLines: [
        { labelEn: "Ones partial product", labelZh: "個位部分積", expr: "36 × 4 = 144", color: "#1d4ed8" },
        { labelEn: "Tens partial product", labelZh: "十位部分積（補 0）", expr: "36 × 20 = 720", color: "#c2410c" },
        { labelEn: "Add both areas", labelZh: "兩部分相加", expr: "144 + 720 = 864", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "36 × 24 = 144 + 72 = 216 (forgetting the tens shift).", wrongZh: "36 × 24 = 144 + 72 = 216（乘十位忘記移位補 0）。", rightEn: "36 × 24 = 144 + 720 = 864.", rightZh: "36 × 24 = 144 + 720 = 864。", whyEn: "The digit 2 in 24 stands for 20, so 36 × 2 tens = 72 tens = 720.", whyZh: "24 入面個 2 代表 20，所以乘出嚟係 72 個十，即 720。" }
    }
  },
  "P4-02": {
    mc_ref: "MC 4A", gifId: null,
    mascot: { sprite: "usagi_party.png", costumeEn: "Tour-Bus Captain Usagi", costumeZh: "旅遊巴隊長烏薩奇", actionEn: "Rounds divisors to estimate quotients and checks whether leftover passengers need one extra van!" },
    deep: {
      inFocusEn: "200 pupils go on a picnic in 12-seat minibuses. 200 ÷ 12 gives quotient 16 and remainder 8. Should Captain Usagi book 16 minibuses or 17 minibuses?",
      inFocusZh: "200 個同學坐 12 座小巴去旅行。200 ÷ 12 商係 16、餘 8。烏薩奇隊長應該訂 16 架小巴定 17 架？",
      bridgeEn: "Estimate 2-digit divisors by rounding (12 ≈ 10) to test trial digits, then check the story context: full boxes drop the remainder, whereas seats/vehicles MUST add 1 for the remaining people.",
      bridgeZh: "兩位數除法先用整十估商（12 當 10 試商），計出餘數後睇情境：問「裝滿幾盒」捨去餘數；問「要幾架車載晒所有人」餘下 8 人都要坐車，必須 +1 架！",
      barPreset: { mode: "ratio", ratioA: 4, ratioB: 1, unitVal: 12 },
      workedLines: [
        { labelEn: "Divide by 12", labelZh: "除以 12", expr: "200 ÷ 12 = 16 ... R 8", color: "#1d4ed8" },
        { labelEn: "Check leftover 8 pupils", labelZh: "餘下 8 人仍需座位", expr: "16 + 1 = 17 minibuses", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Answering 16 minibuses and stranding 8 pupils.", wrongZh: "答 16 架小巴，漏低餘下 8 個同學。", rightEn: "16 + 1 = 17 minibuses so all 200 pupils have seats.", rightZh: "16 + 1 = 17 架小巴，確保 200 人全部有位坐。", whyEn: "16 × 12 = 192 seats (< 200); a 17th minibus is required.", whyZh: "16 架只載到 192 人，必須開第 17 架先載得晒。" }
    }
  },
  "P4-03": {
    mc_ref: "MC 4A", gifId: null,
    mascot: { sprite: "math_rakko_master.png", costumeEn: "Prime Swordmaster Rakko", costumeZh: "質數劍師海獺師傅", actionEn: "Tests rectangle tile arrangements — if a number > 1 only makes a single 1×n strip, it is Prime!" },
    deep: {
      inFocusEn: "Rakko arranges 12 tiles into rectangles (1×12, 2×6, 3×4), then tries 13 tiles (only 1×13 works!), and finally looks at 1 single tile. Why is 13 prime, 12 composite, and 1 NEITHER?",
      inFocusZh: "海獺師傅用 12 塊磚砌長方形（砌到 1×12、2×6、3×4），用 13 塊磚只砌到 1×13 一種，最後望住單獨 1 塊磚。點解 13 係質數、12 係合成數，而 1 兩樣都唔係？",
      bridgeEn: "Factor pairs come as rectangle sides! A Prime has EXACTLY 2 distinct factors (1 and itself). A Composite has 3 or more factors. The number 1 has only ONE factor (1), so it is neither prime nor composite.",
      bridgeZh: "因數一對對出現，就好似長方形嘅長同闊！質數「剛好有 2 個不同因數」（1 同自己）；合成數有 3 個或以上因數；而 1 只有「1 個」因數，所以既唔係質數亦唔係合成數。",
      barPreset: { mode: "ratio", ratioA: 3, ratioB: 4, unitVal: 3 },
      workedLines: [
        { labelEn: "Factor pairs of 18", labelZh: "成對列 18 嘅因數", expr: "1×18, 2×9, 3×6 → {1, 2, 3, 6, 9, 18}", color: "#1d4ed8" },
        { labelEn: "Check 29 vs 1", labelZh: "分辨質數與 1", expr: "29 → {1, 29} (Prime); 1 → {1} (Neither!)", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Listing 1 as the smallest prime number, or thinking all odd numbers (like 9, 15) are prime.", wrongZh: "以為 1 係最小質數，或者以為單數（如 9、15）一定係質數。", rightEn: "Smallest prime is 2 (the only even prime!); 9 = 3×3 is composite.", rightZh: "最小質數係 2（唯一雙數質數！）；9 = 3×3 有三個因數係合成數。", whyEn: "Primes need exactly 2 different factors; 1 has only 1 factor.", whyZh: "質數定義必須剛好有兩個不同因數，1 得一個因數所以唔算。" }
    }
  },
  "P4-04": {
    mc_ref: "MC 4B", gifId: null,
    mascot: { sprite: "hachi_cheer.png", costumeEn: "Rhythm Drummer Hachiware", costumeZh: "節拍鼓手八字貓", actionEn: "Uses short division ladders to cut equal ribbon lengths (HCF) and sync drum beats (LCM)!" },
    deep: {
      inFocusEn: "Two lighthouse lamps flash every 12 s and 18 s together at 0 s. When do they flash together next? Why is the answer 36 s instead of 12 × 18 = 216 s?",
      inFocusZh: "兩盞燈塔每 12 秒同 18 秒閃一次，0 秒一齊閃完，幾多秒後再一齊閃？點解答案係 36 秒，而唔係 12 × 18 = 216 秒？",
      bridgeEn: "Short-Division L-Ladder: dividing 12 and 18 by shared factor 6 leaves coprime 2 and 3. HCF = vertical shared divisor (6); LCM = full L-product 6 × 2 × 3 = 36 (avoiding double-multiplying the shared 6!).",
      bridgeZh: "短除法 L 字梯：12 同 18 齊除以公因數 6，底下剩互質嘅 2 同 3。最大公因數 HCF 只乘左邊直行（6）；最小公倍數 LCM 乘晒成個 L 字 6 × 2 × 3 = 36，唔會重複乘多一次個 6！",
      barPreset: { mode: "ratio", ratioA: 2, ratioB: 3, unitVal: 6 },
      workedLines: [
        { labelEn: "Divide by shared factors", labelZh: "短除法除公因數", expr: "(12, 18) ÷ 6 → remaining (2, 3)", color: "#1d4ed8" },
        { labelEn: "HCF (left column)", labelZh: "最大公因數（左直行）", expr: "HCF = 6", color: "#0f766e" },
        { labelEn: "LCM (full L-shape)", labelZh: "最小公倍數（成個 L 乘晒）", expr: "LCM = 6 × 2 × 3 = 36", color: "#6d28d9" }
      ],
      trapRadar: { wrongEn: "Multiplying 12 × 18 = 216 and calling it the LCM.", wrongZh: "直接將 12 × 18 = 216 當做最小公倍數。", rightEn: "Divide out shared factor 6 once: LCM = 6 × 2 × 3 = 36.", rightZh: "公因數 6 只計一次：LCM = 6 × 2 × 3 = 36。", whyEn: "216 is a common multiple, not the LEAST common multiple (216 ÷ 6 = 36).", whyZh: "216 雖然係公倍數，但唔係「最小」公倍數。" }
    }
  },
  "P4-05": {
    mc_ref: "MC 4B", gifId: "GIF-P4-BarCompare",
    mascot: { sprite: "math_usagi_wizard.png", costumeEn: "Comparison Bar-Model Usagi", costumeZh: "比較棒形圖魔法師烏薩奇", actionEn: "Snips off the extra difference (+18) so equal unit bars appear cleanly!" },
    deep: {
      inFocusEn: "Ken and May have 86 stickers altogether. Ken has 18 more stickers than May. Why does 86 ÷ 2 = 43 give the WRONG answer, and what should we snip off first?",
      inFocusZh: "Ken 同 May 合共有 86 張貼紙，Ken 比 May 多 18 張。點解直接 86 ÷ 2 = 43 係錯？我哋應該先剪走邊一截？",
      bridgeEn: "Marshall Cavendish Comparison Bar Model (和差問題): Draw 1 unit for May, and 1 unit + 18 for Ken. Snip off the extra 18 from total 86 first → 2 equal units = 68 → 1 unit (May) = 34, Ken = 34 + 18 = 52!",
      bridgeZh: "新加坡 MC 比較棒形圖（和差問題）：May 畫 1 份，Ken 畫 1 份 + 18。先由總數 86 剪走多出嚟嗰 18 → 剩低剛好 2 等份 = 68 → 1 份（May）= 34，Ken = 34 + 18 = 52！",
      barPreset: { mode: "comparison", unitVal: 34, diff: 18 },
      workedLines: [
        { labelEn: "Snip extra difference", labelZh: "總數剪走多出部分", expr: "2 units = 86 − 18 = 68", color: "#dc2626" },
        { labelEn: "Find 1 equal unit (May)", labelZh: "求 1 等份（May）", expr: "1 unit = 68 ÷ 2 = 34", color: "#1d4ed8" },
        { labelEn: "Restore Ken's bar", labelZh: "加回差額求 Ken", expr: "Ken = 34 + 18 = 52 (Check: 52 + 34 = 86 ✓)", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Dividing 86 ÷ 2 = 43 first and adding 18 → 61 (61 + 43 = 104 ≠ 86!).", wrongZh: "先除 86 ÷ 2 = 43 再加 18（總和變咗 104 唔係 86！）。", rightEn: "Subtract difference first: (86 − 18) ÷ 2 = 34.", rightZh: "必須先減差再平分：(86 − 18) ÷ 2 = 34。", whyEn: "You can only divide by 2 AFTER the two bars are equal in length.", whyZh: "兩條棒要剪到一樣長之後，先至可以除以 2 平分。" }
    }
  },
  "P4-06": {
    mc_ref: "MC 4B", gifId: null,
    mascot: { sprite: "shisa_happy.png", costumeEn: "Bakery Chef Shisa", costumeZh: "烘焙師傅風獅爺", actionEn: "Packs quarter-slices into whole cakes (11/4 = 2 3/4) and reduces fractions to lowest terms!" },
    deep: {
      inFocusEn: "Shisa cuts cakes into 4 equal quarters each and serves 11 quarter-slices (11/4). How many whole cakes and extra slices is that?",
      inFocusZh: "風獅爺將每個蛋糕切做 4 等份，一共端出 11 件四分一蛋糕（11/4）。即係幾多個完整蛋糕加幾多件？",
      bridgeEn: "Every 4 quarters form 1 whole cake (4/4 = 1). Dividing 11 ÷ 4 = 2 wholes with remainder 3 quarters → 2 3/4! Reversing it: 2 wholes × 4 + 3 = 11 quarters (11/4).",
      bridgeZh: "每 4 件四分一拼成 1 個完整蛋糕（4/4 = 1）。11 ÷ 4 = 2 個完整蛋糕餘 3 件 → 帶分數 2 3/4！反過嚟化假分數：(2 × 4 + 3)/4 = 11/4。",
      barPreset: { mode: "partwhole", partA: 8, partB: 3 },
      workedLines: [
        { labelEn: "Improper → Mixed", labelZh: "假分數化帶分數", expr: "11 ÷ 4 = 2 R 3  ⇒  11/4 = 2 3/4", color: "#1d4ed8" },
        { labelEn: "Reduce by HCF", labelZh: "用最大公因數約簡", expr: "12/18 = (12÷6)/(18÷6) = 2/3", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Writing 11/4 = 2 3/11 (changing the denominator!).", wrongZh: "將 11/4 寫成 2 3/11（連分母都改埋！）。", rightEn: "Slice size stays quarters (4): 11/4 = 2 3/4.", rightZh: "每一件依然係 4 分之 1，分母不變：11/4 = 2 3/4。", whyEn: "Bundling slices into whole cakes never changes the size of each slice.", whyZh: "將切件拼返做完整蛋糕，每件嘅大細（分母 4）唔會改變。" }
    }
  },
  "P4-07": {
    mc_ref: "MC 4C", gifId: null,
    mascot: { sprite: "math_chii_scientist.png", costumeEn: "Decimal Lab Chiikawa", costumeZh: "小數實驗室吉伊卡哇", actionEn: "Pins decimal points in one vertical laser line before adding or subtracting!" },
    deep: {
      inFocusEn: "Chiikawa mixes 3.6 L of water with 1.25 L of juice. A classmate lines up the rightmost digits (3.6 + 1.25 → 1.61 L — less than the water alone!). Why did right-aligning fail?",
      inFocusZh: "吉伊卡哇將 3.6 升水同 1.25 升果汁溝埋。有同學靠右對齊尾數（計出 1.61 升，仲少過原本啲水！）。點解靠右對齊會錯？",
      bridgeEn: "In 3.6, the 6 is 6 tenths (0.60), NOT 6 hundredths! Lining up the decimal points vertically aligns ones with ones, tenths with tenths, and pads 3.6 as 3.60 → 3.60 + 1.25 = 4.85.",
      bridgeZh: "3.6 入面個 6 係十分位（即 0.60），唔係百分位！將小數點垂直對齊，先至係個位對個位、十分位對十分位，補零寫成 3.60 + 1.25 = 4.85。",
      barPreset: { mode: "partwhole", partA: 36, partB: 13 },
      workedLines: [
        { labelEn: "Align decimal points & pad 0", labelZh: "對齊小數點並補 0", expr: "3.6 → 3.60", color: "#1d4ed8" },
        { labelEn: "Add column by column", labelZh: "逐位相加", expr: "3.60 + 1.25 = 4.85", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Thinking 0.25 > 0.6 because 25 > 6, or computing 5 − 1.38 = 4.38.", wrongZh: "以為 0.25 大過 0.6（見 25 > 6），或計 5 − 1.38 = 4.38。", rightEn: "Compare tenths first: 0.60 > 0.25; pad 5.00 − 1.38 = 3.62.", rightZh: "先比十分位：0.60 > 0.25；整數補零 5.00 − 1.38 = 3.62。", whyEn: "6 tenths = 60 hundredths > 25 hundredths.", whyZh: "十分位嘅 6 等於 60 個 0.01，大過 25 個 0.01。" }
    }
  },
  "P4-08": {
    mc_ref: "MC 4C", gifId: null,
    mascot: { sprite: "math_hachi_architect.png", costumeEn: "Family-Tree Architect Hachiware", costumeZh: "四邊形家族建築師八字貓", actionEn: "Maps the Quadrilateral VIP Club so students see why every square holds both VIP passes!" },
    deep: {
      inFocusEn: "Is a square a rectangle? Is a square a rhombus? Hachiware checks the club rules: a rectangle needs 4 right angles; a rhombus needs 4 equal sides. Which passes does a square hold?",
      inFocusZh: "正方形算唔算長方形？算唔算菱形？八字貓檢查入場條件：長方形要「4 個直角」；菱形要「4 條邊一樣長」。正方形有齊邊啲通行證？",
      bridgeEn: "Quadrilateral Inclusion Hierarchy: Parallelogram (2 pairs of parallel sides) splits into Rectangle (4 right angles) and Rhombus (4 equal sides). Square sits in the overlap of BOTH — so every square is a rectangle, rhombus, and parallelogram!",
      bridgeZh: "四邊形包含關係圖：平行四邊形（兩組對邊平行）分出長方形（4 個直角）同菱形（4 邊相等）；正方形同時滿足晒兩邊條件，坐喺正中間交集！但梯形只有「剛好一組」對邊平行，獨立喺外。",
      barPreset: { mode: "partwhole", partA: 4, partB: 4 },
      workedLines: [
        { labelEn: "Parallelogram family", labelZh: "兩組對邊平行家族", expr: "Square ⊂ (Rectangle ∩ Rhombus) ⊂ Parallelogram", color: "#0f766e" },
        { labelEn: "Trapezium rule (HK EDB)", labelZh: "梯形定義", expr: "Exactly 1 pair of parallel sides (separate branch)", color: "#c2410c" }
      ],
      trapRadar: { wrongEn: "Saying 'every rectangle is a square' (reversing the subset arrow!).", wrongZh: "倒轉講成「所有長方形都係正方形」。", rightEn: "Every square is a rectangle, NOT every rectangle is a square.", rightZh: "所有正方形都係長方形，但長方形四邊唔一定相等。", whyEn: "A 6 cm × 4 cm rectangle has 4 right angles without 4 equal sides.", whyZh: "6 cm × 4 cm 嘅長方形有四個直角，但四邊唔同長，唔係正方形。" }
    }
  },
  "P4-09": {
    mc_ref: "MC 4C", gifId: null,
    mascot: { sprite: "rakko_cape1.png", costumeEn: "Tangram Master Rakko", costumeZh: "七巧板拼割師海獺師傅", actionEn: "Slices parallelograms into twin triangles and rearranges shapes while keeping total area invariant!" },
    deep: {
      inFocusEn: "Rakko cuts a rectangle along its diagonal into 2 right-angled triangles and rearranges them into a larger isosceles triangle. Does the area change? Does the perimeter change?",
      inFocusZh: "海獺師傅沿對角線將長方形剪開做兩個直角三角形，再拼成一個大等腰三角形。面積有冇變？周界又有冇變？",
      bridgeEn: "Conservation vs Boundary Rule: Rearranging non-overlapping pieces ALWAYS keeps Total Area identical, because no paper is thrown away! However, Perimeter CHANGES depending on which edges get glued hidden inside.",
      bridgeZh: "面積守恆與周界變化定律：將圖形剪開再唔重疊咁拼合，因為無少到任何紙，「總面積永遠不變」；但「周界會變」——拼埋喺入面嗰條邊會喺外圍消失！",
      barPreset: { mode: "partwhole", partA: 12, partB: 12 },
      workedLines: [
        { labelEn: "Total Area", labelZh: "不重疊拼合面積", expr: "Area(before) = Area(after) (Always conserved!)", color: "#15803d" },
        { labelEn: "New Perimeter", labelZh: "拼合後外圍周界", expr: "Sum of both perimeters − 2 × (glued shared edge)", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Adding the perimeters of two joined squares (16 + 16 = 32 cm) without subtracting the hidden seam.", wrongZh: "兩個周界 16 cm 正方形拼埋，直接 16 + 16 = 32 cm，忘記扣中間貼埋嗰兩條邊。", rightEn: "32 − 2 × 4 = 24 cm (only 6 outer sides of 4 cm remain exposed).", rightZh: "32 − 2 × 4 = 24 cm（只有外圍 6 條 4 cm 邊露喺出面）。", whyEn: "Gluing two edges hides BOTH edges inside the shape.", whyZh: "兩條邊貼埋一齊，兩條都唔再係外圍邊界，所以要減 2 次邊長！" }
    }
  },
  "P4-10": {
    mc_ref: "MC 4D", gifId: "GIF-P4-LShapePerim",
    mascot: { sprite: "math_hachi_architect.png", costumeEn: "Edge-Pushing Architect Hachiware", costumeZh: "平移推邊建築師八字貓", actionEn: "Pushes inner step-edges outward to snap L-shape perimeters into clean rectangles!" },
    deep: {
      inFocusEn: "An L-shaped garden has outer width 10 m and outer height 8 m, with a corner cut out. Even without knowing the small step lengths, can Hachiware find the exact perimeter?",
      inFocusZh: "一個 L 形花園最闊 10 m、最高 8 m，右上角凹咗入去。就算唔知凹位兩條細邊幾長，八字貓可唔可以一秒計出準確周界？",
      bridgeEn: "Edge-Pushing Translation: Push the inner horizontal step UP to complete the top 10 m edge, and push the inner vertical step RIGHT to complete the right 8 m edge! Perimeter = bounding rectangle = 2 × (10 + 8) = 36 m.",
      bridgeZh: "平移推邊法：將凹入去嘅橫邊「向上推」補齊頂部 10 m，將凹入去嘅直邊「向右推」補齊右邊 8 m！L 形周界同完整外框長方形完全一樣：2 × (10 + 8) = 36 m（注意：只限單角凹入 L 形，面積就唔同！）。",
      barPreset: { mode: "partwhole", partA: 18, partB: 18 },
      workedLines: [
        { labelEn: "Half-perimeter (L + W)", labelZh: "一長加一闊", expr: "10 m + 8 m = 18 m", color: "#1d4ed8" },
        { labelEn: "Double for full boundary", labelZh: "乘 2 得完整周界", expr: "2 × 18 m = 36 m", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Perimeter = 10 + 8 = 18 m (forgetting ×2), or thinking L-shape AREA also equals 10 × 8!", wrongZh: "周界只加兩條邊 10 + 8 = 18 m，或者誤以為 L 形「面積」都等於 10 × 8！", rightEn: "Perimeter = 2 × (10 + 8) = 36 m; Area is SMALLER than 80 m².", rightZh: "周界 = 2 × (10 + 8) = 36 m；但凹角剪走咗一塊，面積一定細過 80 m²！", whyEn: "Pushing edges preserves edge lengths, not the enclosed interior area.", whyZh: "推邊只係移動邊界線條長度，凹位入面塊地確實少咗。" }
    }
  },
  "P4-11": {
    mc_ref: "MC 4D", gifId: null,
    mascot: { sprite: "math_hachi_architect.png", costumeEn: "Tile-Grid Architect Hachiware", costumeZh: "方格面積建築師八字貓", actionEn: "Fills rectangles with rows of 1 cm × 1 cm unit squares and checks 1 m² = 10,000 cm²!" },
    deep: {
      inFocusEn: "A floor mat is 1 m long and 1 m wide (Area = 1 m²). Why does it hold 10,000 square centimetres (10,000 cm²) instead of just 100 cm²?",
      inFocusZh: "一塊地墊長 1 米、闊 1 米（面積 1 m²）。點解佢鋪得落 10,000 格平方厘米（10,000 cm²），而唔係 100 cm²？",
      bridgeEn: "Area counts 2D rows × columns of unit squares: 1 m = 100 cm along length AND 100 cm along width, so 100 rows × 100 squares = 10,000 cm²! For L-shapes, split into two non-overlapping rectangles (or Big Rectangle − Cutout).",
      bridgeZh: "面積係二維「行數 × 每行格數」：1 米長有 100 cm，闊亦有 100 cm，所以係 100 行 × 100 格 = 10,000 cm²！計 L 形面積時，一定要「分割相加」或者「大長方形減去凹角」（唔可以用推邊法！）。",
      barPreset: { mode: "ratio", ratioA: 5, ratioB: 3, unitVal: 10 },
      workedLines: [
        { labelEn: "Rectangle Area & Unit", labelZh: "長方形面積與平方單位", expr: "Area = Length × Width (in cm² or m²)", color: "#1d4ed8" },
        { labelEn: "Square unit conversion", labelZh: "面積單位換算", expr: "1 m² = 100 cm × 100 cm = 10,000 cm²", color: "#c2410c" }
      ],
      trapRadar: { wrongEn: "Converting 3 m² = 300 cm², or writing 'cm' instead of 'cm²' for area.", wrongZh: "將 3 m² 換成 300 cm²，或者答面積時漏寫平方（寫咗 cm）。", rightEn: "3 m² = 30,000 cm², always with square units (cm² / m²).", rightZh: "3 m² = 30,000 cm²，面積單位必須有平方（cm² / m²）。", whyEn: "Both dimensions scale by 100, so area scales by 100 × 100 = 10,000.", whyZh: "長同闊同時乘 100，面積就要乘 100 × 100 = 10,000。" }
    }
  },
  "P4-12": {
    mc_ref: "MC 4D", gifId: null,
    mascot: { sprite: "math_momonga_detective.png", costumeEn: "Chart Detective Momonga", costumeZh: "雙棒圖偵探飛鼠", actionEn: "Reads compound side-by-side bars and large axis scales (10, 50, 100) without missing half-grid marks!" },
    deep: {
      inFocusEn: "On a double bar chart comparing Class 4A (shaded) and 4B (white), each major grid line jumps by 50 books, and a bar stops halfway between 150 and 200. What number does halfway represent?",
      inFocusZh: "喺比較 4A（深色）同 4B（白色）嘅複式棒形圖上，每一大格代表 50 本書，有條棒停喺 150 同 200 正中間半格位。嗰條棒代表幾多本書？",
      bridgeEn: "Check 2 things before reading any bar: (1) Legend key (which bar is 4A vs 4B), and (2) 1 Grid Interval = 50 ⇒ Half-grid = 50 ÷ 2 = 25, so 150 + 25 = 175!",
      bridgeZh: "睇複式棒形圖必先鎖定兩樣嘢：(1) 圖例（邊隻色係 4A、邊隻係 4B）；(2) 一大格代表 50 ⇒ 半格就係 50 ÷ 2 = 25，所以 150 + 25 = 175 本！",
      barPreset: { mode: "comparison", unitVal: 150, diff: 25 },
      workedLines: [
        { labelEn: "Half-interval value", labelZh: "計半格數值", expr: "1 grid = 50  ⇒  half grid = 50 ÷ 2 = 25", color: "#1d4ed8" },
        { labelEn: "Read bar height", labelZh: "讀出半格高度", expr: "150 + 25 = 175 books", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Reading halfway above 150 as 155 (assuming every half-step is +5!).", wrongZh: "見 150 上面高半格就順口讀做 155（當咗一大格係 10）。", rightEn: "Check interval (200 − 150 = 50) → half is +25 → 175.", rightZh: "先睇刻度差（200 − 150 = 50）→ 半格加 25 → 175。", whyEn: "Halfway scales with the axis interval, not always +5.", whyZh: "半格等於幾多，完全取決於一大格代表幾多。" }
    }
  },
  "P5-01": {
    mc_ref: "MC 5A", gifId: null,
    mascot: { sprite: "kuri_cup.png", costumeEn: "Census Keeper Kurimanju", costumeZh: "大數統計師栗子饅頭", actionEn: "Groups large numbers into 100-millions, ten-thousands, and ones, and checks the neighbour digit before rounding!" },
    deep: {
      inFocusEn: "Hong Kong's airport handled 52,849,610 passengers. Why do English commas group by 3 digits (52,849,610 — millions/thousands) while Chinese units group by 4 digits (5284 萬 9610)?",
      inFocusZh: "機場客量係 52,849,610 人次。點解英文逗號每 3 個位一組（million / thousand），而中文讀法係每 4 個位一組（億｜萬｜個：5284 萬 9610）？",
      bridgeEn: "4-Digit Chinese Chop vs Rounding Gate: Mentally draw a slash every 4 digits from the right (`| 億 | 萬 | 個`) to translate instantly! To round off to a target place, look ONLY at the single digit immediately to its right (0–4 stay, 5–9 +1, then replace trailing digits with 0s or unit word).",
      bridgeZh: "中文四位一刀法：由右起每 4 個位畫一條斜線（`億｜萬｜個`），5284|9610 即刻讀出五千二百八十四萬九千六百一十！四捨五入時，只睇目標位「右邊緊貼嗰一粒數字」（0–4 捨去，5–9 進 1，後面全部變 0）。",
      barPreset: { mode: "partwhole", partA: 50, partB: 3 },
      workedLines: [
        { labelEn: "4-digit Chinese split", labelZh: "右起每四位分級", expr: "5284 | 9610 → 5284 萬 9610 (52,849,610)", color: "#1d4ed8" },
        { labelEn: "Round to nearest million", labelZh: "四捨五入至百萬位", expr: "52,849,610 (next digit 8 ≥ 5) → 53,000,000", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Chain-rounding 44,600 to nearest ten-thousand as 44,600 → 45,000 → 50,000!", wrongZh: "連環進位：求萬位近似值時將 44,600 先進成 45,000 再進成 50,000！", rightEn: "Look ONLY at thousands digit (4 < 5) → 40,000.", rightZh: "只睇千位一粒字（4 < 5）→ 直接捨去得 40,000。", whyEn: "44,600 is closer to 40,000 (distance 4,600) than 50,000 (distance 5,400).", whyZh: "44,600 距離 40,000 只差 4,600，比 50,000 近得多，千祈唔可以連環進位！" }
    }
  },
  "P5-02": {
    mc_ref: "MC 5A", gifId: "GIF-P5-UnlikeFrac",
    mascot: { sprite: "math_shisa_shopkeeper.png", costumeEn: "Fraction Grid Chef Shisa", costumeZh: "通分格仔廚師風獅爺", actionEn: "Overlays vertical thirds and horizontal quarters into 12 equal mini-squares so unlike fractions add cleanly!" },
    deep: {
      inFocusEn: "Chef Shisa combines 1/3 tray of matcha cake and 1/4 tray of mango cake. Why is 1/3 + 1/4 NOT 2/7 (which is even smaller than 1/3!)?",
      inFocusZh: "風獅爺將 1/3 盤抹茶蛋糕同 1/4 盤芒果蛋糕拼埋。點解 1/3 + 1/4 絕對唔係 2/7（2/7 仲細過原本嘅 1/3！）？",
      bridgeEn: "Cross-Grid Common Denominator: Thirds and quarters are different slice sizes! Slicing both trays into LCM(3, 4) = 12 equal pieces turns 1/3 into 4/12 and 1/4 into 3/12. Now all pieces are twelfths: 4/12 + 3/12 = 7/12!",
      bridgeZh: "交叉切格通分法：三分一同一份四分一大細唔同，唔可以直接數件數！搵分母 LCM(3, 4) = 12 將兩盤都切成 12 等份：1/3 = 4/12，1/4 = 3/12，同大細就可以加分子：4/12 + 3/12 = 7/12！",
      barPreset: { mode: "partwhole", partA: 4, partB: 3 },
      workedLines: [
        { labelEn: "Find LCM of denominators", labelZh: "求分母最小公倍數", expr: "LCM(3, 4) = 12", color: "#1d4ed8" },
        { labelEn: "Expand & add numerators", labelZh: "擴分後只加分子", expr: "4/12 + 3/12 = 7/12", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Adding tops and bottoms: 1/3 + 1/4 = 2/7.", wrongZh: "分子加分子、分母加分母：1/3 + 1/4 = 2/7。", rightEn: "Convert to LCM denominator 12 first: 4/12 + 3/12 = 7/12.", rightZh: "先通分變分母 12：4/12 + 3/12 = 7/12。", whyEn: "Denominators name the unit slice size, not a quantity to add.", whyZh: "分母代表「每一份切幾大」，唔係數量，所以通分後分母保持不變。" }
    }
  },
  "P5-03": {
    mc_ref: "MC 5A", gifId: null,
    mascot: { sprite: "usagi_cool.png", costumeEn: "Cross-Cancel Ninja Usagi", costumeZh: "交叉約簡忍者烏薩奇", actionEn: "Converts mixed numbers to improper fractions FIRST, then cross-cancels before multiplying!" },
    deep: {
      inFocusEn: "A garden plot is 2 1/2 m long and 1 1/3 m wide. A student multiplies wholes (2×1=2) and fractions (1/2 × 1/3 = 1/6) to get 2 1/6 m². Why is the true area actually 3 1/3 m²?",
      inFocusZh: "一塊花圃長 2 1/2 米、闊 1 1/3 米。有同學將整數乘整數（2×1=2）、分數乘分數（1/2×1/3=1/6）得出 2 1/6 m²。點解真正面積其實係 3 1/3 m²？",
      bridgeEn: "Area Rectangle Proof: (2 + 1/2)(1 + 1/3) has FOUR sub-rectangles, not two! Converting mixed numbers to improper fractions FIRST — (5/2) × (4/3) — automatically captures all 4 parts, and cross-cancelling 4 and 2 gives 10/3 = 3 1/3!",
      bridgeZh: "長方形四格面積證明：(2 + 1/2) × (1 + 1/3) 展開有「四塊」面積，淨乘頭尾會漏咗兩大塊交叉項！所以帶分數相乘，鐵律係「先化假分數」：(5/2) × (4/3)，再斜角約簡 4 同 2，一秒得出 10/3 = 3 1/3！",
      barPreset: { mode: "ratio", ratioA: 5, ratioB: 4, unitVal: 2 },
      workedLines: [
        { labelEn: "Mixed → Improper FIRST", labelZh: "帶分數必先化假分數", expr: "2 1/2 × 1 1/3 = (5/2) × (4/3)", color: "#dc2626" },
        { labelEn: "Cross-cancel ÷2 & multiply", labelZh: "斜角約簡再相乘", expr: "(5/1) × (2/3) = 10/3 = 3 1/3", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "2 1/2 × 1 1/3 = (2×1) + (1/2 × 1/3) = 2 1/6.", wrongZh: "整數乘整數加分數乘分數：2 1/2 × 1 1/3 = 2 1/6。", rightEn: "Convert to improper first: (5/2) × (4/3) = 10/3 = 3 1/3.", rightZh: "先化假分數：(5/2) × (4/3) = 10/3 = 3 1/3。", whyEn: "Multiplying wholes and fractions separately misses 2×(1/3) and (1/2)×1!", whyZh: "分開乘會漏咗 2×(1/3) 同 (1/2)×1 兩塊面積。" }
    }
  },
  "P5-04": {
    mc_ref: "MC 5A", gifId: null,
    mascot: { sprite: "math_chii_scientist.png", costumeEn: "Decimal Shift Scientist Chiikawa", costumeZh: "小數移位科學家吉伊卡哇", actionEn: "Counts total decimal places across both factors and checks magnitude by estimation!" },
    deep: {
      inFocusEn: "Why does multiplying 0.4 × 0.3 give a SMALLER number (0.12, two decimal places) instead of 1.2?",
      inFocusZh: "點解 0.4 × 0.3 乘出嚟反而變細咗做 0.12（兩位小數），而唔係 1.2？",
      bridgeEn: "Fraction Bridge: 0.4 × 0.3 = (4/10) × (3/10) = 12/100 = 0.12! Tenths × tenths always make hundredths (1 d.p. + 1 d.p. = 2 d.p. from the right BEFORE dropping any trailing zero).",
      bridgeZh: "分數橋樑一眼睇穿：0.4 × 0.3 = (4/10) × (3/10) = 12/100 = 0.12！十分一乘十分一必定係百分一，所以積嘅小數位數 = 兩個因數小數位數之和（點好小數點之後，最尾有 0 先可以刪走！）。",
      barPreset: { mode: "ratio", ratioA: 4, ratioB: 3, unitVal: 1 },
      workedLines: [
        { labelEn: "Multiply as whole numbers", labelZh: "先當整數相乘", expr: "25 × 4 = 100 (for 2.5 × 0.4)", color: "#1d4ed8" },
        { labelEn: "Count total d.p. FIRST", labelZh: "先數合共小數位再刪尾零", expr: "1 + 1 = 2 d.p. → 1.00 = 1", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Lining up decimal points vertically so 0.4 × 0.3 = 1.2, or dropping the 0 in 100 before placing the decimal point.", wrongZh: "照加法咁垂直落小數點計出 0.4 × 0.3 = 1.2，或未點小數點就刪走 100 嘅尾零。", rightEn: "1 d.p. + 1 d.p. = 2 d.p. → 0.12 (less than 0.4 because 0.3 < 1!).", rightZh: "合共 2 位小數 → 0.12（乘一個細過 1 嘅數，結果必然變細！）。", whyEn: "(1/10) × (1/10) = 1/100 (2 decimal places).", whyZh: "十分位乘十分位等於百分位（兩位小數）。" }
    }
  },
  "P5-05": {
    mc_ref: "MC 5B", gifId: "GIF-P5-FracDivide",
    mascot: { sprite: "math_usagi_wizard.png", costumeEn: "Reciprocal Alchemist Usagi", costumeZh: "倒數魔法師烏薩奇", actionEn: "Shows with 1/3-cups why dividing by 2/3 triples into 1/3-pieces then pairs them by 2 (× 3/2)!" },
    deep: {
      inFocusEn: "How many 2/3-litre bottles can be filled from 2 litres of tea? Every student memorises 'keep-change-flip (× 3/2)', but WHY does dividing by 2/3 multiply by 3 and divide by 2?",
      inFocusZh: "2 升茶可以裝滿幾多支「2/3 升」嘅樽？個個都背「除分數等於乘倒數（× 3/2）」，但究竟點解除以 2/3 會等於「先乘 3、再除以 2」？",
      bridgeEn: "Measurement-Cup Proof: Slice each 1-litre jug into 3 third-cups → 2 L gives 2 × 3 = 6 third-cups! Since each bottle needs 2 third-cups, group those 6 cups in pairs: 6 ÷ 2 = 3 bottles! Doing (× 3 then ÷ 2) is literally × (3/2)!",
      bridgeZh: "量杯圖解真相：先將每 1 升切開做 3 杯「1/3 升」→ 2 升就有 2 × 3 = 6 杯！每支樽要裝 2 杯（2/3 升），將 6 杯每 2 杯裝一樽：6 ÷ 2 = 3 支！「先乘 3、再除 2」寫成一個分數，咪就係乘以倒數 3/2 囉！",
      barPreset: { mode: "partwhole", partA: 3, partB: 3 },
      workedLines: [
        { labelEn: "Slice wholes into thirds (×3)", labelZh: "切開做三分一份（×3）", expr: "2 ÷ (1/3) = 2 × 3 = 6 pieces", color: "#1d4ed8" },
        { labelEn: "Group 2 pieces per scoop (÷2)", labelZh: "每 2 份裝一組（÷2）", expr: "6 ÷ 2 = 2 × (3/2) = 3", color: "#6d28d9" }
      ],
      trapRadar: { wrongEn: "Flipping the FIRST fraction (dividend) instead of the divisor: (3/4) ÷ 2 = (4/3) × 2.", wrongZh: "掉轉錯咗前面個被除數：(3/4) ÷ 2 寫成 (4/3) × 2。", rightEn: "Keep dividend, flip ONLY the divisor: (3/4) ÷ 2 = (3/4) × (1/2) = 3/8.", rightZh: "被除數不變，只將除數取倒數：(3/4) × (1/2) = 3/8。", whyEn: "Sharing 3/4 cake between 2 people gives half of 3/4 = 3/8.", whyZh: "將 3/4 個蛋糕分俾 2 個人，每人係攞一半（× 1/2），即 3/8。" }
    }
  },
  "P5-06": {
    mc_ref: "MC 5B", gifId: null,
    mascot: { sprite: "hachi_happy.png", costumeEn: "Compass Artist Hachiware", costumeZh: "圓規畫師八字貓", actionEn: "Pins the compass needle at Centre O so every radius stays equal and Diameter = 2 × Radius!" },
    deep: {
      inFocusEn: "Hachiware draws chords across a circle of radius 5 cm. What is the longest chord possible inside that circle, and can any chord ever be 11 cm?",
      inFocusZh: "八字貓喺一個半徑 5 cm 嘅圓形入面畫唔同嘅弦（chord）。最長嗰條弦係乜嘢？有冇可能畫出一條 11 cm 嘅弦？",
      bridgeEn: "Every point on the circle sits at distance r = 5 cm from Centre O. A chord passing straight through O joins two radii end-to-end (Diameter d = 2r = 10 cm) — the longest chord possible in any circle!",
      bridgeZh: "圓周上每一點離圓心 O 嘅距離都係半徑 r = 5 cm。穿過圓心 O 嘅弦剛好由兩條半徑連成一線（直徑 d = 2r = 10 cm），係圓入面最長嘅弦，所以絕不可能有 11 cm 嘅弦！",
      barPreset: { mode: "partwhole", partA: 5, partB: 5 },
      workedLines: [
        { labelEn: "Diameter & Radius link", labelZh: "直徑與半徑關係", expr: "d = 2 × r   and   r = d ÷ 2", color: "#0f766e" },
        { labelEn: "Longest chord rule", labelZh: "最長嘅弦就係直徑", expr: "Every chord ≤ diameter (d)", color: "#1d4ed8" }
      ],
      trapRadar: { wrongEn: "Calling any chord across the circle a diameter even when it misses the centre O.", wrongZh: "見到橫跨圓形嘅線就叫直徑，冇檢查有冇穿過圓心 O。", rightEn: "A chord is a diameter ONLY if it passes through the centre O.", rightZh: "必須穿過圓心 O 嘅弦先至係直徑。", whyEn: "Chords missing the centre are strictly shorter than 2r.", whyZh: "唔過圓心嘅弦一定短過兩條半徑之和 2r。" }
    }
  },
  "P5-07": {
    mc_ref: "MC 5B", gifId: "GIF-P5-NetFold3D",
    mascot: { sprite: "math_rakko_master.png", costumeEn: "3D Origami Master Rakko", costumeZh: "立體摺紙大師海獺師傅", actionEn: "Checks Euler's prism/pyramid counts and spots colliding flaps on fake cube nets!" },
    deep: {
      inFocusEn: "Two 6-square nets sit on the table: one has a row of 4 squares with 1 flap on top and 1 on bottom; the other has BOTH flaps on the top side. Why does the second net crash when folded?",
      inFocusZh: "枱面有兩張 6 格摺紙圖樣：一張係中間 4 格長條、上下各 1 格；另一張兩塊側翼都喺同一邊。點解第二張一摺起就會撞埋一齊？",
      bridgeEn: "Opposite-Face & Prism Rules: In a 4-square strip, folding 90° wraps the 4 walls around; the 2 end caps MUST sit on opposite sides (1 top, 1 bottom) to cover both openings! Also for an n-gon Prism: Faces = n+2, Vertices = 2n, Edges = 3n.",
      bridgeZh: "立體摺紙與柱體規律：4 格長條摺起剛好圍成四面牆，上下兩個蓋必須「一上一下」分開兩邊；如果兩塊翼喺同一邊就會重疊相撞！另外 n 角柱體必守：面 = n+2、頂點 = 2n、棱 = 3n（n 角錐體：面 = n+1、頂點 = n+1、棱 = 2n）。",
      barPreset: { mode: "ratio", ratioA: 2, ratioB: 3, unitVal: 5 },
      workedLines: [
        { labelEn: "n-gon Prism (e.g. n=5 pentagonal)", labelZh: "n 角柱體（五角柱 n=5）", expr: "F = n+2 = 7,  V = 2n = 10,  E = 3n = 15", color: "#0f766e" },
        { labelEn: "n-gon Pyramid (n=5)", labelZh: "n 角錐體（五角錐 n=5）", expr: "F = n+1 = 6,  V = n+1 = 6,  E = 2n = 10", color: "#6d28d9" }
      ],
      trapRadar: { wrongEn: "Approving a 6-square net whose two side flaps sit on the SAME side of a 4-row.", wrongZh: "見夠 6 個正方形就當摺到正方體，無留意兩塊翼喺同一邊。", rightEn: "Check 1-top & 1-bottom cap placement and 'skip-one-square = opposite face'.", rightZh: "四連格兩側必須一上一下，而且「隔一格就係對面」。", whyEn: "Same-side flaps fold onto the exact same face, leaving the opposite face open.", whyZh: "同一邊兩塊翼摺起會疊住同一個面，對面就穿咗個窿！" }
    }
  },
  "P5-08": {
    mc_ref: "MC 5C", gifId: null,
    mascot: { sprite: "chii_beetle_suit.png", costumeEn: "Compass Explorer Chiikawa", costumeZh: "八方位探險家吉伊卡哇", actionEn: "Stands at the 'FROM' landmark before sighting NE, SE, SW, and NW!" },
    deep: {
      inFocusEn: "The library is North-East (NE) of the school. From the LIBRARY, what direction is the school? Why is it South-West (SW) instead of North-East?",
      inFocusZh: "圖書館喺學校嘅東北方（NE）。如果企返喺「圖書館」望過去，學校喺乜嘢方向？點解係西南方（SW）？",
      bridgeEn: "'FROM X' = Plant Your Feet on X! Draw the 8-point compass cross (+ and ×, 45° per step) centred right on the word after 'from' (由／從邊度望). Reversing observer and target flips N↔S and E↔W (NE ↔ SW, NW ↔ SE).",
      bridgeZh: "「由邊度望，十字畫喺邊度」！英文睇 `from X`、中文睇「X 的…方／由 X 望」，將八方向十字畫正喺觀察點 X 上面。起點同終點對調，南北同東西一齊反轉（東北 ↔ 西南、西北 ↔ 東南）。",
      barPreset: { mode: "partwhole", partA: 45, partB: 45 },
      workedLines: [
        { labelEn: "8-point turn step", labelZh: "八方向每格夾角", expr: "1 right angle (90°) = 2 steps of 45° (N → NE → E)", color: "#0f766e" },
        { labelEn: "Opposite direction pair", labelZh: "相反方向配對", expr: "NE ↔ SW   and   NW ↔ SE", color: "#1d4ed8" }
      ],
      trapRadar: { wrongEn: "Putting the compass cross on the target instead of the 'FROM' observer.", wrongZh: "將指南針十字畫錯喺目標物上面，調轉咗東北同西南。", rightEn: "Circle 'from ___' first and draw the N-E-S-W cross there.", rightZh: "先圈出觀察起點，喺起點畫十字再連線望向目標。", whyEn: "Direction depends on where the observer stands.", whyZh: "方向係相對觀察者企嘅位置而定。" }
    }
  },
  "P5-09": {
    mc_ref: "MC 5C", gifId: "GIF-P5-ParaTriTrapArea",
    mascot: { sprite: "math_hachi_architect.png", costumeEn: "Cut-and-Slide Architect Hachiware", costumeZh: "割補面積建築師八字貓", actionEn: "Pairs twin triangles & trapeziums into parallelograms and locks onto perpendicular height (⊥)!" },
    deep: {
      inFocusEn: "A parallelogram has base 10 cm, slanted side 7 cm, and perpendicular height 5 cm. Should we multiply 10 × 7 or 10 × 5? And WHY do triangles and trapeziums divide by 2?",
      inFocusZh: "一個平行四邊形底長 10 cm、斜邊 7 cm、垂直高 5 cm。面積係 10 × 7 定 10 × 5？同埋點解三角形同梯形公式都要「除以 2」？",
      bridgeEn: "3 Visual Cut-and-Slide Proofs: (1) Slice the right triangle off one end of a parallelogram and slide it to the other → forms a rectangle of Base × Perpendicular Height (10 × 5 = 50 cm², slanted side 7 is a decoy!). (2) Two identical triangles make 1 parallelogram → Base × Height ÷ 2. (3) Two identical trapeziums flipped make 1 parallelogram of base (a + b) → (a + b) × h ÷ 2!",
      bridgeZh: "三大割補證明一次打通：(1) 平行四邊形剪一邊直角三角形平移去另一邊，即變長方形「底 × 垂直高」（10 × 5 = 50 cm²，斜邊 7 cm 係陷阱！）；(2) 兩個一模一樣三角形拼成平行四邊形 → 底 × 高 ÷ 2；(3) 兩個一模一樣梯形倒轉拼成底長 (上底+下底) 嘅平行四邊形 → (上底 + 下底) × 高 ÷ 2！",
      barPreset: { mode: "partwhole", partA: 8, partB: 12 },
      workedLines: [
        { labelEn: "Parallelogram (⊥ height!)", labelZh: "平行四邊形（認準直角符號）", expr: "Area = b × h", color: "#0f766e" },
        { labelEn: "Triangle (half of b×h)", labelZh: "三角形（平行四邊形一半）", expr: "Area = b × h ÷ 2", color: "#1d4ed8" },
        { labelEn: "Trapezium (half of (a+b)×h)", labelZh: "梯形（雙梯拼平行四邊形）", expr: "Area = (a + b) × h ÷ 2", color: "#c2410c" }
      ],
      trapRadar: { wrongEn: "Multiplying base × slanted side, or forgetting ÷ 2 on a triangle/trapezium.", wrongZh: "誤用斜邊當高相乘，或者計三角形／梯形面積漏咗「除以 2」。", rightEn: "Find the 90° right-angle symbol (⊥) for height, and always ÷ 2 for triangles & trapeziums.", rightZh: "認住直角記號（⊥）搵垂直高；三角形同梯形必除以 2。", whyEn: "Tilting a deck of cards changes its slant length while keeping base, perpendicular height, and area constant.", whyZh: "推斜一疊卡紙，斜邊變長但底、垂直高同總面積完全冇變！" }
    }
  },
  "P5-10": {
    mc_ref: "MC 5C", gifId: null,
    mascot: { sprite: "math_chii_scientist.png", costumeEn: "3D Cube Builder Chiikawa", costumeZh: "立體方塊科學家吉伊卡哇", actionEn: "Stacks layers of 1 cm³ unit cubes (Length × Width × Height) to measure 3D space!" },
    deep: {
      inFocusEn: "A box base holds 5 × 4 = 20 unit cubes (1 cm³ each) on the bottom layer, and stacks 3 layers high. How many 1 cm³ cubes fill the box — and why is 1 m³ equal to 1,000,000 cm³?",
      inFocusZh: "一個盒底層鋪到 5 × 4 = 20 粒 1 cm³ 小方塊，一共疊高 3 層。成個盒有幾多粒 1 cm³？點解 1 立方米（1 m³）會等於 1,000,000 cm³？",
      bridgeEn: "Layer-Counting 3D Model: Bottom layer count = Length × Width (Base Area); stacking Height layers gives Volume = L × W × H (in cm³ or m³). Because 1 m = 100 cm along ALL THREE axes, 1 m³ = 100 × 100 × 100 = 1,000,000 cm³!",
      bridgeZh: "立體分層數格法：底層格數 = 長 × 闊（底面積），再疊高 H 層 → 體積 = 長 × 闊 × 高（單位 cm³ 或 m³）。因為長、闊、高三邊每 1 m 都係 100 cm，所以 1 m³ = 100 × 100 × 100 = 1,000,000 cm³！",
      barPreset: { mode: "ratio", ratioA: 5, ratioB: 4, unitVal: 3 },
      workedLines: [
        { labelEn: "Cuboid & Cube Volume", labelZh: "長方體與正方體體積", expr: "V = L × W × H   |   Cube V = s × s × s", color: "#c2410c" },
        { labelEn: "Cubic unit conversion", labelZh: "體積單位換算", expr: "1 m³ = 1,000,000 cm³", color: "#1d4ed8" }
      ],
      trapRadar: { wrongEn: "Computing cube volume of side 4 cm as 4 × 3 = 12 cm³, or writing cm² instead of cm³.", wrongZh: "邊長 4 cm 正方體體積計成 4 × 3 = 12 cm³，或寫錯平方 cm²。", rightEn: "4 × 4 × 4 = 64 cm³ (cubic units have power 3!).", rightZh: "4 × 4 × 4 = 64 cm³（體積係三維相乘，單位係三次方 cm³）。", whyEn: "4×4=16 cubes per layer × 4 layers = 64 cubes.", whyZh: "每層 4×4=16 粒，疊 4 層共 64 粒。" }
    }
  },
  "P5-11": {
    mc_ref: "MC 5D", gifId: "GIF-P5-BeforeAfterBar",
    mascot: { sprite: "math_usagi_wizard.png", costumeEn: "Algebra & Transfer Wizard Usagi", costumeZh: "代數與轉移魔法師烏薩奇", actionEn: "Labels unknown bar units with letters (3n, y − 5) and tracks internal transfers!" },
    deep: {
      inFocusEn: "A box holds n stickers. Usagi has 3 full boxes plus 4 loose stickers. How do we write the total in one compact algebraic expression — and why is '3n' different from 'n + 3'?",
      inFocusZh: "一盒有 n 張貼紙。烏薩奇有 3 滿盒加 4 張散貼紙，點樣用一條簡潔代數式表示總數？點解 `3n` 同 `n + 3` 完全唔同？",
      bridgeEn: "Bar-Model to Algebraic Notation: 1 box is a bar of length [ n ]. '3 more than n' attaches a small [+3] piece (n + 3). '3 boxes of n' places THREE [ n ] bars end-to-end (n + n + n = 3 × n = 3n — hiding the × sign so × doesn't look like letter x!). Plus 4 loose stickers = 3n + 4.",
      bridgeZh: "由棒形圖進入代數符號：一盒係一條 [ n ] 棒。「比 n 多 3」係接多一細截 [+3]（寫成 n + 3）；「3 盒 n」係三條 [ n ] 棒排埋（n + n + n = 3n，乘號省略以免同字母 x 混淆）！再加 4 張散裝就係 3n + 4。",
      barPreset: { mode: "beforeafter", unitVal: 15 },
      workedLines: [
        { labelEn: "Addition vs Multiplication", labelZh: "分清加 3 定乘 3", expr: "3 more than n → n + 3   |   3 groups of n → 3n", color: "#6d28d9" },
        { labelEn: "Order in subtraction/division", labelZh: "減法與除法次序不能調轉", expr: "5 less than y → y − 5 (NOT 5 − y!)", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Writing '5 less than y' as 5 − y, or substituting n = 4 into 3n as '34'!", wrongZh: "將「比 y 少 5」倒轉寫成 5 − y，或者代入 n = 4 去 3n 時寫成「34」！", rightEn: "'5 less than y' starts from y: y − 5; when n = 4, 3n = 3 × 4 = 12.", rightZh: "由 y 減走 5 係 y − 5；而 3n 代表 3 × n = 3 × 4 = 12。", whyEn: "Hidden multiplication between number and letter means 3 × n, not tens-and-ones concatenation.", whyZh: "數字貼住字母省略咗乘號，代表 3 乘 n，唔係十位同個位拼埋。" }
    }
  },
  "P5-12": {
    mc_ref: "MC 5D", gifId: null,
    mascot: { sprite: "math_usagi_wizard.png", costumeEn: "Balance-Scale Wizard Usagi", costumeZh: "天平解方程魔法師烏薩奇", actionEn: "Applies identical inverse operations to BOTH pans of the balance scale to isolate x!" },
    deep: {
      inFocusEn: "On a balanced scale, the left pan holds a mystery bag x plus a 9 g weight (x + 9), and the right pan holds 25 g. How do we find x without guessing, and how can we be 100% sure our answer is right?",
      inFocusZh: "天平左邊有一個神秘袋 x 加一粒 9 克砝碼（x + 9），右邊係 25 克。點樣唔靠估搵出 x？計完又點樣 100% 肯定自己一定啱？",
      bridgeEn: "Balance-Scale Inverse Principle: Whatever you do to one side of '=', do the EXACT same to the other! Undo +9 with −9 (x = 25 − 9 = 16); undo ×4 in 4x = 36 with ÷4 (x = 9); undo ÷5 in x/5 = 7 with ×5 (x = 35). Substitute back into LHS to self-check!",
      bridgeZh: "天平逆運算鐵律：等號左右兩邊必須同步做同一個逆運算！`+9` 用 `−9` 抵消（x = 16）；`4x = 36` 用 `÷4` 抵消（x = 9）；`x/5 = 7` 用 `×5` 抵消（x = 35）。最後將答案代回左邊驗算，等於右邊即 100% 穩陣！",
      barPreset: { mode: "equation", eqA: 2, unitVal: 9, eqB: 0 },
      workedLines: [
        { labelEn: "Undo addition / subtraction", labelZh: "加減逆運算", expr: "x + 9 = 25  ⇒  x = 25 − 9 = 16", color: "#6d28d9" },
        { labelEn: "Undo multiplication / division", labelZh: "乘除逆運算", expr: "x ÷ 5 = 7   ⇒  x = 7 × 5 = 35", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Solving x ÷ 5 = 15 by dividing 15 ÷ 5 = 3!", wrongZh: "見 x ÷ 5 = 15 就順手計 15 ÷ 5 = 3！", rightEn: "Undo ÷ 5 by multiplying × 5: x = 15 × 5 = 75 (Check: 75 ÷ 5 = 15 ✓).", rightZh: "除以 5 嘅逆運算係乘以 5：x = 15 × 5 = 75（驗算 75 ÷ 5 = 15 ✓）。", whyEn: "Substituting x = 3 gives 3 ÷ 5 = 0.6 ≠ 15 — substitution catches slips instantly!", whyZh: "代入 x = 3 得 3 ÷ 5 = 0.6 ≠ 15，一驗算即刻捉到錯處！" }
    }
  },
  "P5-13": {
    mc_ref: "MC 5D", gifId: null,
    mascot: { sprite: "math_momonga_detective.png", costumeEn: "Big-Data Detective Momonga", costumeZh: "大數據圖表偵探飛鼠", actionEn: "Rounds raw thousands data consistently before plotting high-scale compound bar charts!" },
    deep: {
      inFocusEn: "Four public libraries lent 18,420, 24,890, 15,110, and 31,650 books. How do we plot numbers in the ten-thousands cleanly on a 10-grid bar chart?",
      inFocusZh: "四間圖書館借書量分別係 18,420、24,890、15,110 同 31,650 本。點樣將幾萬嘅大數據清晰畫落只有 10 格高嘅棒形圖度？",
      bridgeEn: "Round FIRST to match the chart's unit scale! If 1 grid = 5,000 books (or axis is in 'thousands'), round every raw value to the nearest thousand first (18,000; 25,000; 15,000; 32,000) and sum BOTH sub-bars when comparing compound totals.",
      bridgeZh: "先按圖表刻度統一四捨五入！例如以「千本」做單位（1 格 = 5,000 本），先將原始數據四捨五入至千位（18,000、25,000、15,000、32,000），讀複式棒形圖總數時記得計齊兩條分棒之和。",
      barPreset: { mode: "partwhole", partA: 18, partB: 25 },
      workedLines: [
        { labelEn: "Round to axis unit (nearest 1,000)", labelZh: "統一四捨五入至千位", expr: "24,890 → 25,000 (5 grids if 1 grid = 5,000)", color: "#0f294a" },
        { labelEn: "Read axis header multiplier", labelZh: "留意軸標題單位（千／萬）", expr: "Axis 'Number (in thousands)': 25 means 25,000!", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Answering '25 books' when the axis label says 'Books (in thousands)'!", wrongZh: "軸標題寫住「借書量（千本）」，見到 25 就直接答 25 本！", rightEn: "Multiply by the axis unit: 25 thousand = 25,000 books.", rightZh: "必須乘返軸標題單位：25 千本 = 25,000 本。", whyEn: "Large-scale axes factor out 1,000 or 10,000 into the axis title.", whyZh: "大數據圖表會將「千／萬」抽上軸標題，答題時一定要還原真實數值。" }
    }
  },
  "P6-01": {
    mc_ref: "MC 6A", gifId: null,
    mascot: { sprite: "math_chii_scientist.png", costumeEn: "Decimal Divider Chiikawa", costumeZh: "小數除法科學家吉伊卡哇", actionEn: "Shifts BOTH dividend and divisor right equally so the divisor becomes a clean whole number!" },
    deep: {
      inFocusEn: "A 4.5 m ribbon is cut into 0.15 m bows. Why does 4.5 ÷ 0.15 give 30 bows (a BIGGER number than 4.5!), and if 1.4 m is cut into 0.3 m pieces, is the remainder 2 m or 0.2 m?",
      inFocusZh: "一條 4.5 米絲帶剪成每段 0.15 米嘅蝴蝶結。點解 4.5 ÷ 0.15 得出 30 個（仲大過 4.5！）？另外 1.4 米每 0.3 米剪一段，餘數係 2 米定 0.2 米？",
      bridgeEn: "Equivalent-Fraction Shift: 4.5 ÷ 0.15 = 4.5/0.15 = (4.5×100)/(0.15×100) = 450 ÷ 15 = 30! Moving BOTH decimal points right by 2 places changes the quotient NOT AT ALL — CRITICAL: any remainder in shifted division (14 ÷ 3 = 4 R 2 tenths) keeps the ORIGINAL decimal place (1.4 − 4×0.3 = 0.2 m)!",
      bridgeZh: "等值擴倍移位法：4.5 ÷ 0.15 即係分子分母齊乘 100 變成 450 ÷ 15 = 30（商完全不變）！但要特別小心「小數除法餘數」：1.4 ÷ 0.3 移位計 14 ÷ 3 商係 4，但餘下嗰個 2 其實係 2 個十分一，真實餘數係 1.4 − 4×0.3 = 0.2 米（唔係 2 米）！",
      barPreset: { mode: "ratio", ratioA: 4, ratioB: 1, unitVal: 3 },
      workedLines: [
        { labelEn: "Shift divisor to whole number", labelZh: "除數與被除數同步右移小數點", expr: "4.5 ÷ 0.15 = 450 ÷ 15 = 30", color: "#1d4ed8" },
        { labelEn: "True decimal remainder check", labelZh: "真實餘數對返原本小數點", expr: "1.4 − (4 × 0.3) = 1.4 − 1.2 = 0.2 m", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Shifting 4.5 ÷ 0.15 to 45 ÷ 15 = 3, or reporting remainder of 1.4 ÷ 0.3 as 2 instead of 0.2.", wrongZh: "只移一位變 45 ÷ 15 = 3，或者將 1.4 ÷ 0.3 嘅餘數答成 2 而唔係 0.2。", rightEn: "Shift BOTH by 2 places → 450 ÷ 15 = 30; check remainder via Total − Quotient × Divisor.", rightZh: "兩邊同步右移兩位 → 450 ÷ 15 = 30；餘數用「原數 − 商 × 原除數」核對最穩陣。", whyEn: "Scaling both numbers by 10 scales the leftover remainder by 10 too unless restored.", whyZh: "兩數齊乘 10，商不變，但直式底下個餘數亦放大咗 10 倍，必須對返原本小數點！" }
    }
  },
  "P6-02": {
    mc_ref: "MC 6A", gifId: null,
    mascot: { sprite: "math_shisa_shopkeeper.png", costumeEn: "100-Grid Shopkeeper Shisa", costumeZh: "百格百分數店長風獅爺", actionEn: "Maps fractions, decimals, and % onto a 10×10 hundred-square grid!" },
    deep: {
      inFocusEn: "Why do 3/4, 0.75, and 75% all describe the exact same shaded area on Shisa's 100-square tray?",
      inFocusZh: "點解 3/4、0.75 同 75% 喺風獅爺個 10×10 百格盤上面，塗色面積一模一樣？",
      bridgeEn: "'Per-cent' literally means 'out of 100' (/100)! 75% = 75/100 = 0.75 = 3/4. Because 100% = 100/100 = 1 whole, converting ANY fraction or decimal to % just multiplies by 100% (shift decimal point 2 places right); removing % divides by 100 (shift 2 places left).",
      bridgeZh: "百分數 `%` 意思就係「分母係 100」（/100）！75% = 75/100 = 0.75 = 3/4。因為 100% = 1，任何小數或分數化百分數只需「× 100%」（小數點右移兩位）；百分數化返小數或分數就「÷ 100」（小數點左移兩位再約簡）。",
      barPreset: { mode: "partwhole", partA: 75, partB: 25 },
      workedLines: [
        { labelEn: "Decimal / Fraction → %", labelZh: "小數或分數化百分數", expr: "0.35 × 100% = 35%   |   (7/20) × 100% = 35%", color: "#1d4ed8" },
        { labelEn: "% → Lowest Fraction", labelZh: "百分數化最簡分數", expr: "35% = 35/100 = 7/20", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Converting 0.4 to 4% (shifting only 1 place), or 12.5% to 12.5/100 without clearing the decimal (1/8).", wrongZh: "將 0.4 寫成 4%（只移咗一位），或分數留住小數 12.5/100 無約成 1/8。", rightEn: "0.4 = 0.40 = 40%; 12.5% = 125/1000 = 1/8.", rightZh: "0.4 = 0.40 = 40%；12.5% = 125/1000 = 1/8。", whyEn: "0.4 is 4 tenths = 40 hundredths = 40%.", whyZh: "0.4 係十分之四，即百分之四十（40%）。" }
    }
  },
  "P6-03": {
    mc_ref: "MC 6A", gifId: null,
    mascot: { sprite: "math_shisa_shopkeeper.png", costumeEn: "Sale-Tag Shopkeeper Shisa", costumeZh: "折扣店長風獅爺", actionEn: "Locks the 100% base bar first and translates HK '8 折' into 80% (20% off)!" },
    deep: {
      inFocusEn: "A backpack marked at $250 is sold at '8 折' in Hong Kong (20% off). Meanwhile, a jacket AFTER a 20% discount costs $160. Why do we multiply $250 × 80% for the backpack, yet DIVIDE $160 ÷ 80% (or set 0.8x = 160) for the jacket?",
      inFocusZh: "背囊原價 $250 打「八折」（20% off）；另一件外套打八折「之後」賣 $160。點解計背囊係乘 80%，計外套原價反而係除以 80%？",
      bridgeEn: "Always identify the 100% Whole (Original / Base)! Forward: Original ($250) is KNOWN → Sale = 250 × (1 − 20%) = $200. Reverse: Original is UNKNOWN (100% = x), and $160 is 80% of x → 1% is $160 ÷ 80 = $2 → 100% is $200! (Also remember: Cantonese '8 折' = pay 80% = 20% off, NOT 8% off!)",
      bridgeZh: "先搵邊個先係「100% 原價基準」！順算：已知原價 $250 → 折實價 = 250 × 80% = $200。逆算：原價未知（設為 100%），$160 對應 80% → 1% = 160 ÷ 80 = $2 → 100% 原價 = $200！（記住：中文「八折」= 付 80% = 英文 20% off，唔係 8% off！）",
      barPreset: { mode: "ratio", ratioA: 4, ratioB: 1, unitVal: 50 },
      workedLines: [
        { labelEn: "What % is A of B?", labelZh: "求 A 佔 B 百分之幾", expr: "(A ÷ B) × 100%", color: "#1d4ed8" },
        { labelEn: "Change by ±r%", labelZh: "增減百分率", expr: "Original × (1 + r%)   or   Original × (1 − r%)", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Translating '8 折' as 8% off, or finding original price before 20% off by adding $160 × 1.2 = $192!", wrongZh: "將「八折」當成 8% off，或者折後 $160 求原價時直接計 160 × 1.2 = $192！", rightEn: "'8 折' = pay 80% (20% off); Original = $160 ÷ 0.8 = $200 (Check: 200 × 0.8 = 160 ✓).", rightZh: "八折即付 80%（20% off）；原價 = $160 ÷ 0.8 = $200。", whyEn: "20% was deducted from the $200 original, not from the smaller $160 sale price!", whyZh: "嗰 20% 係由原價 $200 扣出嚟，唔係由折後 $160 計！" }
    }
  },
  "P6-04": {
    mc_ref: "MC 6A", gifId: null,
    mascot: { sprite: "chii_sparkle.png", costumeEn: "Mirror Artist Chiikawa", costumeZh: "鏡像對稱畫師吉伊卡哇", actionEn: "Folds shapes cleanly along every axis of symmetry — catching why a non-square rectangle's diagonal FAILS!" },
    deep: {
      inFocusEn: "A non-square rectangle (8 cm × 4 cm) looks so neat along its diagonal! If Chiikawa folds the paper right along that diagonal, do the two halves overlap — or do the corners poke out?",
      inFocusZh: "一張 8 cm × 4 cm 長方形手工紙，沿對角線剪開係兩個全等三角形。但如果沿對角線「對摺」，兩邊會唔會完全重疊？",
      bridgeEn: "Congruent Halves ≠ Reflection Symmetry! When folded along a rectangle's diagonal, the 8 cm edge folds across at an angle and pokes out like paper-airplane wings! Therefore a non-square rectangle has ONLY 2 axes of symmetry (mid-horizontal & mid-vertical), whereas a square has 4 and a regular n-gon has n.",
      bridgeZh: "剪開一樣大 ≠ 對摺完全重疊！長方形沿對角線一摺，兩隻角會好似紙飛機咁叉開唔重疊！所以一般長方形只有「2 條」對稱軸（一橫一直中線，對角線唔係！），正方形有 4 條，平行四邊形（非菱形／長方形）更加係「0 條」對稱軸！",
      barPreset: { mode: "partwhole", partA: 2, partB: 2 },
      workedLines: [
        { labelEn: "Rectangle vs Square axes", labelZh: "長方形與正方形對稱軸數目", expr: "Rectangle: 2   |   Rhombus: 2   |   Square: 4", color: "#0f766e" },
        { labelEn: "General Parallelogram & Regular n-gon", labelZh: "一般平行四邊形與正多邊形", expr: "Parallelogram: 0   |   Regular n-gon: n axes", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Saying a rectangle has 4 lines of symmetry or a general parallelogram has 2.", wrongZh: "以為長方形有 4 條對稱軸，或者一般平行四邊形有 2 條對稱軸。", rightEn: "Test by perpendicular distance to the fold line: Rectangle = 2, Parallelogram = 0.", rightZh: "用「對稱點到摺線垂直距離相等」檢驗：長方形得 2 條，一般平行四邊形係 0 條！", whyEn: "Parallelogram has 180° rotational symmetry, NOT reflection symmetry.", whyZh: "平行四邊形轉 180° 重合叫旋轉對稱，但對摺係唔會重疊嘅（軸對稱 = 0）。" }
    }
  },
  "P6-05": {
    mc_ref: "MC 6B", gifId: null,
    mascot: { sprite: "math_hachi_architect.png", costumeEn: "Protractor Architect Hachiware", costumeZh: "量角器建築師八字貓", actionEn: "Checks which arm sits on 0° so inner and outer protractor scales never swap!" },
    deep: {
      inFocusEn: "Hachiware measures a sharp acute angle with a protractor. The ray crosses the scale mark labelled both '50' and '130'. How do you tell instantly in 1 second that 130° is impossible?",
      inFocusZh: "八字貓用量角器度一隻尖尖嘅銳角，條邊指住同時寫住 `50` 同 `130` 嘅刻度。點樣一秒鐘肯定 130° 一定係讀錯內外圈？",
      bridgeEn: "2-Way Protractor Lock: (1) Follow the baseline ray to its `0°` mark (NOT `180°`) and count up from THAT ring; (2) Sanity-check against a 90° square corner — acute (<90°), right (=90°), obtuse (90°–180°), straight (=180°), reflex (180°–360°), round (=360°).",
      bridgeZh: "量角器雙重保險：(1) 睇底邊指住邊個圈嘅 `0°` 就讀嗰一圈；(2) 用直角 90° 做常識檢查——明明尖過直角（銳角 < 90°），讀出 130° 就知一定睇錯外圈！順手記齊：平角 = 180°、反角 = 180° 至 360°、周角 = 360°。",
      barPreset: { mode: "partwhole", partA: 50, partB: 130 },
      workedLines: [
        { labelEn: "Angle benchmarks", labelZh: "角度分類基準", expr: "Acute < 90° | Right = 90° | 90° < Obtuse < 180°", color: "#0f766e" },
        { labelEn: "Large angles", labelZh: "平角、反角與周角", expr: "Straight = 180° | 180° < Reflex < 360° | Round = 360°", color: "#1d4ed8" }
      ],
      trapRadar: { wrongEn: "Reading 130° for an acute angle by picking the wrong protractor ring.", wrongZh: "度銳角時睇錯另一圈刻度答 130°。", rightEn: "Start from the 0° mark on the baseline arm AND verify acute < 90°.", rightZh: "由底邊指住嘅 0° 圈數起，再用「尖過 90° 定開過 90°」覆核。", whyEn: "Inner and outer rings add to 180°; only the ring starting at 0° measures your opening.", whyZh: "內外圈加埋係 180°，必須由底邊 0° 開始量度張開幅度。" }
    }
  },
  "P6-06": {
    mc_ref: "MC 6B", gifId: "GIF-P6-WaterDisplace",
    mascot: { sprite: "math_chii_scientist.png", costumeEn: "Displacement Lab Chiikawa", costumeZh: "排水法科學家吉伊卡哇", actionEn: "Measures irregular stone volume by Base Area × Water Rise (1 cm³ = 1 mL)!" },
    deep: {
      inFocusEn: "A tank with base 20 cm × 15 cm holds water 8 cm deep. When Chiikawa submerges a bumpy coral rock, the water rises to 11 cm. Why do we multiply 20 × 15 × (11 − 8), and NOT 20 × 15 × 11?",
      inFocusZh: "一個底 20 cm × 15 cm 嘅水缸原本水深 8 cm。吉伊卡哇放嚿凹凸不平嘅珊瑚石完全浸入水後，水位升到 11 cm。點解石頭體積係 20 × 15 × (11 − 8)，而唔係乘 11？",
      bridgeEn: "Archimedes Water-Slice Bridge (1 cm³ = 1 mL, 1000 cm³ = 1 L): The submerged stone pushes upward an invisible water slab equal ONLY to the RISE Δh = 11 − 8 = 3 cm! Slab volume = Base Area × Rise = 20 × 15 × 3 = 900 cm³ (which equals 900 mL!).",
      bridgeZh: "排水法水層切片原理（記住 `1 cm³ = 1 mL`、`1000 cm³ = 1 L`）：石頭迫起嘅水只係「水位上升嗰一截」Δh = 11 − 8 = 3 cm（原本 8 cm 係水自己嘅體積）！所以石頭體積 = 底面積 × 水位上升高度 = 20 × 15 × 3 = 900 cm³（即 900 mL）。",
      barPreset: { mode: "comparison", unitVal: 8, diff: 3 },
      workedLines: [
        { labelEn: "Volume-Capacity bridge", labelZh: "體積與容量橋樑", expr: "1 cm³ = 1 mL   and   1000 cm³ = 1 L", color: "#1d4ed8" },
        { labelEn: "Displacement formula", labelZh: "排水法求不規則體積", expr: "V(object) = Base Area × (h_after − h_before) + any overflow", color: "#0f766e" }
      ],
      trapRadar: { wrongEn: "Multiplying Base Area × final depth 11 cm (= water + stone together!).", wrongZh: "直接用底面積乘新水深 11 cm（連原本啲水都計埋入嚿石度！）。", rightEn: "Subtract first: Δh = 11 − 8 = 3 cm ⇒ V = 20 × 15 × 3 = 900 cm³.", rightZh: "先減出上升高度 Δh = 11 − 8 = 3 cm ⇒ 20 × 15 × 3 = 900 cm³。", whyEn: "Only the newly displaced water layer came from the stone's volume.", whyZh: "只有新升起嗰 3 cm 水層先至係石頭佔去嘅空間。" }
    }
  },
  "P6-07": {
    mc_ref: "MC 6B", gifId: null,
    mascot: { sprite: "usagi_handstand.png", costumeEn: "Rolling-Wheel Acrobat Usagi", costumeZh: "滾輪雜技師烏薩奇", actionEn: "Unrolls a bicycle wheel of diameter d onto the ground to show Circumference ≈ 3.14 × d — plus diameter edges on semicircles!" },
    deep: {
      inFocusEn: "Usagi cuts a circular pancake of diameter 14 cm in half (a semicircle, π = 22/7). Full circumference is 44 cm, so half the curved rim is 22 cm. Why is the perimeter of the semicircle 36 cm instead of 22 cm?",
      inFocusZh: "烏薩奇將一塊直徑 14 cm 嘅圓形班戟切開一半（半圓，取 π = 22/7）。全圓圓周係 44 cm，彎邊一半係 22 cm——點解呢塊半圓形嘅「周界」係 36 cm 而唔係 22 cm？",
      bridgeEn: "Perimeter means walking ALL the way back to your starting corner! On a semicircle, after walking the half-arc (1/2 × πd = 22 cm), you MUST walk back along the straight cut edge (+ d = 14 cm) to close the boundary: 22 + 14 = 36 cm! (On a quarter-circle, add + 2r!)",
      bridgeZh: "「周界」係圍繞成個圖形外圍行一圈返到起點！半圓行完彎弧（1/2 × πd = 22 cm）之後，仲要沿住切開嗰條直徑行返轉頭封口（+ d = 14 cm），所以半圓周界 = 22 + 14 = 36 cm！（四分一圓就要加兩條半徑 `+ 2r`！）",
      barPreset: { mode: "partwhole", partA: 22, partB: 14 },
      workedLines: [
        { labelEn: "Full Circle Circumference", labelZh: "圓周公式", expr: "C = π × d = 2 × π × r   (π ≈ 3.14 or 22/7)", color: "#1d4ed8" },
        { labelEn: "Semicircle & Quarter-circle Perimeter", labelZh: "半圓及四分一圓周界（必加直邊！）", expr: "Semi = (πd ÷ 2) + d   |   Quarter = (2πr ÷ 4) + 2r", color: "#dc2626" }
      ],
      trapRadar: { wrongEn: "Forgetting to add the straight diameter (+ d) on a semicircle perimeter.", wrongZh: "計半圓周界只除 2 計彎弧，漏加封口條直徑（+ d）！", rightEn: "Curved arc + straight edges: (1/2 × 22/7 × 14) + 14 = 22 + 14 = 36 cm.", rightZh: "彎弧 + 直邊封口：22 + 14 = 36 cm。", whyEn: "Cutting a circle creates a new exposed straight boundary edge.", whyZh: "一刀切開圓形，切口條直徑就變成新露出嚟嘅外圍邊界！" }
    }
  },
  "P6-08": {
    mc_ref: "MC 6B", gifId: "GIF-P6-TravelGraph",
    mascot: { sprite: "math_usagi_sprinter.png", costumeEn: "Track Sprinter Usagi", costumeZh: "田徑飛毛腿烏薩奇", actionEn: "Reads flat rest plateaus on travel graphs and includes rest time in whole-journey average speed!" },
    deep: {
      inFocusEn: "Sprinter Usagi cycles 12 km in 1.5 hours, rests at a café for 1 hour (flat horizontal line on the travel graph), then cycles 9 km in 1 hour. What is the whole-journey average speed — and why is 15 minutes written as 0.25 h instead of 0.15 h?",
      inFocusZh: "飛毛腿烏薩奇踩單車 1.5 小時行 12 km，喺茶座休息 1 小時（行程圖打橫水平線），再用 1 小時行埋 9 km。全程平均速率係幾多？同埋點解 15 分鐘係 0.25 小時而唔係 0.15 小時？",
      bridgeEn: "2 Golden Speed Laws: (1) Minutes convert by ÷ 60 (15 min = 15/60 h = 1/4 h = 0.25 h, NEVER 0.15 h!); (2) Whole-journey Average Speed = Total Distance ÷ Total Time INCLUDING REST = (12 + 9) ÷ (1.5 + 1 + 1) = 21 ÷ 3.5 = 6 km/h (never average two speeds!).",
      bridgeZh: "速率兩大鐵律：(1) 分鐘化小時必「除以 60」（15 分鐘 = 15/60 = 0.25 小時，絕對唔係 0.15 小時！）；(2) 全程平均速率 = 總距離 ÷ 總時間（必須計埋中途休息時間！）= 21 ÷ 3.5 = 6 km/h，亦唔可以將兩段速率加埋除 2！",
      barPreset: { mode: "partwhole", partA: 12, partB: 9 },
      workedLines: [
        { labelEn: "Speed triangle & unit bridge", labelZh: "速率公式與單位換算", expr: "Speed = Dist ÷ Time   |   km/h ÷ 3.6 = m/s (× 5/18)", color: "#1d4ed8" },
        { labelEn: "Whole-trip Average Speed", labelZh: "全程平均速率（連休息）", expr: "21 km ÷ (1.5 + 1 + 1) h = 21 ÷ 3.5 = 6 km/h", color: "#c2410c" }
      ],
      trapRadar: { wrongEn: "Writing 1 h 15 min as 1.15 h, or dropping the 1 h rest when asked for whole-journey average speed.", wrongZh: "將 1 小時 15 分寫成 1.15 小時，或計全程平均速率時漏計休息嗰 1 小時。", rightEn: "15 min = 15/60 = 0.25 h → 1.25 h; Total Time includes rest.", rightZh: "15 分鐘 = 15/60 = 0.25 小時 → 1.25 小時；全程總時間包埋休息。", whyEn: "1 hour has 60 minutes, not 100 minutes!", whyZh: "一小時係 60 分鐘進制，唔係 100 分鐘！" }
    }
  },
  "P6-09": {
    mc_ref: "MC 6C", gifId: "GIF-P6-CircleWedges",
    mascot: { sprite: "math_hachi_architect.png", costumeEn: "Circle-Wedge Architect Hachiware", costumeZh: "圓扇形拼合建築師八字貓", actionEn: "Slices a circle into pizza wedges and interlocks them into a πr × r = πr² rectangle!" },
    deep: {
      inFocusEn: "Everyone memorises Circle Area = π × r × r (πr²), while Circumference = 2 × π × r. Why is Area r × r instead of 2 × r — and what trap catches half the class when given Diameter = 10 cm?",
      inFocusZh: "人人都背圓面積 = π × r × r（πr²），圓周 = 2πr。究竟點解圓面積係「半徑 × 半徑」？當題目俾「直徑 = 10 cm」嗰陣，又有咩陷阱令一半人中招？",
      bridgeEn: "Pizza-Wedge Rearrangement Proof: Slice the circle into 16 thin wedges and alternate them up-down into a near-rectangle! Half the circumference forms the top/bottom width (πr), and the radius forms the height (r) → Area = Width × Height = (πr) × r = πr²! Always halve diameter FIRST (d = 10 ⇒ r = 5 ⇒ Area = 3.14 × 5 × 5 = 78.5 cm²).",
      bridgeZh: "薄餅扇形拼長方形證明：將圓切成 16 塊扇形一上一下交錯拼合，就變成近似長方形——闊度剛好係圓周一半（πr），高度係半徑（r），所以面積 = 闊 × 高 = (πr) × r = πr²！見到直徑 d = 10 cm，第一件事必先除以 2 搵半徑 r = 5 cm！",
      barPreset: { mode: "ratio", ratioA: 5, ratioB: 5, unitVal: 3 },
      workedLines: [
        { labelEn: "Halve diameter FIRST", labelZh: "俾直徑必先除 2 求半徑", expr: "r = d ÷ 2   ⇒   Area = π × r × r", color: "#dc2626" },
        { labelEn: "Example (d = 10 cm, π = 3.14)", labelZh: "直徑 10 cm 圓面積", expr: "r = 5 cm  ⇒  3.14 × 5 × 5 = 78.5 cm²", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Plugging diameter d = 10 straight into π × 10 × 10 = 314 cm² (4× too big!), or computing r² as 5 × 2 = 10.", wrongZh: "無除 2 直接用直徑計 3.14 × 10 × 10 = 314 cm²（大咗 4 倍！），或者將 5² 計成 5 × 2 = 10。", rightEn: "r = 10 ÷ 2 = 5 cm, and r² = 5 × 5 = 25 ⇒ 3.14 × 25 = 78.5 cm².", rightZh: "先搵 r = 5 cm，r² 係 5 × 5 = 25 ⇒ 3.14 × 25 = 78.5 cm²。", whyEn: "Doubling radius quadruples area because both width (πr) and height (r) double!", whyZh: "誤用直徑等於長同闊都放大 2 倍，面積會暴增 2 × 2 = 4 倍！" }
    }
  },
  "P6-10": {
    mc_ref: "MC 6C", gifId: "GIF-P6-BarToAlgebra",
    mascot: { sprite: "math_usagi_wizard.png", costumeEn: "P.6→S.1 Bridge Wizard Usagi", costumeZh: "小六升中一代數魔法師烏薩奇", actionEn: "Turns 3 equal Bar-Model boxes plus +8 directly into 3x + 8 = 29!" },
    deep: {
      inFocusEn: "Three identical mystery pouches plus 8 coins weigh the same as 29 coins (3x + 8 = 29). Should Wizard Usagi divide by 3 first, or remove the 8 loose coins first — and how does this connect P.4 Bar Models directly to S.1 Algebra?",
      inFocusZh: "3 個一樣重嘅神秘袋加 8 個金幣，同 29 個金幣一樣重（3x + 8 = 29）。應該先除以 3 定係先拎走 8 個散金幣？呢一步又點樣將小四棒形圖直接打通去中一代數？",
      bridgeEn: "Bar-Model IS Algebra! Draw 3 equal [ x ] bars plus [+8] = 29. Just like P.4 Comparison Bar Models, snip off the loose [+8] FIRST (3x = 29 − 8 = 21), then split equally among the 3 bars (x = 21 ÷ 3 = 7)! For %/fraction equations like (1 − 20%)x = 48, simplify the bracket first: 0.8x = 48 ⇒ x = 60.",
      bridgeZh: "新加坡棒形圖本身就係代數方程！畫 3 格一樣長嘅 [ x ] 加一截 [+8]，總長 29。同小四棒形圖一模一樣：必先剪走零散嗰截 `+8`（3x = 29 − 8 = 21），剩低 3 格整齊嘅 x 再除以 3（x = 7）！遇到 `(1 − 20%)x = 48`，先計括號變 `0.8x = 48` ⇒ `x = 60`。",
      barPreset: { mode: "equation", eqA: 3, unitVal: 7, eqB: 8 },
      workedLines: [
        { labelEn: "Step 1: Snip constant (±b)", labelZh: "第一步：先消去加減常數項", expr: "3x + 8 = 29  ⇒  3x = 29 − 8 = 21", color: "#ea580c" },
        { labelEn: "Step 2: Divide by coefficient (÷a)", labelZh: "第二步：再除以未知數係數", expr: "x = 21 ÷ 3 = 7   (Check: 3(7)+8 = 29 ✓)", color: "#6d28d9" }
      ],
      trapRadar: { wrongEn: "Dividing 29 ÷ 3 first before subtracting 8, or forgetting 'Let x be...' in word problems.", wrongZh: "未減 8 就先將 29 ÷ 3，或者做列方程應用題漏寫「設…為 x」。", rightEn: "Undo +/− outside x first, then ×/÷; in word problems define x and answer with units.", rightZh: "先拆外圍加減、後拆貼身乘除；應用題先寫「設…為 x」，最後寫答句連單位。", whyEn: "The +8 is added to 3x as a whole, so +8 is the outermost operation to undo first.", whyZh: "+8 係最後加上去嘅外層動作，逆推解鎖當然要最先拆走佢！" }
    }
  },
  "P6-11": {
    mc_ref: "MC 6C", gifId: null,
    mascot: { sprite: "shisa_peace.png", costumeEn: "Level-Tower Balancer Shisa", costumeZh: "移多補少店長風獅爺", actionEn: "Levels uneven stacks of coins to equal height and counts 0-score games in the item count!" },
    deep: {
      inFocusEn: "In 4 basketball matches, Leo scored 12, 16, 0, and 8 points. A classmate ignores the 0 and divides (12 + 16 + 8) ÷ 3 = 12. Why is Leo's true average 9 points, not 12?",
      inFocusZh: "Leo 打咗 4 場籃球賽，得分係 12、16、0 同 8 分。有同學見 0 分無加到，就除以 3 計出平均 12 分。點解真正平均分其實係 9 分？",
      bridgeEn: "Levelling-Towers Principle: Average = Total Sum ÷ Number of Items. Playing a match and scoring 0 STILL counts as 1 match played! Total = 36 across 4 matches → 36 ÷ 4 = 9. Reversing it unlocks missing-score puzzles: Total = Average × Count!",
      bridgeZh: "「移多補少」拉平高塔原理：平均數 = 總和 ÷ 總項數。就算有一場得 0 分，嗰場都有落場打，總場數依然係 4 場（36 ÷ 4 = 9 分）！反用公式「總和 = 平均數 × 項數」，就可以一秒反求漏咗嘅某一科分數！",
      barPreset: { mode: "partwhole", partA: 28, partB: 8 },
      workedLines: [
        { labelEn: "Forward Average (count 0s!)", labelZh: "求平均數（0 分都要計入項數！）", expr: "(12 + 16 + 0 + 8) ÷ 4 = 36 ÷ 4 = 9", color: "#1d4ed8" },
        { labelEn: "Reverse Total to find missing score", labelZh: "用平均數反求總和與未知項", expr: "New Total = Target Avg × Count", color: "#6d28d9" }
      ],
      trapRadar: { wrongEn: "Skipping a 0 value from the denominator count (÷ 3 instead of ÷ 4).", wrongZh: "見到數據有 0 就連項數都扣走唔計（除以 3 而唔係除以 4）。", rightEn: "0 adds nothing to the sum, yet counts as 1 full item in the divisor!", rightZh: "0 雖然唔增加總和，但佢係其中一項數據，除數必須計埋佢！", whyEn: "Scoring 0 in a test lowers your average; ignoring it fakes a higher average.", whyZh: "測驗 0 分當然會拉低平均分，唔計場數就會計大咗！" }
    }
  },
  "P6-12": {
    mc_ref: "MC 6D", gifId: null,
    mascot: { sprite: "math_momonga_detective.png", costumeEn: "Trend-Line Detective Momonga", costumeZh: "折線趨勢偵探飛鼠", actionEn: "Reads slope steepness for fastest change and distinguishes broken-line trends from category bar charts!" },
    deep: {
      inFocusEn: "A clinic records a patient's temperature every 2 hours from 08:00 to 20:00. Why is a broken-line graph much better here than a bar chart, and what does the STEEPEST upward segment tell the doctor?",
      inFocusZh: "診所每隔 2 小時記錄病人體溫（08:00 至 20:00）。點解呢度用折線圖好過棒形圖？圖入面「最斜向上」嗰一段又話俾醫生知乜嘢？",
      bridgeEn: "Continuous Change Over Time: Broken-line graphs connect time-ordered points so slope steepness immediately reveals RATE of change — steeper upward = faster rise; flat horizontal = unchanged; steeper downward = faster drop!",
      bridgeZh: "連續時間變化趨勢：折線圖專門用嚟顯示隨時間連續變化嘅數據，線段嘅「斜度」一眼睇出變化快慢——越斜向上代表升得越急；打橫水平代表無變；越斜向下代表跌得越快！",
      barPreset: { mode: "comparison", unitVal: 37, diff: 2 },
      workedLines: [
        { labelEn: "Steepest segment", labelZh: "最斜線段 = 變化最快時段", expr: "Largest |Δy| over equal time step = fastest rise/drop", color: "#0f294a" },
        { labelEn: "Interpolate mid-point carefully", labelZh: "按縱軸細格比例讀數", expr: "Check minor subdivisions per major grid first!", color: "#1d4ed8" }
      ],
      trapRadar: { wrongEn: "Picking the highest peak when the question asks for the period of FASTEST increase.", wrongZh: "題目問「邊段時間上升最快」，錯揀最高點嗰個時刻，而唔係升幅最大最斜嗰一段。", rightEn: "Compare the jump (End − Start) across each equal time interval.", rightZh: "比較每個相同時段內嘅升幅（尾值 − 頭值），升最多最斜嗰段先係最快。", whyEn: "Peak is maximum value; slope is rate of change.", whyZh: "最高點係「數值最大」，最斜一段先係「升得最快」。" }
    }
  },
  "P6-13": {
    mc_ref: "MC 6D", gifId: null,
    mascot: { sprite: "shisa_sparkle.png", costumeEn: "Pie-Sector Chef Shisa", costumeZh: "圓形圖主廚風獅爺", actionEn: "Links 100% of the pie directly to 360° around the centre (Sector Angle ÷ 360° = Part ÷ Total)!" },
    deep: {
      inFocusEn: "In a school club pie chart of 180 pupils, the Drama sector has central angle 90° and Chess has 60°. How many pupils are in each club — and can a pie chart with only percentages tell you the headcount if the total 180 is NOT given?",
      inFocusZh: "全級 180 人嘅學會圓形圖入面，話劇組圓心角係 90°、棋藝組係 60°。兩組各有幾多人？如果題目無俾總人數 180，淨睇百分比知唔知實際人數？",
      bridgeEn: "3-Way Pie Bridge: Full Circle = 360° = 100% = Whole Total! Fraction of circle = Angle / 360° (so 90° = 90/360 = 1/4 = 25%; 60° = 60/360 = 1/6). Multiply fraction × Total (1/6 × 180 = 30 pupils), or reverse: Total = Part ÷ (Angle / 360°)!",
      bridgeZh: "圓形圖三合一橋樑：一整個圓 = `360°` = `100%` = `整體總數`！扇形佔全圓幾分之幾 = `圓心角 ÷ 360°`（直角記號 90° 即 1/4 = 25%；60° 即 1/6）。已知總數就乘比例（180 × 1/6 = 30 人）；已知某組人數同角度，就用除法反求總人數！",
      barPreset: { mode: "partwhole", partA: 90, partB: 270 },
      workedLines: [
        { labelEn: "Angle ↔ Fraction ↔ %", labelZh: "圓心角與百分比互換", expr: "Angle = 360° × (% / 100)   |   Fraction = Angle / 360°", color: "#1d4ed8" },
        { labelEn: "Part & Reverse Total", labelZh: "求部分與反求總數", expr: "Part = Total × (Angle / 360°)   |   Total = Part ÷ (Angle / 360°)", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Treating a 60° sector as 60% (confusing 360° full circle with 100%!).", wrongZh: "見到圓心角 60° 就當成 60%（撈亂總度數 360° 同 100%！）。", rightEn: "Divide by 360°, not 100: 60° / 360° = 1/6 ≈ 16.7%.", rightZh: "圓心角滿分係 360° 唔係 100：60° ÷ 360° = 1/6。", whyEn: "A full turn is 360°, so 1% corresponds to 3.6°, not 1°!", whyZh: "一個周角有 360°，每 1% 等於 3.6°，唔係 1°！" }
    }
  },
  "P6-14": {
    mc_ref: "MC 6D", gifId: "GIF-P6-TruncatedAxis",
    mascot: { sprite: "math_momonga_detective.png", costumeEn: "Truth-Check Detective Momonga", costumeZh: "統計打假偵探飛鼠", actionEn: "Spots truncated non-zero vertical axes and oversized 3D icons that exaggerate tiny differences!" },
    deep: {
      inFocusEn: "An ad claims 'Brand B's bar is 3 TIMES as tall as Brand A's!' Detective Momonga looks at the vertical axis: it starts at 85 instead of 0, so Brand A is 90 and Brand B is 100! Did Brand B really triple Brand A?",
      inFocusZh: "廣告指住棒形圖話：「B 牌子條柱高過 A 牌子 3 倍！」飛鼠偵探一望縱軸：原來起點係 85 而唔係 0——A 係 90、B 係 100！B 係咪真係 A 嘅 3 倍？",
      bridgeEn: "3 Classic Statistical Traps: (1) Truncated Vertical Axis (not starting at 0): bar heights show (90−85)=5 vs (100−85)=15 (3× taller visually for only an 11% real difference!); (2) Uneven axis intervals; (3) Double-scaling 2D/3D pictogram icons (doubling both width & height makes area 4× bigger!).",
      bridgeZh: "三大常見誤導統計手法：(1) 縱軸唔由 0 開始（截斷軸線）：令 90 同 100 嘅微細差距視覺上放大成 5 格對 15 格（誇大成 3 倍高！）；(2) 軸刻度間距唔平均；(3) 象形圖將圖案長闊一齊放大 2 倍，面積變咗 4 倍誤導讀者！",
      barPreset: { mode: "comparison", unitVal: 90, diff: 10 },
      workedLines: [
        { labelEn: "Visual bar ratio (truncated at 85)", labelZh: "截斷軸線造成嘅視覺假象", expr: "(100 − 85) : (90 − 85) = 15 : 5 = 3 : 1 (Misleading!)", color: "#dc2626" },
        { labelEn: "True numerical comparison (from 0)", labelZh: "由 0 計起嘅真實比例", expr: "100 : 90 = 10 : 9 (Only +10, about 11.1% higher!)", color: "#15803d" }
      ],
      trapRadar: { wrongEn: "Judging bar ratios by eye without checking whether the vertical axis starts at 0.", wrongZh: "只憑肉眼睇條柱幾高就落結論，無先檢查縱軸係咪由 0 開始。", rightEn: "Check 3 gates first: (1) Starts at 0? (2) Equal scale steps? (3) Same-size icons?", rightZh: "睇圖必檢三關：(1) 縱軸由 0 開始？(2) 刻度等距？(3) 象形圖案同大細？", whyEn: "Cutting off 0–85 hides 94% of Brand A's actual bar!", whyZh: "切走 0 至 85 等於收埋咗 A 牌子超過九成嘅真實高度！" }
    }
  }
};
