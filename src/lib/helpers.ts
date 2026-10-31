/** Writing tools (`Helpers`) passed to the body of every page, bound to its language. */
import { route, hasRoute, ROUTES } from '../i18n/routes';
import type { Helpers, MiniOpts } from './page-types';
import { formatNumber, type Lang } from './format';
import { makeKit } from './kit';
import P from '../data/params-2026.json';
import { NORM_ORDER, bandRange, overweightFrom, obesityFrom, hasOverweightBand, weightFrom, type NormId } from './engine/bmi';
import { NORM_SHORT } from '../i18n/labels';
import { bandText, wt, ht, dec } from './fmt';

const H: Record<string, Record<Lang, string>> = {
  norm: { en: 'Norm', es: 'Norma', ar: 'المعيار', ja: '基準' },
  under: { en: 'Underweight', es: 'Bajo peso', ar: 'نقص الوزن', ja: '低体重' },
  normal: { en: 'Normal', es: 'Normal', ar: 'طبيعي', ja: '普通体重' },
  over: { en: 'Overweight', es: 'Sobrepeso', ar: 'زيادة الوزن', ja: '過体重' },
  obese: { en: 'Obesity from', es: 'Obesidad desde', ar: 'السمنة من', ja: '肥満' },
  none: { en: 'no band', es: 'sin tramo', ar: 'لا فئة', ja: '区分なし' },
  height: { en: 'Height', es: 'Altura', ar: 'الطول', ja: '身長' },
};
/** Every norm's bands side by side, generated from params-2026.json. */
export function cutTable(lang: Lang, norms: NormId[] = NORM_ORDER, caption?: string) {
  const rows = norms.map((n) => {
    const u = bandRange(n, 'under'), nm = bandRange(n, 'normal');
    const over = hasOverweightBand(n) ? bandText(overweightFrom(n), obesityFrom(n), lang) : H.none[lang];
    return [NORM_SHORT[n][lang], bandText(u.from, u.to, lang), bandText(nm.from, nm.to, lang), over, `≥\u00a0${dec(obesityFrom(n), 1, lang)}`];
  });
  return table([H.norm[lang], H.under[lang], H.normal[lang], H.over[lang], H.obese[lang]], rows, caption, ['l', 'r', 'r', 'r', 'r'], lang);
}
/** Height × weight chart: for each height, the lowest weight that reaches each BMI cut-off given. */
export function heightChart(lang: Lang, heightsCm: number[], cuts: Array<{ bmi: number; label: string }>, imperial = false, caption?: string) {
  const rows = heightsCm.map((h) => [ht(h, imperial, lang), ...cuts.map((c) => wt(weightFrom(c.bmi, h), imperial, lang))]);
  return table([H.height[lang], ...cuts.map((c) => c.label)], rows, caption, ['l', ...cuts.map(() => 'r' as const)], lang);
}

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');
type Src = { url: string; label: Record<Lang, string> };
const RAW = (P as unknown as { sources: Record<string, Src> }).sources;
export const SOURCES: Record<string, { url: string; label: string }> = Object.fromEntries(Object.entries(RAW).map(([k, v]) => [k, { url: v.url, label: v.label.en }]));
export const sourceOf = (key: string, lang: Lang) => { const s = RAW[key]; if (!s) throw new Error(`Unknown source ${key}`); return { name: s.label[lang] ?? s.label.en, url: s.url }; };
export function table(headers: string[], rows: Array<Array<string | number>>, caption?: string, align: Array<'l' | 'r'> = [], lang: Lang = 'en', primaryRow = -1) {
  const al = (i: number) => (align[i] === 'r' ? 'text-end' : 'text-start');
  return `<div class="not-prose my-6 overflow-x-auto"><table class="journal w-full text-sm">${caption ? `<caption class="mb-2 text-start text-sm text-navy-700">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, k) => `<tr${k === primaryRow ? ' class="is-primary"' : ''}>${r.map((c, i) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${typeof c === 'number' ? esc(formatNumber(c, 0, lang)) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
export const ext = (url: string, text: string) => `<a href="${url}" target="_blank" rel="nofollow noopener noreferrer">${text}</a>`;
export const box = (title: string, html: string) => `<aside class="boxnote not-prose"><p class="boxnote-title">${title}</p><div class="text-navy-800">${html}</div></aside>`;
export const mini = (kind: string, arg?: MiniOpts) => `<!--mini:${kind}${arg === undefined ? '' : `|${Buffer.from(JSON.stringify(arg)).toString('base64')}`}-->`;
export function helpers(lang: Lang = 'en'): Helpers {
  const link = (id: string, text: string) => {
    if (!ROUTES.some((r) => r.id === id)) { if (process.env.VITEST) throw new Error(`Unknown page id in link: ${id}`); return text; }
    return `<a href="${route(id, hasRoute(id, lang) ? lang : 'en')}">${text}</a>`;
  };
  const src = (key: string, text?: string) => { const s = sourceOf(key, lang); return ext(s.url, text ?? s.name); };
  return { ...makeKit(lang), lang, a: link, table: (hd, rows, cap, al) => table(hd, rows, cap, al, lang), src, box, mini,
    cutTable: (norms, cap) => cutTable(lang, norms, cap), heightChart: (hs, cuts, imp, cap) => heightChart(lang, hs, cuts, imp, cap) };
}
