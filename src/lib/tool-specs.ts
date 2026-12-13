/**
 * Every calculator of the site, declared once (fields + run), in the four languages. Pages pick one with `tool` and
 * its defaults with `toolArg`; mini-simulators reuse the same specs (`h.mini(kind, …)`). All figures come from the
 * engines (src/lib/engine) and params-2026.json.
 */
import P from '../data/params-2026.json';
import type { Input, ToolSpec, V, ToolOut } from './tool-types';
import type { Lang } from './format';
import { bmi, classify, compareAll, healthyWeights, primaryOf, overweightFrom, obesityFrom, hasOverweightBand, weightFrom, japanTarget, standardWeight, ftInToCm, lbToKg, kgToLb, ORIGINS, NORM_ORDER, round1, type Origin, type NormId } from './engine/bmi';
import { idealAll, FORMULA_IDS, type Sex } from './engine/ideal';
import { childBmi, CHILD } from './engine/child';
import { NORM_NAME, NORM_SHORT, clsName, ORIGIN_NAME, FORMULA_NAME, CHILD_CLS, SEX_NAME } from '../i18n/labels';
import { b1, wt, wRange, ht, dec, pct, num, unitsOf } from './fmt';

type Maker = (lang: Lang, a: V) => ToolSpec;
const T = (lang: Lang) => (en: string, es: string, ar: string, ja: string) => ({ en, es, ar, ja })[lang];
const N = (x: V[string]) => Number(x) || 0;
const S = (x: V[string]) => String(x);
const defOrigin = (lang: Lang): Origin => (lang === 'ja' ? 'japan' : 'global');

/* ---------- shared inputs ---------- */
const unitIn = (lang: Lang, a: V): Input => ({ id: 'u', kind: 'choice', label: T(lang)('Units', 'Unidades', 'الوحدات', '単位'), def: S(a.u ?? 'metric'), options: [{ value: 'metric', label: 'cm · kg' }, { value: 'imperial', label: 'ft · lb' }] });
const heightIns = (lang: Lang, a: V): Input[] => {
  const u = unitsOf(lang);
  return [
    { id: 'h', label: T(lang)('Height', 'Altura', 'الطول', '身長'), def: N(a.h ?? P.exemple.valeurs.h), unit: u.cm, max: P.limits.heightCmMax, decimals: 1, showIf: { id: 'u', is: 'metric' } },
    { id: 'ft', label: T(lang)('Height, feet', 'Altura, pies', 'الطول، قدم', '身長（フィート）'), def: N(a.ft ?? 5), unit: 'ft', max: 7, showIf: { id: 'u', is: 'imperial' } },
    { id: 'inch', label: T(lang)('and inches', 'y pulgadas', 'وبوصة', '＋インチ'), def: N(a.inch ?? 7), unit: 'in', max: 11.9, decimals: 1, showIf: { id: 'u', is: 'imperial' } },
  ];
};
const weightIns = (lang: Lang, a: V): Input[] => [
  { id: 'w', label: T(lang)('Weight', 'Peso', 'الوزن', '体重'), def: N(a.w ?? P.exemple.valeurs.w), unit: unitsOf(lang).kg, max: P.limits.weightKgMax, decimals: 1, showIf: { id: 'u', is: 'metric' } },
  { id: 'lb', label: T(lang)('Weight', 'Peso', 'الوزن', '体重'), def: N(a.lb ?? 150), unit: 'lb', max: Math.round(kgToLb(P.limits.weightKgMax)), decimals: 1, showIf: { id: 'u', is: 'imperial' } },
];
const ageIn = (lang: Lang, a: V, help = true): Input => ({ id: 'age', label: T(lang)('Age', 'Edad', 'العمر', '年齢'), def: N(a.age ?? P.exemple.valeurs.age), unit: unitsOf(lang).yr, max: 120, decimals: 1,
  ...(help ? { help: T(lang)(`Under ${CHILD.adultFromYears}: WHO BMI-for-age from ${CHILD.ageMinYears}.`, `Menos de ${CHILD.adultFromYears}: IMC para la edad de la OMS desde los ${CHILD.ageMinYears}.`, `دون ${CHILD.adultFromYears}: مؤشر العمر لمنظمة الصحة العالمية من ${CHILD.ageMinYears} سنوات.`, `${CHILD.adultFromYears}歳未満はWHOの年齢別BMI（${CHILD.ageMinYears}歳から）。`) } : {}) });
