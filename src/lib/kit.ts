/**
 * Writing kit: every figure written in a page comes from here, never typed by hand. Bound to the language of the page.
 *   K.P                         params-2026.json (cut-offs, formulas, sources)
 *   K.bmi(kg, cm), K.b1(x)      BMI and its one-decimal display
 *   K.classify(b, norm)         category id; K.cls(norm, id) its name; K.clsOf(b, norm) both at once
 *   K.norm(id), K.normShort(id) names of a norm
 *   K.band(norm, cls)           "18.5–24.9" as published; K.healthy(norm, cm) weight range {min,max} in kg
 *   K.overFrom(norm), K.obeseFrom(norm)  BMI where overweight / obesity start
 *   K.weightAt(bmi, cm), K.weightFrom(bmi, cm) lowest weight that prints at that BMI
 *   K.ideal(sex, cm), K.idealOne(formula, sex, cm)  ideal weights in kg; K.formula(id) name
 *   K.child(bmi, sex, years)    WHO BMI-for-age; K.childCls(id)
 *   K.japanTarget(age)          MHLW target BMI range by age
 *   K.tool(kind, args)          runs a calculator of tool-specs.ts and returns its result card
 *   K.cutTable(norms?)          HTML table of every norm's bands (written by helpers)
 *   formats                     K.kg(x), K.lb(xKg), K.wRange(a, b, imperial), K.cm(x), K.ftIn(cm), K.dec(x, d), K.num(x), K.pct(x), K.day(iso)
 */
import P from '../data/params-2026.json';
import { bmi, classify, bandRange, healthyWeights, overweightFrom, obesityFrom, hasOverweightBand, weightAt, weightFrom, weightBelow, japanTarget, standardWeight, compareAll, kgToLb, lbToKg, ftInToCm, cmToIn, NORM_ORDER, type NormId, type Cls } from './engine/bmi';
import { idealAll, idealWeight, FORMULA_IDS, type FormulaId, type Sex } from './engine/ideal';
import { childBmi, lmsAt, bmiAtZ } from './engine/child';
import { NORM_NAME, NORM_SHORT, clsName, genericCls, FORMULA_NAME, CHILD_CLS, ORIGIN_NAME, SEX_NAME } from '../i18n/labels';
import { getTool } from './tool-specs';
import { b1, kg, lb, wt, wRange, cm, ftIn, dec, num, pct, day, bandText } from './fmt';
import type { V } from './tool-types';
import type { Lang } from './format';
import type { ChildCls } from './engine/child';

export function makeKit(lang: Lang) {
  return {
    P, lang, NORM_ORDER, FORMULA_IDS, LAST: P.retrieved_at,
    bmi, b1: (x: number) => b1(x, lang), classify,
    cls: (n: NormId, c: Cls) => clsName(n, c, lang), genericCls: (c: Cls) => genericCls(c, lang),
    clsOf: (b: number, n: NormId) => clsName(n, classify(b, n), lang),
    norm: (n: NormId) => NORM_NAME[n][lang], normShort: (n: NormId) => NORM_SHORT[n][lang],
    origin: (o: keyof typeof ORIGIN_NAME) => ORIGIN_NAME[o][lang], sex: (s: Sex) => SEX_NAME[s][lang],
    band: (n: NormId, c: Cls) => { const r = bandRange(n, c); return bandText(r.from, r.to, lang); },
    healthy: (n: NormId, h: number) => healthyWeights(n, h),
    overFrom: (n: NormId) => overweightFrom(n), obeseFrom: (n: NormId) => obesityFrom(n), hasOver: hasOverweightBand,
    weightAt, weightFrom, weightBelow, standardWeight, compareAll,
    ideal: (s: Sex, h: number, n: NormId = 'who') => idealAll(s, h, n), idealOne: (f: FormulaId, s: Sex, h: number) => idealWeight(f, s, h),
    formula: (f: FormulaId) => FORMULA_NAME[f][lang],
    child: (b: number, s: Sex, years: number) => childBmi(b, s, years), childCls: (c: ChildCls) => CHILD_CLS[c][lang],
    childCut: (s: Sex, years: number, z: number) => bmiAtZ(z, lmsAt(s, Math.floor(years * 12))),
    japanTarget,
    tool: (kind: string, args: V = {}) => { const spec = getTool(kind, args, lang); return spec.run({ ...Object.fromEntries(spec.inputs.map((i) => [i.id, i.def])), ...args }); },
    kgToLb, lbToKg, ftInToCm, cmToIn,
    kg: (x: number) => kg(x, lang), lb: (x: number) => lb(x, lang), wt: (x: number, imp = false) => wt(x, imp, lang),
    wRange: (a: number, b: number, imp = false) => wRange(a, b, imp, lang), cm: (x: number) => cm(x, lang), ftIn,
    dec: (x: number, d = 2) => dec(x, d, lang), num: (x: number, d = 0) => num(x, d, lang), pct: (x: number, d = 0) => pct(x, d, lang), day: (iso: string) => day(iso, lang),
  };
}
export type Kit = ReturnType<typeof makeKit>;
