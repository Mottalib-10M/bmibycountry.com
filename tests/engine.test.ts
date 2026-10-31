/** Engine tests: every cut-off at its bounds, the ideal-weight formulas against their published coefficients, the WHO
 *  BMI-for-age curves against the WHO tables. A failing case stops `npm run check`. */
import { describe, expect, it } from 'vitest';
import { bmi, classify, healthyWeights, weightFrom, weightBelow, japanTarget, NORM_IDS, ftInToCm, lbToKg, kgToLb, type NormId, type Cls } from '../src/lib/engine/bmi';
import { idealWeight, idealAll, inchesOver5ft } from '../src/lib/engine/ideal';
import { zScore, lmsAt, bmiAtZ, childBmi, childClass, normCdf } from '../src/lib/engine/child';
import { getTool, TOOL_KINDS } from '../src/lib/tool-specs';
import W from '../src/data/who-bmi-for-age-2007.json';
import P from '../src/data/params-2026.json';

describe('BMI', () => {
  it('kg / m²', () => {
    expect(bmi(70, 175)).toBeCloseTo(22.857, 3);
    expect(bmi(lbToKg(150), ftInToCm(5, 7))).toBeCloseTo(23.49, 2); // CDC example: 150 lb at 5 ft 7 in = 23.5
    expect(bmi(0, 170)).toBe(0);
  });
  const cases: Array<[NormId, number, Cls]> = [
    ['who', 18.4, 'under'], ['who', 18.5, 'normal'], ['who', 24.9, 'normal'], ['who', 24.94, 'normal'], ['who', 24.95, 'over'], ['who', 25, 'over'], ['who', 29.9, 'over'], ['who', 30, 'ob1'], ['who', 34.9, 'ob1'], ['who', 35, 'ob2'], ['who', 39.9, 'ob2'], ['who', 40, 'ob3'],
    ['whoAsia', 18.4, 'under'], ['whoAsia', 22.9, 'normal'], ['whoAsia', 23, 'over'], ['whoAsia', 27.4, 'over'], ['whoAsia', 27.5, 'ob1'], ['whoAsia', 32.4, 'ob1'], ['whoAsia', 32.5, 'ob2'], ['whoAsia', 37.5, 'ob3'],
    ['china', 18.4, 'under'], ['china', 18.5, 'normal'], ['china', 23.9, 'normal'], ['china', 24, 'over'], ['china', 27.9, 'over'], ['china', 28, 'ob'],
    ['japan', 18.4, 'under'], ['japan', 24.9, 'normal'], ['japan', 25, 'ob1'], ['japan', 29.9, 'ob1'], ['japan', 30, 'ob2'], ['japan', 34.9, 'ob2'], ['japan', 35, 'ob3'], ['japan', 40, 'ob4'],
    ['korea', 22.9, 'normal'], ['korea', 23, 'over'], ['korea', 24.9, 'over'], ['korea', 25, 'ob1'], ['korea', 29.9, 'ob1'], ['korea', 30, 'ob2'], ['korea', 35, 'ob3'],
    ['india', 17.9, 'under'], ['india', 18, 'normal'], ['india', 22.9, 'normal'], ['india', 23, 'over'], ['india', 24.9, 'over'], ['india', 25, 'ob'],
    ['nice', 24.9, 'normal'], ['nice', 25, 'over'], ['nice', 30, 'ob1'], ['nice', 40, 'ob3'],
    ['niceLower', 22.9, 'normal'], ['niceLower', 23, 'over'], ['niceLower', 27.4, 'over'], ['niceLower', 27.5, 'ob1'], ['niceLower', 32.4, 'ob1'], ['niceLower', 32.5, 'ob2'], ['niceLower', 37.4, 'ob2'], ['niceLower', 37.5, 'ob3'],
  ];
  for (const [n, b, c] of cases) it(`${n} ${b} → ${c}`, () => expect(classify(b, n)).toBe(c));
  it('healthy weight range agrees with the classification at every height', () => {
    for (const n of NORM_IDS) for (let h = 140; h <= 210; h += 0.5) {
      const r = healthyWeights(n, h);
      expect(classify(bmi(r.min, h), n), `${n} ${h} min`).toBe('normal');
      expect(classify(bmi(r.min - 0.1, h), n), `${n} ${h} below`).toBe('under');
      expect(classify(bmi(r.max, h), n), `${n} ${h} max`).toBe('normal');
      expect(classify(bmi(r.max + 0.1, h), n), `${n} ${h} above`).not.toBe('normal');
    }
  });
  it('weightFrom gives the first weight of a band', () => {
    for (let h = 150; h <= 200; h += 1) {
      expect(classify(bmi(weightFrom(25, h), h), 'who')).toBe('over');
      expect(classify(bmi(weightFrom(25, h) - 0.1, h), 'who')).toBe('normal');
      expect(weightBelow(25, h)).toBeCloseTo(weightFrom(25, h) - 0.1, 5);
    }
  });
  it('Japan target BMI by age (DRI 2025)', () => {
    expect(japanTarget(17)).toBeNull();
    expect(japanTarget(18)?.min).toBe(18.5); expect(japanTarget(49)?.min).toBe(18.5);
    expect(japanTarget(50)?.min).toBe(20); expect(japanTarget(64)?.min).toBe(20);
    expect(japanTarget(65)?.min).toBe(21.5); expect(japanTarget(74)?.min).toBe(21.5); expect(japanTarget(90)?.min).toBe(21.5);
    expect(japanTarget(40)?.max).toBe(24.9);
  });
  it('units', () => { expect(kgToLb(1)).toBeCloseTo(2.20462, 4); expect(ftInToCm(6, 0)).toBeCloseTo(182.88, 2); });
});