const sexIn = (lang: Lang, a: V): Input => ({ id: 'sex', kind: 'choice', label: T(lang)('Sex', 'Sexo', 'الجنس', '性別'), def: S(a.sex ?? P.exemple.valeurs.sex), options: (['f', 'm'] as const).map((s) => ({ value: s, label: SEX_NAME[s][lang] })) });
const originIn = (lang: Lang, a: V, adv = false): Input => ({ id: 'origin', kind: 'select', adv, label: T(lang)('Country or family background', 'País u origen familiar', 'البلد أو الأصل العائلي', '国・ルーツ'), def: S(a.origin ?? defOrigin(lang)), options: ORIGINS.map((o) => ({ value: o, label: ORIGIN_NAME[o][lang] })) });

/** Height in cm and weight in kg from either unit system. */
function body(v: V) {
  const imperial = S(v.u) === 'imperial';
  const h = imperial ? ftInToCm(N(v.ft), N(v.inch)) : N(v.h);
  const w = imperial ? lbToKg(N(v.lb)) : N(v.w);
  return { imperial, h, w };
}

/** The comparator table: one row per norm, the norm of the chosen origin first. */
function normTable(lang: Lang, h: number, imperial: boolean, primary: NormId, b?: number): NonNullable<ToolOut['table']> {
  const t = T(lang);
  const order = [primary, ...NORM_ORDER.filter((n) => n !== primary)];
  return {
    caption: t(`Weights for a height of ${ht(h, imperial, 'en')} under each norm`, `Pesos para una altura de ${ht(h, imperial, 'es')} según cada norma`, `الأوزان لطول ${ht(h, imperial, 'ar')} حسب كل معيار`, `身長${ht(h, imperial, 'ja')}の場合の各基準の体重`),
    headers: b === undefined
      ? [t('Norm', 'Norma', 'المعيار', '基準'), t('Healthy weight', 'Peso normal', 'الوزن الطبيعي', '普通体重の範囲'), t('Overweight from', 'Sobrepeso desde', 'زيادة الوزن من', '過体重の下限'), t('Obesity from', 'Obesidad desde', 'السمنة من', '肥満の下限')]
      : [t('Norm', 'Norma', 'المعيار', '基準'), t('Your category', 'Su categoría', 'فئتك', 'あなたの判定'), t('Healthy weight', 'Peso normal', 'الوزن الطبيعي', '普通体重の範囲'), t('Obesity from', 'Obesidad desde', 'السمنة من', '肥満の下限')],
    rows: order.map((n) => {
      const hw = healthyWeights(n, h);
      const over = hasOverweightBand(n) ? wt(weightFrom(overweightFrom(n), h), imperial, lang) : t('no band', 'sin tramo', 'لا فئة', '区分なし');
      const ob = wt(weightFrom(obesityFrom(n), h), imperial, lang);
      return b === undefined ? [NORM_SHORT[n][lang], wRange(hw.min, hw.max, imperial, lang), over, ob] : [NORM_SHORT[n][lang], clsName(n, classify(b, n), lang), wRange(hw.min, hw.max, imperial, lang), ob];
    }),
    align: ['l', 'l', 'r', 'r'],
  };
}

