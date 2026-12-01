/**
 * Illustrative stems from specification section 9, with the authored interviews.
 * They sit beside the original bank. They are not the whole bank.
 * The discount counterexample in 9.1 is not included.
 */

import { polishStandalone } from "./answer-units.js";

function item(partial) {
  return {
    tier: 2,
    complexity: 2,
    cpa: "abstract",
    source: "spec-illustrative",
    solution: [partial.answer],
    solution_zh: [partial.answer_zh],
    diagramId: null,
    params: null,
    ...partial,
  };
}

export const SPEC_ITEMS = [
  item({
    id: "P1-11-SPEC",
    unitId: "P1-11",
    grade: 1,
    tier: 1,
    cpa: "concrete",
    q: "A pencil is placed with one end at the 2 cm mark and the other at the 9 cm mark. How long is the pencil?",
    q_zh: "一支鉛筆一端喺 2 cm 刻度，另一端喺 9 cm 刻度。枝鉛筆有幾長？",
    answer: "7 cm",
    answer_zh: "7 厘米",
    expect: { type: "number", value: 7 },
    interview: "The question asks how long the pencil is. I must not say 9 centimetres, because the pencil does not start at 0. One end is at the 2 cm mark and the other is at the 9 cm mark, so the length is 9 minus 2, which is 7 centimetres. This subtraction does not need borrowing.",
    interview_zh: "呢題問支鉛筆有幾長。我唔可以答九厘米，因為鉛筆唔係由零開始。一端喺二厘米，另一端喺九厘米，所以長度係九減二，等於七厘米。呢條減法唔使退位。",
    diagramId: "drawRuler",
    params: { max: 12, ribbons: [{ name: "pencil", from: 2, to: 9 }] },
  }),
  item({
    id: "P3-05-SPEC-BAR",
    unitId: "P3-05",
    grade: 3,
    tier: 1,
    cpa: "pictorial",
    q: "The diagram shows a bar split into 8 equal parts, 4 shaded. Write two equivalent fractions for the shaded part.",
    q_zh: "圖入面一條棒分成 8 個等份，陰影有 4 份。寫兩個等值分數表示陰影。",
    answer: "4/8 and 1/2",
    answer_zh: "八分之四同二分之一",
    expect: { type: "all", of: [
      { type: "fraction", num: 4, den: 8, lowest: false },
      { type: "fraction", num: 1, den: 2, lowest: false },
    ] },
    interview: "The bar is one whole split into eight equal parts, and four parts are shaded, so the shaded fraction is four-eighths. If I look at the same shaded length in two equal parts, that is one-half of the bar, so four-eighths and one-half are equivalent fractions. I could also group the eight parts into four groups of two and see two-fourths. All of these are not greater than 1. I am reading the diagram, not using formal expanding or reducing yet.",
    interview_zh: "一條棒代表一個整體，分成八個等份，陰影佔四份，所以陰影係八分之四。如果將同一段陰影看成兩等份裏面嘅一份，就係二分之一，所以八分之四同二分之一係等值分數。亦都可以看成四分之二。呢啲分數都唔大於一。我係靠圖去認等值分數，仲未用正式嘅擴分或者約分。",
    diagramId: "drawFractionBar",
    params: { parts: 8, shaded: 4 },
  }),
  item({
    id: "P3-05-SPEC-CAKE",
    unitId: "P3-05",
    grade: 3,
    cpa: "pictorial",
    q: "A cake is cut into 8 equal pieces. Kelly eats 3/8 and Sam eats 2/8. What fraction is left? A sentence about Tom eating another 4/8 is not part of the question.",
    q_zh: "一個蛋糕切成 8 等份。Kelly 食咗 3/8，Sam 食咗 2/8。剩下幾多？有句話講 Tom 再食 4/8，呢句唔係呢題要計嘅。",
    answer: "3/8 of the cake is left.",
    answer_zh: "剩八分之三。",
    expect: { type: "fraction", num: 3, den: 8, lowest: false },
    interview: "The cake is one whole, cut into eight equal pieces. Kelly eats three-eighths and Sam eats two-eighths. I add only these two same-denominator fractions: three-eighths plus two-eighths is five-eighths, which is not greater than 1. The part left is the whole minus five-eighths, that is eight-eighths minus five-eighths, so three-eighths is left. I do not use the sentence about Tom eating another four-eighths, because that is a distractor, and adding it would make the amount eaten greater than 1, which this unit does not allow.",
    interview_zh: "個蛋糕係一個整體，切成八等份。Kelly食咗八分之三，Sam食咗八分之二。我只將呢兩個同分母分數相加：八分之三加八分之二等於八分之五，唔大於一。剩下嘅係整體減去已經食咗嘅，即係八分之八減八分之五，所以剩八分之三。關於Tom再食八分之四嗰句係干擾，呢題只問Kelly同Sam；如果再加Tom就會令食咗嘅多過一，呢個學習單位唔處理大於一嘅結果。",
  }),
  item({
    id: "P4-06-SPEC",
    unitId: "P4-06",
    grade: 4,
    q: "Find 2 1/5 + 3/5 − 4/5 and write the answer as a mixed number in the simplest form.",
    q_zh: "計 2 又 1/5 加 3/5 減 4/5，用最簡形式寫答案。",
    answer: "2",
    answer_zh: "2",
    expect: { type: "number", value: 2 },
    interview: "The expression is the mixed number two and one-fifth, plus three-fifths, minus four-fifths. All the fraction parts have the same denominator, so I can combine them: one-fifth plus three-fifths minus four-fifths is four-fifths minus four-fifths, which is zero. So I am left with the whole number 2. I can also write two and one-fifth as eleven-fifths, then eleven-fifths plus three-fifths minus four-fifths is ten-fifths, which is 2. In the simplest form the answer is 2. I do not need unlike-denominator methods here.",
    interview_zh: "呢條式係帶分數二又五分之一，加五分之三，再減五分之四。所有分數部分都係同分母，可以一齊計：五分之一加五分之三減五分之四，即係五分之四減五分之四，等於零，所以剩返整數二。我亦都可以先將二又五分之一化成五分之十一，然後五分之十一加五分之三減五分之四等於五分之十，即係二。最簡形式就係二。呢題唔需要用異分母計法。",
  }),
  item({
    id: "P5-02-SPEC",
    unitId: "P5-02",
    grade: 5,
    q: "Calculate 1/2 + 1/3 + 1/6.",
    q_zh: "計 1/2 + 1/3 + 1/6。",
    answer: "1",
    answer_zh: "1",
    expect: { type: "fraction", num: 1, den: 1, lowest: false },
    interview: "I am adding three fractions with different denominators: one-half, one-third and one-sixth. At this grade I first find a common denominator. 2, 3 and 6 all divide 6, so I write one-half as three-sixths, and one-third as two-sixths. Then three-sixths plus two-sixths plus one-sixth is six-sixths, which equals 1. The result is a whole, and I have not used a more complicated set of denominators than the unit allows.",
    interview_zh: "呢題要將三個異分母分數相加：二分之一、三分之一同六分之一。呢個年級要先搵公分母。二、三同六都可以整除六，所以二分之一等於六分之三，三分之一等於六分之二。咁六分之三加六分之二加六分之一等於六分之六，即係一。結果係一個整體，用嘅分母亦都冇超出呢個學習單位嘅要求。",
  }),
  item({
    id: "P6-02-SPEC",
    unitId: "P6-02",
    grade: 6,
    tier: 1,
    q: "Write 0.2 as a percentage, and write 35% as a fraction in its lowest terms.",
    q_zh: "將 0.2 寫成百分數，再將 35% 寫成最簡分數。",
    answer: "0.2 = 20%; 35% = 7/20.",
    answer_zh: "0.2 等於 20%；35% 等於 20 分之 7。",
    expect: { type: "all", of: [
      { type: "percent", value: 20 },
      { type: "fraction", num: 7, den: 20, lowest: true },
    ] },
    interview: "The first part asks me to write 0.2 as a percentage. A percentage is a fraction with denominator 100, and 0.2 is the same as 2 tenths, which is 20 hundredths, so 0.2 equals 20%. The second part asks me to write 35% as a fraction in its lowest terms. 35% means 35 over 100. Both 35 and 100 can be divided by 5, so 35 over 100 equals 7 over 20, which is already in the lowest terms. I do not need the idea that 一成 equals 10%, because that is not required in this unit.",
    interview_zh: "第一問要我將零點二寫成百分數。百分數係分母為一百嘅分數，零點二即係十分之二，亦都等於百分之一百裏面嘅二十，所以零點二等於百分之二十。第二問要我將百分之三十五寫成最簡分數。百分之三十五即係一百分嘅三十五。三十五同一百都可以被五整除，所以一百分之三十五等於二十分之七，已經係最簡分數。呢題唔需要「一成等於百分之十」，因為呢個概念唔屬課程所需。",
  }),
  item({
    id: "P6-03-SPEC",
    unitId: "P6-03",
    grade: 6,
    q: "A box holds 50 pencils. 30 pencils are red. (i) What percentage of the pencils are red? (ii) After a delivery, the number of pencils is increased by 10%. How many pencils are in the box then? A margin note says “Red pencils are on sale at 20% off.” Do not use that note.",
    q_zh: "一盒有 50 枝鉛筆，紅色有 30 枝。(i) 紅色佔幾多個百分數？(ii) 送貨之後，鉛筆數量增加了 10%。而家有幾多枝？頁邊寫住紅色鉛筆有減價，呢句唔好用。",
    answer: "(i) 60%; (ii) 55 pencils.",
    answer_zh: "(i) 60%；(ii) 55 枝。",
    expect: { type: "all", of: [
      { type: "percent", value: 60 },
      { type: "number", value: 55, unit: "pencils", unitAlso: ["pencil"], unitZh: ["枝", "鉛筆", "枝鉛筆"], displayEn: "pencils", displayZh: "枝" },
    ] },
    interview: "Part (i) asks what percentage of 50 pencils 30 red pencils are, which is an allowed 6N4 question: 30 is what percentage of 50. 30 over 50 equals 60 over 100, so 30 is 60% of 50. Part (ii) asks what happens when 50 is increased by 10%. Ten percent of 50 is 5, and 50 plus 5 is 55, so there are 55 pencils after the delivery. I ignore the note about 20% off, because discounts are not in the 2017 primary syllabus, and this question does not ask me to find a sale price.",
    interview_zh: "第(i)問係課程容許嘅「三十是五十的百分之幾」。三十除以五十等於一百份裏面嘅六十，所以三十係五十嘅百分之六十。第(ii)問係「五十增加了百分之十之後是多少」：五十嘅百分之十係五，五十加五等於五十五，所以送貨之後有五十五枝鉛筆。旁邊「八折優惠」呢句係干擾，我唔好計折扣，因為折扣唔屬二零一七年小學課程，而且呢題根本冇問折後價。",
  }),
];

