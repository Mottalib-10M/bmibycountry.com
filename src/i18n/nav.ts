import { route, hasRoute, type Locale } from './routes';
import { GUIDES, guideById } from '../lib/pages';
import type { Group } from '../lib/page-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  en: { home: 'BMI by country', method: 'How we calculate', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
  es: { home: 'IMC por país', method: 'Cómo calculamos', about: 'Sobre nosotros', widget: 'Insertar la calculadora', contact: 'Contacto', editorial: 'Política editorial', privacy: 'Privacidad', terms: 'Aviso legal', cookies: 'Cookies' },
  ar: { home: 'مؤشر كتلة الجسم حسب البلد', method: 'طريقة الحساب', about: 'من نحن', widget: 'تضمين الحاسبة', contact: 'اتصل بنا', editorial: 'السياسة التحريرية', privacy: 'الخصوصية', terms: 'الإشعار القانوني', cookies: 'ملفات تعريف الارتباط' },
  ja: { home: '国別BMI', method: '計算方法', about: '運営者情報', widget: 'ツールの埋め込み', contact: 'お問い合わせ', editorial: '編集方針', privacy: 'プライバシー', terms: '法的事項', cookies: 'Cookie' },
};
/** Menu labels: one or two words, so the top menu holds on one line (RECETTE §10.3). */
export const GROUPS: Array<{ id: Group; label: Record<Locale, string>; long: Record<Locale, string> }> = [
  { id: 'bmi', label: { en: 'BMI', es: 'IMC', ar: 'المؤشر', ja: 'BMI' }, long: { en: 'BMI charts and groups', es: 'Tablas y grupos de IMC', ar: 'جداول المؤشر والفئات', ja: 'BMIの表と対象別' } },
  { id: 'norms', label: { en: 'Norms', es: 'Normas', ar: 'المعايير', ja: '各国基準' }, long: { en: 'National cut-offs', es: 'Umbrales por país', ar: 'العتبات حسب البلد', ja: '国別の判定基準' } },
  { id: 'ideal', label: { en: 'Ideal weight', es: 'Peso ideal', ar: 'الوزن المثالي', ja: '標準体重' }, long: { en: 'Ideal weight', es: 'Peso ideal', ar: 'الوزن المثالي', ja: '標準体重・理想体重' } },
];
export const label = (id: string, lang: Locale = 'en') => CORE[lang][id] ?? guideById(id)?.[lang]?.nav ?? guideById(id)?.en?.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const inGroup = (g: Group, lang: Locale): NavLink[] => GUIDES.filter((p) => p.group === g && hasRoute(p.id, lang)).map((p) => link(p.id, lang));
export function navCategories(lang: Locale, short = true): NavCategory[] {
  return GROUPS.map((g) => ({ label: short ? g.label[lang] : g.long[lang], links: inGroup(g.id, lang) })).filter((c) => c.links.length);
}
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...navCategories(lang, false),
  { label: ({ en: 'This site', es: 'El sitio', ar: 'عن الموقع', ja: 'このサイト' })[lang], links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
];
export const popularLinks = (lang: Locale): NavLink[] => ['bmi-chart', 'ideal-weight', 'asian-bmi', 'bmi-children'].filter((id) => hasRoute(id, lang)).map((id) => link(id, lang));