/* ---------- full BMI comparator ---------- */
const bmiTool: Maker = (lang, a) => {
  const t = T(lang);
  const inputs: Input[] = [unitIn(lang, a), sexIn(lang, a), ...heightIns(lang, a), ...weightIns(lang, a), ageIn(lang, a), originIn(lang, a)];
  return {
    inputs,
    run: (v) => {
      const { imperial, h, w } = body(v);
      const b = bmi(w, h);
      const age = N(v.age);
      const sex = S(v.sex) as Sex;
      const origin = S(v.origin) as Origin;
      const primary = primaryOf(origin);
      if (age >= CHILD.ageMinYears && age < CHILD.adultFromYears) {
        const c = childBmi(b, sex, age);
        return {
          label: t('BMI-for-age (WHO, 5 to 19)', 'IMC para la edad (OMS, 5 a 19)', 'مؤشر كتلة الجسم حسب العمر (5 إلى 19)', '年齢別BMI（WHO、5〜19歳）'),
          value: `${c.z >= 0 ? '+' : '−'}${dec(Math.abs(c.z), 1, lang)} SD`,
          sub: t(`${CHILD_CLS[c.cls].en}, BMI ${b1(b, 'en')}, about the ${num(c.pct, 0, 'en')}th percentile`, `${CHILD_CLS[c.cls].es}, IMC ${b1(b, 'es')}, percentil ${num(c.pct, 0, 'es')} aproximadamente`, `${CHILD_CLS[c.cls].ar}، المؤشر ${b1(b, 'ar')}، نحو المئين ${num(c.pct, 0, 'ar')}`, `${CHILD_CLS[c.cls].ja}・BMI ${b1(b, 'ja')}・およそ${num(c.pct, 0, 'ja')}パーセンタイル`),
          rows: [
            [t('Median BMI at this age', 'IMC mediano a esta edad', 'الوسيط في هذا العمر', 'この年齢の中央値'), b1(c.median, lang)],
            [t('Overweight above (+1 SD)', 'Sobrepeso por encima de (+1 DE)', 'زيادة الوزن فوق (+1)', '過体重の境界（+1SD）'), b1(c.over, lang)],
            [t('Obesity above (+2 SD)', 'Obesidad por encima de (+2 DE)', 'السمنة فوق (+2)', '肥満の境界（+2SD）'), b1(c.obese, lang)],
            [t('Thinness below (−2 SD)', 'Delgadez por debajo de (−2 DE)', 'النحافة دون (−2)', 'やせの境界（−2SD）'), b1(c.thin, lang)],
          ],
          note: t('Adult cut-offs do not apply before 18. WHO Growth Reference 2007; ask your child’s doctor before acting on it.', 'Los umbrales de adulto no se aplican antes de los 18. Referencia OMS 2007; consulte al pediatra antes de actuar.', 'لا تنطبق عتبات البالغين قبل 18 سنة. مرجع منظمة الصحة العالمية 2007؛ استشر طبيب طفلك قبل أي إجراء.', '18歳未満には成人の基準を使いません。WHO成長基準2007。判断の前に小児科医に相談してください。'),
        };
      }
      const cls = classify(b, primary);
      const hw = healthyWeights(primary, h);
      const id = idealAll(sex, h, primary);
      const jt = japanTarget(age);
      const rows: ToolOut['rows'] = [
        [NORM_NAME[primary][lang], clsName(primary, cls, lang)],
        [t('Healthy weight at your height', 'Peso normal para su altura', 'الوزن الطبيعي لطولك', 'あなたの身長の普通体重'), wRange(hw.min, hw.max, imperial, lang)],
        [t('Ideal weight, four formulas', 'Peso ideal, cuatro fórmulas', 'الوزن المثالي، أربع معادلات', '理想体重（4つの式）'), wRange(id.min, id.max, imperial, lang)],
        [t('Weight at BMI 22', 'Peso con IMC 22', 'الوزن عند مؤشر 22', 'BMI 22の体重（標準体重）'), wt(id.standard22, imperial, lang)],
      ];
      if (jt) rows.push([t(`Japan target BMI at ${num(age, 0, 'en')}`, `IMC objetivo en Japón a los ${num(age, 0, 'es')}`, `المؤشر المستهدف في اليابان لعمر ${num(age, 0, 'ar')}`, `${num(age, 0, 'ja')}歳の目標BMI（日本）`), `${dec(jt.min, 1, lang)}–${dec(jt.max, 1, lang)}`]);
      const older = age >= P.niceOlderAge.from;
      return {
        label: t('Your BMI', 'Su IMC', 'مؤشر كتلة جسمك', 'あなたのBMI'),
        value: b1(b, lang),
        sub: t(`${clsName(primary, cls, 'en')} under ${NORM_NAME[primary].en}`, `${clsName(primary, cls, 'es')} según ${NORM_NAME[primary].es}`, `${clsName(primary, cls, 'ar')} وفق ${NORM_NAME[primary].ar}`, `${NORM_NAME[primary].ja}の判定：${clsName(primary, cls, 'ja')}`),
        rows,
        table: normTable(lang, h, imperial, primary, b),
        note: older
          ? t(`At ${P.niceOlderAge.from} and over, NICE asks for BMI to be read with caution: a slightly higher BMI may protect. A screening figure, not a diagnosis.`, `A partir de ${P.niceOlderAge.from} años, el NICE pide leer el IMC con cautela: un IMC algo más alto puede proteger. Es un cribado, no un diagnóstico.`, `من ${P.niceOlderAge.from} سنة فما فوق تطلب NICE قراءة المؤشر بحذر، فقد يكون المؤشر الأعلى قليلًا واقيًا. رقم للفحص لا تشخيص.`, `${P.niceOlderAge.from}歳以上ではBMIを慎重に解釈するようNICEは勧めています（やや高めのBMIが保護的な場合あり）。診断ではありません。`)
          : t('A screening figure, not a diagnosis: muscle, pregnancy and waist size change the reading. Talk to a doctor about your own case.', 'Es un cribado, no un diagnóstico: el músculo, el embarazo y la cintura cambian la lectura. Hable de su caso con un médico.', 'رقم للفحص لا تشخيص: العضلات والحمل ومحيط الخصر تغيّر القراءة. ناقش حالتك مع طبيب.', 'BMIはふるい分けの目安で、診断ではありません。筋肉量・妊娠・腹囲で解釈が変わります。ご自身のことは医師に相談してください。'),
      };
    },
  };
};

