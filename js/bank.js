import { PRIMARY_UNITS, UNITS } from "./units.js";
import { ROWS } from "./rows.js";
import { ROWS_UPPER } from "./rows-upper.js";
import { makeBank } from "./item-factory.js";
import { SPEC_ITEMS, applyOverlays } from "./spec-bank.js";
import { ELITE_PROBLEMS } from "./elite.js";
import { buildHardItems } from "./hard-items.js";
import { SEC1_PRACTICE } from "./sec1-bank.js";
import { SEC2_PRACTICE } from "./sec2-bank.js";

const built = applyOverlays(makeBank(PRIMARY_UNITS, [...ROWS, ...ROWS_UPPER]));
const hard = buildHardItems(PRIMARY_UNITS);

export const PRACTICE = [
  ...built,
  ...SPEC_ITEMS,
  ...hard,
  ...SEC1_PRACTICE,
  ...SEC2_PRACTICE,
].sort((a, b) => {
  if (a.unitId !== b.unitId) return a.unitId < b.unitId ? -1 : 1;
  return String(a.id).localeCompare(String(b.id));
});

export function itemsForUnit(unitId) {
  const rank = (item) => {
    if (item.id.endsWith("-Q1")) return 1;
    if (item.id.endsWith("-Q2")) return 2;
    if (item.id.includes("-F")) return 3;
    return 4;
  };
  return PRACTICE.filter((item) => item.unitId === unitId).sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id));
}

export { UNITS, ELITE_PROBLEMS };
