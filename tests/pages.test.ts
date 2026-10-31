/** Content checks run on every text file before the build (the same rules as check-snippets, check-trame and
 *  check-unique, early and per language). Run one language: LANG_ONLY=es npx vitest run tests/pages.test.ts */
import { describe, it, expect } from 'vitest';
import { GUIDES, HOME } from '../src/lib/pages';
import { helpers } from '../src/lib/helpers';
import { LANGS, type Lang } from '../src/lib/format';
import { TOOL_KINDS } from '../src/lib/tool-specs';

const only = process.env.LANG_ONLY as Lang | undefined;
const langs = LANGS.filter((l) => !only || l === only);
const cjk = (l: Lang) => l === 'ja';
const strip = (s: string) => s.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const words = (s: string, l: Lang) => (cjk(l) ? strip(s).replace(/\s/g, '').length / 2.5 : strip(s).split(/\s+/).filter(Boolean).length);
const BANNED = [/—/, /NaN/, /undefined/, /Infinity/, /\[object/, /lorem/i, /\bTODO\b/, /skeleton/i];
const BANNED_EN = [/\bdelve\b/i, /\bin today's\b/i, /\bit is important to note\b/i, /\bcomprehensive guide\b/i, /\bunlock\b/i, /\bnavigate the\b/i];

function snippet(l: Lang, title: string, desc: string, where: string) {
  const [tmin, tmax, dmin, dmax] = cjk(l) ? [24, 40, 70, 120] : [50, 60, 150, 160];
  expect(title.length, `${where} title "${title}" ${title.length}`).toBeGreaterThanOrEqual(tmin);
  expect(title.length, `${where} title "${title}" ${title.length}`).toBeLessThanOrEqual(tmax);
  expect(desc.length, `${where} description ${desc.length}: ${desc}`).toBeGreaterThanOrEqual(dmin);
  expect(desc.length, `${where} description ${desc.length}: ${desc}`).toBeLessThanOrEqual(dmax);
  expect(title, `${where} title must carry the year`).toMatch(/2026/);
  expect(/^(how|what|why|calculator|about|guide|japan|us |uk |the )/i.test(title), `${where} title opens on a generic word or a country`).toBe(false);
}
function faqs(l: Lang, list: { q: string; a: string }[], min: number, max: number, where: string) {
  expect(list.length, `${where} FAQ count`).toBeGreaterThanOrEqual(min);
  expect(list.length, `${where} FAQ count`).toBeLessThanOrEqual(max);
  for (const f of list) {
    const n = cjk(l) ? strip(f.a).replace(/\s/g, '').length : words(f.a, l);
    const [a, b] = cjk(l) ? [120, 280] : [40, 90];
    expect(n, `${where} FAQ "${f.q}" answer length ${n}`).toBeGreaterThanOrEqual(a);
    expect(n, `${where} FAQ "${f.q}" answer length ${n}`).toBeLessThanOrEqual(b);
  }
}
function clean(html: string, where: string, l: Lang) {
  for (const b of BANNED) expect(b.test(strip(html)), `${where} contains ${b}`).toBe(false);
  if (l === 'en') for (const b of BANNED_EN) expect(b.test(html), `${where} contains ${b}`).toBe(false);
  for (const m of html.matchAll(/<!--mini:([a-z]+)/g)) expect(TOOL_KINDS, `${where} mini ${m[1]}`).toContain(m[1]);
}

const allQ = new Map<string, string>();
for (const l of langs) {
  describe(`content ${l}`, () => {
    const h = helpers(l);
    it('home', () => {
      const x = HOME[l];
      expect(x, `no home in ${l}`).toBeTruthy();
      snippet(l, x!.title, x!.description, `${l}/home`);
      faqs(l, x!.faqs, 6, 8, `${l}/home`);
      expect(words(x!.resume, l), `${l}/home resume`).toBeGreaterThanOrEqual(120);
      const body = x!.body(h);
      clean(body + x!.resume + x!.intro + JSON.stringify(x!.faqs), `${l}/home`, l);
      const total = words(body + x!.resume + x!.intro + x!.faqs.map((f) => f.q + ' ' + f.a).join(' '), l);
      expect(total, `${l}/home words (2000 needed on the page, tool and tables help)`).toBeGreaterThanOrEqual(1750);
    });
    for (const g of GUIDES) {
      it(g.id, () => {
        const p = g[l];
        expect(p, `${l}/${g.id} missing`).toBeTruthy();
        const w = `${l}/${g.id}`;
        expect(p!.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        snippet(l, p!.title, p!.description, w);
        const body = p!.body(h);
        const n = words(body + p!.resume, l);
        faqs(l, p!.faqs, 3, n >= 1200 ? 8 : 5, w);
        expect(words(p!.resume, l), `${w} resume`).toBeGreaterThanOrEqual(120);
        expect(n, `${w} words`).toBeGreaterThanOrEqual(550);
        clean(body + p!.resume + p!.intro + JSON.stringify(p!.faqs), w, l);
        for (const f of p!.faqs) {
          const k = f.q.trim().toLowerCase();
          expect(allQ.has(k) ? allQ.get(k) : w, `duplicate FAQ question "${f.q}"`).toBe(w);
          allQ.set(k, w);
        }
        for (const r of g.related) expect(GUIDES.some((x) => x.id === r)).toBe(true);
      });
    }
    it('unique slugs and titles', () => {
      const ps = GUIDES.map((g) => g[l]!).filter(Boolean);
      expect(new Set(ps.map((p) => p.slug)).size).toBe(ps.length);
      expect(new Set(ps.map((p) => p.title)).size).toBe(ps.length);
      expect(new Set(ps.map((p) => p.description)).size).toBe(ps.length);
    });
  });
}