/* ---------- healthy weight range at a height, every norm ---------- */
const rangeTool: Maker = (lang, a) => {
  const t = T(lang);
  return {
    inputs: [unitIn(lang, a), ...heightIns(lang, a), originIn(lang, a)],
    run: (v) => {
      const { imperial, h } = body(v);
      const primary = primaryOf(S(v.origin) as Origin);
      const hw = healthyWeights(primary, h);
      return {
        label: t(`Healthy weight at ${ht(h, imperial, 'en')}`, `Peso normal para ${ht(h, imperial, 'es')}`, `الوزن الطبيعي لطول ${ht(h, imperial, 'ar')}`, `身長${ht(h, imperial, 'ja')}の普通体重`),
        value: wRange(hw.min, hw.max, imperial, lang),
        sub: NORM_NAME[primary][lang],
        rows: [
          ...(hasOverweightBand(primary) ? [[t('Overweight from', 'Sobrepeso desde', 'زيادة الوزن من', '過体重の下限'), wt(weightFrom(overweightFrom(primary), h), imperial, lang)] as [string, string]] : []),
          [t('Obesity from', 'Obesidad desde', 'السمنة من', '肥満の下限'), wt(weightFrom(obesityFrom(primary), h), imperial, lang)],
          [t('Weight at BMI 22', 'Peso con IMC 22', 'الوزن عند مؤشر 22', 'BMI 22の体重（標準体重）'), wt(standardWeight(h), imperial, lang)],
        ],
        table: normTable(lang, h, imperial, primary),
      };
    },
  };
};

/* ---------- ideal weight, four formulas ---------- */
const idealTool: Maker = (lang, a) => {
  const t = T(lang);
  return {
    inputs: [unitIn(lang, a), sexIn(lang, a), ...heightIns(lang, a), originIn(lang, a, true)],
    run: (v) => {
      const { imperial, h } = body(v);
      const sex = S(v.sex) as Sex;
      const primary = primaryOf(S(v.origin) as Origin);
      const id = idealAll(sex, h, primary);
      return {
        label: t('Ideal weight, four formulas', 'Peso ideal, cuatro fórmulas', 'الوزن المثالي، أربع معادلات', '理想体重（4つの式）'),
        value: wRange(id.min, id.max, imperial, lang),
        sub: t(`${SEX_NAME[sex].en}, ${ht(h, imperial, 'en')} · average ${wt(id.mean, imperial, 'en')}`, `${SEX_NAME[sex].es}, ${ht(h, imperial, 'es')} · media ${wt(id.mean, imperial, 'es')}`, `${SEX_NAME[sex].ar}، ${ht(h, imperial, 'ar')} · المتوسط ${wt(id.mean, imperial, 'ar')}`, `${SEX_NAME[sex].ja}・${ht(h, imperial, 'ja')}・平均${wt(id.mean, imperial, 'ja')}`),
        rows: [
          ...id.formulas.map((f) => [FORMULA_NAME[f.id][lang], wt(f.kg, imperial, lang), f.kg] as [string, string, number]),
          [t('BMI 22 (Japan standard weight)', 'IMC 22 (peso estándar de Japón)', 'مؤشر 22 (الوزن القياسي الياباني)', 'BMI 22（標準体重）'), wt(id.standard22, imperial, lang)],
          [t(`Healthy range, ${NORM_SHORT[primary].en}`, `Rango normal, ${NORM_SHORT[primary].es}`, `النطاق الطبيعي، ${NORM_SHORT[primary].ar}`, `普通体重の範囲（${NORM_SHORT[primary].ja}）`), wRange(id.healthy.min, id.healthy.max, imperial, lang)],
        ],
        note: id.belowBase
          ? t('The four formulas were built for heights of 5 ft (152.4 cm) and more; below that, use the healthy BMI range.', 'Las cuatro fórmulas se diseñaron para alturas de 152,4 cm o más; por debajo, use el rango de IMC normal.', 'صُممت المعادلات الأربع لأطوال من 152.4 سم فأكثر؛ دون ذلك اعتمد نطاق المؤشر الطبيعي.', '4つの式は身長152.4cm以上を想定しています。それ未満では普通体重の範囲を目安にしてください。')
          : t('Formulas from drug dosing, not targets: the healthy BMI range is the wider and safer guide.', 'Fórmulas nacidas para dosificar fármacos, no metas: el rango de IMC normal es la guía más amplia.', 'معادلات وُضعت لحساب جرعات الأدوية لا أهدافًا؛ نطاق المؤشر الطبيعي دليل أوسع.', 'これらは薬の投与量計算のための式で、目標体重ではありません。普通体重の範囲の方が幅広い目安です。'),
      };
    },
  };
};