for (const item of SPEC_ITEMS) polishStandalone(item);

export const SPEC_OVERLAYS = {
  "P2-06-Q1": {
    interview: "There are 30 apples and they are packed 4 to a bag. 4 times 7 is 28, which is the greatest multiple of 4 that does not go beyond 30, so there are 7 full bags and 2 apples left over. I must not answer 8 bags. Rounding up would be right if I were finding how many bags are needed to hold every apple, but this question asks how many bags can be filled completely, so I keep the remainder as leftover apples.",
    interview_zh: "三十個蘋果，每個袋裝四個。四乘七係二十八，係唔超過三十嘅最大個四嘅倍數，所以可以裝滿七個袋，剩下兩個蘋果。唔可以答八個袋。如果問要幾多個袋先裝得晒所有蘋果，先至向上取整；但呢題問嘅係裝滿咗幾多袋，所以餘數要當成剩下嘅蘋果。",
  },
  "P5-08-Q1": {
    interview: "The library is to the northeast of the station. The short form of northeast is NE. I am only writing the official abbreviation, not measuring an angle.",
    interview_zh: "圖書館喺車站嘅東北面。東北嘅簡稱係NE。呢一步只係寫正式簡稱，唔使量角度。",
  },
  "P5-08-Q2": {
    interview: "The person first faces north. A left turn through one right angle takes the person from north to west. A second left turn through another right angle takes the person from west to south. So after turning left through two right angles, the person is facing south. I describe the turns in right-angle language and I do not use a protractor.",
    interview_zh: "嗰個人先面向北。向左轉一個直角，就由北轉到西；再向左轉多一個直角，就由西轉到南。所以向左轉兩個直角之後，佢面向南。我用直角嚟描述轉向，唔會用量角器。",
  },
  "P5-09-Q1": {
    interview: "The area of a triangle is one-half times base times the corresponding perpendicular height. I take the 12-centimetre side as the base, and the height to that side is given as 5 centimetres, so the area is one-half times 12 times 5, which is 30 square centimetres. The 13-centimetre side is a slanted side, not the perpendicular height, so I must not use 13 as the height.",
    interview_zh: "三角形面積係二分之一乘底乘對應嘅垂直高。我用十二厘米嗰條邊做底，題目已經俾咗呢條底對應嘅高係五厘米，所以面積係二分之一乘十二乘五，等於三十平方厘米。十三厘米嗰條係斜邊，唔係垂直高，所以唔可以用十三做高。",
  },
};

export function applyOverlays(items) {
  return items.map((item) => {
    const extra = SPEC_OVERLAYS[item.id];
    return extra ? { ...item, ...extra } : item;
  });
}
