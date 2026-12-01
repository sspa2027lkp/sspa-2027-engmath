/**
 * Distinct decimal and percentage twists.
 * Each stem is a different situation, not a noun-swap of one template.
 */

import { catalogueSpec, countSpec } from "./answer-units.js";
import { pick, plain, withSteps } from "./hard-items.js";
import { percentAnswer } from "./hard-rest.js";

function dh(hundredths) {
  return (Math.round(hundredths) / 100).toString();
}

function decValue(hundredths) {
  return Math.round(hundredths) / 100;
}

function fixed2(hundredths) {
  return (Math.round(hundredths) / 100).toFixed(2);
}

function moneySpec() {
  return { ...catalogueSpec("dollar"), displayEn: "dollars", displayZh: "蚊", unitZh: ["蚊", "元"] };
}

function pieces(en, zh) {
  const one = en.endsWith("s") ? en.slice(0, -1) : en;
  return countSpec(en, zh, { also: [one], zh: [zh] });
}

function story(q, qZh, interview, interviewZh, packed) {
  return { q, q_zh: qZh, interview, interview_zh: interviewZh, ...packed };
}

function pair(u, key) {
  const pct = pick(u, `${key}p`, 2, 16) * 5;
  const whole = pick(u, `${key}w`, 2, 8) * 20;
  return { pct, whole, part: (whole * pct) / 100 };
}

