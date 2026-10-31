/**
 * BMI-for-age of children and teenagers, 5 to 19 years, on the WHO Growth Reference 2007 (LMS method).
 * z = ((BMI / M)^L - 1) / (L * S); beyond +3 or -3 the WHO restricted application is used (distance between the
 * 2 and 3 SD curves), as in the WHO computation note. Months are linearly interpolated between table rows.
 */
import P from '../../data/params-2026.json';
import W from '../../data/who-bmi-for-age-2007.json';

export type Sex = 'm' | 'f';
type Row = number[]; // month, L, M, S, SD2neg, SD1, SD2
const TABLE: Record<Sex, Row[]> = { m: W.boys as Row[], f: W.girls as Row[] };
export const CHILD = P.child;

/** L, M, S at an age in months (61 to 228), interpolated. */
export function lmsAt(sex: Sex, months: number): { L: number; M: number; S: number } {
  const t = TABLE[sex];
  const m = Math.min(Math.max(months, t[0][0]), t[t.length - 1][0]);
  const i = Math.min(Math.floor(m) - t[0][0], t.length - 1);
  const a = t[i], b = t[Math.min(i + 1, t.length - 1)];
  const k = m - a[0];
  const lerp = (j: number) => a[j] + (b[j] - a[j]) * k;
  return { L: lerp(1), M: lerp(2), S: lerp(3) };
}

/** BMI value at a z-score (inverse LMS). */
export const bmiAtZ = (z: number, l: { L: number; M: number; S: number }) => l.M * Math.pow(1 + l.L * l.S * z, 1 / l.L);

export function zScore(bmi: number, sex: Sex, months: number): number {
  const l = lmsAt(sex, months);
  const z = (Math.pow(bmi / l.M, l.L) - 1) / (l.L * l.S);
  if (z > 3) { const sd3 = bmiAtZ(3, l), sd23 = sd3 - bmiAtZ(2, l); return 3 + (bmi - sd3) / sd23; }
  if (z < -3) { const sd3 = bmiAtZ(-3, l), sd23 = bmiAtZ(-2, l) - sd3; return -3 + (bmi - sd3) / sd23; }
  return z;
}

/** Standard normal cumulative distribution (Abramowitz-Stegun 26.2.17), for the percentile shown. */
export function normCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - p : p;
}

export type ChildCls = 'severeThin' | 'thin' | 'normal' | 'over' | 'obese';
/** WHO categories for 5-19 years: thinness below -2 SD (severe below -3), overweight above +1 SD, obesity above +2 SD. */
export function childClass(z: number): ChildCls {
  if (z < CHILD.thinnessSevere) return 'severeThin';
  if (z < CHILD.thinness) return 'thin';
  if (z > CHILD.obesity) return 'obese';
  if (z > CHILD.overweight) return 'over';
  return 'normal';
}

/** Age in years (decimals allowed) to months for the table: completed months. */
export const yearsToMonths = (years: number) => Math.floor(years * 12 + 1e-9);
export const inChildRange = (years: number) => years >= CHILD.ageMinYears && years < CHILD.adultFromYears;

export function childBmi(bmi: number, sex: Sex, years: number) {
  const months = yearsToMonths(years);
  const z = zScore(bmi, sex, months);
  const l = lmsAt(sex, months);
  return { months, z, pct: normCdf(z) * 100, cls: childClass(z), over: bmiAtZ(CHILD.overweight, l), obese: bmiAtZ(CHILD.obesity, l), thin: bmiAtZ(CHILD.thinness, l), median: l.M };
}
