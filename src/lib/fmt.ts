/** Display formats by language: BMI with one decimal, kilograms with one decimal, pounds whole, centimetres whole. */
import { formatNumber, formatDecimal, formatPercent, displayDate, type Lang } from './format';
import { kgToLb, cmToFtIn } from './engine/bmi';

const U: Record<Lang, { kg: string; lb: string; cm: string; yr: string }> = {
  en: { kg: 'kg', lb: 'lb', cm: 'cm', yr: 'years' },
  es: { kg: 'kg', lb: 'lb', cm: 'cm', yr: 'años' },
  ar: { kg: 'كغ', lb: 'رطل', cm: 'سم', yr: 'سنة' },
  ja: { kg: 'kg', lb: 'lb', cm: 'cm', yr: '歳' },
};
export const unitsOf = (lang: Lang) => U[lang];
export const b1 = (x: number, lang: Lang = 'en') => formatNumber(Math.round(x * 10) / 10, 1, lang);
export const kg = (x: number, lang: Lang = 'en') => `${formatNumber(Math.round(x * 10) / 10, 1, lang)} ${U[lang].kg}`;
export const lb = (xKg: number, lang: Lang = 'en') => `${formatNumber(Math.round(kgToLb(xKg)), 0, lang)} ${U[lang].lb}`;
/** Weight in the unit system chosen. */
export const wt = (xKg: number, imperial: boolean, lang: Lang = 'en') => (imperial ? lb(xKg, lang) : kg(xKg, lang));
/** Range of weights "53.5–71.9 kg". */
export const wRange = (a: number, b: number, imperial: boolean, lang: Lang = 'en') => imperial
  ? `${formatNumber(Math.round(kgToLb(a)), 0, lang)}–${formatNumber(Math.round(kgToLb(b)), 0, lang)} ${U[lang].lb}`
  : `${formatNumber(Math.round(a * 10) / 10, 1, lang)}–${formatNumber(Math.round(b * 10) / 10, 1, lang)} ${U[lang].kg}`;
export const cm = (x: number, lang: Lang = 'en') => `${formatNumber(Math.round(x), 0, lang)} ${U[lang].cm}`;
export const ftIn = (xCm: number) => { const v = cmToFtIn(xCm); return `${v.ft}′${v.inch}″`; };
export const ht = (xCm: number, imperial: boolean, lang: Lang = 'en') => (imperial ? ftIn(xCm) : cm(xCm, lang));
export const dec = (x: number, d = 2, lang: Lang = 'en') => formatDecimal(x, d, lang);
export const num = (x: number, d = 0, lang: Lang = 'en') => formatNumber(x, d, lang);
export const pct = (x: number, d = 0, lang: Lang = 'en') => formatPercent(x, d, lang);
export const day = (iso: string, lang: Lang = 'en') => displayDate(iso.slice(0, 10), lang);
/** BMI band written as a range "18.5–24.9" (upper bound shown as the published one-decimal value below the cut-off). */
export const bandText = (from: number, to: number | null, lang: Lang = 'en') => to === null ? `≥ ${formatDecimal(from, 1, lang)}` : from === 0 ? `< ${formatDecimal(to, 1, lang)}` : `${formatDecimal(from, 1, lang)}–${formatDecimal(Math.round((to - 0.1) * 10) / 10, 1, lang)}`;
