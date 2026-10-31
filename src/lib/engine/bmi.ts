/**
 * Adult BMI and its category under each national norm. Pure functions; every cut-off comes from params-2026.json.
 * Rule: the BMI is rounded to one decimal (as printed everywhere on the site) before it is placed in a band, so the
 * figure the reader sees and the category always agree (24.96 prints 25.0 and is "overweight" under WHO).
 */
import P from '../../data/params-2026.json';

export type NormId = keyof typeof P.norms;
export type Cls = 'under' | 'normal' | 'over' | 'ob' | 'ob1' | 'ob2' | 'ob3' | 'ob4';
export type Origin = keyof typeof P.origins;
export interface Band { upTo: number | null; cls: Cls }

export const NORM_IDS = Object.keys(P.norms) as NormId[];
export const ORIGINS = Object.keys(P.origins) as Origin[];
/** Order in which the comparator lists the norms. */
export const NORM_ORDER: NormId[] = ['who', 'nice', 'niceLower', 'whoAsia', 'japan', 'china', 'korea', 'india'];

export const bandsOf = (n: NormId): Band[] => P.norms[n].bands as Band[];
export const primaryOf = (o: Origin): NormId => P.origins[o].primary as NormId;

export const round1 = (x: number) => Math.round(x * 10) / 10;

/** BMI from kilograms and centimetres, unrounded. */
export function bmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  if (!(m > 0) || !(weightKg > 0)) return 0;
  return weightKg / (m * m);
}

/** Category of a BMI under a norm (BMI rounded to one decimal first). */
export function classify(b: number, n: NormId): Cls {
  const r = round1(b);
  for (const band of bandsOf(n)) if (band.upTo === null || r < band.upTo) return band.cls;
  return bandsOf(n)[bandsOf(n).length - 1].cls;
}

/** Lower and upper BMI of the band with class `cls` (upper exclusive, null when open). */
export function bandRange(n: NormId, cls: Cls): { from: number; to: number | null } {
  const bands = bandsOf(n);
  const i = bands.findIndex((b) => b.cls === cls);
  if (i < 0) throw new Error(`No class ${cls} in ${n}`);
  return { from: i === 0 ? 0 : (bands[i - 1].upTo as number), to: bands[i].upTo };
}

/** The healthy ("normal") band of a norm. */
export const healthyRange = (n: NormId) => bandRange(n, 'normal') as { from: number; to: number };
/** Where overweight starts (first band after normal) and where obesity starts (first obesity band). */
export const overweightFrom = (n: NormId) => healthyRange(n).to;
export function obesityFrom(n: NormId): number {
  const bands = bandsOf(n);
  const i = bands.findIndex((b) => b.cls === 'ob' || b.cls === 'ob1');
  return bands[i - 1].upTo as number;
}
/** Japan has no "overweight" band: 25 is already obesity grade 1. */
export const hasOverweightBand = (n: NormId) => bandsOf(n).some((b) => b.cls === 'over');

/** Weight (kg) giving a BMI at a height. */
export const weightAt = (b: number, heightCm: number) => b * (heightCm / 100) ** 2;

/** Highest weight (kg, one decimal) still inside a band whose upper cut-off is `upTo`, given the one-decimal rounding:
 *  the BMI must print below upTo, i.e. stay under upTo - 0.05. */
export const weightBelow = (upTo: number, heightCm: number) => Math.floor(weightAt(upTo - 0.05, heightCm) * 10 - 1e-9) / 10;
/** Lowest weight (kg, one decimal) whose BMI prints at `from` or more. */
export const weightFrom = (from: number, heightCm: number) => Math.ceil(weightAt(from - 0.05, heightCm) * 10 - 1e-9) / 10;

/** Healthy weight range (kg) at a height under a norm, consistent with the classification. */
export function healthyWeights(n: NormId, heightCm: number) {
  const r = healthyRange(n);
  return { min: weightFrom(r.from, heightCm), max: weightBelow(r.to, heightCm) };
}

/** Category under every norm, in comparator order. */
export function compareAll(b: number) {
  return NORM_ORDER.map((n) => ({ norm: n, cls: classify(b, n) }));
}

/** Japan target BMI range for an adult age (Dietary Reference Intakes 2025). */
export function japanTarget(age: number) {
  if (age < P.japanTargetByAge.rows[0].from) return null;
  return P.japanTargetByAge.rows.find((r) => age >= r.from && (r.to === null || age <= r.to)) ?? null;
}

/** Japanese standard weight: BMI 22 at the height. */
export const standardWeight = (heightCm: number) => weightAt(P.japanStandardBmi.value, heightCm);

/** Waist-to-height ratio band (NICE NG246 1.9.14). */
export function waistBand(waistCm: number, heightCm: number): 'low' | 'healthy' | 'increased' | 'high' {
  const r = waistCm / heightCm;
  const w = P.waistToHeight;
  if (r >= w.highFrom) return 'high';
  if (r >= w.increasedFrom) return 'increased';
  if (r >= w.healthyFrom) return 'healthy';
  return 'low';
}

/* ---------- units ---------- */
export const LB = P.ideal.lbKg;
export const IN = P.ideal.inchCm;
export const kgToLb = (kg: number) => kg / LB;
export const lbToKg = (lb: number) => lb * LB;
export const ftInToCm = (ft: number, inch: number) => (ft * 12 + inch) * IN;
export const cmToIn = (cm: number) => cm / IN;
export function cmToFtIn(cm: number) {
  const total = Math.round(cm / IN);
  return { ft: Math.floor(total / 12), inch: total % 12 };
}
