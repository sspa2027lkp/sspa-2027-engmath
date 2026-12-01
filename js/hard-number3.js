/**
 * Mixed operations, fractions, decimals, and percentages.
 * Answers are computed beside the question text.
 */

import { gcd } from "./maths.js";
import { catalogueSpec, countSpec } from "./answer-units.js";
import { goods, person, pick, plain, withSteps, word } from "./hard-items.js";
import { fracAnswer, mixedAnswer, percentAnswer, yesno } from "./hard-rest.js";
import { extraFrac } from "./hard-late.js";

function reduce(num, den) {
  const g = gcd(Math.abs(num), Math.abs(den));
  return [num / g, den / g];
}

export function mixedStories(unit) {
  const big = unit.grade >= 4;
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  const lohi = (u, key, lo, hi) => {
    const top = big ? hi : Math.min(hi, Math.max(lo, 9));
    const bottom = Math.min(lo, top);
    return pick(u, key, bottom, top);
  };
  return [
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = lohi(u, "mx1a", 2, 15);
      const b = lohi(u, "mx1b", 2, 8);
      const c = lohi(u, "mx1c", 2, 6);
      const value = a + b * c;
      return {
        q: `${who} already has ${a} ${spec.displayEn} and then gets ${b} packs with ${c} in each pack. Someone adds ${a} + ${b} first. How many ${spec.displayEn} are there when the packs are worked out first?`,
        q_zh: `${whoZh}已經有 ${a} ${spec.displayZh}，再得到 ${b} 包，每包 ${c} ${spec.displayZh}。有人先計 ${a} 加 ${b}。先計包數嘅話，一共幾多${spec.displayZh}？`,
        interview: `Multiplication comes before addition. ${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${value} ${spec.displayEn}.`,
        interview_zh: `先乘後加。${b} 乘 ${c} 等於 ${b * c}，再加上 ${a} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} + ${b} × ${c} = ${value}`], [`${a} 加 ${b} 乘 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = lohi(u, "mx2a", 2, 8);
      const b = lohi(u, "mx2b", 2, 7);
      const c = lohi(u, "mx2c", 2, 5);
      const value = (a + b) * c;
      return {
        q: `${who} fills one carton with ${a} ${spec.displayEn} and ${b} more, then prepares ${c} cartons like that. How many ${spec.displayEn} are prepared?`,
        q_zh: `${whoZh}一個紙箱放入 ${a} ${spec.displayZh}，再加 ${b} ${spec.displayZh}，然後準備 ${c} 個一樣嘅紙箱。一共準備幾多${spec.displayZh}？`,
        interview: `The carton is a bracket. (${a} + ${b}) × ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `一個紙箱就係一個括號。(${a} 加 ${b}) 乘 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`(${a} + ${b}) × ${c} = ${value}`], [`(${a} 加 ${b}) 乘 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const b = lohi(u, "mx3b", 2, 6);
      const c = lohi(u, "mx3c", 2, 6);
      const extra = lohi(u, "mx3e", 4, 20);
      const a = b * c + extra;
      const gate = b + c;
      const value = a - b * c;
      return {
        q: `A shelf held ${a} ${spec.displayEn}. Then ${b} groups of ${c} were taken away. The gate is numbered ${gate} and nothing is taken for the gate. How many ${spec.displayEn} stay on the shelf?`,
        q_zh: `架上原來有 ${a} ${spec.displayZh}。之後拿走 ${b} 組，每組 ${c} ${spec.displayZh}。閘號係 ${gate}，唔係拿走嘅數量。架上仲有幾多${spec.displayZh}？`,
        interview: `The gate number is not used. ${b} × ${c} = ${b * c}, then ${a} − ${b * c} = ${value} ${spec.displayEn}.`,
        interview_zh: `閘號用唔着。${b} 乘 ${c} 等於 ${b * c}，再 ${a} 減去佢等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} − ${b} × ${c} = ${value}`], [`${a} 減 ${b} 乘 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const c = lohi(u, "mx4c", 2, 6);
      const each = lohi(u, "mx4e", 2, 6);
      const sub = lohi(u, "mx4s", 1, c * 2);
      const inside = each * c + sub;
      const value = each;
      return {
        q: `A tin holds ${inside} ${spec.displayEn}. ${sub} are removed first, and the rest are shared equally into ${c} cups. How many ${spec.displayEn} go into one cup?`,
        q_zh: `罐入面有 ${inside} ${spec.displayZh}。先拎走 ${sub} ${spec.displayZh}，其餘平均分入 ${c} 杯。一杯有幾多${spec.displayZh}？`,
        interview: `Remove first, then share. (${inside} − ${sub}) ÷ ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `先減再分。(${inside} 減 ${sub}) 除以 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`(${inside} − ${sub}) ÷ ${c} = ${value}`], [`(${inside} 減 ${sub}) 除以 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const b = lohi(u, "mx5b", 2, 8);
      const qn = lohi(u, "mx5q", 2, 6);
      const loose = lohi(u, "mx5l", 1, 9);
      const tied = b * qn;
      const value = tied + loose;
      return {
        q: `${tied} ${spec.displayEn} are already tied in bundles of ${b}. Another ${loose} loose ${spec.displayEn} are put with them and not tied. How many ${spec.displayEn} are there altogether?`,
        q_zh: `${tied} ${spec.displayZh}已經紮成每扎 ${b} ${spec.displayZh}。另外 ${loose} 個散開嘅放埋一齊，冇紮。一共幾多${spec.displayZh}？`,
        interview: `The bundles already contain ${tied}. The loose ones are added, not used as a new bundle size. ${tied} + ${loose} = ${value} ${spec.displayEn}.`,
        interview_zh: `紮好嘅已經有 ${tied}。散開嘅係加落去，唔係新嘅每扎數量。${tied} 加 ${loose} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${tied} + ${loose} = ${value}`], [`${tied} 加 ${loose} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx6a", 3, 9);
      const b = lohi(u, "mx6b", 3, 9);
      const c = lohi(u, "mx6c", 1, a * b - 1);
      const value = a * b - c;
      return {
        q: `${a} rows of ${b} ${spec.displayEn} are set out, then ${c} are used up. How many ${spec.displayEn} are left?`,
        q_zh: `擺好 ${a} 行，每行 ${b} ${spec.displayZh}，然後用咗 ${c} ${spec.displayZh}。仲剩幾多${spec.displayZh}？`,
        interview: `The rows come first. ${a} × ${b} − ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `先計行。${a} 乘 ${b} 減 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} × ${b} − ${c} = ${value}`], [`${a} 乘 ${b} 減 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const d = lohi(u, "mx7d", 2, 5);
      const a = lohi(u, "mx7a", 2, 6);
      const b = lohi(u, "mx7b", 2, 6);
      const c0 = lohi(u, "mx7c", 1, 8);
      const c = c0 + (d - ((a * b + c0) % d)) % d;
      const inside = a * b + c;
      const value = inside / d;
      return {
        q: `${a} bags of ${b} ${spec.displayEn}, plus ${c} loose ones, are shared equally among ${d} children. How many ${spec.displayEn} does each child get?`,
        q_zh: `${a} 袋，每袋 ${b} ${spec.displayZh}，再加 ${c} 個散嘅，平均分畀 ${d} 個小朋友。每人有幾多${spec.displayZh}？`,
        interview: `Add the loose ones after the bags, then share. (${a} × ${b} + ${c}) ÷ ${d} = ${value} ${spec.displayEn}.`,
        interview_zh: `袋數計完再加散嘅，然後先分。(${a} 乘 ${b} 加 ${c}) 除以 ${d} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`(${a} × ${b} + ${c}) ÷ ${d} = ${value}`], [`(${a} 乘 ${b} 加 ${c}) 除以 ${d} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = lohi(u, "mx8a", 12, 30);
      const b = lohi(u, "mx8b", 2, 9);
      const c = lohi(u, "mx8c", 1, 8);
      const decoy = a * b;
      const value = a - b + c;
      return {
        q: `${who} starts with ${a} ${spec.displayEn}, gives away ${b}, then finds ${c} more. A wrong working multiplies ${a} × ${b} = ${decoy}. How many ${spec.displayEn} does ${who} have at the end?`,
        q_zh: `${whoZh}一開始有 ${a} ${spec.displayZh}，送出 ${b} ${spec.displayZh}，再搵到 ${c} ${spec.displayZh}。錯誤算式將 ${a} 乘 ${b} 得到 ${decoy}。最後有幾多${spec.displayZh}？`,
        interview: `Giving away and finding are addition and subtraction from left to right. ${a} − ${b} + ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `送出同搵到係由左至右加減。${a} 減 ${b} 再加 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} − ${b} + ${c} = ${value}`], [`${a} 減 ${b} 加 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx9a", 6, 14);
      const b = lohi(u, "mx9b", 1, a - 2);
      const c = lohi(u, "mx9c", 2, 5);
      const value = c * (a - b);
      return {
        q: `Each of ${c} friends starts with ${a} ${spec.displayEn} and then each gives away ${b}. How many ${spec.displayEn} do the friends still hold together?`,
        q_zh: `${c} 個朋友每人原來有 ${a} ${spec.displayZh}，每人送出 ${b} ${spec.displayZh}。佢哋仲一共持有幾多${spec.displayZh}？`,
        interview: `Each friend keeps ${a} − ${b}. Together that is ${c} × (${a} − ${b}) = ${value} ${spec.displayEn}.`,
        interview_zh: `每人剩 ${a} 減 ${b}。一共 ${c} 乘 (${a} 減 ${b}) 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${c} × (${a} − ${b}) = ${value}`], [`${c} 乘 (${a} 減 ${b}) 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx10a", 2, 6);
      const b = lohi(u, "mx10b", 2, 7);
      const c = lohi(u, "mx10c", 2, 5);
      const d = lohi(u, "mx10d", 2, 6);
      const value = a * b + c * d;
      return {
        q: `Morning: ${a} boxes of ${b} ${spec.displayEn}. Afternoon: ${c} boxes of ${d}. A closed box from yesterday is not opened. How many ${spec.displayEn} arrive over the two parts of the day?`,
        q_zh: `上晝：${a} 盒，每盒 ${b} ${spec.displayZh}。下晝：${c} 盒，每盒 ${d} ${spec.displayZh}。尋日閂住嘅盒唔打開。兩段時間一共到幾多${spec.displayZh}？`,
        interview: `Yesterday's closed box has no number to add. ${a} × ${b} + ${c} × ${d} = ${value} ${spec.displayEn}.`,
        interview_zh: `尋日閂住嘅盒冇數字可加。${a} 乘 ${b} 加 ${c} 乘 ${d} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} × ${b} + ${c} × ${d} = ${value}`], [`${a} 乘 ${b} 加 ${c} 乘 ${d} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx11a", 4, 8);
      const b = lohi(u, "mx11b", 4, 8);
      const made = a * b;
      const c = 2;
      const d = lohi(u, "mx11d", 2, Math.min(5, Math.floor((made - 1) / c)));
      const removed = c * d;
      const value = made - removed;
      return {
        q: `${a} trays hold ${b} ${spec.displayEn} each. Then ${c} smaller trays of ${d} are removed from that set. How many ${spec.displayEn} remain?`,
        q_zh: `${a} 個盤，每個 ${b} ${spec.displayZh}。之後從呢堆拿走 ${c} 個較細嘅盤，每個 ${d} ${spec.displayZh}。仲剩幾多${spec.displayZh}？`,
        interview: `${a} × ${b} = ${made} and ${c} × ${d} = ${removed}. ${made} − ${removed} = ${value} ${spec.displayEn}.`,
        interview_zh: `${a} 乘 ${b} 等於 ${made}，${c} 乘 ${d} 等於 ${removed}。${made} 減 ${removed} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${made} − ${removed} = ${value}`], [`${made} 減 ${removed} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const a = lohi(u, "mx12a", 2, 8);
      const b = lohi(u, "mx12b", 2, 8);
      const c = lohi(u, "mx12c", 2, 6);
      const d = lohi(u, "mx12d", 2, 5);
      const bracketed = (a + b + c) * d;
      const other = a + b + c * d;
      return {
        q: `${who} makes ${d} identical packs. Each pack contains ${a} red ${spec.displayEn}, ${b} blue ones and ${c} green ones. How many ${spec.displayEn} are in all the packs?`,
        q_zh: `${whoZh}整 ${d} 包一樣嘅。每包有 ${a} 個紅色${spec.displayZh}、${b} 個藍色同 ${c} 個綠色。所有包一共幾多${spec.displayZh}？`,
        interview: `Each pack is added first. (${a} + ${b} + ${c}) × ${d} = ${bracketed} ${spec.displayEn}. Working only the last multiplication would give ${other}, which is not every colour in every pack.`,
        interview_zh: `每包先加好顏色。(${a} 加 ${b} 加 ${c}) 乘 ${d} 等於 ${bracketed} ${spec.displayZh}。如果只乘最後一個數，會得到 ${other}，冇計齊每包嘅顏色。`,
        ...withSteps(bracketed, spec, [`(${a} + ${b} + ${c}) × ${d} = ${bracketed}`], [`(${a} 加 ${b} 加 ${c}) 乘 ${d} 等於 ${bracketed}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const c = lohi(u, "mx13c", 2, 6);
      const qn = lohi(u, "mx13q", 2, 8);
      const a = qn * c + lohi(u, "mx13extra", 3, 15);
      const value = a - qn;
      return {
        q: `There are ${a} ${spec.displayEn}. ${c} of them form one complete group, and there are ${qn} such groups already counted inside the ${a}. The question asks how many are outside those groups. How many ${spec.displayEn} are outside?`,
        q_zh: `一共有 ${a} ${spec.displayZh}。每組 ${c} ${spec.displayZh}，而 ${qn} 組已經計喺 ${a} 入面。組外面仲有幾多${spec.displayZh}？`,
        interview: `Outside the groups is ${a} − ${c} × ${qn} = ${a - c * qn} ${spec.displayEn}.`,
        interview_zh: `組外面係 ${a} 減 ${c} 乘 ${qn}，等於 ${a - c * qn} ${spec.displayZh}。`,
        ...withSteps(a - c * qn, spec, [`${a} − ${c} × ${qn} = ${a - c * qn}`], [`${a} 減 ${c} 乘 ${qn} 等於 ${a - c * qn}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const { who, whoZh } = p(i);
      const groups = lohi(u, "mx14g", 2, 6);
      const each = lohi(u, "mx14e", 3, 8);
      const away = lohi(u, "mx14a", 1, groups * each - 1);
      const value = groups * each - away;
      return {
        q: `${who} buys ${groups} packs of ${each} ${spec.displayEn} and then gives ${away} away. How many ${spec.displayEn} are left?`,
        q_zh: `${whoZh}買 ${groups} 包，每包 ${each} ${spec.displayZh}，再送出 ${away} ${spec.displayZh}。仲剩幾多${spec.displayZh}？`,
        interview: `${groups} × ${each} = ${groups * each}, then subtract ${away}. ${value} ${spec.displayEn} are left.`,
        interview_zh: `${groups} 乘 ${each} 等於 ${groups * each}，再減 ${away}。剩 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${groups} × ${each} − ${away} = ${value}`], [`${groups} 乘 ${each} 減 ${away} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx15a", 4, 12);
      const b = lohi(u, "mx15b", 2, 6);
      const c = lohi(u, "mx15c", 2, 5);
      const spare = lohi(u, "mx15s", 2, 9);
      const value = a + b * c;
      return {
        q: `Use ${a}, ${b} and ${c}: add ${a} to the product of ${b} and ${c}. The spare number ${spare} is crossed out. What is the result, in ${spec.displayEn}?`,
        q_zh: `用 ${a}、${b} 同 ${c}：${a} 加上 ${b} 同 ${c} 嘅積。劃走嘅數 ${spare} 唔用。結果係幾多${spec.displayZh}？`,
        interview: `${spare} is crossed out. ${a} + ${b} × ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `${spare} 劃走咗。${a} 加 ${b} 乘 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} + ${b} × ${c} = ${value}`], [`${a} 加 ${b} 乘 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx16a", 8, 18);
      const b = lohi(u, "mx16b", 2, 6);
      const c = lohi(u, "mx16c", 2, 5);
      const value = (a - b) * c;
      return {
        q: `A strip of ${a} ${spec.displayEn} has ${b} removed, and the remaining strip is copied ${c} times. How many ${spec.displayEn} are in the copies altogether?`,
        q_zh: `一條有 ${a} ${spec.displayZh}，剪走 ${b} ${spec.displayZh}，剩低嗰段複製 ${c} 次。所有複製品一共幾多${spec.displayZh}？`,
        interview: `Subtract before copying. (${a} − ${b}) × ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `先減再複製。(${a} 減 ${b}) 乘 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`(${a} − ${b}) × ${c} = ${value}`], [`(${a} 減 ${b}) 乘 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx17a", 15, 28);
      const b = lohi(u, "mx17b", 2, 8);
      const c = lohi(u, "mx17c", 1, 6);
      const value = a - b - c;
      return {
        q: `Start with ${a} ${spec.displayEn}. First ${b} are cracked, then ${c} more are cracked. How many ${spec.displayEn} are not cracked?`,
        q_zh: `一開始有 ${a} ${spec.displayZh}。先有 ${b} ${spec.displayZh}裂開，再有 ${c} ${spec.displayZh}裂開。冇裂嘅有幾多${spec.displayZh}？`,
        interview: `Both cracked amounts are subtracted. ${a} − ${b} − ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `兩次裂開都要減。${a} 減 ${b} 再減 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${a} − ${b} − ${c} = ${value}`], [`${a} 減 ${b} 減 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx18a", 2, 6);
      const b = lohi(u, "mx18b", 1, 5);
      const c = lohi(u, "mx18c", 4, 9);
      const d = lohi(u, "mx18d", 1, 3);
      const value = (a + b) * (c - d);
      return {
        q: `Each bag holds ${a} ${spec.displayEn} plus ${b} extra. There are ${c} bags, but ${d} bags are empty and were never filled. How many ${spec.displayEn} are in the filled bags?`,
        q_zh: `每個袋有 ${a} ${spec.displayZh}再加 ${b} ${spec.displayZh}。原本計住 ${c} 個袋，但有 ${d} 個袋係空的，從來冇裝。裝滿嘅袋一共幾多${spec.displayZh}？`,
        interview: `Filled bags: ${c} − ${d}. Each holds ${a} + ${b}. (${a} + ${b}) × (${c} − ${d}) = ${value} ${spec.displayEn}.`,
        interview_zh: `裝滿嘅袋有 ${c} 減 ${d} 個。每個裝 ${a} 加 ${b}。(${a} 加 ${b}) 乘 (${c} 減 ${d}) 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`(${a} + ${b}) × (${c} − ${d}) = ${value}`], [`(${a} 加 ${b}) 乘 (${c} 減 ${d}) 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const c = lohi(u, "mx19c", 2, 5);
      const base = lohi(u, "mx19b", 2, 6);
      const add = lohi(u, "mx19a", 1, 4);
      const pool = (base + add) * c;
      const value = base + add;
      return {
        q: `${pool} ${spec.displayEn} are shared equally among ${c} people. Each person is supposed to have started from ${base} and then received the same extra. How many ${spec.displayEn} does one person have?`,
        q_zh: `${pool} ${spec.displayZh}平均分畀 ${c} 人。每人原本由 ${base} 計起，再收到同一份額外。一人有幾多${spec.displayZh}？`,
        interview: `One share is ${pool} ÷ ${c} = ${value} ${spec.displayEn}. That is ${base} + ${add}.`,
        interview_zh: `一份係 ${pool} 除以 ${c} 等於 ${value} ${spec.displayZh}，即係 ${base} 加 ${add}。`,
        ...withSteps(value, spec, [`${pool} ÷ ${c} = ${value}`], [`${pool} 除以 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const b = lohi(u, "mx20b", 2, 6);
      const qn = lohi(u, "mx20q", 2, 6);
      const c = lohi(u, "mx20c", 2, 5);
      const a = b * qn;
      const value = qn * c;
      return {
        q: `${a} ${spec.displayEn} make ${qn} equal bundles. Each bundle is then replaced by ${c} ${spec.displayEn}. How many ${spec.displayEn} are there after the replacement?`,
        q_zh: `${a} ${spec.displayZh}分成 ${qn} 扎一樣多。之後每扎換成 ${c} ${spec.displayZh}。換成之後一共幾多${spec.displayZh}？`,
        interview: `The original bundle size was ${a} ÷ ${qn} = ${b}, but it is replaced. ${qn} × ${c} = ${value} ${spec.displayEn}.`,
        interview_zh: `原本每扎係 ${a} 除以 ${qn} 等於 ${b}，但已經換成新數量。${qn} 乘 ${c} 等於 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`${qn} × ${c} = ${value}`], [`${qn} 乘 ${c} 等於 ${value}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const b = lohi(u, "mx21b", 2, 8);
      const missing = lohi(u, "mx21m", 2, 7);
      const a = lohi(u, "mx21a", 3, 12);
      const target = a + missing * b;
      return {
        q: `${a} ${spec.displayEn} are on the table. Some equal packs of ${b} are added and the total becomes ${target}. How many packs were added?`,
        q_zh: `檯上有 ${a} ${spec.displayZh}。加咗幾包一樣多、每包 ${b} ${spec.displayZh}之後，總數變成 ${target}。加咗幾多包？`,
        interview: `The added amount is ${target} − ${a} = ${target - a}. The number of packs is ${target - a} ÷ ${b} = ${missing} packs.`,
        interview_zh: `加咗 ${target} 減 ${a} 等於 ${target - a}。包數係 ${target - a} 除以 ${b}，等於 ${missing} 包。`,
        ...withSteps(missing, countSpec("packs", "包", { also: ["pack"] }), [`(${target} − ${a}) ÷ ${b} = ${missing}`], [`(${target} 減 ${a}) 除以 ${b} 等於 ${missing}`]),
      };
    },
    (u, i) => {
      const spec = g(i);
      const a = lohi(u, "mx22a", 2, 8);
      const b = lohi(u, "mx22b", 2, 6);
      const c = lohi(u, "mx22c", 2, 7);
      const left = a + b * c;
      const right = (a + b) * c;
      const value = Math.max(left, right);
      return {
        q: `Plan A is ${a} ${spec.displayEn} plus ${b} groups of ${c}. Plan B puts ${a} and ${b} together first and then makes ${c} copies of that group. How many ${spec.displayEn} does the larger plan have?`,
        q_zh: `方案 A 係 ${a} ${spec.displayZh}再加 ${b} 組，每組 ${c} ${spec.displayZh}。方案 B 先將 ${a} 同 ${b} 加埋，再複製 ${c} 次。較多嘅方案有幾多${spec.displayZh}？`,
        interview: `Plan A is ${a} + ${b} × ${c} = ${left}. Plan B is (${a} + ${b}) × ${c} = ${right}. The larger is ${value} ${spec.displayEn}.`,
        interview_zh: `方案 A 係 ${a} 加 ${b} 乘 ${c} 等於 ${left}。方案 B 係 (${a} 加 ${b}) 乘 ${c} 等於 ${right}。較多係 ${value} ${spec.displayZh}。`,
        ...withSteps(value, spec, [`A = ${left}`, `B = ${right}`], [`A 等於 ${left}`, `B 等於 ${right}`]),
      };
    },
  ];
}

function showFrac(num, den) {
  return `${num}/${den}`;
}

export function fracStories(unit) {
  const id = unit.id;
  const g = (i) => goods(unit, i);
  const p = (i) => person(unit, i);
  const cm = catalogueSpec("cm");
  if (id === "P3-05") {
    return [
      (u, i) => {
        const den = pick(u, "fden", 6, 12);
        const a = pick(u, "fa", 1, Math.floor(den / 3));
        const b = pick(u, "fb", 1, den - a - 1);
        return {
          q: `Mei colours ${showFrac(a, den)} of a strip and then colours ${showFrac(b, den)} more. A crumb of ${showFrac(1, den)} on the table is not on the strip. What fraction of the strip is coloured?`,
          q_zh: `美美先塗一條紙嘅 ${den} 分之 ${a}，再塗 ${den} 分之 ${b}。檯上有 ${den} 分之 1 嘅碎屑，唔喺紙條上。紙條塗咗幾多？`,
          interview: `The denominators match, so only the numerators are added. ${a} + ${b} = ${a + b}, and the fraction is ${showFrac(a + b, den)}. The crumb is not added.`,
          interview_zh: `分母相同，只加分子。${a} 加 ${b} 等於 ${a + b}，分數係 ${den} 分之 ${a + b}。碎屑唔加。`,
          ...fracAnswer(a + b, den, [`${a}/${den} + ${b}/${den} = ${a + b}/${den}`], [`${den} 分之 ${a} 加 ${den} 分之 ${b} 等於 ${den} 分之 ${a + b}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "sden", 6, 12);
        const a = pick(u, "sa", Math.ceil(den / 2), den - 1);
        const b = pick(u, "sb", 1, a - 1);
        return {
          q: `A cake is ${showFrac(a, den)} left. Pak eats ${showFrac(b, den)} of the whole cake. What fraction of the whole cake remains?`,
          q_zh: `一個蛋糕仲剩 ${den} 分之 ${a}。柏柏食咗整個蛋糕嘅 ${den} 分之 ${b}。成個蛋糕仲剩幾多？`,
          interview: `Same denominator: ${a} − ${b} = ${a - b}. The fraction left is ${showFrac(a - b, den)}.`,
          interview_zh: `同分母：${a} 減 ${b} 等於 ${a - b}。剩 ${den} 分之 ${a - b}。`,
          ...fracAnswer(a - b, den, [`${a}/${den} − ${b}/${den} = ${a - b}/${den}`], [`${den} 分之 ${a} 減 ${den} 分之 ${b} 等於 ${den} 分之 ${a - b}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "cden", 5, 10);
        const a = pick(u, "ca", 1, den - 2);
        const b = pick(u, "cb", a + 1, den - 1);
        return {
          q: `Which is greater, ${showFrac(a, den)} or ${showFrac(b, den)}? Write the greater fraction.`,
          q_zh: `${den} 分之 ${a} 同 ${den} 分之 ${b} 邊個大？寫出較大嘅分數。`,
          interview: `The denominators are equal, so the larger numerator is greater. ${showFrac(b, den)} is greater.`,
          interview_zh: `分母一樣，分子大就係大。${den} 分之 ${b} 比較大。`,
          ...fracAnswer(b, den, [`${b} > ${a}`], [`${b} 大過 ${a}`]),
        };
      },
      (u, i) => {
        const num = pick(u, "nden", 1, 3);
        const d1 = pick(u, "nd1", num + 2, 8);
        const d2 = pick(u, "nd2", d1 + 1, 12);
        return {
          q: `Which is greater, ${showFrac(num, d1)} or ${showFrac(num, d2)}? The numerators are the same. Write the greater fraction.`,
          q_zh: `${d1} 分之 ${num} 同 ${d2} 分之 ${num} 邊個大？分子相同。寫出較大嘅分數。`,
          interview: `The same numerator with a smaller denominator is the greater fraction. ${showFrac(num, d1)} is greater.`,
          interview_zh: `分子相同，分母細啲嘅分數比較大。${d1} 分之 ${num} 比較大。`,
          ...fracAnswer(num, d1, [`${num}/${d1} > ${num}/${d2}`], [`${d1} 分之 ${num} 大過 ${d2} 分之 ${num}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "pden", 6, 10);
        const a = pick(u, "pa", 1, den - 3);
        const b = pick(u, "pb", 1, den - a - 2);
        const c = 1;
        const sum = a + b + c;
        return {
          q: `Three pieces are ${showFrac(a, den)}, ${showFrac(b, den)} and ${showFrac(c, den)} of the same bar. What fraction are the three pieces together?`,
          q_zh: `同一條棒嘅三件分別係 ${den} 分之 ${a}、${den} 分之 ${b} 同 ${den} 分之 ${c}。三件合共係幾多？`,
          interview: `${a} + ${b} + ${c} = ${sum}, so the fraction is ${showFrac(sum, den)}, which is not more than 1.`,
          interview_zh: `${a} 加 ${b} 加 ${c} 等於 ${sum}，分數係 ${den} 分之 ${sum}，唔大於 1。`,
          ...fracAnswer(sum, den, [`${a}+${b}+${c}/${den}`], [`分子 ${a}、${b}、${c} 相加`]),
        };
      },
      (u, i) => {
        const den = pick(u, "wden", 5, 12);
        const eaten = pick(u, "weat", 1, den - 1);
        return {
          q: `A cake is cut into ${den} equal slices and ${eaten} slices are eaten. What fraction of the cake is left?`,
          q_zh: `一個蛋糕切成 ${den} 份一樣大，食咗 ${eaten} 份。仲剩個蛋糕嘅幾多？`,
          interview: `Left is ${den} − ${eaten} = ${den - eaten} slices. The fraction is ${showFrac(den - eaten, den)}.`,
          interview_zh: `剩 ${den} 減 ${eaten} 等於 ${den - eaten} 份。分數係 ${den} 分之 ${den - eaten}。`,
          ...fracAnswer(den - eaten, den, [`${den - eaten}/${den}`], [`${den} 分之 ${den - eaten}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "shortd", 6, 12);
        const have = pick(u, "shorth", 1, den - 1);
        return {
          q: `A whole is 1. So far ${showFrac(have, den)} is shaded. What fraction is still not shaded?`,
          q_zh: `整個係 1。而家塗咗 ${den} 分之 ${have}。未塗嘅係幾多？`,
          interview: `The unshaded part is 1 − ${showFrac(have, den)} = ${showFrac(den - have, den)}.`,
          interview_zh: `未塗嘅係 1 減 ${den} 分之 ${have}，等於 ${den} 分之 ${den - have}。`,
          ...fracAnswer(den - have, den, [`1 − ${have}/${den} = ${den - have}/${den}`], [`1 減 ${den} 分之 ${have}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "eqd", 4, 8) * 2;
        const num = den / 2;
        return {
          q: `Does ${showFrac(num, den)} show the same amount as ${showFrac(1, 2)}? Answer yes or no. Do not add the fractions.`,
          q_zh: `${den} 分之 ${num} 同 2 分之 1 係唔係一樣多？答係或者唔係。唔好將兩個分數相加。`,
          interview: `${num} out of ${den} is one half, so yes.`,
          interview_zh: `${den} 分之 ${num} 即係一半，所以係。`,
          ...yesno(true, [`${num}/${den} = 1/2`], [`${den} 分之 ${num} 等於 2 分之 1`]),
        };
      },
      (u, i) => {
        const den = pick(u, "nod", 5, 9);
        const a = pick(u, "noa", 1, den - 1);
        const b = a === den - 1 ? a - 1 : a + 1;
        return {
          q: `Is ${showFrac(a, den)} equal to ${showFrac(b, den)}? Answer yes or no.`,
          q_zh: `${den} 分之 ${a} 等唔等於 ${den} 分之 ${b}？答係或者唔係。`,
          interview: `The denominators match and the numerators do not, so no.`,
          interview_zh: `分母一樣但分子唔同，所以唔係。`,
          ...yesno(false, [`${a} ≠ ${b}`], [`${a} 唔等於 ${b}`]),
        };
      },
      (u, i) => {
        const { who, whoZh } = p(i);
        const den = pick(u, "decd", 8, 12);
        const used = pick(u, "decu", 1, 3);
        const decoy = pick(u, "deco", 1, 3);
        const mine = pick(u, "decm", 1, den - used - 1);
        return {
          q: `${who} uses ${showFrac(mine, den)} and a partner uses ${showFrac(used, den)}. ${who}'s old note of ${showFrac(decoy, den)} is crossed out. What fraction do the two of them use together?`,
          q_zh: `${whoZh}用 ${den} 分之 ${mine}，拍檔用 ${den} 分之 ${used}。${whoZh}舊筆記 ${den} 分之 ${decoy} 劃走咗。兩個人一共用幾多？`,
          interview: `The crossed-out note is not added. ${mine} + ${used} = ${mine + used}, so the fraction is ${showFrac(mine + used, den)}.`,
          interview_zh: `劃走嘅筆記唔加。${mine} 加 ${used} 等於 ${mine + used}，分數係 ${den} 分之 ${mine + used}。`,
          ...fracAnswer(mine + used, den, [`${mine}+${used}/${den}`], [`${den} 分之 ${mine + used}`]),
        };
      },
      (u, i) => {
        const parts = pick(u, "parts", 6, 12);
        return {
          q: `A shape is divided into ${parts} equal parts and all of them are shaded. What fraction is shaded? Write it with denominator ${parts}.`,
          q_zh: `一個形分成 ${parts} 等份，全部塗色。塗咗幾多？分母寫 ${parts}。`,
          interview: `The whole shaded shape is ${showFrac(parts, parts)}.`,
          interview_zh: `全部塗色就係 ${parts} 分之 ${parts}。`,
          ...fracAnswer(parts, parts, [`${parts}/${parts}`], [`${parts} 分之 ${parts}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "one", 4, 12);
        return {
          q: `Only 1 of the ${den} equal sections is shaded. What fraction is shaded?`,
          q_zh: `${den} 等份入面只塗 1 份。塗咗幾多？`,
          interview: `One section is ${showFrac(1, den)}.`,
          interview_zh: `一份就係 ${den} 分之 1。`,
          ...fracAnswer(1, den, [`1/${den}`], [`${den} 分之 1`]),
        };
      },
      (u, i) => {
        const den = pick(u, "addd", 7, 12);
        const a = 2;
        const b = 3;
        if (a + b > den) return null;
        return {
          q: `Add ${showFrac(a, den)} and ${showFrac(b, den)}. Do not add the denominators.`,
          q_zh: `將 ${den} 分之 ${a} 同 ${den} 分之 ${b} 相加。唔好加分母。`,
          interview: `The denominator stays ${den}. The numerator is ${a} + ${b} = ${a + b}.`,
          interview_zh: `分母保持 ${den}。分子係 ${a} 加 ${b} 等於 ${a + b}。`,
          ...fracAnswer(a + b, den, [`${a + b}/${den}`], [`${den} 分之 ${a + b}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "sub2", 8, 12);
        const a = pick(u, "sub2a", 4, den - 1);
        const b = pick(u, "sub2b", 1, Math.min(3, a - 1));
        return {
          q: `Subtract ${showFrac(b, den)} from ${showFrac(a, den)}. A different strip marked in fifths is not used.`,
          q_zh: `用 ${den} 分之 ${a} 減 ${den} 分之 ${b}。另一條分成 5 份嘅紙唔用。`,
          interview: `${a} − ${b} = ${a - b}. The fifths strip is a different denominator, so it stays out.`,
          interview_zh: `${a} 減 ${b} 等於 ${a - b}。分成 5 份嘅紙分母唔同，所以唔用。`,
          ...fracAnswer(a - b, den, [`${a - b}/${den}`], [`${den} 分之 ${a - b}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "mid", 7, 11);
        const a = 1;
        const b = Math.floor(den / 2);
        const c = den - 2;
        const ordered = [a, b, c].sort((x, y) => x - y);
        return {
          q: `Order ${showFrac(a, den)}, ${showFrac(b, den)} and ${showFrac(c, den)} from smallest to largest. What fraction is in the middle?`,
          q_zh: `將 ${den} 分之 ${a}、${den} 分之 ${b}、${den} 分之 ${c} 由細到大排。中間嗰個分數係幾多？`,
          interview: `Same denominator, so the middle numerator is ${ordered[1]}. The middle fraction is ${showFrac(ordered[1], den)}.`,
          interview_zh: `分母相同，中間嘅分子係 ${ordered[1]}。中間分數係 ${den} 分之 ${ordered[1]}。`,
          ...fracAnswer(ordered[1], den, [ordered.join(", ")], [ordered.join("、")]),
        };
      },
      (u, i) => {
        const den = pick(u, "leftn", 6, 10);
        const taken = pick(u, "taken", 2, den - 2);
        const extra = 1;
        return {
          q: `${showFrac(taken, den)} of a rope is cut off, and then another ${showFrac(extra, den)} is cut off. What fraction of the rope has been cut off?`,
          q_zh: `一條繩剪走 ${den} 分之 ${taken}，再剪走 ${den} 分之 ${extra}。一共剪走條繩嘅幾多？`,
          interview: `${taken} + ${extra} = ${taken + extra}. The cut-off fraction is ${showFrac(taken + extra, den)}.`,
          interview_zh: `${taken} 加 ${extra} 等於 ${taken + extra}。剪走嘅分數係 ${den} 分之 ${taken + extra}。`,
          ...fracAnswer(taken + extra, den, [`${taken + extra}/${den}`], [`${den} 分之 ${taken + extra}`]),
        };
      },
    ].concat(extraFrac(unit));
  }
  if (id === "P4-06") {
    return [
      (u, i) => {
        const den = pick(u, "impd", 3, 8);
        const num = den + pick(u, "impn", 1, den - 1);
        const w = Math.floor(num / den);
        const r = num % den;
        return {
          q: `Write ${showFrac(num, den)} as a mixed number.`,
          q_zh: `將 ${den} 分之 ${num} 寫成帶分數。`,
          interview: `${num} ÷ ${den} = ${w} whole and ${r} remainder. The mixed number is ${w} ${r}/${den}.`,
          interview_zh: `${num} 除以 ${den} 等於 ${w} 又餘 ${r}。帶分數係 ${w} 又 ${den} 分之 ${r}。`,
          ...mixedAnswer(num, den, [`${num}/${den} = ${w} ${r}/${den}`], [`${den} 分之 ${num} 等於 ${w} 又 ${den} 分之 ${r}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "redd", 4, 9);
        const k = pick(u, "redk", 2, 4);
        const num = k * pick(u, "redn", 1, den - 1);
        const [n, d] = reduce(num, den * k);
        return {
          q: `Write ${showFrac(num, den * k)} in lowest terms.`,
          q_zh: `將 ${den * k} 分之 ${num} 約成最簡分數。`,
          interview: `Divide the numerator and the denominator by ${gcd(num, den * k)}. The lowest terms are ${n}/${d}.`,
          interview_zh: `分子同分母同時除以 ${gcd(num, den * k)}。最簡係 ${d} 分之 ${n}。`,
          ...fracAnswer(n, d, [`${num}/${den * k} = ${n}/${d}`], [`${den * k} 分之 ${num} 等於 ${d} 分之 ${n}`], true),
        };
      },
      (u, i) => {
        const den = pick(u, "mixd", 4, 8);
        const a = pick(u, "mixa", 1, den);
        const b = pick(u, "mixb", den - a + 1, den);
        const sum = a + b;
        return {
          q: `Add ${showFrac(a, den)} and ${showFrac(b, den)}. Give the result as a mixed number or a whole number.`,
          q_zh: `將 ${den} 分之 ${a} 同 ${den} 分之 ${b} 相加。用帶分數或者整數作答。`,
          interview: `The sum of the numerators is ${sum}. ${showFrac(sum, den)} as a mixed number is the answer.`,
          interview_zh: `分子和係 ${sum}。${den} 分之 ${sum} 寫成帶分數就係答案。`,
          ...mixedAnswer(sum, den, [`${a}/${den} + ${b}/${den} = ${sum}/${den}`], [`${den} 分之 ${a} 加 ${den} 分之 ${b} 等於 ${den} 分之 ${sum}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "msd", 4, 8);
        const r = pick(u, "msr", 1, den - 1);
        const sub = pick(u, "mss", r + 1, den);
        const whole = 2;
        const improper = whole * den + r;
        const left = improper - sub;
        return {
          q: `Subtract ${showFrac(sub, den)} from ${whole} ${r}/${den}.`,
          q_zh: `用 ${whole} 又 ${den} 分之 ${r} 減 ${den} 分之 ${sub}。`,
          interview: `${whole} ${r}/${den} = ${showFrac(improper, den)}. Then ${improper} − ${sub} = ${left}. The result is ${showFrac(left, den)}.`,
          interview_zh: `${whole} 又 ${den} 分之 ${r} 等於 ${den} 分之 ${improper}。再減 ${sub} 等於 ${left}。結果係 ${den} 分之 ${left}。`,
          ...mixedAnswer(left, den, [`${improper}/${den} − ${sub}/${den} = ${left}/${den}`], [`${den} 分之 ${improper} 減 ${den} 分之 ${sub} 等於 ${den} 分之 ${left}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "expd", 3, 6);
        const num = pick(u, "expn", 1, den - 1);
        const k = pick(u, "expk", 2, 4);
        return {
          q: `Expand ${showFrac(num, den)} so that the denominator is ${den * k}.`,
          q_zh: `將 ${den} 分之 ${num} 擴分，分母變成 ${den * k}。`,
          interview: `Multiply the numerator and the denominator by ${k}. ${showFrac(num * k, den * k)} is the same amount.`,
          interview_zh: `分子同分母同時乘 ${k}。${den * k} 分之 ${num * k} 係同一個數量。`,
          ...fracAnswer(num * k, den * k, [`${num}/${den} = ${num * k}/${den * k}`], [`${den} 分之 ${num} 等於 ${den * k} 分之 ${num * k}`]),
        };
      },
      (u, i) => {
        const den = pick(u, "wholed", 3, 8);
        const num = den * pick(u, "wholek", 2, 4);
        return {
          q: `How many wholes are there in ${showFrac(num, den)}? The remainder is 0.`,
          q_zh: `${den} 分之 ${num} 入面有幾多個整數？餘數係 0。`,
          interview: `${num} ÷ ${den} = ${num / den} exactly.`,
          interview_zh: `${num} 除以 ${den} 等於 ${num / den}，剛好整除。`,
          ...plain(num / den, [`${num} ÷ ${den} = ${num / den}`], [`${num} 除以 ${den} 等於 ${num / den}`]),
        };
      },
    ].concat(extraFrac(unit));
  }
  return extraFrac(unit);
}
