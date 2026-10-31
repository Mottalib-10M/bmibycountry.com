/** Registry: the metadata of src/content/meta.ts joined to the text files src/content/<lang>/<id>.ts. */
import type { GuideDef, PageText, HomeText } from './page-types';
import { LANGS, type Lang } from './format';
import { META } from '../content/meta';

const files = import.meta.glob<{ default: PageText | HomeText }>(['../content/*/*.ts', '!../content/*/_*.ts'], { eager: true });
const text: Record<string, Partial<Record<Lang, PageText>>> = {};
export const HOME: Partial<Record<Lang, HomeText>> = {};
for (const [f, m] of Object.entries(files)) {
  const parts = f.split('/');
  const lang = parts[parts.length - 2] as Lang;
  const id = parts[parts.length - 1].replace(/\.ts$/, '');
  if (!LANGS.includes(lang)) continue;
  if (id === 'home') { HOME[lang] = m.default as HomeText; continue; }
  if (!META.some((p) => p.id === id)) throw new Error(`${f}: no entry "${id}" in src/content/meta.ts`);
  (text[id] ??= {})[lang] = m.default as PageText;
}
export const GUIDES: GuideDef[] = META.map((m) => ({ ...m, ...text[m.id] })).sort((a, b) => a.order - b.order);
export const guideById = (id: string) => GUIDES.find((p) => p.id === id);
export const guidesIn = (lang: Lang) => GUIDES.filter((p) => !!p[lang]);
/** First page that carries a calculator (in that language): the target of a mini-simulator's link. */
export const pageOfTool = (kind: string, lang: Lang = 'en') => GUIDES.find((p) => p.tool === kind && !!p[lang])?.id;