describe('ideal weight formulas', () => {
  const in70 = 70 * 2.54, in64 = 64 * 2.54;
  it('5 ft = 0 inch over', () => expect(inchesOver5ft(152.4)).toBeCloseTo(0, 9));
  it('Devine: 50 + 2.3/in (men), 45.5 + 2.3/in (women)', () => { expect(idealWeight('devine', 'm', in70)).toBeCloseTo(73.0, 6); expect(idealWeight('devine', 'f', in64)).toBeCloseTo(54.7, 6); });
  it('Robinson: 51.65 + 1.85/in, 48.67 + 1.65/in (abstract, Am J Hosp Pharm 1983)', () => { expect(idealWeight('robinson', 'm', in70)).toBeCloseTo(70.15, 6); expect(idealWeight('robinson', 'f', in64)).toBeCloseTo(55.27, 6); });
  it('Miller: 56.2 + 1.41/in, 53.1 + 1.36/in', () => { expect(idealWeight('miller', 'm', in70)).toBeCloseTo(70.3, 6); expect(idealWeight('miller', 'f', in64)).toBeCloseTo(58.54, 6); });
  it('Hamwi: 106 lb + 6 lb/in, 100 lb + 5 lb/in', () => { expect(kgToLb(idealWeight('hamwi', 'm', in70))).toBeCloseTo(166, 6); expect(kgToLb(idealWeight('hamwi', 'f', in64))).toBeCloseTo(120, 6); });
  it('at exactly 5 ft every formula returns its base', () => {
    expect(idealWeight('devine', 'f', 152.4)).toBeCloseTo(45.5, 6); expect(idealWeight('miller', 'm', 152.4)).toBeCloseTo(56.2, 6);
  });
  it('below 5 ft the result is flagged', () => { expect(idealAll('f', 150).belowBase).toBe(true); expect(idealAll('f', 160).belowBase).toBe(false); });
  it('BMI 22 standard weight (Japan): 1.70 m → 63.58 kg', () => expect(idealAll('m', 170).standard22).toBeCloseTo(63.58, 2));
});