function p4Twists(m) {
  const cm = catalogueSpec("cm");
  const litre = catalogueSpec("L");
  const cash = moneySpec();
  const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const wordsZh = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  return [
    (u) => {
      const a = pick(u, "redA", 55, 95);
      const b = pick(u, "redB", 15, a - 12);
      const diff = a - b;
      return story(
        `The red ribbon is ${dh(a)} m and the blue ribbon is ${dh(b)} m. A loose knot is not part of either ribbon. How much longer is the red ribbon?`,
        `紅絲帶長 ${dh(a)} 米，藍絲帶長 ${dh(b)} 米。一個鬆開嘅結唔計入任何一條。紅絲帶長過藍絲帶幾多米？`,
        `Compare the two lengths. ${dh(a)} − ${dh(b)} = ${dh(diff)} m.`,
        `比較兩條長度。${dh(a)} 減 ${dh(b)} 等於 ${dh(diff)} 米。`,
        withSteps(decValue(diff), m, [`${dh(a)} − ${dh(b)} = ${dh(diff)}`], [`${dh(a)} 減 ${dh(b)} 等於 ${dh(diff)}`]),
      );
    },
    (u) => {
      const a = pick(u, "joinA", 12, 40);
      const b = pick(u, "joinB", 12, 40);
      const c = pick(u, "joinC", 12, 40);
      const spare = pick(u, "joinS", 10, 30);
      const sum = a + b + c;
      return story(
        `Three strings of ${dh(a)} m, ${dh(b)} m and ${dh(c)} m are knotted into one line. A spare string of ${spare === sum ? spare + 3 : spare} cm stays in the box and is a different unit. What is the joined length?`,
        `三條繩分別長 ${dh(a)} 米、${dh(b)} 米同 ${dh(c)} 米，打成一條線。後備嗰條長 ${spare === sum ? spare + 3 : spare} 厘米，留喺盒入面，單位都唔同。接埋之後有幾長？`,
        `The spare string is not joined. ${dh(a)} + ${dh(b)} + ${dh(c)} = ${dh(sum)} m.`,
        `後備嗰條冇接上。${dh(a)} 加 ${dh(b)} 加 ${dh(c)} 等於 ${dh(sum)} 米。`,
        withSteps(decValue(sum), m, [`${dh(a)} + ${dh(b)} + ${dh(c)} = ${dh(sum)}`], [`${dh(a)} 加 ${dh(b)} 加 ${dh(c)} 等於 ${dh(sum)}`]),
      );
    },
    (u) => {
      const left = pick(u, "beforeL", 25, 70);
      const cut = pick(u, "beforeC", 15, 45);
      const original = left + cut;
      return story(
        `After ${dh(cut)} m was cut away, ${dh(left)} m of cord remained. The cut-away piece was not tied back on. How long was the cord before the cut?`,
        `剪走 ${dh(cut)} 米之後，仲剩 ${dh(left)} 米索。剪走嗰段冇綁返。未剪之前條索有幾長？`,
        `Add the remaining length and the cut length. ${dh(left)} + ${dh(cut)} = ${dh(original)} m.`,
        `剩低嘅同剪走嘅加返。${dh(left)} 加 ${dh(cut)} 等於 ${dh(original)} 米。`,
        withSteps(decValue(original), m, [`${dh(left)} + ${dh(cut)} = ${dh(original)}`], [`${dh(left)} 加 ${dh(cut)} 等於 ${dh(original)}`]),
      );
    },
    (u) => {
      const a = pick(u, "jugA", 25, 70);
      const b = pick(u, "jugB", 15, 40);
      const sum = a + b;
      return story(
        `One jug holds ${dh(a)} L and another holds ${dh(b)} L. Both are poured into an empty bowl. A mark of ${dh(a)} cm on the jug is a height, not more water. How much water is in the bowl?`,
        `一個壺有 ${dh(a)} 升，另一個有 ${dh(b)} 升。兩壺都倒入一個空碗。壺上 ${dh(a)} 厘米嘅記號係高度，唔係多咗嘅水。碗入面有幾多水？`,
        `Add the two volumes. The centimetre mark is not litres. ${dh(a)} + ${dh(b)} = ${dh(sum)} L.`,
        `兩個容量相加。厘米記號唔係升。${dh(a)} 加 ${dh(b)} 等於 ${dh(sum)} 升。`,
        withSteps(decValue(sum), litre, [`${dh(a)} + ${dh(b)} = ${dh(sum)}`], [`${dh(a)} 加 ${dh(b)} 等於 ${dh(sum)}`]),
      );
    },
    (u) => {
      const n = pick(u, "hunD", 105, 895);
      const text = fixed2(n);
      const digit = Number(text[text.indexOf(".") + 2]);
      return story(
        `In ${text}, what digit is in the hundredths place? The tenths digit is the first digit after the point, and it is not the answer.`,
        `喺 ${text} 入面，小數點後第二個數字係幾多？小數點後第一個數字唔係答案。`,
        `The second digit after the decimal point is the hundredths digit, ${digit}.`,
        `小數點後第二個數字係百分位，係 ${digit}。`,
        plain(digit, [`hundredths digit = ${digit}`], [`百分位係 ${digit}`]),
      );
    },
    (u) => {
      const a = pick(u, "pkA", 20, 45);
      const b = pick(u, "pkB", 15, 40);
      const c = pick(u, "pkC", 20, 45);
      let d = pick(u, "pkD", 10, 35);
      const parcel = a + b;
      if (c + d === parcel) d += 5;
      const crate = c + d;
      const bigger = Math.max(parcel, crate);
      const name = parcel > crate ? "parcel" : "crate";
      const nameZh = parcel > crate ? "小包" : "木箱";
      return story(
        `Parcel pieces of ${dh(a)} m and ${dh(b)} m are laid in one line. Crate pieces of ${dh(c)} m and ${dh(d)} m are laid in another line. Which packed line is longer? Write that length.`,
        `小包用 ${dh(a)} 米同 ${dh(b)} 米排成一行。木箱用 ${dh(c)} 米同 ${dh(d)} 米排成另一行。邊一行較長？寫出嗰個長度。`,
        `The parcel is ${dh(parcel)} m and the crate is ${dh(crate)} m. The longer line is the ${name}, ${dh(bigger)} m.`,
        `小包係 ${dh(parcel)} 米，木箱係 ${dh(crate)} 米。較長嗰行係${nameZh}，${dh(bigger)} 米。`,
        withSteps(decValue(bigger), m, [`${dh(a)} + ${dh(b)} = ${dh(parcel)}`, `${dh(c)} + ${dh(d)} = ${dh(crate)}`, `${dh(bigger)}`], [`${dh(a)} 加 ${dh(b)} 等於 ${dh(parcel)}`, `${dh(c)} 加 ${dh(d)} 等於 ${dh(crate)}`, `${dh(bigger)}`]),
      );
    },
    (u) => {
      const height = pick(u, "growH", 30, 70);
      const grew = pick(u, "growG", 8, 25);
      const leaf = pick(u, "growL", 2, 7);
      const next = height + grew;
      return story(
        `A seedling is ${dh(height)} m tall and then grows another ${dh(grew)} m. A fallen leaf of ${dh(leaf)} m is not growth. How tall is the seedling after it grows?`,
        `一棵幼苗高 ${dh(height)} 米，之後再長高 ${dh(grew)} 米。一塊跌咗嘅葉長 ${dh(leaf)} 米，唔係長高。長高之後幼苗有幾高？`,
        `Add only the growth. ${dh(height)} + ${dh(grew)} = ${dh(next)} m.`,
        `只加長高嗰截。${dh(height)} 加 ${dh(grew)} 等於 ${dh(next)} 米。`,
        withSteps(decValue(next), m, [`${dh(height)} + ${dh(grew)} = ${dh(next)}`], [`${dh(height)} 加 ${dh(grew)} 等於 ${dh(next)}`]),
      );
    },
    (u) => {
      const have = pick(u, "goalH", 15, 85);
      const need = 100 - have;
      return story(
        `A strip is already ${dh(have)} m. The finished length must be 1 m. How much more strip is needed?`,
        `一條紙帶已經有 ${dh(have)} 米。完成之後要有 1 米。仲差幾多米？`,
        `1 − ${dh(have)} = ${dh(need)} m.`,
        `1 減 ${dh(have)} 等於 ${dh(need)} 米。`,
        withSteps(decValue(need), m, [`1 − ${dh(have)} = ${dh(need)}`], [`1 減 ${dh(have)} 等於 ${dh(need)}`]),
      );
    },
    (u) => {
      const tenths = pick(u, "mixT", 2, 8) * 10;
      const hundredths = pick(u, "mixH", 11, 29);
      const sum = tenths + hundredths;
      return story(
        `${dh(tenths)} m is written with tenths only, and ${dh(hundredths)} m is written with hundredths. Line the decimal points up and add the lengths.`,
        `${dh(tenths)} 米只寫到小數點後一位，${dh(hundredths)} 米寫到小數點後兩位。對齊小數點，再加兩段長度。`,
        `${dh(tenths)} + ${dh(hundredths)} = ${dh(sum)} m.`,
        `${dh(tenths)} 加 ${dh(hundredths)} 等於 ${dh(sum)} 米。`,
        withSteps(decValue(sum), m, [`${dh(tenths)} + ${dh(hundredths)} = ${dh(sum)}`], [`${dh(tenths)} 加 ${dh(hundredths)} 等於 ${dh(sum)}`]),
      );
    },
    (u) => {
      const length = pick(u, "clipL", 35, 80);
      const extra = pick(u, "clipE", 10, 25);
      const clips = pick(u, "clipN", 8, 15);
      const sum = length + extra;
      return story(
        `A chain is ${dh(length)} m, and ${dh(extra)} m is fastened on. A count of ${clips} paper clips was made for a different chain. How long is this chain now?`,
        `一條鏈長 ${dh(length)} 米，再扣上 ${dh(extra)} 米。${clips} 個萬字夾係另一條鏈嘅數。呢條鏈而家有幾長？`,
        `Paper clips are not metres. ${dh(length)} + ${dh(extra)} = ${dh(sum)} m.`,
        `萬字夾唔係米。${dh(length)} 加 ${dh(extra)} 等於 ${dh(sum)} 米。`,
        withSteps(decValue(sum), m, [`${dh(length)} + ${dh(extra)} = ${dh(sum)}`], [`${dh(length)} 加 ${dh(extra)} 等於 ${dh(sum)}`]),
      );
    },
    (u) => {
      const first = pick(u, "crossA", 20, 50);
      const crossed = pick(u, "crossB", 15, 40);
      const third = pick(u, "crossC", 20, 45);
      const sum = first + third;
      return story(
        `Three readings are ${dh(first)} m, ${dh(crossed)} m and ${dh(third)} m. The middle reading is crossed out because it belongs to another day. What is the total of the readings that remain?`,
        `三個讀數係 ${dh(first)} 米、${dh(crossed)} 米同 ${dh(third)} 米。中間嗰個劃走，因為係另一日。未劃走嘅讀數合計幾多？`,
        `Use the first and the third only. ${dh(first)} + ${dh(third)} = ${dh(sum)} m.`,
        `只用第一個同第三個。${dh(first)} 加 ${dh(third)} 等於 ${dh(sum)} 米。`,
        withSteps(decValue(sum), m, [`${dh(first)} + ${dh(third)} = ${dh(sum)}`], [`${dh(first)} 加 ${dh(third)} 等於 ${dh(sum)}`]),
      );
    },
    (u) => {
      const a = pick(u, "gapA", 20, 40);
      const b = pick(u, "gapB", 45, 70);
      const c = pick(u, "gapC", 75, 95);
      const diff = c - a;
      return story(
        `Three gaps measure ${dh(a)} m, ${dh(b)} m and ${dh(c)} m. How much longer is the longest gap than the shortest gap?`,
        `三個空隙分別係 ${dh(a)} 米、${dh(b)} 米同 ${dh(c)} 米。最長嗰個長過最短嗰個幾多米？`,
        `The longest is ${dh(c)} m and the shortest is ${dh(a)} m. ${dh(c)} − ${dh(a)} = ${dh(diff)} m.`,
        `最長係 ${dh(c)} 米，最短係 ${dh(a)} 米。${dh(c)} 減 ${dh(a)} 等於 ${dh(diff)} 米。`,
        withSteps(decValue(diff), m, [`${dh(c)} − ${dh(a)} = ${dh(diff)}`], [`${dh(c)} 減 ${dh(a)} 等於 ${dh(diff)}`]),
      );
    },
    (u) => {
      const tenths = pick(u, "wordT", 1, 9);
      const hundredths = pick(u, "wordH", 0, 9);
      const value = tenths * 10 + hundredths;
      return story(
        `A label reads "point ${words[tenths]} ${words[hundredths]} metres". Write the length. The two words are one decimal, not two lengths.`,
        `標籤寫住「點 ${wordsZh[tenths]} ${wordsZh[hundredths]} 米」。寫出長度。兩個字係同一個小數，唔係兩段長度。`,
        `Point ${words[tenths]} ${words[hundredths]} means ${fixed2(value)} m.`,
        `點 ${wordsZh[tenths]} ${wordsZh[hundredths]} 即係 ${fixed2(value)} 米。`,
        withSteps(decValue(value), m, [`point ${words[tenths]} ${words[hundredths]} = ${fixed2(value)}`], [`等於 ${fixed2(value)}`]),
      );
    },
    (u) => {
      const h = pick(u, "toCm", 15, 85);
      return story(
        `A tape is ${dh(h)} m long. Give that same length in centimetres. An answer left in metres has the wrong unit.`,
        `一條膠紙長 ${dh(h)} 米。用厘米寫出同一長度。如果仍然寫米，單位就錯。`,
        `1 m = 100 cm, so ${dh(h)} m = ${h} cm.`,
        `1 米等於 100 厘米，所以 ${dh(h)} 米等於 ${h} 厘米。`,
        withSteps(h, cm, [`${dh(h)} m = ${h} cm`], [`${dh(h)} 米等於 ${h} 厘米`]),
      );
    },
    (u) => {
      const whole = 100 + pick(u, "borW", 10, 40);
      const take = pick(u, "borT", 35, 75);
      const left = whole - take;
      return story(
        `Start with ${dh(whole)} m and take away ${dh(take)} m. The tenths place has to regroup. How much is left?`,
        `由 ${dh(whole)} 米減去 ${dh(take)} 米。十分位要退位。仲剩幾多？`,
        `${dh(whole)} − ${dh(take)} = ${dh(left)} m.`,
        `${dh(whole)} 減 ${dh(take)} 等於 ${dh(left)} 米。`,
        withSteps(decValue(left), m, [`${dh(whole)} − ${dh(take)} = ${dh(left)}`], [`${dh(whole)} 減 ${dh(take)} 等於 ${dh(left)}`]),
      );
    },
    (u) => {
      const a = pick(u, "payA", 125, 240);
      const b = pick(u, "payB", 35, 90);
      const sum = a + b;
      return story(
        `One notebook costs $${dh(a)} and one pen costs $${dh(b)}. A $10 note in the pocket is not a third price. What is the total cost?`,
        `一本簿要 $${dh(a)}，一枝筆要 $${dh(b)}。袋入面嘅 $10 紙幣唔係第三樣價錢。總共幾多錢？`,
        `Add the two prices. $${dh(a)} + $${dh(b)} = $${dh(sum)}.`,
        `兩個價錢相加。$${dh(a)} 加 $${dh(b)} 等於 $${dh(sum)}。`,
        withSteps(decValue(sum), cash, [`${dh(a)} + ${dh(b)} = ${dh(sum)}`], [`${dh(a)} 加 ${dh(b)} 等於 ${dh(sum)}`]),
      );
    },
    (u) => {
      const high = pick(u, "gtH", 70, 95);
      const low = pick(u, "gtL", 40, high - 15);
      const diff = high - low;
      return story(
        `How much greater is ${dh(high)} than ${dh(low)}? The greater number is not itself the difference.`,
        `${dh(high)} 大過 ${dh(low)} 幾多？較大嗰個數本身唔係相差。`,
        `${dh(high)} − ${dh(low)} = ${dh(diff)}.`,
        `${dh(high)} 減 ${dh(low)} 等於 ${dh(diff)}。`,
        plain(decValue(diff), [`${dh(high)} − ${dh(low)} = ${dh(diff)}`], [`${dh(high)} 減 ${dh(low)} 等於 ${dh(diff)}`]),
      );
    },
    () => story(
      `A pupil wrote 0.40 + 0.70 = 0.110. What is the correct total?`,
      `有個學生寫 0.40 加 0.70 等於 0.110。正確嘅和係幾多？`,
      `0.40 + 0.70 = 1.10, not 0.110.`,
      `0.40 加 0.70 等於 1.10，唔係 0.110。`,
      plain(1.1, [`0.40 + 0.70 = 1.1`], [`0.40 加 0.70 等於 1.1`]),
    ),
    (u) => {
      const book = pick(u, "pileB", 2, 6);
      const card = pick(u, "pileC", 2, 6);
      const ruler = pick(u, "pileR", 25, 40);
      const sum = book + card;
      return story(
        `A book is ${dh(book)} m thick and a card on top of it is ${dh(card)} m thick. A ruler of ${dh(ruler)} m is lying beside the pile, not on it. How thick is the pile?`,
        `一本書厚 ${dh(book)} 米，上面一張卡厚 ${dh(card)} 米。一把尺長 ${dh(ruler)} 米，放喺堆旁邊，唔係疊喺上面。成堆有幾厚？`,
        `The ruler is not in the pile. ${dh(book)} + ${dh(card)} = ${dh(sum)} m.`,
        `把尺唔係疊喺堆入面。${dh(book)} 加 ${dh(card)} 等於 ${dh(sum)} 米。`,
        withSteps(decValue(sum), m, [`${dh(book)} + ${dh(card)} = ${dh(sum)}`], [`${dh(book)} 加 ${dh(card)} 等於 ${dh(sum)}`]),
      );
    },
  ];
}