/* ---------- children 5 to 19 ---------- */
const childTool: Maker = (lang, a) => {
  const t = T(lang);
  return {
    inputs: [unitIn(lang, a), sexIn(lang, { sex: 'm', ...a }), ...heightIns(lang, { h: 140, ft: 4, inch: 7, ...a }), ...weightIns(lang, { w: 35, lb: 77, ...a }), { ...ageIn(lang, { age: 10, ...a }, false), max: CHILD.adultFromYears - 0.1, help: t(`From ${CHILD.ageMinYears} to ${CHILD.adultFromYears - 1}, decimals allowed (9.5).`, `De ${CHILD.ageMinYears} a ${CHILD.adultFromYears - 1}, con decimales (9,5).`, `من ${CHILD.ageMinYears} إلى ${CHILD.adultFromYears - 1}، يمكن كتابة كسور (9.5).`, `${CHILD.ageMinYears}〜${CHILD.adultFromYears - 1}歳。小数も可（9.5）。`) }],
    run: (v) => {
      const { h, w } = body(v);
      const b = bmi(w, h);
      const age = Math.max(N(v.age), CHILD.ageMinYears);
      const sex = S(v.sex) as Sex;
      const c = childBmi(b, sex, age);
      return {
        label: t('BMI-for-age (WHO)', 'IMC para la edad (OMS)', 'مؤشر كتلة الجسم حسب العمر', '年齢別BMI（WHO）'),
        value: CHILD_CLS[c.cls][lang],
        sub: t(`BMI ${b1(b, 'en')} · z-score ${dec(c.z, 1, 'en')} · about the ${num(c.pct, 0, 'en')}th percentile`, `IMC ${b1(b, 'es')} · puntuación z ${dec(c.z, 1, 'es')} · percentil ${num(c.pct, 0, 'es')} aprox.`, `المؤشر ${b1(b, 'ar')} · الدرجة المعيارية ${dec(c.z, 1, 'ar')} · نحو المئين ${num(c.pct, 0, 'ar')}`, `BMI ${b1(b, 'ja')}・zスコア ${dec(c.z, 1, 'ja')}・約${num(c.pct, 0, 'ja')}パーセンタイル`),
        rows: [
          [t('Median BMI at this age', 'IMC mediano a esta edad', 'الوسيط في هذا العمر', 'この年齢の中央値'), b1(c.median, lang)],
          [t('Overweight above', 'Sobrepeso por encima de', 'زيادة الوزن فوق', '過体重の境界'), b1(c.over, lang)],
          [t('Obesity above', 'Obesidad por encima de', 'السمنة فوق', '肥満の境界'), b1(c.obese, lang)],
          [t('Thinness below', 'Delgadez por debajo de', 'النحافة دون', 'やせの境界'), b1(c.thin, lang)],
        ],
        note: t('WHO Growth Reference 2007 (5 to 19 years). Growth is checked over several measurements: see your child’s doctor before any diet.', 'Referencia de crecimiento OMS 2007 (5 a 19 años). El crecimiento se valora con varias medidas: consulte al pediatra antes de cualquier dieta.', 'مرجع النمو لمنظمة الصحة العالمية 2007 (5 إلى 19 سنة). يُقيَّم النمو عبر عدة قياسات؛ راجع طبيب طفلك قبل أي حمية.', 'WHO成長基準2007（5〜19歳）。成長は複数回の測定で判断します。食事制限の前に小児科医に相談してください。'),
      };
    },
  };
};

const TOOLS: Record<string, Maker> = { bmi: bmiTool, range: rangeTool, ideal: idealTool, child: childTool };
export const TOOL_KINDS = Object.keys(TOOLS);
export function getTool(kind: string, a: V = {}, lang: Lang = 'en'): ToolSpec {
  const m = TOOLS[kind];
  if (!m) throw new Error(`Unknown tool ${kind}`);
  return m(lang, a);
}
export { round1, FORMULA_IDS, pct };
