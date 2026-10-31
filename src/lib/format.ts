/** Formatage localisé, une locale par langue (RECETTE §4) : en → en-GB, es → es-ES (virgule décimale),
 *  ar → arabe à chiffres latins, ja → ja-JP. Jamais d'interpolation brute d'un nombre. */
export type Lang = 'en' | 'es' | 'ar' | 'ja';
export const LANGS: Lang[] = ['en', 'es', 'ar', 'ja'];
export const NUM_TAG: Record<Lang, string> = { en: 'en-GB', es: 'es-ES', ar: 'ar-u-nu-latn', ja: 'ja-JP' };
const cache = new Map<string, Intl.NumberFormat>();
function nf(opts: Intl.NumberFormatOptions, lang: Lang = 'en'): Intl.NumberFormat {
  const k = lang + JSON.stringify(opts);
  if (!cache.has(k)) cache.set(k, new Intl.NumberFormat(NUM_TAG[lang], opts));
  return cache.get(k)!;
}
const clean = (s: string) => s.replace(/[‎‏؜]/g, '').replace(/\s/g, ' ');
export function formatNumber(value: number, decimals = 0, lang: Lang = 'en'): string {
  return clean(nf({ minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value));
}
/** Nombre tiré des paramètres : décimales utiles seulement (18,5 · 27.5 · 25). */
export function formatDecimal(value: number, max = 2, lang: Lang = 'en'): string {
  return clean(nf({ maximumFractionDigits: max }, lang).format(value));
}
/** Pourcentage : collé en anglais et en japonais, précédé d'une insécable en espagnol et en arabe. */
export function formatPercent(value: number, decimals = 1, lang: Lang = 'en'): string {
  const s = clean(nf({ style: 'percent', minimumFractionDigits: decimals, maximumFractionDigits: decimals }, lang).format(value)).replace(/\s?%/, '%');
  return lang === 'es' || lang === 'ar' ? s.replace('%', ' %') : s;
}
/** Chiffres arabes (٠١٢…, ۰۱۲…) et séparateurs arabes ramenés aux chiffres latins avant lecture. */
export function latinDigits(input: string): string {
  return input.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06f0)).replace(/٫/g, '.').replace(/٬/g, ',').replace(/[０-９]/g, (c) => String(c.charCodeAt(0) - 0xff10)).replace(/．/g, '.');
}
export function parseLocaleNumber(input: string): number {
  const cleaned = latinDigits(input).replace(/[^\d.,-]/g, '');
  const lastComma = cleaned.lastIndexOf(','), lastDot = cleaned.lastIndexOf('.');
  let s = cleaned;
  if (lastComma > lastDot) s = /^-?\d{1,3}(,\d{3})+$/.test(cleaned) ? cleaned.replace(/,/g, '') : cleaned.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) s = cleaned.replace(/\./g, '');
  else s = cleaned.replace(/,/g, '');
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}
/** Date en toutes lettres dans la langue de la page. UTC forcé. */
export function displayDate(iso: string, langTag: string): string {
  const tag = langTag.startsWith('ar') ? 'ar-u-ca-gregory-nu-latn' : langTag.startsWith('en') ? 'en-GB' : langTag.startsWith('es') ? 'es-ES' : langTag.startsWith('ja') ? 'ja-JP' : langTag;
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
