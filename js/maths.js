/**
 * Pure primary-math helpers. Item answers are computed here, then checked
 * again in tools/verify.mjs against locked values and independent formulae.
 * No negative results are produced for this curriculum.
 */

export function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function lcm(a, b) {
  if (!a || !b) return 0;
  return (a / gcd(a, b)) * b;
}

export function reduce(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return [num / g, den / g];
}

export function fracAdd(parts) {
  const den = parts.reduce((d, f) => lcm(d, f[1]), 1);
  const num = parts.reduce((s, f) => s + f[0] * (den / f[1]), 0);
  return reduce(num, den);
}

export function fracSub(a, b) {
  return fracAdd([a, [-b[0], b[1]]]);
}

export function fracMul(a, b) {
  return reduce(a[0] * b[0], a[1] * b[1]);
}

export function fracDiv(a, b) {
  if (b[0] === 0) throw new Error("division by zero");
  return reduce(a[0] * b[1], a[1] * b[0]);
}

export function formatFrac(fr, mixed = true) {
  let [n, d] = reduce(fr[0], fr[1]);
  if (d === 1) return String(n);
  if (mixed && Math.abs(n) > d) {
    const w = Math.trunc(n / d);
    const r = Math.abs(n % d);
    if (r === 0) return String(w);
    return `${w} ${r}/${d}`;
  }
  return `${n}/${d}`;
}

export function zhNum(n) {
  if (!Number.isInteger(n) || n < 0 || n > 9999) return String(n);
  if (n === 0) return "零";
  const d = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  const digits = String(n).padStart(4, "0").split("").map(Number);
  let out = "";
  let pendingZero = false;
  for (let i = 0; i < 4; i++) {
    const digit = digits[i];
    const place = 3 - i;
    if (digit === 0) {
      if (out) pendingZero = true;
      continue;
    }
    if (pendingZero) {
      out += "零";
      pendingZero = false;
    }
    const omitYi = digit === 1 && place === 1 && out === "";
    if (!omitYi) out += d[digit];
    out += ["", "十", "百", "千"][place];
  }
  return out;
}

export function parseZhInt(str) {
  if (str == null) return null;
  const s = String(str).trim();
  if (!s) return null;
  if (/^\d+$/.test(s)) return Number(s);
  const digit = { 零: 0, 〇: 0, 一: 1, 二: 2, 兩: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const unit = { 十: 10, 百: 100, 千: 1000 };
  let total = 0;
  let current = 0;
  let saw = false;
  for (const ch of s) {
    if (ch in digit) {
      current = digit[ch];
      saw = true;
    } else if (ch in unit) {
      const u = unit[ch];
      if (current === 0) current = 1;
      total += current * u;
      current = 0;
      saw = true;
    } else {
      return null;
    }
  }
  if (!saw) return null;
  return total + current;
}

export function needsBorrow(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
    throw new Error("needsBorrow expects non-negative integers");
  }
  if (b > a) return true;
  const len = Math.max(String(a).length, String(b).length);
  const A = String(a).padStart(len, "0");
  const B = String(b).padStart(len, "0");
  for (let i = len - 1; i >= 0; i--) {
    if (Number(A[i]) < Number(B[i])) return true;
  }
  return false;
}

export function needsCarry(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (x || y) {
    if ((x % 10) + (y % 10) >= 10) return true;
    x = Math.floor(x / 10);
    y = Math.floor(y / 10);
  }
  return false;
}

export function roundOff(n, place) {
  return Math.round(n / place) * place;
}

export function smallestRoundingTo(target, place) {
  const smallest = target - place / 2;
  if (roundOff(smallest, place) !== target) {
    throw new Error(`smallestRoundingTo failed for ${target} / ${place}`);
  }
  if (roundOff(smallest - 1, place) === target) {
    throw new Error(`smallestRoundingTo not minimal for ${target} / ${place}`);
  }
  return smallest;
}

export function divFloor(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || b <= 0) throw new Error("divFloor");
  return { full: Math.floor(a / b), left: a % b };
}

export function divCeil(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || b <= 0) throw new Error("divCeil");
  return Math.floor((a + b - 1) / b);
}

export function average(nums) {
  const sum = nums.reduce((s, n) => s + n, 0);
  return sum / nums.length;
}

export function circumference(r, piNum = 22, piDen = 7) {
  const raw = 2 * piNum * r;
  if (raw % piDen !== 0) throw new Error(`circumference not exact for r=${r}`);
  return raw / piDen;
}

export function circleArea(r, piNum = 22, piDen = 7) {
  const raw = piNum * r * r;
  if (raw % piDen !== 0) throw new Error(`area not exact for r=${r}`);
  return raw / piDen;
}

/** Integer hundredths arithmetic, returned as a number. */
export function decAdd(a, b) {
  return Math.round(a * 1000 + b * 1000) / 1000;
}

export function decSub(a, b) {
  return Math.round(a * 1000 - b * 1000) / 1000;
}

export function decMul(a, b) {
  return Math.round(a * b * 1000) / 1000;
}