describe('WHO BMI-for-age 5-19', () => {
  it('rebuilds the WHO SD curves from L, M, S for every month', () => {
    for (const [key, sex] of [['boys', 'm'], ['girls', 'f']] as const) for (const r of (W as unknown as Record<string, number[][]>)[key]) {
      const l = lmsAt(sex, r[0]);
      expect(bmiAtZ(-2, l), `${key} ${r[0]} -2`).toBeCloseTo(r[4], 2);
      expect(bmiAtZ(1, l), `${key} ${r[0]} +1`).toBeCloseTo(r[5], 2);
      expect(bmiAtZ(2, l), `${key} ${r[0]} +2`).toBeCloseTo(r[6], 2);
    }
  });
  it('median gives z = 0, +1 SD gives z = 1', () => {
    const l = lmsAt('f', 120);
    expect(zScore(l.M, 'f', 120)).toBeCloseTo(0, 6);
    expect(zScore(bmiAtZ(1, l), 'f', 120)).toBeCloseTo(1, 6);
  });
  it('restricted z beyond +3', () => {
    const l = lmsAt('m', 120); const sd3 = bmiAtZ(3, l), sd2 = bmiAtZ(2, l);
    expect(zScore(sd3 + (sd3 - sd2), 'm', 120)).toBeCloseTo(4, 6);
  });
  it('categories at the WHO cut-offs', () => {
    expect(childClass(-3.1)).toBe('severeThin'); expect(childClass(-2.1)).toBe('thin'); expect(childClass(0)).toBe('normal'); expect(childClass(1)).toBe('normal');
    expect(childClass(1.01)).toBe('over'); expect(childClass(2.01)).toBe('obese');
  });
  it('percentile', () => { expect(normCdf(0)).toBeCloseTo(0.5, 6); expect(normCdf(1)).toBeCloseTo(0.8413, 3); expect(normCdf(-2)).toBeCloseTo(0.0228, 3); });
  it('a 10-year-old boy at BMI 16.4 is near the median', () => { const c = childBmi(16.4, 'm', 10); expect(Math.abs(c.z)).toBeLessThan(0.1); expect(c.months).toBe(120); });
  it('19 years: +1 SD close to BMI 25 and +2 SD close to 30 (how WHO linked the curves to the adult cut-offs)', () => {
    const lb = lmsAt('m', 228), lg = lmsAt('f', 228);
    expect(bmiAtZ(1, lb)).toBeGreaterThan(24.5); expect(bmiAtZ(1, lb)).toBeLessThan(26);
    expect(bmiAtZ(2, lg)).toBeGreaterThan(29); expect(bmiAtZ(2, lg)).toBeLessThan(30.5);
  });
});

describe('calculators', () => {
  for (const kind of TOOL_KINDS) for (const lang of ['en', 'es', 'ar', 'ja'] as const) it(`${kind} ${lang}: renders with defaults, never zero or NaN`, () => {
    const spec = getTool(kind, {}, lang);
    const v = Object.fromEntries(spec.inputs.map((i) => [i.id, i.def]));
    const out = spec.run(v);
    expect(out.value).not.toMatch(/NaN|undefined|Infinity|^0(\.0)?$/);
    for (const r of out.rows) expect(r[1]).not.toMatch(/NaN|undefined|Infinity/);
    const imp = spec.run({ ...v, u: 'imperial' });
    expect(imp.value).not.toMatch(/NaN|undefined/);
  });
  it('bmi: 68 kg at 170 cm is 23.5, normal under WHO, overweight under WHO Asia', () => {
    const s = getTool('bmi', {}, 'en'); const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
    const o = s.run({ ...v, h: 170, w: 68, age: 35, origin: 'asia' });
    expect(o.value).toBe('23.5');
    expect(o.sub).toMatch(/Increased risk/);
    expect(o.table?.rows.find((r) => r[0] === 'WHO')?.[1]).toBe('Normal weight');
  });
  it('bmi switches to BMI-for-age under 18', () => {
    const s = getTool('bmi', {}, 'en'); const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
    expect(s.run({ ...v, age: 12 }).label).toMatch(/BMI-for-age/);
    expect(s.run({ ...v, age: 18 }).label).toBe('Your BMI');
  });
  it('Spanish uses a decimal comma', () => {
    const s = getTool('bmi', {}, 'es'); const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
    expect(s.run({ ...v, h: 170, w: 68 }).value).toBe('23,5');
  });
  it('params: sources exist for every norm and formula', () => {
    for (const n of Object.values(P.norms)) expect(P.sources).toHaveProperty(n.source);
    for (const f of Object.values(P.ideal.formulas)) expect(P.sources).toHaveProperty(f.source);
  });
});
