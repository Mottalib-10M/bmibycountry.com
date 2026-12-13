/** Names of the norms, categories, origins and formulas in the four languages. Words only: every number comes
 *  from params-2026.json through the engine. */
import type { Lang } from '../lib/format';
import type { NormId, Cls, Origin } from '../lib/engine/bmi';
import type { FormulaId } from '../lib/engine/ideal';
import type { ChildCls } from '../lib/engine/child';

type L4 = Record<Lang, string>;

export const NORM_NAME: Record<NormId, L4> = {
  who: { en: 'WHO (international)', es: 'OMS (internacional)', ar: 'منظمة الصحة العالمية (دولي)', ja: 'WHO（国際基準）' },
  nice: { en: 'UK NICE (general)', es: 'NICE Reino Unido (general)', ar: 'NICE البريطانية (عام)', ja: '英国NICE（一般）' },
  niceLower: { en: 'UK NICE (Asian, Black, Middle Eastern)', es: 'NICE Reino Unido (origen asiático, negro, Oriente Medio)', ar: 'NICE البريطانية (أصول آسيوية أو أفريقية أو شرق أوسطية)', ja: '英国NICE（アジア系・アフリカ系・中東系）' },
  whoAsia: { en: 'WHO Asia (2004 action points)', es: 'OMS Asia (puntos de acción 2004)', ar: 'منظمة الصحة العالمية لآسيا (2004)', ja: 'WHOアジア（2004年）' },
  japan: { en: 'Japan (JASSO)', es: 'Japón (JASSO)', ar: 'اليابان (JASSO)', ja: '日本（日本肥満学会）' },
  china: { en: 'China (WS/T 428-2013)', es: 'China (WS/T 428-2013)', ar: 'الصين (WS/T 428-2013)', ja: '中国（WS/T 428-2013）' },
  korea: { en: 'South Korea (KSSO)', es: 'Corea del Sur (KSSO)', ar: 'كوريا الجنوبية (KSSO)', ja: '韓国（KSSO）' },
  india: { en: 'India (2009 consensus)', es: 'India (consenso 2009)', ar: 'الهند (إجماع 2009)', ja: 'インド（2009年コンセンサス）' },
};
/** Short names for narrow tables. */
export const NORM_SHORT: Record<NormId, L4> = {
  who: { en: 'World (WHO)', es: 'Mundo (OMS)', ar: 'العالم (الصحة العالمية)', ja: '世界（WHO）' },
  nice: { en: 'UK (NICE)', es: 'Reino Unido (NICE)', ar: 'بريطانيا (NICE)', ja: '英国（NICE）' },
  niceLower: { en: 'UK, Asian or Black', es: 'Reino Unido, límite bajo', ar: 'بريطانيا، الحد المخفّض', ja: '英国（低めの基準）' },
  whoAsia: { en: 'Asia (WHO)', es: 'Asia (OMS)', ar: 'آسيا (الصحة العالمية)', ja: 'アジア（WHO）' },
  japan: { en: 'Japan', es: 'Japón', ar: 'اليابان', ja: '日本' },
  china: { en: 'China', es: 'China', ar: 'الصين', ja: '中国' },
  korea: { en: 'Korea', es: 'Corea', ar: 'كوريا', ja: '韓国' },
  india: { en: 'India', es: 'India', ar: 'الهند', ja: 'インド' },
};