export function decDiv(a, b) {
  if (b === 0) throw new Error("div0");
  return Math.round((a / b) * 1000) / 1000;
}

export function increasedBy(base, pct) {
  return Math.round(base * (100 + pct)) / 100;
}

export function decreasedBy(base, pct) {
  return Math.round(base * (100 - pct)) / 100;
}

export function percentOf(part, whole) {
  return (part / whole) * 100;
}

export function findPercent(pct, whole) {
  return Math.round(whole * pct) / 100;
}

export function originalFromPercent(pct, part) {
  if ((part * 100) % pct !== 0) throw new Error("original amount not a whole number");
  return (part * 100) / pct;
}

export function kmhToMsFraction(kmh) {
  return reduce(kmh * 5, 18);
}

export function minutesBetween(h1, m1, h2, m2) {
  return h2 * 60 + m2 - (h1 * 60 + m1);
}

export function packCubes(l, w, h, side) {
  const along = [l, w, h].map((edge) => ({
    n: Math.floor(edge / side),
    left: edge % side,
  }));
  const count = along[0].n * along[1].n * along[2].n;
  const boxVol = l * w * h;
  const cubeVol = side * side * side;
  return { along, count, boxVol, cubeVol, packed: count * cubeVol, wasted: boxVol - count * cubeVol };
}

export function lShapePerimeter(w, h, cutW, cutH) {
  const sides = [w, h, w - cutW, cutH, cutW, h - cutH];
  const sum = sides.reduce((s, n) => s + n, 0);
  return { sides, sum, rectangle: 2 * (w + h) };
}

export function lShapeArea(w, h, cutW, cutH) {
  return w * h - cutW * cutH;
}

export function travelFromPoints(points) {
  const mins = points.map(([t]) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  });
  const dist = points.map((p) => p[1]);
  const legs = [];
  for (let i = 1; i < points.length; i++) {
    legs.push({
      from: points[i - 1][0],
      to: points[i][0],
      minutes: mins[i] - mins[i - 1],
      km: dist[i] - dist[i - 1],
    });
  }
  return { mins, dist, legs };
}

export function formatNum(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return String(n);
  if (Object.is(n, -0)) return "0";
  const r = Math.round(n * 1000) / 1000;
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

export function moneyFromCents(cents) {
  const sign = cents < 0 ? "-" : "";
  const v = Math.abs(cents);
  const dollars = Math.floor(v / 100);
  const rem = v % 100;
  if (rem === 0) return `${sign}${dollars}`;
  return `${sign}${dollars}.${String(rem).padStart(2, "0")}`;
}

export function hcf(a, b) {
  return gcd(a, b);
}

export function factorsOf(n) {
  const out = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
  return out;
}

export function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

export function solveLinear(p, q, r) {
  // p*x + q = r, non-negative integer x
  if (p === 0 || (r - q) % p !== 0) throw new Error("not an integer solution");
  const x = (r - q) / p;
  if (x < 0) throw new Error("negative solution");
  return x;
}

export function triangleArea(base, height) {
  const area = (base * height) / 2;
  if (!Number.isInteger(area)) throw new Error("triangle area not a whole number of square units");
  return area;
}

export function trapArea(a, b, h) {
  const area = ((a + b) * h) / 2;
  if (!Number.isInteger(area)) throw new Error("trapezium area not a whole number");
  return area;
}

/** + − × ÷ and brackets only. The result must be a non-negative finite number. */
export function evalMath(src) {
  const s = String(src).replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  if (!/^[\d.+\-*/()]+$/.test(s)) throw new Error(`unsafe expression: ${src}`);
  const tokens = s.match(/\d+(?:\.\d+)?|[()+*/-]/g);
  if (!tokens || tokens.join("") !== s) throw new Error(`cannot tokenise ${src}`);
  const prec = { "+": 1, "-": 1, "*": 2, "/": 2 };
  const output = [];
  const ops = [];
  tokens.forEach((tok) => {
    if (/^\d/.test(tok)) output.push(Number(tok));
    else if (tok === "(") ops.push(tok);
    else if (tok === ")") {
      while (ops.length && ops[ops.length - 1] !== "(") output.push(ops.pop());
      if (ops.pop() !== "(") throw new Error("bracket");
    } else {
      while (ops.length && prec[ops[ops.length - 1]] >= prec[tok]) output.push(ops.pop());
      ops.push(tok);
    }
  });
  while (ops.length) {
    const op = ops.pop();
    if (op === "(") throw new Error("bracket");
    output.push(op);
  }
  const stack = [];
  output.forEach((tok) => {
    if (typeof tok === "number") stack.push(tok);
    else {
      const b = stack.pop();
      const a = stack.pop();
      if (a == null || b == null) throw new Error("stack");
      if (tok === "+") stack.push(a + b);
      else if (tok === "-") stack.push(a - b);
      else if (tok === "*") stack.push(a * b);
      else if (tok === "/") stack.push(a / b);
    }
  });
  if (stack.length !== 1 || !Number.isFinite(stack[0]) || stack[0] < 0) {
    throw new Error(`bad result for ${src}`);
  }
  return Math.round(stack[0] * 1000) / 1000;
}