function p5Twists(m) {
  const area = catalogueSpec("m2");
  const kg = catalogueSpec("kg");
  const cm = catalogueSpec("cm");
  const cash = moneySpec();
  return [
    (u) => {
      const h = pick(u, "x10", 15, 85);
      const product = h * 10;
      return story(
        `A length of ${dh(h)} m is multiplied by 10. The decimal point moves one place, and a zero is not written after the point.`,
        `長度 ${dh(h)} 米乘 10。小數點移一位，唔好喺小數點後面加一個零就當完成。`,
        `${dh(h)} × 10 = ${dh(product)} m.`,
        `${dh(h)} 乘 10 等於 ${dh(product)} 米。`,
        withSteps(decValue(product), m, [`${dh(h)} × 10 = ${dh(product)}`], [`${dh(h)} 乘 10 等於 ${dh(product)}`]),
      );
    },
    (u) => {
      const h = pick(u, "x100", 4, 18);
      const product = h * 100;
      return story(
        `On a scale drawing, ${dh(h)} m stands for a length that is 100 times as long. What length is that? Multiplying by 10 would leave the point short.`,
        `喺比例圖入面，${dh(h)} 米代表一段長 100 倍嘅長度。嗰段有幾長？如果只乘 10，小數點就移得唔夠。`,
        `${dh(h)} × 100 = ${dh(product)} m.`,
        `${dh(h)} 乘 100 等於 ${dh(product)} 米。`,
        withSteps(decValue(product), m, [`${dh(h)} × 100 = ${dh(product)}`], [`${dh(h)} 乘 100 等於 ${dh(product)}`]),
      );
    },
    (u) => {
      const length = pick(u, "rectL", 12, 25);
      const width = pick(u, "rectW", 4, 8);
      const product = length * width;
      return story(
        `A rectangle is ${dh(length * 10)} m by ${dh(width * 10)} m. The perimeter goes around the outside and is not asked. What is the area?`,
        `一個長方形長 ${dh(length * 10)} 米，闊 ${dh(width * 10)} 米。周界係外圍，呢題唔問。面積係幾多？`,
        `Area = length × width. ${dh(length * 10)} × ${dh(width * 10)} = ${dh(product)} m².`,
        `面積等於長乘闊。${dh(length * 10)} 乘 ${dh(width * 10)} 等於 ${dh(product)} 平方米。`,
        withSteps(decValue(product), area, [`${dh(length * 10)} × ${dh(width * 10)} = ${dh(product)}`], [`${dh(length * 10)} 乘 ${dh(width * 10)} 等於 ${dh(product)}`]),
      );
    },
    (u) => {
      const h = pick(u, "halfH", 12, 36) * 10;
      const half = h / 2;
      return story(
        `Half of ${dh(h)} m is needed. Half of a decimal is the same as multiplying by 0.5, not as moving the point one place.`,
        `需要 ${dh(h)} 米嘅一半。小數嘅一半等於乘 0.5，唔係將小數點移一位。`,
        `${dh(h)} × 0.5 = ${dh(half)} m.`,
        `${dh(h)} 乘 0.5 等於 ${dh(half)} 米。`,
        withSteps(decValue(half), m, [`${dh(h)} × 0.5 = ${dh(half)}`], [`${dh(h)} 乘 0.5 等於 ${dh(half)}`]),
      );
    },
    (u) => {
      const packs = pick(u, "sealN", 2, 4);
      const each = 125;
      const product = each * packs;
      return story(
        `Each sealed pack of ribbon is 1.25 m. ${packs} packs are opened and used. One more pack stays sealed, so ${packs + 1} is not the number of packs used. What length is used?`,
        `每包封住嘅絲帶長 1.25 米。開咗 ${packs} 包來用。仲有一包封住，所以 ${packs + 1} 唔係用咗嘅包數。用咗幾長？`,
        `The sealed pack is not used. 1.25 × ${packs} = ${dh(product)} m.`,
        `封住嗰包冇用。1.25 乘 ${packs} 等於 ${dh(product)} 米。`,
        withSteps(decValue(product), m, [`1.25 × ${packs} = ${dh(product)}`], [`1.25 乘 ${packs} 等於 ${dh(product)}`]),
      );
    },
    () => story(
      `A pupil worked out 0.36 × 10 and wrote 0.36 again. What is the correct product?`,
      `有個學生計 0.36 乘 10，又寫返 0.36。正確嘅積係幾多？`,
      `The point moves one place: 0.36 × 10 = 3.6.`,
      `小數點移一位：0.36 乘 10 等於 3.6。`,
      plain(3.6, [`0.36 × 10 = 3.6`], [`0.36 乘 10 等於 3.6`]),
    ),
    (u) => {
      const n = pick(u, "buyN", 2, 5);
      const product = 150 * n;
      return story(
        `Each card costs $1.50, and ${n} cards are bought. A $2 coin in the pocket is not added to the bill. What is the cost?`,
        `每張卡要 $1.50，買咗 ${n} 張。袋入面嘅 $2 硬幣唔加落單。要幾多錢？`,
        `$1.50 × ${n} = $${dh(product)}.`,
        `$1.50 乘 ${n} 等於 $${dh(product)}。`,
        withSteps(decValue(product), cash, [`1.50 × ${n} = ${dh(product)}`], [`1.50 乘 ${n} 等於 ${dh(product)}`]),
      );
    },
    () => story(
      `Multiply 0.25 by 0.4. The product has as many decimal places as the two factors have together.`,
      `用 0.25 乘 0.4。積嘅小數位數等於兩個因數嘅小數位加埋。`,
      `Three decimal places in the factors give 0.25 × 0.4 = 0.1.`,
      `兩個因數合共三個小數位，0.25 乘 0.4 等於 0.1。`,
      plain(0.1, [`0.25 × 0.4 = 0.1`], [`0.25 乘 0.4 等於 0.1`]),
    ),
    (u) => {
      const h = pick(u, "dbl", 115, 245);
      const product = h * 2;
      return story(
        `Double ${dh(h)}. Doubling means multiplying by 2, not adding 2.`,
        `將 ${dh(h)} 乘兩倍。乘兩倍即係乘 2，唔係加 2。`,
        `${dh(h)} × 2 = ${dh(product)}.`,
        `${dh(h)} 乘 2 等於 ${dh(product)}。`,
        plain(decValue(product), [`${dh(h)} × 2 = ${dh(product)}`], [`${dh(h)} 乘 2 等於 ${dh(product)}`]),
      );
    },
    () => story(
      `A square has sides of 0.6 m. Its area is a side multiplied by itself. Adding the side to itself gives the wrong 1.2. What is the area?`,
      `一個正方形每邊長 0.6 米。面積係邊長乘邊長。邊長加邊長會錯成 1.2。面積係幾多？`,
      `0.6 × 0.6 = 0.36 m².`,
      `0.6 乘 0.6 等於 0.36 平方米。`,
      withSteps(0.36, area, [`0.6 × 0.6 = 0.36`], [`0.6 乘 0.6 等於 0.36`]),
    ),
    (u) => {
      const n = pick(u, "gapN", 2, 5);
      const product = 75 * n;
      return story(
        `${n} boards of 0.75 m are placed end to end. A gap of 0.2 m is outside the row and is not a board. What is the row's length?`,
        `${n} 塊 0.75 米嘅板首尾相接。0.2 米嘅空隙喺行外面，唔係一塊板。呢行有幾長？`,
        `The gap is excluded. 0.75 × ${n} = ${dh(product)} m.`,
        `空隙唔計。0.75 乘 ${n} 等於 ${dh(product)} 米。`,
        withSteps(decValue(product), m, [`0.75 × ${n} = ${dh(product)}`], [`0.75 乘 ${n} 等於 ${dh(product)}`]),
      );
    },
    () => story(
      `One arrangement is 1.5 m repeated 4 times. Another is 2.5 m repeated 2 times. Which arrangement is longer? Write that length.`,
      `一種排法係 1.5 米重複 4 次。另一種係 2.5 米重複 2 次。邊種較長？寫出嗰個長度。`,
      `1.5 × 4 = 6 m, and 2.5 × 2 = 5 m. The longer arrangement is 6 m.`,
      `1.5 乘 4 等於 6 米，2.5 乘 2 等於 5 米。較長嗰種係 6 米。`,
      withSteps(6, m, [`1.5 × 4 = 6`, `2.5 × 2 = 5`, `6`], [`1.5 乘 4 等於 6`, `2.5 乘 2 等於 5`, `6`]),
    ),
    (u) => {
      const n = pick(u, "parcelN", 3, 6);
      const product = 40 * n;
      return story(
        `There are ${n} parcels of 0.4 kg. A shelf label of 5 kg is the most the shelf can hold, not the mass of the parcels. What is the total mass?`,
        `有 ${n} 個包裹，每個 0.4 千克。架上標住 5 千克，嗰個係架嘅上限，唔係包裹嘅質量。總質量係幾多？`,
        `0.4 × ${n} = ${dh(product)} kg. The shelf limit is not added.`,
        `0.4 乘 ${n} 等於 ${dh(product)} 千克。架嘅上限唔加。`,
        withSteps(decValue(product), kg, [`0.4 × ${n} = ${dh(product)}`], [`0.4 乘 ${n} 等於 ${dh(product)}`]),
      );
    },
    () => story(
      `Multiply 2.5 by 2.5. Count one decimal place in each factor, so the product has two.`,
      `用 2.5 乘 2.5。每個因數有一個小數位，所以積有兩個小數位。`,
      `2.5 × 2.5 = 6.25.`,
      `2.5 乘 2.5 等於 6.25。`,
      plain(6.25, [`2.5 × 2.5 = 6.25`], [`2.5 乘 2.5 等於 6.25`]),
    ),
    () => story(
      `Work out 0.5 × 0.4 × 10. Multiply 0.5 by 0.4 first. Adding the three numbers is the wrong method.`,
      `計 0.5 乘 0.4 再乘 10。先用 0.5 乘 0.4。將三個數相加係錯方法。`,
      `0.5 × 0.4 = 0.2, then 0.2 × 10 = 2.`,
      `0.5 乘 0.4 等於 0.2，再乘 10 等於 2。`,
      plain(2, [`0.5 × 0.4 = 0.2`, `0.2 × 10 = 2`], [`0.5 乘 0.4 等於 0.2`, `0.2 乘 10 等於 2`]),
    ),
    (u) => {
      const n = pick(u, "cmN", 2, 5);
      const metres = 30 * n;
      const cms = metres;
      return story(
        `${n} strips of 0.3 m are joined. Give the total length in centimetres. Leaving the answer in metres uses the wrong unit.`,
        `${n} 條 0.3 米嘅紙帶接埋。用厘米寫出總長度。如果仍然寫米，單位就錯。`,
        `0.3 × ${n} = ${dh(metres)} m, and ${dh(metres)} m = ${cms} cm.`,
        `0.3 乘 ${n} 等於 ${dh(metres)} 米，${dh(metres)} 米等於 ${cms} 厘米。`,
        withSteps(cms, cm, [`0.3 × ${n} = ${dh(metres)}`, `${dh(metres)} m = ${cms} cm`], [`0.3 乘 ${n} 等於 ${dh(metres)}`, `${dh(metres)} 米等於 ${cms} 厘米`]),
      );
    },
    () => story(
      `A pupil keeps the decimal point still and writes 1.80 for 1.8 × 10. What is the correct product?`,
      `有個學生唔移小數點，將 1.8 乘 10 寫成 1.80。正確嘅積係幾多？`,
      `1.8 × 10 = 18.`,
      `1.8 乘 10 等於 18。`,
      plain(18, [`1.8 × 10 = 18`], [`1.8 乘 10 等於 18`]),
    ),
    (u) => {
      const n = pick(u, "beadN", 4, 8);
      const product = 5 * n;
      return story(
        `Each bead has mass 0.05 kg, and there are ${n} beads. The number ${n} is a count of beads, not a mass to add. What is the total mass?`,
        `每粒珠重 0.05 千克，共有 ${n} 粒。${n} 係粒數，唔係要加嘅質量。總質量係幾多？`,
        `0.05 × ${n} = ${dh(product)} kg.`,
        `0.05 乘 ${n} 等於 ${dh(product)} 千克。`,
        withSteps(decValue(product), kg, [`0.05 × ${n} = ${dh(product)}`], [`0.05 乘 ${n} 等於 ${dh(product)}`]),
      );
    },
    () => story(
      `A 2.4 m path is repeated one and a half times. Adding 1.5 to 2.4 mixes the factor with the length. What is the repeated length?`,
      `一段 2.4 米嘅路重複一倍半。將 1.5 加落 2.4 會將倍數同長度撈埋。重複之後有幾長？`,
      `One and a half times means × 1.5. 2.4 × 1.5 = 3.6 m.`,
      `一倍半即係乘 1.5。2.4 乘 1.5 等於 3.6 米。`,
      withSteps(3.6, m, [`2.4 × 1.5 = 3.6`], [`2.4 乘 1.5 等於 3.6`]),
    ),
  ];
}