const CLS: Record<Cls, L4> = {
  under: { en: 'Underweight', es: 'Bajo peso', ar: 'نقص الوزن', ja: '低体重' },
  normal: { en: 'Normal weight', es: 'Peso normal', ar: 'وزن طبيعي', ja: '普通体重' },
  over: { en: 'Overweight', es: 'Sobrepeso', ar: 'زيادة الوزن', ja: '過体重' },
  ob: { en: 'Obesity', es: 'Obesidad', ar: 'سمنة', ja: '肥満' },
  ob1: { en: 'Obesity class I', es: 'Obesidad grado I', ar: 'سمنة من الدرجة الأولى', ja: '肥満（1度）' },
  ob2: { en: 'Obesity class II', es: 'Obesidad grado II', ar: 'سمنة من الدرجة الثانية', ja: '肥満（2度）' },
  ob3: { en: 'Obesity class III', es: 'Obesidad grado III', ar: 'سمنة من الدرجة الثالثة', ja: '肥満（3度）' },
  ob4: { en: 'Obesity grade 4', es: 'Obesidad grado 4', ar: 'سمنة من الدرجة الرابعة', ja: '肥満（4度）' },
};
/** Wording each body uses where it differs from the generic label. */
const CLS_OVERRIDE: Partial<Record<NormId, Partial<Record<Cls, L4>>>> = {
  who: { over: { en: 'Overweight', es: 'Sobrepeso', ar: 'زيادة الوزن', ja: '過体重' } },
  nice: { normal: { en: 'Healthy weight', es: 'Peso saludable', ar: 'وزن صحي', ja: '健康体重' } },
  niceLower: { normal: { en: 'Healthy weight', es: 'Peso saludable', ar: 'وزن صحي', ja: '健康体重' } },
  whoAsia: {
    normal: { en: 'Acceptable risk', es: 'Riesgo aceptable', ar: 'خطر مقبول', ja: 'リスク許容範囲' },
    over: { en: 'Increased risk', es: 'Riesgo aumentado', ar: 'خطر متزايد', ja: 'リスク増加' },
    ob1: { en: 'High risk', es: 'Riesgo alto', ar: 'خطر مرتفع', ja: '高リスク' },
    ob2: { en: 'High risk (32.5 point)', es: 'Riesgo alto (punto 32,5)', ar: 'خطر مرتفع (نقطة 32.5)', ja: '高リスク（32.5の区分）' },
    ob3: { en: 'High risk (37.5 point)', es: 'Riesgo alto (punto 37,5)', ar: 'خطر مرتفع (نقطة 37.5)', ja: '高リスク（37.5の区分）' },
  },
  korea: { over: { en: 'Pre-obesity', es: 'Preobesidad', ar: 'ما قبل السمنة', ja: '肥満前段階' } },
  japan: { under: { en: 'Low weight', es: 'Bajo peso', ar: 'وزن منخفض', ja: '低体重（やせ）' } },
};
export const clsName = (n: NormId, c: Cls, lang: Lang) => CLS_OVERRIDE[n]?.[c]?.[lang] ?? CLS[c][lang];
export const genericCls = (c: Cls, lang: Lang) => CLS[c][lang];

export const ORIGIN_NAME: Record<Origin, L4> = {
  global: { en: 'Europe, Americas, Africa… (WHO)', es: 'España, América Latina… (OMS)', ar: 'الدول العربية ومعظم العالم', ja: '欧米など多くの国（WHO）' },
  uk: { en: 'UK, white European background', es: 'Reino Unido, origen europeo blanco', ar: 'المملكة المتحدة، أصل أوروبي أبيض', ja: '英国（欧州系）' },
  ukLower: { en: 'UK, Asian, Black or Middle Eastern background', es: 'Reino Unido, origen asiático, negro o de Oriente Medio', ar: 'المملكة المتحدة، أصل آسيوي أو أفريقي أو شرق أوسطي', ja: '英国（アジア系・アフリカ系・中東系）' },
  japan: { en: 'Japan', es: 'Japón', ar: 'اليابان', ja: '日本' },
  china: { en: 'China', es: 'China', ar: 'الصين', ja: '中国' },
  korea: { en: 'South Korea', es: 'Corea del Sur', ar: 'كوريا الجنوبية', ja: '韓国' },
  india: { en: 'Living in India or South Asia', es: 'Residente en India o sur de Asia', ar: 'مقيم في الهند أو جنوب آسيا', ja: 'インド・南アジア在住' },
  asia: { en: 'Other Asian country', es: 'Otro país asiático', ar: 'بلد آسيوي آخر', ja: 'その他のアジア' },
};

export const FORMULA_NAME: Record<FormulaId, L4> = {
  devine: { en: 'Devine (1974)', es: 'Devine (1974)', ar: 'Devine (1974)', ja: 'Devine式（1974年）' },
  robinson: { en: 'Robinson (1983)', es: 'Robinson (1983)', ar: 'Robinson (1983)', ja: 'Robinson式（1983年）' },
  miller: { en: 'Miller (1983)', es: 'Miller (1983)', ar: 'Miller (1983)', ja: 'Miller式（1983年）' },
  hamwi: { en: 'Hamwi (1964)', es: 'Hamwi (1964)', ar: 'Hamwi (1964)', ja: 'Hamwi式（1964年）' },
};

export const CHILD_CLS: Record<ChildCls, L4> = {
  severeThin: { en: 'Severe thinness', es: 'Delgadez severa', ar: 'نحافة شديدة', ja: '重度のやせ' },
  thin: { en: 'Thinness', es: 'Delgadez', ar: 'نحافة', ja: 'やせ' },
  normal: { en: 'Normal for age', es: 'Normal para la edad', ar: 'طبيعي بالنسبة للعمر', ja: '年齢相応（標準）' },
  over: { en: 'Overweight', es: 'Sobrepeso', ar: 'زيادة الوزن', ja: '過体重' },
  obese: { en: 'Obesity', es: 'Obesidad', ar: 'سمنة', ja: '肥満' },
};

export const SEX_NAME: Record<'m' | 'f', L4> = {
  m: { en: 'Man', es: 'Hombre', ar: 'رجل', ja: '男性' },
  f: { en: 'Woman', es: 'Mujer', ar: 'امرأة', ja: '女性' },
};
