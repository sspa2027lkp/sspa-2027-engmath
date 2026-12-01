/** Compact original practice rows. Answers are computed by the item factory. */

const R = (unit, slot, op, extra = {}) => ({ unit, slot, op, ...extra });
const yan = { who: "Yan", whoZh: "欣欣" };
const lok = { who: "Lok", whoZh: "樂樂" };
const hoi = { who: "Hoi", whoZh: "凱凱" };
const sum = { who: "Sum", whoZh: "心心" };
const ting = { who: "Ting", whoZh: "婷婷" };
const stick = { thing: "stickers", thingZh: "個貼紙" };
const card = { thing: "cards", thingZh: "張卡" };
const bun = { thing: "buns", thingZh: "個包" };
const book = { thing: "books", thingZh: "本書" };
const shell = { thing: "shells", thingZh: "個貝殼" };
const stamp = { thing: "stamps", thingZh: "個郵票" };
const marble = { thing: "marbles", thingZh: "粒波子" };
const pupil = { thing: "pupils", thingZh: "個學生" };

export const ROWS = [
  // P1-01 Numbers to 20
  R("P1-01", "Q1", "count", { total: 15, crossed: 1, cols: 5, stemEn: "Count the counters. Do not count a counter that has a cross.", stemZh: "數一數粒。有交叉嘅唔好數。" }),
  R("P1-01", "Q2", "order", { nums: [9, 17, 12] }),
  R("P1-01", "F1", "compare", { a: 16, b: 19 }),
  R("P1-01", "F2", "next", { n: 15, step: 1 }),
  R("P1-01", "F3", "compare", { a: 8, b: 13 }),

  // P1-02 basic facts within 20
  R("P1-02", "Q1", "add", { a: 8, b: 7, ...yan, ...stick }),
  R("P1-02", "Q2", "sub", { a: 13, b: 5, ...lok, ...card }),
  R("P1-02", "F1", "add", { a: 9, b: 6, ...sum, ...shell }),
  R("P1-02", "F2", "sub", { a: 16, b: 9, ...ting, ...stamp }),
  R("P1-02", "F3", "chain", { start: 4, steps: [{ op: "add", n: 7 }, { op: "add", n: 6 }], ...hoi, ...marble }),

  // P1-03 to 100
  R("P1-03", "Q1", "place", {
    parts: [{ digit: 4, value: 10 }, { digit: 6, value: 1 }],
    stemEn: "What number is 4 tens and 6 ones?",
    stemZh: "4 個十同 6 個一，係邊個數？",
    params: { columns: [{ name: "tens 十", digit: "4" }, { name: "ones 個", digit: "6" }] },
  }),
  R("P1-03", "Q2", "compare", { a: 68, b: 86 }),
  R("P1-03", "F1", "place", {
    parts: [{ digit: 7, value: 10 }, { digit: 0, value: 1 }],
    stemEn: "What number is 7 tens and 0 ones?",
    stemZh: "7 個十同 0 個一，係邊個數？",
    params: { columns: [{ name: "tens 十", digit: "7" }, { name: "ones 個", digit: "0" }] },
  }),
  R("P1-03", "F2", "order", { nums: [34, 43, 29] }),
  R("P1-03", "F3", "compare", { a: 90, b: 89 }),

  // P1-04 carry, no borrow, sum < 100
  R("P1-04", "Q1", "add", { a: 38, b: 47, ...yan, ...stick }),
  R("P1-04", "Q2", "chain", { start: 46, steps: [{ op: "add", n: 27 }, { op: "sub", n: 12 }], ...lok, ...card, decoy: "a poster shows 15", decoyZh: "海報寫住 15", decoyN: 15 }),
  R("P1-04", "F1", "sub", { a: 78, b: 25, ...sum, ...shell }),
  R("P1-04", "F2", "add", { a: 56, b: 29, ...ting, ...stamp }),
  R("P1-04", "F3", "sub", { a: 90, b: 40, ...hoi, ...marble }),

  // P1-05 solids
  R("P1-05", "Q1", "choice", {
    stemEn: "Which solid can roll: A or B? Write the letter.",
    stemZh: "邊個立體可以滾動，A 定 B？寫個字母。",
    answer: "B", answer_zh: "B",
    expect: { type: "text", accept: ["b"] },
    interview: "B is a cylinder. Its curved surface lets it roll. A is a cube, and every face is flat, so it slides or stacks instead of rolling.",
    interview_zh: "B 係圓柱，有彎曲面，所以可以滾。A 係立方體，每個面都係平的，會滑或者疊，唔係滾。",
    diagramId: "drawSolids",
    params: { items: [{ kind: "cube", tag: "A" }, { kind: "cylinder", tag: "B" }] },
    cpa: "concrete",
  }),
  R("P1-05", "Q2", "choice", {
    stemEn: "Which solid comes to a point: A or B?",
    stemZh: "邊個立體有一個尖端，A 定 B？",
    answer: "A", answer_zh: "A",
    expect: { type: "text", accept: ["a"] },
    interview: "A is a cone. It narrows to a point. B is a cylinder, with two flat circular ends and no point.",
    interview_zh: "A 係圓錐，收到一個尖。B 係圓柱，有兩個圓形平面，冇尖。",
    diagramId: "drawSolids",
    params: { items: [{ kind: "cone", tag: "A" }, { kind: "cylinder", tag: "B" }] },
  }),
  R("P1-05", "F1", "choice", {
    stemEn: "Which solid has a curved surface and no flat face: A or B?",
    stemZh: "邊個立體有彎曲面，又冇平的面，A 定 B？",
    answer: "B", answer_zh: "B",
    expect: { type: "text", accept: ["b"] },
    interview: "B is a sphere. The whole surface is curved. A cube is made of flat square faces.",
    interview_zh: "B 係球，成個表面都係彎的。立方體由平的正方形面組成。",
    diagramId: "drawSolids",
    params: { items: [{ kind: "cube", tag: "A" }, { kind: "sphere", tag: "B" }] },
  }),
  R("P1-05", "F2", "choice", {
    stemEn: "Which solid stacks easily on a flat face: the cube A or the sphere B?",
    stemZh: "邊個容易用平面疊起，立方體 A 定球體 B？",
    answer: "A", answer_zh: "A",
    expect: { type: "text", accept: ["a"] },
    interview: "A cube has flat faces, so one cube can sit on another. A sphere has no flat face to stack on.",
    interview_zh: "立方體有平面，所以可以一個疊一個。球冇平面，唔容易疊。",
    diagramId: "drawSolids",
    params: { items: [{ kind: "cube", tag: "A" }, { kind: "sphere", tag: "B" }] },
  }),
  R("P1-05", "F3", "choice", {
    stemEn: "How many flat faces does the cube in the picture have?",
    stemZh: "圖入面嘅立方體有幾多個平面？",
    answer: "6", answer_zh: "6",
    expect: { type: "number", value: 6 },
    interview: "A cube has 6 flat square faces: front, back, left, right, top and bottom. This is still an everyday count, not a net exercise.",
    interview_zh: "立方體有 6 個平的正方形面：前、後、左、右、上、下。呢度只係日常點算，未學摺紙圖樣。",
    diagramId: "drawSolids",
    params: { items: [{ kind: "cube", tag: "A" }] },
  }),

  // P1-06 plane shapes
  R("P1-06", "Q1", "choice", {
    stemEn: "How many straight sides does a triangle have?",
    stemZh: "一個三角形有幾多條直邊？",
    answer: "3", answer_zh: "3",
    expect: { type: "number", value: 3 },
    interview: "A triangle is a closed shape with 3 straight sides and 3 corners.",
    interview_zh: "三角形係一個密封圖形，有 3 條直邊同 3 個角。",
  }),
  R("P1-06", "Q2", "choice", {
    stemEn: "A square has 4 sides. How many of those sides are equal in length? Write the number.",
    stemZh: "正方形有 4 條邊。有幾多條邊一樣長？寫個數。",
    answer: "4", answer_zh: "4",
    expect: { type: "number", value: 4 },
    interview: "All 4 sides of a square are equal, and its corners are square corners. A rectangle that is not a square has equal opposite sides, but neighbouring sides can differ. This question is about the square.",
    interview_zh: "正方形 4 條邊都一樣長，四個角都係直角。唔係正方形嘅長方形只係對邊相等。呢題問嘅係正方形。",
  }),
  R("P1-06", "F1", "choice", {
    stemEn: "How many corners does a circle have?",
    stemZh: "一個圓形有幾多個角？",
    answer: "0", answer_zh: "0",
    expect: { type: "number", value: 0 },
    interview: "A circle is one curved boundary. It has no corner, so the number of corners is 0.",
    interview_zh: "圓形係一條彎曲嘅邊界，冇角，所以角嘅數目係 0。",
  }),
  R("P1-06", "F2", "choice", {
    stemEn: "How many sides does a rectangle have?",
    stemZh: "一個長方形有幾多條邊？",
    answer: "4", answer_zh: "4",
    expect: { type: "number", value: 4 },
    interview: "A rectangle has 4 straight sides and 4 square corners.",
    interview_zh: "長方形有 4 條直邊同 4 個直角。",
  }),
  R("P1-06", "F3", "choice", {
    stemEn: "Yan draws 2 triangles and 1 circle. How many shapes have straight sides?",
    stemZh: "欣欣畫咗 2 個三角形同 1 個圓形。有幾多個圖形有直邊？",
    answer: "2", answer_zh: "2",
    expect: { type: "number", value: 2 },
    interview: "Each triangle has straight sides. The circle does not. So 2 shapes have straight sides. I do not add the circle.",
    interview_zh: "每個三角形都有直邊，圓形冇。所以有直邊嘅圖形係 2 個。我唔加個圓。",
  }),

  // P1-07 positions
  R("P1-07", "Q1", "choice", {
    stemEn: "Lok, Yan and Hoi stand in a row facing us: Lok, then Yan, then Hoi from left to right. Who is between Lok and Hoi?",
    stemZh: "樂樂、欣欣、凱凱排成一行，面向我哋，由左至右係樂樂、欣欣、凱凱。邊個喺樂樂同凱凱中間？",
    answer: "Yan", answer_zh: "欣欣",
    expect: { type: "text", accept: ["yan", "欣欣"] },
    interview: "From left to right the row is Lok, Yan, Hoi. The person between Lok and Hoi is Yan.",
    interview_zh: "由左至右係樂樂、欣欣、凱凱。喺樂樂同凱凱中間嘅係欣欣。",
  }),
  R("P1-07", "Q2", "choice", {
    stemEn: "The same row faces us: Lok, Yan, Hoi from our left to our right. Who is on Yan's left from our view?",
    stemZh: "同一行面向我哋，由我哋嘅左邊到右邊係樂樂、欣欣、凱凱。由我哋睇，邊個喺欣欣嘅左邊？",
    answer: "Lok", answer_zh: "樂樂",
    expect: { type: "text", accept: ["lok", "樂樂"] },
    interview: "The question says from our view, not from the children's own left and right. In the order Lok, Yan, Hoi, Lok is on Yan's left from our view.",
    interview_zh: "題目講明由我哋睇，唔係由小朋友自己嘅左右睇。次序係樂樂、欣欣、凱凱，所以由我哋睇，樂樂喺欣欣左邊。",
  }),
  R("P1-07", "F1", "choice", {
    stemEn: "A book is above a box. Is the book above or below the box? Write above or below.",
    stemZh: "一本書喺個盒上面。本書係喺盒嘅上面定下面？寫上面或者下面。",
    answer: "above", answer_zh: "上面",
    expect: { type: "text", accept: ["above", "上面"] },
    interview: "The sentence says the book is above the box, so the answer is above.",
    interview_zh: "句子話本書喺盒上面，所以答案係上面。",
  }),
  R("P1-07", "F2", "choice", {
    stemEn: "Five birds sit on a wire. The red bird is second from the left. What position is the red bird from the right? Write the number.",
    stemZh: "五隻雀企喺電線上。紅雀由左邊數係第二隻。由右邊數，紅雀係第幾？寫個數。",
    answer: "4", answer_zh: "4",
    expect: { type: "number", value: 4 },
    interview: "Second from the left is position 2 in a row of 5. From the right, that same bird is position 4, because 5 − 2 + 1 = 4.",
    interview_zh: "由左邊數第二，係一行五隻入面嘅第 2 位。由右邊數，同一隻係第 4，因為 5 減 2 再加 1 等於 4。",
  }),
  R("P1-07", "F3", "choice", {
    stemEn: "The pencil is in front of the cup, and the cup is in front of the book. Which object is at the back?",
    stemZh: "枝筆喺個杯前面，個杯喺本書前面。邊樣物件喺最後面？",
    answer: "the book", answer_zh: "本書",
    expect: { type: "text", accept: ["book", "the book", "書", "本書"] },
    interview: "Pencil, then cup, then book from front to back. The book is at the back.",
    interview_zh: "由前到後係筆、杯、書。最後面係本書。",
  }),

  // P1-08 lines and curves
  R("P1-08", "Q1", "choice", {
    stemEn: "A triangle is drawn with a ruler. Are its sides straight or curved? Write straight or curved.",
    stemZh: "用間尺畫咗一個三角形。啲邊係直定彎？寫直或者彎。",
    answer: "straight", answer_zh: "直",
    expect: { type: "text", accept: ["straight", "直"] },
    interview: "A ruler draws straight sides. The triangle's sides are straight.",
    interview_zh: "間尺畫出直邊。三角形嘅邊係直的。",
  }),
  R("P1-08", "Q2", "choice", {
    stemEn: "Sum draws a circle and a square. How many of these two shapes have a curved boundary?",
    stemZh: "心心畫咗一個圓形同一個正方形。呢兩個圖形入面，有幾多個有彎曲嘅邊界？",
    answer: "1", answer_zh: "1",
    expect: { type: "number", value: 1 },
    interview: "The circle has a curved boundary. The square has straight sides only. So the number is 1.",
    interview_zh: "圓形有彎曲嘅邊界。正方形只有直邊。所以數目係 1。",
  }),
  R("P1-08", "F1", "choice", {
    stemEn: "Is a square a closed shape or an open curve? Write closed or open.",
    stemZh: "正方形係密封圖形定開放曲線？寫密封或者開放。",
    answer: "closed", answer_zh: "密封",
    expect: { type: "text", accept: ["closed", "密封"] },
    interview: "A square's sides join up and enclose a region, so it is closed.",
    interview_zh: "正方形嘅邊接埋，圍住一個範圍，所以係密封。",
  }),
  R("P1-08", "F2", "choice", {
    stemEn: "A figure is made from 3 straight sides and 1 curved side. How many straight sides does it have?",
    stemZh: "一個圖形由 3 條直邊同 1 條彎邊組成。佢有幾多條直邊？",
    answer: "3", answer_zh: "3",
    expect: { type: "number", value: 3 },
    interview: "I count only the straight sides. There are 3. The curved side is not a straight side.",
    interview_zh: "我只數直邊，有 3 條。彎邊唔算直邊。",
  }),
  R("P1-08", "F3", "choice", {
    stemEn: "Which can be part of a circle: a straight cut or a curved line? Write curved or straight.",
    stemZh: "邊樣可以係圓形嘅一部分：一刀直切，定一條曲線？寫彎或者直。",
    answer: "curved", answer_zh: "彎",
    expect: { type: "text", accept: ["curved", "彎"] },
    interview: "A circle's boundary is curved. A straight cut is not part of the circle's boundary.",
    interview_zh: "圓形嘅邊界係彎的。直切唔係圓形邊界嘅一部分。",
  }),

  // P1-09 improvised length
  R("P1-09", "Q1", "choice", {
    stemEn: "A ribbon is 6 paper clips long. A straw is 4 paper clips long. Which is longer? Write ribbon or straw.",
    stemZh: "一條絲帶有 6 個萬字夾咁長。一枝飲管有 4 個萬字夾咁長。邊條長啲？寫絲帶或者飲管。",
    answer: "ribbon", answer_zh: "絲帶",
    expect: { type: "text", accept: ["ribbon", "絲帶"] },
    interview: "The same paper clip is the unit. 6 clips is more than 4 clips, so the ribbon is longer.",
    interview_zh: "用同一個萬字夾做單位。6 個多過 4 個，所以絲帶長啲。",
  }),
  R("P1-09", "Q2", "sub", { a: 6, b: 4, who: "Yan", whoZh: "欣欣", thing: "paper clips of length", thingZh: "個萬字夾長度", stemEn: "A ribbon is 6 paper clips long. A straw is 4 paper clips long. How many paper clips longer is the ribbon?", stemZh: "絲帶有 6 個萬字夾咁長，飲管有 4 個。絲帶長幾多個萬字夾？" }),
  R("P1-09", "F1", "compare", { a: 9, b: 6, stemEn: "Measured with the same footsteps, path A is 9 footsteps and path B is 6. Which number is greater? Write the number.", stemZh: "用同樣嘅腳步，路 A 有 9 步，路 B 有 6 步。邊個數大啲？寫個數。" }),
  R("P1-09", "F2", "add", { a: 5, b: 3, ...lok, thing: "hand spans", thingZh: "拃" }),
  R("P1-09", "F3", "sub", { a: 8, b: 3, ...sum, thing: "cubes of length", thingZh: "粒方塊長度" }),

  // P1-10 money, no change
  R("P1-10", "Q1", "coins", { cents: [500, 200, 100] }),
  R("P1-10", "Q2", "enough", { haveCents: 800, priceCents: 600, ...yan }),
  R("P1-10", "F1", "exchange", { from: 500, into: 100 }),
  R("P1-10", "F2", "coins", { cents: [200, 200, 100, 50, 50] }),
  R("P1-10", "F3", "enough", { haveCents: 500, priceCents: 800, ...lok }),

  // P1-11 centimetres, no borrow
  R("P1-11", "Q1", "ruler", { from: 5, to: 18, label: "pencil" }),
  R("P1-11", "Q2", "ruler", { from: 4, to: 16, label: "ribbon", stemEn: "The ribbon starts at the 4 cm mark and ends at the 16 cm mark. A scrap strip from 0 cm to 11 cm is marked not used. How long is the ribbon?", stemZh: "緞帶由 4 cm 去到 16 cm。由 0 cm 到 11 cm 嘅碎布註明唔用。緞帶有幾長？" }),
  R("P1-11", "F1", "ruler", { from: 7, to: 18, label: "straw" }),
  R("P1-11", "F2", "sub", { a: 9, b: 6, ...ting, thing: "centimetres of ribbon", thingZh: "厘米緞帶", stemEn: "Ribbon A is 9 cm. Ribbon B is 6 cm. How much longer is A?", stemZh: "緞帶 A 長 9 cm，緞帶 B 長 6 cm。A 長幾多厘米？" }),
  R("P1-11", "F3", "ruler", { from: 2, to: 8, label: "card" }),

  // P1-12 time: o'clock, half past, whole hours
  R("P1-12", "Q1", "clock", { hour: 4, minute: 30, h24: 16, stemEn: "The clock shows an afternoon time. What time is it?", stemZh: "個鐘顯示一個下午嘅時間。而家係幾點？" }),
  R("P1-12", "Q2", "hours", { h1: 2, h2: 6 }),
  R("P1-12", "F1", "clock", { hour: 8, minute: 0, h24: 8, stemEn: "The clock shows a morning time. What time is it?", stemZh: "個鐘顯示一個上晝嘅時間。而家係幾點？" }),
  R("P1-12", "F2", "hours", { h1: 9, h2: 12 }),
  R("P1-12", "F3", "clock", { hour: 10, minute: 30, h24: 10, stemEn: "The clock shows a morning time. What time is it?", stemZh: "個鐘顯示一個上晝嘅時間。而家係幾點？" }),

  // P2-01 3-digit
  R("P2-01", "Q1", "place", {
    parts: [{ digit: 4, value: 100 }, { digit: 0, value: 10 }, { digit: 6, value: 1 }],
    stemEn: "What number is 4 hundreds, 0 tens and 6 ones?",
    stemZh: "4 個百、0 個十同 6 個一，係邊個數？",
    params: { columns: [{ name: "H 百", digit: "4" }, { name: "T 十", digit: "0" }, { name: "O 個", digit: "6" }] },
  }),
  R("P2-01", "Q2", "compare", { a: 580, b: 508 }),
  R("P2-01", "F1", "order", { nums: [246, 264, 426] }),
  R("P2-01", "F2", "place", {
    parts: [{ digit: 3, value: 100 }, { digit: 7, value: 10 }, { digit: 0, value: 1 }],
    stemEn: "What number is 3 hundreds, 7 tens and 0 ones?",
    stemZh: "3 個百、7 個十同 0 個一，係邊個數？",
    params: { columns: [{ name: "H 百", digit: "3" }, { name: "T 十", digit: "7" }, { name: "O 個", digit: "0" }] },
  }),
  R("P2-01", "F3", "compare", { a: 707, b: 770 }),

  // P2-02 3-digit addition
  R("P2-02", "Q1", "add", { a: 246, b: 175, ...yan, ...book }),
  R("P2-02", "Q2", "add", { a: 309, b: 168, ...lok, ...card, decoy: "the shelf holds 40 spare cards", decoyZh: "架上有 40 張後備卡" }),
  R("P2-02", "F1", "add", { a: 425, b: 187, ...sum, ...stamp }),
  R("P2-02", "F2", "chain", { start: 250, steps: [{ op: "add", n: 175 }, { op: "add", n: 36 }], ...hoi, ...marble }),
  R("P2-02", "F3", "add", { a: 480, b: 276, ...ting, ...shell }),

  // P2-03 tables
  R("P2-03", "Q1", "mul", { a: 7, b: 8, ...stick }),
  R("P2-03", "Q2", "mul", { a: 9, b: 6, ...card, decoy: "a poster shows 4", decoyZh: "海報寫住 4" }),
  R("P2-03", "F1", "mul", { a: 4, b: 8, ...book }),
  R("P2-03", "F2", "mul", { a: 6, b: 7, ...marble }),
  R("P2-03", "F3", "mul", { a: 8, b: 8, ...stamp }),

  // P2-04 4-digit
  R("P2-04", "Q1", "place", {
    parts: [{ digit: 7, value: 100 }],
    stemEn: "In the number 3725, what is the value of the digit 7?",
    stemZh: "喺 3725 入面，數字 7 嘅位值係幾多？",
    params: { columns: [{ name: "Th 千", digit: "3" }, { name: "H 百", digit: "7" }, { name: "T 十", digit: "2" }, { name: "O 個", digit: "5" }] },
  }),
  R("P2-04", "Q2", "compare", { a: 4081, b: 4801 }),
  R("P2-04", "F1", "place", {
    parts: [{ digit: 5, value: 1000 }, { digit: 0, value: 100 }, { digit: 4, value: 10 }, { digit: 3, value: 1 }],
    stemEn: "What number is 5 thousands, 0 hundreds, 4 tens and 3 ones?",
    stemZh: "5 個千、0 個百、4 個十同 3 個一，係邊個數？",
    params: { columns: [{ name: "Th", digit: "5" }, { name: "H", digit: "0" }, { name: "T", digit: "4" }, { name: "O", digit: "3" }] },
  }),
  R("P2-04", "F2", "order", { nums: [2304, 2034, 2403] }),
  R("P2-04", "F3", "compare", { a: 5608, b: 5068 }),

  // P2-05 borrowing and change
  R("P2-05", "Q1", "sub", { a: 503, b: 278, ...yan, ...book }),
  R("P2-05", "Q2", "change", { payCents: 5000, costCents: 3600, ...lok }),
  R("P2-05", "F1", "sub", { a: 700, b: 246, ...sum, ...stamp }),
  R("P2-05", "F2", "chain", { start: 400, steps: [{ op: "sub", n: 175 }, { op: "add", n: 28 }], ...hoi, ...marble }),
  R("P2-05", "F3", "change", { payCents: 10000, costCents: 6750, ...ting }),

  // P2-06 division
  R("P2-06", "Q1", "divFloor", { a: 30, b: 4, ...bun }),
  R("P2-06", "Q2", "divCeil", { a: 25, b: 4, ...pupil }),
  R("P2-06", "F1", "divFloor", { a: 45, b: 6, ...marble }),
  R("P2-06", "F2", "divExact", { a: 28, b: 4, ...card }),
  R("P2-06", "F3", "divFloor", { a: 50, b: 8, ...stamp }),

  // P2-07 prisms and pyramids
  R("P2-07", "Q1", "choice", {
    stemEn: "A solid has a triangular base and the other faces meet at a point. Is it a triangular pyramid or a triangular prism?",
    stemZh: "一個立體嘅底係三角形，其他面收到一個尖。佢係三角錐體定三角柱？",
    answer: "triangular pyramid", answer_zh: "三角錐體",
    expect: { type: "text", accept: ["triangular pyramid", "pyramid", "三角錐", "三角錐體"] },
    interview: "A pyramid comes to a point. A prism has two matching ends and does not come to one point. This solid is a triangular pyramid.",
    interview_zh: "錐體收到一個尖。柱體有兩個一樣嘅底，唔會收到一個尖。呢個係三角錐體。",
  }),
  R("P2-07", "Q2", "choice", {
    stemEn: "A solid has two square ends and the sides are rectangles. Name it by its base.",
    stemZh: "一個立體有兩個正方形底，側面係長方形。用個底嚟命名。",
    answer: "square prism", answer_zh: "方柱體",
    expect: { type: "text", accept: ["square prism", "cuboid", "方柱", "方柱體", "四角柱"] },
    interview: "The solid is named from its base. Two square ends and rectangular sides make a square prism. A cube is a special case when every edge matches, but the question only gives square ends and rectangular sides, so square prism is the name to use.",
    interview_zh: "立體用個底嚟命名。兩個正方形底加長方形側面，就係方柱體。",
  }),
  R("P2-07", "F1", "choice", {
    stemEn: "Which solid is named from a circle and comes to a point: a cone or a cylinder?",
    stemZh: "邊個立體由圓形收成一個尖：圓錐定圓柱？",
    answer: "cone", answer_zh: "圓錐",
    expect: { type: "text", accept: ["cone", "圓錐"] },
    interview: "A cone has a circular base and a point. A cylinder has two circular ends and no point.",
    interview_zh: "圓錐有一個圓形底同一個尖。圓柱有兩個圓形底，冇尖。",
  }),
  R("P2-07", "F2", "choice", {
    stemEn: "A pyramid with a square base is called a square pyramid. How many bases does the name use: 1 or 2?",
    stemZh: "底係正方形嘅錐體叫做方錐體。個名用咗幾多個底，1 定 2？",
    answer: "1", answer_zh: "1",
    expect: { type: "number", value: 1 },
    interview: "A pyramid is named from its one base. A prism is the solid with two matching bases.",
    interview_zh: "錐體用一個底嚟命名。柱體先至有兩個一樣嘅底。",
  }),
  R("P2-07", "F3", "choice", {
    stemEn: "Does a triangular prism have two triangular ends? Answer yes or no.",
    stemZh: "三角柱有冇兩個三角形嘅底？答係或者唔係。",
    answer: "Yes", answer_zh: "係",
    expect: { type: "yesno", value: true },
    interview: "A prism has two matching bases. A triangular prism has two triangular ends.",
    interview_zh: "柱體有兩個一樣嘅底。三角柱有兩個三角形底。",
  }),

  // P2-08 angles, no degrees
  R("P2-08", "Q1", "choice", {
    stemEn: "Which angle is a right angle? Write the letter. No degree measure is used.",
    stemZh: "邊個係直角？寫個字母。呢題唔用度數。",
    answer: "C", answer_zh: "C",
    expect: { type: "text", accept: ["c"] },
    interview: "A right angle is a square corner. In the figure, C has the square corner mark. A is sharper than a right angle, and B is more open than a right angle.",
    interview_zh: "直角係一個直角記號嗰種角。圖入面 C 有直角記號。A 比直角尖，B 比直角開。",
    diagramId: "drawAngleTypes",
    params: { angles: [{ deg: 40, name: "A" }, { deg: 120, name: "B" }, { deg: 90, name: "C" }] },
    cpa: "pictorial",
  }),
  R("P2-08", "Q2", "choice", {
    stemEn: "Which angle is obtuse? Write the letter.",
    stemZh: "邊個係鈍角？寫個字母。",
    answer: "B", answer_zh: "B",
    expect: { type: "text", accept: ["b"] },
    interview: "An obtuse angle is more open than a right angle and is not a straight line in this unit. B is the obtuse angle. The degree unit is not used yet.",
    interview_zh: "鈍角比直角開，而呢個年級仲未用度做單位。B 係鈍角。",
    diagramId: "drawAngleTypes",
    params: { angles: [{ deg: 35, name: "A" }, { deg: 130, name: "B" }, { deg: 90, name: "C" }] },
  }),
  R("P2-08", "F1", "choice", {
    stemEn: "Which angle is acute? Write the letter.",
    stemZh: "邊個係銳角？寫個字母。",
    answer: "A", answer_zh: "A",
    expect: { type: "text", accept: ["a"] },
    interview: "An acute angle is sharper than a right angle. A is acute.",
    interview_zh: "銳角比直角尖。A 係銳角。",
    diagramId: "drawAngleTypes",
    params: { angles: [{ deg: 30, name: "A" }, { deg: 110, name: "B" }, { deg: 90, name: "C" }] },
  }),
  R("P2-08", "F2", "choice", {
    stemEn: "How many right angles are marked with a square corner in a rectangle? The rectangle is not described with degrees.",
    stemZh: "一個長方形有幾多個用直角記號標示嘅直角？呢題唔用度數。",
    answer: "4", answer_zh: "4",
    expect: { type: "number", value: 4 },
    interview: "A rectangle has 4 right angles. We name them as right angles. We do not measure them in degrees yet.",
    interview_zh: "長方形有 4 個直角。我哋叫佢做直角，呢個年級仲未用度量度。",
  }),
  R("P2-08", "F3", "choice", {
    stemEn: "An angle smaller than a right angle is called what? Write acute or obtuse.",
    stemZh: "比直角細嘅角叫咩？寫銳角或者鈍角。",
    answer: "acute", answer_zh: "銳角",
    expect: { type: "text", accept: ["acute", "銳角"] },
    interview: "Smaller than a right angle means acute (銳角). Larger than a right angle, and not yet a straight angle, means obtuse (鈍角).",
    interview_zh: "比直角細叫銳角。比直角大、又未講到平角，叫鈍角。",
  }),

  // P2-09 four directions
  R("P2-09", "Q1", "choice", {
    stemEn: "Hoi faces north and turns right through one right angle. Which direction does Hoi face now?",
    stemZh: "凱凱面向北，向右轉一個直角。佢而家面向邊個方向？",
    answer: "east", answer_zh: "東",
    expect: { type: "text", accept: ["east", "e", "東"] },
    interview: "From north, one right turn goes to east. I use the four main directions only, not eight-point names and not degrees.",
    interview_zh: "由北向右轉一個直角，就去到東。呢題只用東、南、西、北，唔用八個方向，亦都唔用度。",
    diagramId: "drawCompass",
    params: { eight: false },
  }),
  R("P2-09", "Q2", "choice", {
    stemEn: "A path goes east, then south. After those two parts, which direction was the second part?",
    stemZh: "一段路先向東，再向南。第二段係向邊？",
    answer: "south", answer_zh: "南",
    expect: { type: "text", accept: ["south", "s", "南"], reject: ["southeast", "東南"] },
    interview: "The second part of the path is south. I do not join the two parts into a diagonal name, because this unit uses only north, east, south and west.",
    interview_zh: "第二段係向南。我唔好將兩段拼成斜向嘅名，因為呢個單元只用北、東、南、西。",
  }),
  R("P2-09", "F1", "choice", {
    stemEn: "The sun rises in the east in this map story. Which direction is opposite east?",
    stemZh: "呢個地圖故事入面，太陽由東方升起。東方嘅對面係邊個方向？",
    answer: "west", answer_zh: "西",
    expect: { type: "text", accept: ["west", "w", "西"] },
    interview: "On the four-point compass, west is opposite east, and south is opposite north.",
    interview_zh: "四個主要方向入面，西對面係東，南對面係北。",
  }),
  R("P2-09", "F2", "choice", {
    stemEn: "Face west. Turn left through one right angle. Which direction is in front now?",
    stemZh: "面向西。向左轉一個直角。而家面向邊？",
    answer: "south", answer_zh: "南",
    expect: { type: "text", accept: ["south", "南"] },
    interview: "Facing west, a left turn through one right angle faces south.",
    interview_zh: "面向西，向左轉一個直角，就面向南。",
  }),
  R("P2-09", "F3", "choice", {
    stemEn: "How many main directions are used in this unit: 4 or 8?",
    stemZh: "呢個單元用幾多個主要方向，4 定 8？",
    answer: "4", answer_zh: "4",
    expect: { type: "number", value: 4 },
    interview: "Primary 2 uses north, east, south and west. The eight-point set comes later.",
    interview_zh: "二年級用北、東、南、西。八個方向遲啲先學。",
  }),

  // P2-10 squares and rectangles
  R("P2-10", "Q1", "choice", {
    stemEn: "A rectangle has one side of 9 cm. What is the length of the opposite side?",
    stemZh: "一個長方形有一條邊係 9 cm。對邊有幾長？",
    answer: "9 cm", answer_zh: "9 厘米",
    expect: { type: "number", value: 9 },
    interview: "Opposite sides of a rectangle are equal, and all four angles are right angles. The opposite side is also 9 cm. I do not assume all four sides are equal, because that would make it a square.",
    interview_zh: "長方形對邊相等，四個角都係直角。對邊都係 9 厘米。我唔好當四條邊都相等，因為噉就變成正方形。",
  }),
  R("P2-10", "Q2", "choice", {
    stemEn: "A rectangle is 12 cm by 7 cm. What is the other long side?",
    stemZh: "一個長方形係 12 cm 乘 7 cm。另一條長邊係幾多？",
    answer: "12 cm", answer_zh: "12 厘米",
    expect: { type: "number", value: 12 },
    interview: "The long sides are the pair of 12 cm sides. The other long side is 12 cm. The short sides are 7 cm. This is a rectangle property, not a 周界 calculation.",
    interview_zh: "兩條長邊都係 12 厘米。另一條長邊係 12 厘米。短邊係 7 厘米。呢題用長方形嘅性質，未計周界。",
  }),
  R("P2-10", "F1", "choice", {
    stemEn: "How many right angles does a rectangle have?",
    stemZh: "一個長方形有幾多個直角？",
    answer: "4", answer_zh: "4",
    expect: { type: "number", value: 4 },
    interview: "All four angles of a rectangle are right angles.",
    interview_zh: "長方形四個角都係直角。",
  }),
  R("P2-10", "F2", "choice", {
    stemEn: "Is every square a shape with all sides equal? Answer yes or no.",
    stemZh: "係咪每個正方形四條邊都相等？答係或者唔係。",
    answer: "Yes", answer_zh: "係",
    expect: { type: "yesno", value: true },
    interview: "A square has four equal sides and four right angles. This fact is about the square. It is not the way we explain a rectangle that is longer than it is wide.",
    interview_zh: "正方形四條邊相等，四個角都係直角。呢句係講正方形。我唔會用正方形去解釋一條長過闊嘅長方形。",
  }),
  R("P2-10", "F3", "choice", {
    stemEn: "A rectangle is 8 cm by 3 cm. Are all four sides equal? Answer yes or no.",
    stemZh: "一個長方形係 8 cm 乘 3 cm。四條邊係咪都相等？答係或者唔係。",
    answer: "No", answer_zh: "唔係",
    expect: { type: "yesno", value: false },
    interview: "8 cm is not equal to 3 cm, so the neighbouring sides differ. Opposite sides match, but all four sides are not equal.",
    interview_zh: "8 厘米唔等於 3 厘米，所以鄰邊唔相等。對邊先至一樣，四條邊唔係全部相等。",
  }),

  // P2-11 metres
  R("P2-11", "Q1", "convert", { n: 3, factor: 100, from: "m", to: "cm", fromZh: "米", toZh: "厘米" }),
  R("P2-11", "Q2", "choice", {
    stemEn: "Which is longer, 2 m or 150 cm? Write 2 m or 150 cm.",
    stemZh: "2 米同 150 厘米，邊段長啲？寫 2 m 或者 150 cm。",
    answer: "2 m", answer_zh: "2 米",
    expect: { type: "text", accept: ["2 m", "2m", "2 米"] },
    interview: "1 m = 100 cm, so 2 m = 200 cm. 200 cm is longer than 150 cm.",
    interview_zh: "1 米等於 100 厘米，所以 2 米等於 200 厘米。200 厘米長過 150 厘米。",
  }),
  R("P2-11", "F1", "convert", { n: 7, factor: 100, from: "m", to: "cm", fromZh: "米", toZh: "厘米" }),
  R("P2-11", "F2", "sub", { a: 8, b: 3, ...yan, thing: "metres of path", thingZh: "米路" }),
  R("P2-11", "F3", "convert", { n: 5, factor: 100, from: "m", to: "cm", fromZh: "米", toZh: "厘米" }),

  // P2-12 minutes, intervals ≤ 60
  R("P2-12", "Q1", "clock", { hour: 2, minute: 40, h24: 14, stemEn: "The clock shows an afternoon time. What time is it?", stemZh: "個鐘顯示一個下午嘅時間。而家係幾點？" }),
  R("P2-12", "Q2", "interval", { h1: 2, m1: 10, h2: 2, m2: 55, stemEn: "A lesson runs from 2:10 to 2:55. How many minutes is that? Do not use the 4:00 poster in the hall.", stemZh: "一堂由 2:10 到 2:55。有幾多分鐘？禮堂嗰張 4:00 嘅海報唔好用。" }),
  R("P2-12", "F1", "interval", { h1: 7, m1: 20, h2: 8, m2: 5 }),
  R("P2-12", "F2", "clock", { hour: 9, minute: 5, h24: 9, stemEn: "The clock shows a morning time. What time is it?", stemZh: "個鐘顯示一個上晝嘅時間。而家係幾點？" }),
  R("P2-12", "F3", "interval", { h1: 4, m1: 5, h2: 4, m2: 50 }),

  // P2-13 notes, totals ≤ $1000, no 找贖
  R("P2-13", "Q1", "add", { a: 100, b: 50, ...yan, thing: "dollars in notes", thingZh: "蚊紙幣", stemEn: "Yan has a $100 note and a $50 note. How many dollars is that altogether?", stemZh: "欣欣有一張 100 蚊紙幣同一張 50 蚊紙幣。一共幾多蚊？" }),
  R("P2-13", "Q2", "exchange", { from: 10000, into: 2000 }),
  R("P2-13", "F1", "add", { a: 200, b: 80, ...lok, thing: "dollars", thingZh: "蚊" }),
  R("P2-13", "F2", "add", { a: 400, b: 350, ...sum, thing: "dollars", thingZh: "蚊" }),
  R("P2-13", "F3", "exchange", { from: 5000, into: 1000 }),

  // P2-14 pictograms, one-to-one
  R("P2-14", "Q1", "pictogram", {
    rows: [{ name: "Apple", count: 5 }, { name: "Pear", count: 3 }, { name: "Mango", count: 4 }],
    ask: 0,
    stemEn: "Each picture stands for 1 vote. How many votes did Apple get?",
    stemZh: "每個圖代表 1 票。Apple 有幾多票？",
  }),
  R("P2-14", "Q2", "pictogram", {
    rows: [{ name: "Apple", count: 5 }, { name: "Pear", count: 3 }, { name: "Mango", count: 4 }],
    ask: 0, compare: 1,
    stemEn: "Each picture stands for 1 vote. How many more votes did Apple get than Pear?",
    stemZh: "每個圖代表 1 票。Apple 比 Pear 多幾多票？",
  }),
  R("P2-14", "F1", "pictogram", {
    rows: [{ name: "Bus", count: 6 }, { name: "Walk", count: 2 }, { name: "Bike", count: 3 }],
    ask: 2,
    stemEn: "Each picture stands for 1 pupil. How many pupils go by bike?",
    stemZh: "每個圖代表 1 個學生。有幾多個學生踩單車？",
  }),
  R("P2-14", "F2", "pictogram", {
    rows: [{ name: "Bus", count: 6 }, { name: "Walk", count: 2 }],
    ask: 0, compare: 1,
    stemEn: "Each picture stands for 1 pupil. How many more pupils take the bus than walk?",
    stemZh: "每個圖代表 1 個學生。搭巴士比行路多幾多個學生？",
  }),
  R("P2-14", "F3", "choice", {
    diagramId: "drawPictogram",
    params: { key: "Each picture stands for 1.", rows: [{ name: "Cat", count: 3 }, { name: "Dog", count: 2 }] },
    stemEn: "Read the key on this Primary 2 pictogram. One picture stands for how many things? Write the number.",
    stemZh: "讀呢幅二年級象形圖嘅圖例。一個圖代表幾多？寫個數。",
    answer: "1", answer_zh: "1",
    expect: { type: "number", value: 1 },
    interview: "2D1 pictograms use one-to-one representation only. One picture stands for 1.",
    interview_zh: "象形圖（2D1）只可以一對一。一個圖代表 1。",
  }),

  // P3-01 5-digit
  R("P3-01", "Q1", "place", {
    parts: [{ digit: 3, value: 10000 }, { digit: 0, value: 1000 }, { digit: 5, value: 100 }, { digit: 0, value: 10 }, { digit: 7, value: 1 }],
    stemEn: "What number is 3 ten-thousands, 0 thousands, 5 hundreds, 0 tens and 7 ones?",
    stemZh: "3 個萬、0 個千、5 個百、0 個十同 7 個一，係邊個數？",
    params: { columns: [{ name: "萬", digit: "3" }, { name: "千", digit: "0" }, { name: "百", digit: "5" }, { name: "十", digit: "0" }, { name: "個", digit: "7" }] },
  }),
  R("P3-01", "Q2", "compare", { a: 24056, b: 24506 }),
  R("P3-01", "F1", "place", {
    parts: [{ digit: 8, value: 1000 }],
    stemEn: "In 48021, what is the value of the digit 8?",
    stemZh: "喺 48021 入面，數字 8 嘅位值係幾多？",
    params: { columns: [{ name: "萬", digit: "4" }, { name: "千", digit: "8" }, { name: "百", digit: "0" }, { name: "十", digit: "2" }, { name: "個", digit: "1" }] },
  }),
  R("P3-01", "F2", "order", { nums: [30507, 35007, 30057] }),
  R("P3-01", "F3", "compare", { a: 67004, b: 60740 }),

  // P3-02 multiplication by 1 digit
  R("P3-02", "Q1", "mul", { a: 246, b: 3, ...book }),
  R("P3-02", "Q2", "mul", { a: 108, b: 7, ...card, decoy: "the shop mentions 12", decoyZh: "舖頭寫住 12" }),
  R("P3-02", "F1", "mul", { a: 375, b: 4, ...stamp }),
  R("P3-02", "F2", "mul", { a: 126, b: 5, ...bun }),
  R("P3-02", "F3", "mul", { a: 209, b: 6, ...marble }),

  // P3-03 division by 1 digit
  R("P3-03", "Q1", "divExact", { a: 156, b: 4, ...card }),
  R("P3-03", "Q2", "divCeil", { a: 100, b: 8, ...pupil }),
  R("P3-03", "F1", "divExact", { a: 432, b: 6, ...book }),
  R("P3-03", "F2", "divFloor", { a: 250, b: 6, ...bun }),
  R("P3-03", "F3", "divFloor", { a: 500, b: 7, ...marble }),

  // P3-04 mixed operations
  R("P3-04", "Q1", "expr", { expr: "4+6*3" }),
  R("P3-04", "Q2", "expr", { expr: "(18+6)/3-2", decoy: "a spare 4", decoyZh: "仲有一個 4" }),
  R("P3-04", "F1", "expr", { expr: "20-3*4" }),
  R("P3-04", "F2", "expr", { expr: "(7+5)*4" }),
  R("P3-04", "F3", "expr", { expr: "36/4+5*2" }),

  // P3-05 fractions ≤ 1, same denominator
  R("P3-05", "Q1", "fracSame", { parts: [[3, 8], [2, 8]] }),
  R("P3-05", "Q2", "fracSame", { parts: [[7, 8], [2, 8]], minus: true, decoy: "Tom's 4/8 is not used", decoyZh: "Tom 嘅 4/8 唔好用" }),
  R("P3-05", "F1", "choice", {
    stemEn: "The bar is one whole, split into 8 equal parts, and 3 parts are hatched. What fraction is hatched?",
    stemZh: "條棒係一個整體，分成 8 個等份，陰影有 3 份。陰影係幾多？",
    answer: "3/8", answer_zh: "八分之三",
    expect: { type: "fraction", num: 3, den: 8, lowest: false },
    interview: "Three of the eight equal parts are hatched, so the fraction is 3/8. It is not greater than 1.",
    interview_zh: "八個等份入面陰影佔三份，所以係八分之三。呢個分數唔大於一。",
    diagramId: "drawFractionBar",
    params: { parts: 8, shaded: 3 },
    cpa: "pictorial",
  }),
  R("P3-05", "F2", "choice", {
    stemEn: "The strips are the same length. Two of 8 equal parts are hatched on the first strip. Which fraction on the strip of fourths matches that length?",
    stemZh: "兩條帶一樣長。第一條分成 8 份，陰影佔 2 份。分成 4 份嗰條，邊個分數同呢段一樣長？",
    answer: "1/4", answer_zh: "四分之一",
    expect: { type: "fraction", num: 1, den: 4, lowest: true },
    interview: "Two of the eight equal parts cover the same length as one of the four equal parts. So 2/8 and 1/4 are equivalent fractions. I am reading the strips, not using a formal reducing rule yet.",
    interview_zh: "八份入面佔兩份，同四份入面佔一份一樣長。所以八分之二同四分之一係等值分數。我係睇圖，仲未用正式約分。",
    diagramId: "drawFractionStrips",
    params: { strips: [{ parts: 8, shaded: 2, caption: "eighths" }, { parts: 4, shaded: 1, caption: "fourths" }] },
  }),
  R("P3-05", "F3", "fracSame", { parts: [[1, 5], [1, 5], [1, 5]] }),

  // P3-06 quadrilaterals
  R("P3-06", "Q1", "choice", {
    stemEn: "Which quadrilateral has exactly one pair of parallel sides? Use the Hong Kong name.",
    stemZh: "邊種四邊形只有一組對邊平行？用香港嘅名。",
    answer: "trapezium", answer_zh: "梯形",
    expect: { type: "text", accept: ["trapezium", "梯形"], reject: ["trapezoid"] },
    interview: "A trapezium (梯形) has exactly one pair of parallel sides. A parallelogram has two pairs. The US word trapezoid is not the name used here.",
    interview_zh: "梯形只有一組對邊平行。平行四邊形有兩組。呢度唔用美國嘅 trapezoid。",
  }),
  R("P3-06", "Q2", "choice", {
    stemEn: "Two lines cross and make a square corner. Are they perpendicular? Answer yes or no.",
    stemZh: "兩條線相交，形成一個直角。佢哋係咪垂直？答係或者唔係。",
    answer: "Yes", answer_zh: "係",
    expect: { type: "yesno", value: true },
    interview: "Perpendicular lines meet at a right angle. A square corner shows that they are perpendicular.",
    interview_zh: "垂直嘅線相交成直角。有直角記號就表示佢哋垂直。",
  }),
  R("P3-06", "F1", "choice", {
    stemEn: "How many pairs of parallel sides does a parallelogram have?",
    stemZh: "一個平行四邊形有幾多組平行邊？",
    answer: "2", answer_zh: "2",
    expect: { type: "number", value: 2 },
    interview: "A parallelogram has two pairs of parallel sides.",
    interview_zh: "平行四邊形有兩組對邊平行。",
  }),
  R("P3-06", "F2", "choice", {
    stemEn: "A rhombus has all sides equal. Does that sentence alone tell you it is a square? Answer yes or no.",
    stemZh: "菱形四條邊都相等。單靠呢句，可唔可以話佢一定係正方形？答係或者唔係。",
    answer: "No", answer_zh: "唔係",
    expect: { type: "yesno", value: false },
    interview: "A rhombus has equal sides. It is a square only when the angles are also right angles. Equal sides alone do not say that.",
    interview_zh: "菱形四條邊相等。要加上四個直角，先至係正方形。單係邊相等，未夠。",
  }),
  R("P3-06", "F3", "choice", {
    stemEn: "Are the opposite sides of a parallelogram parallel? Answer yes or no.",
    stemZh: "平行四邊形嘅對邊係咪平行？答係或者唔係。",
    answer: "Yes", answer_zh: "係",
    expect: { type: "yesno", value: true },
    interview: "Both pairs of opposite sides of a parallelogram are parallel.",
    interview_zh: "平行四邊形兩組對邊都係平行。",
  }),

  // P3-07 triangles
  R("P3-07", "Q1", "choice", {
    stemEn: "A triangle has all three sides equal. What is its name?",
    stemZh: "一個三角形三條邊都相等。佢叫咩名？",
    answer: "equilateral", answer_zh: "等邊三角形",
    expect: { type: "text", accept: ["equilateral", "equilateral triangle", "等邊", "等邊三角形"] },
    interview: "Three equal sides make an equilateral triangle (等邊三角形).",
    interview_zh: "三條邊相等就係等邊三角形。",
  }),
  R("P3-07", "Q2", "choice", {
    stemEn: "A triangle has a square-corner mark. Is it a right-angled triangle? Answer yes or no.",
    stemZh: "一個三角形有直角記號。佢係咪直角三角形？答係或者唔係。",
    answer: "Yes", answer_zh: "係",
    expect: { type: "yesno", value: true },
    interview: "The square-corner mark shows a right angle, so the triangle is right-angled. No degree number is needed.",
    interview_zh: "直角記號表示有一個直角，所以係直角三角形。呢題唔使用度數。",
  }),
  R("P3-07", "F1", "choice", {
    stemEn: "A triangle has two equal sides. What is its name?",
    stemZh: "一個三角形有兩條邊相等。佢叫咩名？",
    answer: "isosceles", answer_zh: "等腰三角形",
    expect: { type: "text", accept: ["isosceles", "isosceles triangle", "等腰", "等腰三角形"] },
    interview: "Two equal sides make an isosceles triangle (等腰三角形).",
    interview_zh: "兩條邊相等就係等腰三角形。",
  }),
  R("P3-07", "F2", "choice", {
    stemEn: "A triangle has an angle more open than a right angle. Is that angle obtuse? Answer yes or no.",
    stemZh: "一個三角形有一個角比直角開。嗰個角係咪鈍角？答係或者唔係。",
    answer: "Yes", answer_zh: "係",
    expect: { type: "yesno", value: true },
    interview: "An angle more open than a right angle is obtuse, so the triangle is an obtuse-angled triangle. Degrees are still not required.",
    interview_zh: "比直角開嘅角係鈍角，所以呢個係鈍角三角形。仲未需要度數。",
  }),
  R("P3-07", "F3", "choice", {
    stemEn: "A triangle has three sides of different lengths. What is its name?",
    stemZh: "一個三角形三條邊長度都不同。佢叫咩名？",
    answer: "scalene", answer_zh: "不等邊三角形",
    expect: { type: "text", accept: ["scalene", "不等邊", "不等邊三角形"] },
    interview: "If no two sides match, the triangle is scalene (不等邊三角形).",
    interview_zh: "如果冇兩邊一樣長，就係不等邊三角形。",
  }),

  // P3-08 km and mm
  R("P3-08", "Q1", "convert", { n: 3, factor: 1000, from: "km", to: "m", fromZh: "公里", toZh: "米" }),
  R("P3-08", "Q2", "convert", { n: 4, factor: 1000, from: "m", to: "mm", fromZh: "米", toZh: "毫米" }),
  R("P3-08", "F1", "convert", { n: 2, factor: 1000, from: "km", to: "m", fromZh: "公里", toZh: "米" }),
  R("P3-08", "F2", "add", { a: 2500, b: 800, ...yan, thing: "metres of road", thingZh: "米路" }),
  R("P3-08", "F3", "sub", { a: 8, b: 3, ...lok, thing: "kilometres", thingZh: "公里" }),

  // P3-09 seconds and 24-hour telling only
  R("P3-09", "Q1", "convert", { n: 3, factor: 60, from: "minutes", to: "seconds", fromZh: "分鐘", toZh: "秒" }),
  R("P3-09", "Q2", "tell24", { h24: 16, minute: 40 }),
  R("P3-09", "F1", "tell24", { h24: 9, minute: 5 }),
  R("P3-09", "F2", "convert", { n: 2, factor: 60, from: "minutes", to: "seconds", fromZh: "分鐘", toZh: "秒" }),
  R("P3-09", "F3", "sub", { a: 90, b: 80, ...sum, thing: "seconds", thingZh: "秒", stemEn: "Which is longer is not asked. 90 seconds is how many seconds longer than 80 seconds?", stemZh: "90 秒比 80 秒長幾多秒？" }),

  // P3-10 capacity
  R("P3-10", "Q1", "convert", { n: 3, factor: 1000, from: "L", to: "mL", fromZh: "升", toZh: "毫升" }),
  R("P3-10", "Q2", "add", { a: 750, b: 250, ...yan, thing: "millilitres of juice", thingZh: "毫升果汁" }),
  R("P3-10", "F1", "sub", { a: 1000, b: 250, ...lok, thing: "millilitres", thingZh: "毫升" }),
  R("P3-10", "F2", "convert", { n: 5, factor: 1000, from: "L", to: "mL", fromZh: "升", toZh: "毫升" }),
  R("P3-10", "F3", "add", { a: 450, b: 550, ...ting, thing: "millilitres of water", thingZh: "毫升水" }),

  // P3-11 weight
  R("P3-11", "Q1", "convert", { n: 2, factor: 1000, from: "kg", to: "g", fromZh: "千克", toZh: "克" }),
  R("P3-11", "Q2", "add", { a: 250, b: 750, ...yan, thing: "grams of flour", thingZh: "克麵粉" }),
  R("P3-11", "F1", "convert", { n: 4, factor: 1000, from: "kg", to: "g", fromZh: "千克", toZh: "克" }),
  R("P3-11", "F2", "sub", { a: 800, b: 300, ...lok, thing: "grams", thingZh: "克" }),
  R("P3-11", "F3", "choice", {
    stemEn: "A bag of 1 kg and a bag of 800 g are compared. Which mass is greater? Write 1 kg or 800 g.",
    stemZh: "1 千克同 800 克，邊個重啲？寫 1 kg 或者 800 g。",
    answer: "1 kg", answer_zh: "1 千克",
    expect: { type: "text", accept: ["1 kg", "1kg", "1 千克"] },
    interview: "1 kg = 1000 g, and 1000 g is greater than 800 g. No letter is used for the unknown.",
    interview_zh: "1 千克等於 1000 克，1000 克重過 800 克。呢題唔用字母做未知數。",
  }),

  // P3-12 bar charts I, 棒形圖(一)
  R("P3-12", "Q1", "bars", {
    ask: 0,
    bars: [{ name: "Red", exact: 8, display: 8 }, { name: "Blue", exact: 6, display: 6 }],
    stemEn: "This is a bar chart (棒形圖), not a block graph. 1 square stands for 2 books. How many books does Red stand for?",
    stemZh: "呢個係棒形圖，唔係方塊圖。一格代表 2 本書。Red 代表幾多本書？",
    interview: "Red's bar is 4 squares tall. The scale is 1 square for 2 books, so 4 × 2 = 8 books.",
    interview_zh: "Red 條柱有 4 格。比例係一格 2 本書，所以 4 乘 2 等於 8 本書。",
    params: { scale: 2, unit: "books", bars: [{ name: "Red", exact: 8, display: 8 }, { name: "Blue", exact: 6, display: 6 }] },
  }),
  R("P3-12", "Q2", "sub", {
    a: 10, b: 4, ...book,
    cpa: "pictorial",
    diagramId: "drawBarChart",
    params: { title: "棒形圖（一）", scale: 2, unit: "books", bars: [{ name: "Green", exact: 10, display: 10 }, { name: "Yellow", exact: 4, display: 4 }] },
    stemEn: "Read the bar chart. How many more books does Green have than Yellow? A title saying 'one square = 5' belongs to a different chart and is not used.",
    stemZh: "讀幅棒形圖。Green 比 Yellow 多幾多本書？另一幅圖寫住一格代表 5，嗰句唔好用。",
    decoy: "one square = 5", decoyZh: "一格代表 5",
  }),
  R("P3-12", "F1", "choice", {
    diagramId: "drawTally",
    params: { title: "Tally", groups: 2, pairs: 1 },
    stemEn: "Read the tally. 正 is 5 and 丅 is 2. What number does it show?",
    stemZh: "讀幅正字記錄。正係 5，丅係 2。係邊個數？",
    answer: "12", answer_zh: "12",
    expect: { type: "number", value: 12 },
    interview: "Each 正 is 5. Two 正 make 10, and 丅 is 2 more. 10 + 2 = 12.",
    interview_zh: "每個正係 5。兩個正係 10，丅 再加 2。10 加 2 等於 12。",
  }),
  R("P3-12", "F2", "bars", {
    ask: 1,
    bars: [{ name: "Cat", exact: 5, display: 5 }, { name: "Dog", exact: 10, display: 10 }],
    stemEn: "1 square stands for 1 animal. How many dogs are there?",
    stemZh: "一格代表 1 隻動物。有幾多隻狗？",
    interview: "The scale is one-to-one. Dog's bar is 10 squares, so there are 10 dogs.",
    interview_zh: "比例係一對一。狗嗰條有 10 格，所以有 10 隻狗。",
    params: { scale: 1, unit: "animals", bars: [{ name: "Cat", exact: 5, display: 5 }, { name: "Dog", exact: 10, display: 10 }] },
  }),
  R("P3-12", "F3", "choice", {
    diagramId: "drawBarChart",
    params: { title: "棒形圖（一）", scale: 1, unit: "books", bars: [{ name: "Red", exact: 4, display: 4 }, { name: "Blue", exact: 2, display: 2 }] },
    stemEn: "The chart drawn here is a bar chart (棒形圖一). Is a block graph the same core unit? Answer yes or no.",
    stemZh: "呢幅圖係棒形圖（一）。方塊圖係咪同一個正式學習單位？答係或者唔係。",
    answer: "No", answer_zh: "唔係",
    expect: { type: "yesno", value: false },
    interview: "3D1 is 棒形圖(一). 方塊圖 is the enrichment topic 2E2, not the name of this unit.",
    interview_zh: "3D1 係棒形圖（一）。方塊圖係增潤課題 2E2，唔係呢個單元嘅名。",
  }),
];

export const ROWS_UPPER = [];