function p6Twists(m) {
  const cash = moneySpec();
  const piece = pieces("pieces", "段");
  const ticket = pieces("tickets", "張票");
  const pack = pieces("packs", "包");
  return [
    (u) => {
      const n = pick(u, "d10", 2, 9);
      return story(
        `Divide ${n} m by 10. The decimal point moves one place to the left.`,
        `用 ${n} 米除以 10。小數點向左移一位。`,
        `${n} ÷ 10 = ${dh(n * 10)} m.`,
        `${n} 除以 10 等於 ${dh(n * 10)} 米。`,
        withSteps(decValue(n * 10), m, [`${n} ÷ 10 = ${dh(n * 10)}`], [`${n} 除以 10 等於 ${dh(n * 10)}`]),
      );
    },
    (u) => {
      const n = pick(u, "d100", 2, 9);
      return story(
        `Divide ${n} m by 100. Moving the point only one place would leave an answer ten times too large.`,
        `用 ${n} 米除以 100。小數點如果只移一位，答案會大十倍。`,
        `${n} ÷ 100 = ${dh(n)} m.`,
        `${n} 除以 100 等於 ${dh(n)} 米。`,
        withSteps(decValue(n), m, [`${n} ÷ 100 = ${dh(n)}`], [`${n} 除以 100 等於 ${dh(n)}`]),
      );
    },
    () => story(
      `$8.40 is shared equally among 4 people. The whole $8.40 is not one person's share. How much does each person get?`,
      `$8.40 平均分俾 4 個人。成筆 $8.40 唔係一個人嘅份。每人得幾多？`,
      `$8.40 ÷ 4 = $2.10.`,
      `$8.40 除以 4 等於 $2.10。`,
      withSteps(2.1, cash, [`8.40 ÷ 4 = 2.1`], [`8.40 除以 4 等於 2.1`]),
    ),
    () => {
      const value = Math.round((5 / 6) * 100) / 100;
      return story(
        `Write 5 ÷ 6 as a decimal rounded to the nearest hundredth. The next digit decides, and the long string is not the answer.`,
        `將 5 除以 6 用四捨五入法寫到最接近嘅百分位。下一位決定入唔入，一串長數字唔係答案。`,
        `5 ÷ 6 = 0.833..., which is 0.83 to the nearest hundredth.`,
        `5 除以 6 等於 0.833…，取到最接近嘅百分位係 0.83。`,
        plain(value, [`5 ÷ 6 ≈ 0.83`], [`5 除以 6 約等於 0.83`]),
      );
    },
    () => story(
      `Round 2 ÷ 3 to the nearest tenth. The hundredths digit is 6, so the tenths digit goes up.`,
      `將 2 除以 3 用四捨五入法取到最接近嘅十分位。百分位係 6，所以十分位要入。`,
      `2 ÷ 3 = 0.666..., which is 0.7 to the nearest tenth.`,
      `2 除以 3 等於 0.666…，取到最接近嘅十分位係 0.7。`,
      plain(0.7, [`2 ÷ 3 ≈ 0.7`], [`2 除以 3 約等於 0.7`]),
    ),
    () => story(
      `A 2 m lace is cut into pieces of 0.25 m with nothing left over. How many pieces are there?`,
      `一條 2 米嘅絲帶剪成每段 0.25 米，冇剩。有幾多段？`,
      `2 ÷ 0.25 = 8 pieces.`,
      `2 除以 0.25 等於 8 段。`,
      withSteps(8, piece, [`2 ÷ 0.25 = 8`], [`2 除以 0.25 等於 8`]),
    ),
    () => story(
      `Three equal rods together measure 2.4 m. The number of rods is not added to the length. How long is each rod?`,
      `三條一樣長嘅棒合共 2.4 米。棒嘅數目唔加落長度。每條有幾長？`,
      `2.4 ÷ 3 = 0.8 m.`,
      `2.4 除以 3 等於 0.8 米。`,
      withSteps(0.8, m, [`2.4 ÷ 3 = 0.8`], [`2.4 除以 3 等於 0.8`]),
    ),
    () => story(
      `A 4.8 m roll is cut into pieces of 1.2 m. Move the decimal point in both numbers before dividing. How many pieces are there?`,
      `一卷 4.8 米剪成每段 1.2 米。除之前，兩個數嘅小數點都要移。有幾多段？`,
      `4.8 ÷ 1.2 = 48 ÷ 12 = 4 pieces.`,
      `4.8 除以 1.2 等於 48 除以 12，即係 4 段。`,
      withSteps(4, piece, [`4.8 ÷ 1.2 = 4`], [`4.8 除以 1.2 等於 4`]),
    ),
    () => story(
      `A strip of tickets costs $7.50. Each ticket costs $2.50. How many tickets are on the strip?`,
      `一條門票要 $7.50。每張票要 $2.50。呢條有幾多張票？`,
      `$7.50 ÷ $2.50 = 3 tickets.`,
      `$7.50 除以 $2.50 等於 3 張票。`,
      withSteps(3, ticket, [`7.50 ÷ 2.50 = 3`], [`7.50 除以 2.50 等於 3`]),
    ),
    () => story(
      `How many 0.25 L cups fill 1.25 L exactly?`,
      `幾多個 0.25 升嘅杯先至剛好裝滿 1.25 升？`,
      `1.25 ÷ 0.25 = 5 cups.`,
      `1.25 除以 0.25 等於 5 杯。`,
      withSteps(5, pieces("cups", "杯"), [`1.25 ÷ 0.25 = 5`], [`1.25 除以 0.25 等於 5`]),
    ),
    () => story(
      `One result is 3.6 m divided by 0.4. The other is 3.6 m divided by 0.6. Which result is longer? Write that length.`,
      `一個結果係 3.6 米除以 0.4。另一個係 3.6 米除以 0.6。邊個結果較長？寫出嗰個長度。`,
      `3.6 ÷ 0.4 = 9 m, and 3.6 ÷ 0.6 = 6 m. The longer result is 9 m.`,
      `3.6 除以 0.4 等於 9 米，3.6 除以 0.6 等於 6 米。較長嗰個係 9 米。`,
      withSteps(9, m, [`3.6 ÷ 0.4 = 9`, `3.6 ÷ 0.6 = 6`, `9`], [`3.6 除以 0.4 等於 9`, `3.6 除以 0.6 等於 6`, `9`]),
    ),
    () => story(
      `A 6.3 m rope is cut into pieces of 0.3 m. Both decimals move one place, and then the division is a whole-number division. How many pieces are there?`,
      `一條 6.3 米嘅繩剪成每段 0.3 米。兩個小數都移一位，之後就係整數除法。有幾多段？`,
      `6.3 ÷ 0.3 = 63 ÷ 3 = 21 pieces.`,
      `6.3 除以 0.3 等於 63 除以 3，即係 21 段。`,
      withSteps(21, piece, [`6.3 ÷ 0.3 = 21`], [`6.3 除以 0.3 等於 21`]),
    ),
    () => story(
      `A calculator shows 9.996 before rounding. Round it to the nearest hundredth. The thousandths digit is 6.`,
      `計算機未四捨五入之前顯示 9.996。取到最接近嘅百分位。千分位係 6。`,
      `The thousandths digit 6 rounds the hundredths up, so 9.996 becomes 10.`,
      `千分位 6 令百分位入一，所以 9.996 變成 10。`,
      plain(10, [`9.996 → 10`], [`9.996 變成 10`]),
    ),
    () => story(
      `$9.60 is shared equally by 3 children. A pupil adds 3 to 9.60 instead of dividing. How much does each child get?`,
      `$9.60 平均分俾 3 個小朋友。有個學生將 3 加落 9.60，而唔係除。每個小朋友得幾多？`,
      `$9.60 ÷ 3 = $3.20.`,
      `$9.60 除以 3 等於 $3.20。`,
      withSteps(3.2, cash, [`9.60 ÷ 3 = 3.2`], [`9.60 除以 3 等於 3.2`]),
    ),
    () => story(
      `A rod is 250 cm long. Give the length in metres. Dividing by 10 would stop at decimetres.`,
      `一條棒長 250 厘米。用米寫出長度。如果只除以 10，就停喺分米。`,
      `100 cm = 1 m, so 250 ÷ 100 = 2.5 m.`,
      `100 厘米等於 1 米，所以 250 除以 100 等於 2.5 米。`,
      withSteps(2.5, m, [`250 ÷ 100 = 2.5`], [`250 除以 100 等於 2.5`]),
    ),
    () => story(
      `A 0.84 m wire is cut into pieces of 0.12 m with no wire left over. How many pieces are there?`,
      `一條 0.84 米嘅金屬線剪成每段 0.12 米，冇剩。有幾多段？`,
      `0.84 ÷ 0.12 = 7 pieces.`,
      `0.84 除以 0.12 等於 7 段。`,
      withSteps(7, piece, [`0.84 ÷ 0.12 = 7`], [`0.84 除以 0.12 等於 7`]),
    ),
    () => story(
      `A 5.6 m pipe has an unused end of 0.8 m that is not cut into pieces. The rest is cut into pieces of 0.6 m. How many pieces are there?`,
      `一條 5.6 米嘅喉有 0.8 米尾端唔用，嗰截唔剪成段。其餘剪成每段 0.6 米。有幾多段？`,
      `5.6 − 0.8 = 4.8, then 4.8 ÷ 0.6 = 8 pieces.`,
      `5.6 減 0.8 等於 4.8，再除以 0.6 等於 8 段。`,
      withSteps(8, piece, [`5.6 − 0.8 = 4.8`, `4.8 ÷ 0.6 = 8`], [`5.6 減 0.8 等於 4.8`, `4.8 除以 0.6 等於 8`]),
    ),
    () => story(
      `A 12.5 kg sack is split into packs of 2.5 kg. How many packs are there?`,
      `一袋 12.5 千克分裝成每包 2.5 千克。有幾多包？`,
      `12.5 ÷ 2.5 = 5 packs.`,
      `12.5 除以 2.5 等於 5 包。`,
      withSteps(5, pack, [`12.5 ÷ 2.5 = 5`], [`12.5 除以 2.5 等於 5`]),
    ),
    () => story(
      `A 0.9 m thread is cut into pieces of 0.09 m. The divisor has two decimal places, so both numbers move two places. How many pieces are there?`,
      `一條 0.9 米嘅線剪成每段 0.09 米。除數有兩個小數位，所以兩個數都移兩位。有幾多段？`,
      `0.9 ÷ 0.09 = 90 ÷ 9 = 10 pieces.`,
      `0.9 除以 0.09 等於 90 除以 9，即係 10 段。`,
      withSteps(10, piece, [`0.9 ÷ 0.09 = 10`], [`0.9 除以 0.09 等於 10`]),
    ),
  ];
}

