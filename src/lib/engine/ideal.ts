/**
 * Ideal body weight formulas (Devine 1974, Robinson 1983, Miller 1983, Hamwi 1964). Each is "a base weight at
 * 5 feet plus a fixed amount per inch above 5 feet"; coefficients and units in params-2026.json > ideal.
 * Below 5 feet (152.4 cm) the formulas were not designed for use: the engine continues the line downwards (the
 * per-inch amount is subtracted) and flags the result `belowBase` so pages can say so.
 */
import P from '../../data/params-2026.json';
import { weightAt, healthyWeights, type NormId } from './bmi';

export type Sex = 'm' | 'f';
export type FormulaId = keyof typeof P.ideal.formulas;
export const FORMULA_IDS = Object.keys(P.ideal.formulas) as FormulaId[];

/** Inches above 5 feet (negative below). */
export const inchesOver5ft = (heightCm: number) => heightCm / P.ideal.inchCm - P.ideal.baseInches;

/** Ideal weight in kg under one formula. */
export function idealWeight(f: FormulaId, sex: Sex, heightCm: number): number {
  const spec = P.ideal.formulas[f];
  const [base, perInch] = spec[sex];
  const v = base + perInch * inchesOver5ft(heightCm);
  return spec.unit === 'lb' ? v * P.ideal.lbKg : v;
}

export interface IdealOut {
  formulas: Array<{ id: FormulaId; kg: number }>;
  min: number; max: number; mean: number;
  standard22: number;
  healthy: { min: number; max: number };
  belowBase: boolean;
}
/** All formulas at once, plus the BMI 22 weight and the healthy range of a norm. */
export function idealAll(sex: Sex, heightCm: number, norm: NormId = 'who'): IdealOut {
  const formulas = FORMULA_IDS.map((id) => ({ id, kg: idealWeight(id, sex, heightCm) }));
  const kgs = formulas.map((x) => x.kg);
  return {
    formulas,
    min: Math.min(...kgs), max: Math.max(...kgs), mean: kgs.reduce((a, b) => a + b, 0) / kgs.length,
    standard22: weightAt(P.japanStandardBmi.value, heightCm),
    healthy: healthyWeights(norm, heightCm),
    belowBase: inchesOver5ft(heightCm) < 0,
  };
}