export function decimalTwistBuilders(id, m) {
  const bank = id === "P4-07" ? p4Twists(m) : id === "P5-04" ? p5Twists(m) : p6Twists(m);
  if (bank.length !== 19) throw new Error(`${id} has ${bank.length} decimal twists`);
  return bank;
}

export function percentApplicationBuilders() {
  const beads = pieces("beads", "粒珠");
  const pupils = pieces("pupils", "個學生");
  const books = pieces("books", "本書");
  const seats = pieces("seats", "個座位");
  const badges = pieces("badges", "枚徽章");
  const cups = pieces("cups", "隻杯");
  const plants = pieces("plants", "棵植物");
  const bottles = pieces("bottles", "枝");
  const ribbons = pieces("ribbons", "條絲帶");
  const tiles = pieces("tiles", "塊磚");
  const chairs = pieces("chairs", "張椅");
  const lamps = pieces("lamps", "盞燈");
  const boys = pieces("boys", "個男生");
  const flags = pieces("flags", "面旗");
  const cards = pieces("cards", "張卡");
  const pages = pieces("pages", "頁");
  const squares = pieces("squares", "格");
  const cash = moneySpec();
  return [
    (u) => {
      const { pct, whole, part } = pair(u, "bead");
      const stickers = pick(u, "beadS", 3, 9);
      return story(
        `A tin holds ${whole} beads, and ${part} of them are red. A lid note of ${stickers} stickers is not a count of beads. What percentage of the beads are red?`,
        `一個罐有 ${whole} 粒珠，其中 ${part} 粒係紅色。蓋上寫住 ${stickers} 張貼紙，唔係珠嘅數目。紅色佔珠嘅幾多個百分數？`,
        `${part} ÷ ${whole} × 100% = ${pct}%. The stickers are not beads.`,
        `${part} 除以 ${whole} 再乘 100% 等於 ${pct}%。貼紙唔係珠。`,
        percentAnswer(pct, [`${part} ÷ ${whole} = ${pct}%`], [`等於 ${pct}%`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "classA");
      const other = pick(u, "classB", 20, 40);
      return story(
        `Class A has ${whole} pupils, and ${part} of them wear a badge. Class B has ${other} pupils and is a different class. What percentage of Class A wear a badge?`,
        `A 班有 ${whole} 個學生，其中 ${part} 個戴徽章。B 班有 ${other} 個學生，係另一班。A 班入面戴徽章嘅佔幾多個百分數？`,
        `The base is Class A only. ${part} ÷ ${whole} × 100% = ${pct}%.`,
        `基數只係 A 班。${part} 除以 ${whole} 再乘 100% 等於 ${pct}%。`,
        percentAnswer(pct, [`${part} ÷ ${whole} = ${pct}%`], [`等於 ${pct}%`]),
      );
    },
    (u) => {
      const north = pair(u, "north");
      let south = pair(u, "south");
      if (south.pct === north.pct) {
        south = north.pct === 40 ? { pct: 25, whole: 80, part: 20 } : { pct: 40, whole: 100, part: 40 };
      }
      const greater = Math.max(north.pct, south.pct);
      const name = north.pct > south.pct ? "North" : "South";
      return story(
        `In Group North, ${north.part} of ${north.whole} pupils are present. In Group South, ${south.part} of ${south.whole} pupils are present. Which group has the greater percentage present? Write that percentage.`,
        `北組 ${north.whole} 個學生入面有 ${north.part} 個出席。南組 ${south.whole} 個學生入面有 ${south.part} 個出席。邊組出席嘅百分數較大？寫出嗰個百分數。`,
        `North is ${north.pct}% and South is ${south.pct}%. ${name} is greater, at ${greater}%.`,
        `北組係 ${north.pct}%，南組係 ${south.pct}%。${name === "North" ? "北組" : "南組"}較大，係 ${greater}%。`,
        percentAnswer(greater, [`North ${north.pct}%`, `South ${south.pct}%`], [`北組 ${north.pct}%`, `南組 ${south.pct}%`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "shelf");
      const stay = whole - part;
      return story(
        `A shelf has ${whole} books. ${pct}% are chosen and then all of those chosen books are carried away. How many books stay on the shelf?`,
        `一個架有 ${whole} 本書。先選出 ${pct}%，然後選出嘅書全部搬走。架上仲剩幾多本書？`,
        `${pct}% of ${whole} is ${part} books. ${whole} − ${part} = ${stay} books.`,
        `${whole} 本嘅 ${pct}% 係 ${part} 本。${whole} 減 ${part} 等於 ${stay} 本。`,
        withSteps(stay, books, [`${whole} × ${pct} ÷ 100 = ${part}`, `${whole} − ${part} = ${stay}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`, `${whole} 減 ${part} 等於 ${stay}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "added");
      return story(
        `${whole} seats are increased by ${pct}%. How many seats were added? The new total is a different question.`,
        `${whole} 個座位增加 ${pct}%。增加咗幾多個座位？新總數係另一題。`,
        `The increase is ${whole} × ${pct} ÷ 100 = ${part} seats.`,
        `增加嘅數目係 ${whole} 乘 ${pct} 除以 100，等於 ${part} 個座位。`,
        withSteps(part, seats, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "removed");
      return story(
        `There were ${whole} badges. The number is decreased by ${pct}%. How many badges were removed?`,
        `原本有 ${whole} 枚徽章，數目減少 ${pct}%。搬走咗幾多枚徽章？`,
        `The decrease is ${whole} × ${pct} ÷ 100 = ${part} badges.`,
        `減少嘅數目係 ${whole} 乘 ${pct} 除以 100，等於 ${part} 枚徽章。`,
        withSteps(part, badges, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const cracked = pick(u, "crack", 1, 3) * 20;
      const whole = cracked + pick(u, "cupW", 2, 5) * 20;
      const left = whole - cracked;
      const pct = [20, 25, 40, 50][pick(u, "cupP", 0, 3)];
      const packed = left * pct / 100;
      return story(
        `A box has ${whole} cups. ${cracked} cracked cups are set aside before the percentage is taken. ${pct}% of the cups still in the box are packed. How many cups are packed?`,
        `一箱有 ${whole} 隻杯。計百分數之前，先將 ${cracked} 隻裂杯攞走。箱入面仲剩嘅杯有 ${pct}% 裝好。裝好幾多隻杯？`,
        `${whole} − ${cracked} = ${left}. ${pct}% of ${left} is ${packed} cups.`,
        `${whole} 減 ${cracked} 等於 ${left}。${left} 嘅 ${pct}% 係 ${packed} 隻杯。`,
        withSteps(packed, cups, [`${whole} − ${cracked} = ${left}`, `${left} × ${pct} ÷ 100 = ${packed}`], [`${whole} 減 ${cracked} 等於 ${left}`, `${left} 乘 ${pct} 除以 100 等於 ${packed}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "purse");
      const pocket = pick(u, "pocket", 2, 8) * 5;
      return story(
        `A purse holds $${whole}. ${pct}% of that money is in coins, and the rest is in notes. Another $${pocket} in a pocket is not inside the purse. How many dollars in the purse are coins?`,
        `一個銀包有 $${whole}。其中 ${pct}% 係硬幣，其餘係紙幣。袋入面另外 $${pocket} 唔係銀包入面。銀包入面有幾多蚊係硬幣？`,
        `The pocket is excluded. ${pct}% of $${whole} is $${part}.`,
        `袋入面嗰筆唔計。$${whole} 嘅 ${pct}% 係 $${part}。`,
        withSteps(part, cash, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "wrongAdd");
      return story(
        `There are ${whole} bottles. ${pct}% of them are packed. A pupil adds ${pct} to ${whole} and gets ${whole + pct}. How many bottles are packed?`,
        `有 ${whole} 枝。其中 ${pct}% 裝好。有個學生將 ${pct} 加落 ${whole}，得到 ${whole + pct}。實際裝好幾多枝？`,
        `${pct}% of ${whole} is ${whole} × ${pct} ÷ 100 = ${part} bottles, not ${whole + pct}.`,
        `${whole} 嘅 ${pct}% 係 ${whole} 乘 ${pct} 除以 100，等於 ${part} 枝，唔係 ${whole + pct}。`,
        withSteps(part, bottles, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "return");
      const back = pick(u, "back", 1, Math.max(1, Math.min(8, part - 1)));
      const end = whole - part + back;
      return story(
        `There were ${whole} plants. The number is decreased by ${pct}%, and then ${back} of the removed plants ${back === 1 ? "is" : "are"} brought back. How many plants are there at the end?`,
        `原本有 ${whole} 棵植物。數目先減少 ${pct}%，之後搬走嘅植物有 ${back} 棵帶返嚟。最後有幾多棵？`,
        `${whole} × ${pct} ÷ 100 = ${part} removed. ${whole} − ${part} + ${back} = ${end} plants.`,
        `${whole} 乘 ${pct} 除以 100 等於搬走 ${part} 棵。${whole} 減 ${part} 再加 ${back} 等於 ${end} 棵。`,
        withSteps(end, plants, [`${whole} × ${pct} ÷ 100 = ${part}`, `${whole} − ${part} + ${back} = ${end}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`, `${whole} 減 ${part} 加 ${back} 等於 ${end}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "stripe");
      const plainCount = whole - part;
      return story(
        `${part} ribbons are striped and ${plainCount} ribbons are plain. Together they are the whole set. What percentage of the ribbons are striped?`,
        `有 ${part} 條絲帶係間條，${plainCount} 條係淨色。加埋就係全部。間條佔幾多個百分數？`,
        `The whole set is ${part} + ${plainCount} = ${whole}. ${part} ÷ ${whole} × 100% = ${pct}%.`,
        `全部係 ${part} 加 ${plainCount}，等於 ${whole}。${part} 除以 ${whole} 再乘 100% 等於 ${pct}%。`,
        percentAnswer(pct, [`${part} + ${plainCount} = ${whole}`, `${part} ÷ ${whole} = ${pct}%`], [`${part} 加 ${plainCount} 等於 ${whole}`, `等於 ${pct}%`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "notRed");
      const other = whole - part;
      const rest = 100 - pct;
      return story(
        `${whole} tiles are in a box and ${part} of them are red. What percentage of the tiles are not red?`,
        `一盒有 ${whole} 塊磚，其中 ${part} 塊係紅色。唔係紅色嘅佔幾多個百分數？`,
        `The tiles that are not red number ${other}. ${other} ÷ ${whole} × 100% = ${rest}%.`,
        `唔係紅色嘅有 ${other} 塊。${other} 除以 ${whole} 再乘 100% 等於 ${rest}%。`,
        percentAnswer(rest, [`${whole} − ${part} = ${other}`, `${other} ÷ ${whole} = ${rest}%`], [`${whole} 減 ${part} 等於 ${other}`, `等於 ${rest}%`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "broken");
      const next = whole + part;
      const usable = next - 1;
      return story(
        `${whole} chairs are increased by ${pct}%. After the increase, 1 chair is broken and taken away. How many chairs can still be used?`,
        `${whole} 張椅增加 ${pct}%。增加之後，有 1 張椅壞咗並攞走。仲可以用幾多張椅？`,
        `${whole} × ${100 + pct} ÷ 100 = ${next}, then ${next} − 1 = ${usable} chairs.`,
        `${whole} 乘 ${100 + pct} 除以 100 等於 ${next}，再減 1 等於 ${usable} 張椅。`,
        withSteps(usable, chairs, [`${whole} × ${100 + pct} ÷ 100 = ${next}`, `${next} − 1 = ${usable}`], [`${whole} 乘 ${100 + pct} 除以 100 等於 ${next}`, `${next} 減 1 等於 ${usable}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "shop1");
      const shop2 = pick(u, "shop2", 15, 40);
      return story(
        `Shop 1 has ${whole} lamps and sells ${pct}% of them today. Shop 2 sells ${shop2} lamps and is not part of Shop 1. How many lamps does Shop 1 sell?`,
        `1 號店有 ${whole} 盞燈，今日賣出 ${pct}%。2 號店賣出 ${shop2} 盞，唔計入 1 號店。1 號店賣幾多盞燈？`,
        `${pct}% of ${whole} is ${part} lamps. Shop 2 is not added.`,
        `${whole} 嘅 ${pct}% 係 ${part} 盞。2 號店唔加。`,
        withSteps(part, lamps, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "boys");
      const girls = pick(u, "girls", 15, 35);
      return story(
        `There are ${whole} boys and ${girls} girls. ${pct}% of the boys joined the run. The girls are not the base of the percentage. How many boys joined?`,
        `有 ${whole} 個男生同 ${girls} 個女生。男生入面有 ${pct}% 參加跑步。女生唔係百分數嘅基數。幾多個男生參加？`,
        `${pct}% of ${whole} boys is ${part} boys.`,
        `${whole} 個男生嘅 ${pct}% 係 ${part} 個男生。`,
        withSteps(part, boys, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "flagLeft");
      const left = whole - part;
      return story(
        `There were ${whole} flags. The number is decreased by ${pct}%. A poster writes ${pct} as the number left. How many flags are actually left?`,
        `原本有 ${whole} 面旗，數目減少 ${pct}%。海報將 ${pct} 寫成剩低嘅數目。實際仲剩幾多面旗？`,
        `${whole} − ${part} = ${left} flags. ${pct} is the percentage, not the number left.`,
        `${whole} 減 ${part} 等於 ${left} 面旗。${pct} 係百分數，唔係剩低嘅數目。`,
        withSteps(left, flags, [`${whole} × ${100 - pct} ÷ 100 = ${left}`], [`${whole} 乘 ${100 - pct} 除以 100 等於 ${left}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "roomA");
      const next = whole + part;
      const roomB = pick(u, "roomB", 20, 50);
      return story(
        `Room A has ${whole} seats and is increased by ${pct}%. Room B has ${roomB} seats and stays as it is. Room B is not added to Room A. How many seats does Room A have afterwards?`,
        `A 室有 ${whole} 個座位，增加 ${pct}%。B 室有 ${roomB} 個座位，維持不變。B 室唔加落 A 室。A 室之後有幾多個座位？`,
        `${whole} + ${part} = ${next} seats in Room A.`,
        `A 室係 ${whole} 加 ${part}，等於 ${next} 個座位。`,
        withSteps(next, seats, [`${whole} × ${100 + pct} ÷ 100 = ${next}`], [`${whole} 乘 ${100 + pct} 除以 100 等於 ${next}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "grid");
      const other = pick(u, "grid2", 10, 30);
      return story(
        `The first grid has ${whole} squares and ${part} of them are shaded. A second grid has ${other} squares and is not used. What percentage of the first grid is shaded?`,
        `第一個格網有 ${whole} 格，其中 ${part} 格塗咗色。第二個格網有 ${other} 格，唔用。第一個格網塗咗幾多個百分數？`,
        `${part} ÷ ${whole} × 100% = ${pct}%.`,
        `${part} 除以 ${whole} 再乘 100% 等於 ${pct}%。`,
        percentAnswer(pct, [`${part} ÷ ${whole} = ${pct}%`], [`等於 ${pct}%`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "pages");
      return story(
        `A book has ${whole} pages, and ${pct}% of the pages have been read. The unread pages are not asked for. How many pages have been read?`,
        `一本書有 ${whole} 頁，已經睇咗 ${pct}%。題目冇問未睇嘅頁。睇咗幾多頁？`,
        `${pct}% of ${whole} is ${part} pages.`,
        `${whole} 頁嘅 ${pct}% 係 ${part} 頁。`,
        withSteps(part, pages, [`${whole} × ${pct} ÷ 100 = ${part}`], [`${whole} 乘 ${pct} 除以 100 等於 ${part}`]),
      );
    },
    (u) => {
      const { pct, whole, part } = pair(u, "pots");
      const left = whole - part;
      const pots = pick(u, "pots", 4, 12);
      return story(
        `There were ${whole} plants, and ${pct}% are moved to the hall. The ${pots} pots stay on the table and are not plants. How many plants are left on the table?`,
        `原本有 ${whole} 棵植物，${pct}% 搬去禮堂。${pots} 個盆留喺檯上，盆唔係植物。檯上仲剩幾多棵植物？`,
        `${whole} − ${part} = ${left} plants. The pots are not counted.`,
        `${whole} 減 ${part} 等於 ${left} 棵。盆唔計。`,
        withSteps(left, plants, [`${whole} × ${100 - pct} ÷ 100 = ${left}`], [`${whole} 乘 ${100 - pct} 除以 100 等於 ${left}`]),
      );
    },
    () => story(
      `One pile is 20% of 80 cards. Another pile is 10% of 200 cards. Which pile has more cards? Write that number of cards.`,
      `一堆係 80 張卡嘅 20%。另一堆係 200 張卡嘅 10%。邊一堆卡多啲？寫出嗰個卡數。`,
      `20% of 80 is 16 cards. 10% of 200 is 20 cards. The larger pile has 20 cards.`,
      `80 嘅 20% 係 16 張。200 嘅 10% 係 20 張。較多嗰堆有 20 張卡。`,
      withSteps(20, cards, [`80 × 20 ÷ 100 = 16`, `200 × 10 ÷ 100 = 20`], [`80 乘 20 除以 100 等於 16`, `200 乘 10 除以 100 等於 20`]),
    ),
    (u) => {
      const { pct, whole, part } = pair(u, "register");
      const next = whole + part;
      return story(
        `A class of ${whole} pupils is increased by ${pct}%. The new register already includes everyone. A slip listing 4 names was copied from that new register and must not be added again. How many pupils are on the new register?`,
        `一班 ${whole} 個學生增加 ${pct}%。新名冊已經包括所有人。一張抄自新名冊嘅 4 個名字字條唔可以再加一次。新名冊有幾多個學生？`,
        `${whole} × ${100 + pct} ÷ 100 = ${next} pupils. The slip is already inside that number.`,
        `${whole} 乘 ${100 + pct} 除以 100 等於 ${next} 個學生。字條上嘅名已經喺呢個數入面。`,
        withSteps(next, pupils, [`${whole} × ${100 + pct} ÷ 100 = ${next}`], [`${whole} 乘 ${100 + pct} 除以 100 等於 ${next}`]),
      );
    },
  ];
}
