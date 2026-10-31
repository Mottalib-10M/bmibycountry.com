/**
 * One page = one metadata entry (src/content/meta.ts) + one text file per language (src/content/<lang>/<id>.ts,
 * default export a PageText). Routes, menus, footer, sitemap, hreflang, schemas and internal links read these alone.
 */
import type { Kit } from './kit';
import type { Lang } from './format';

export interface FAQ { q: string; a: string }
export interface MiniOpts { /** title */ t?: string; /** ids of the fields shown */ p?: string[]; /** default values */ d?: Record<string, number | string>; /** link text */ c?: string }

export interface Helpers extends Kit {
  lang: Lang;
  /** Internal link by page id, in the language of the page. */
  a: (id: string, text: string) => string;
  /** Table; numbers are formatted, strings are inserted as HTML. */
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  /** Link to a source of params-2026.json (key), with optional text. */
  src: (key: string, text?: string) => string;
  /** Ruled note. */
  box: (title: string, html: string) => string;
  /** Inline mini-simulator built on a calculator of tool-specs.ts. */
  mini: (kind: string, opts?: MiniOpts) => string;
  /** Table of every norm's BMI bands (or the norms given), generated from the parameters. */
  cutTable: (norms?: import('./engine/bmi').NormId[], caption?: string) => string;
  /** Height × weight chart: for each height (cm), the lowest weight reaching each BMI cut-off. */
  heightChart: (heightsCm: number[], cuts: Array<{ bmi: number; label: string }>, imperial?: boolean, caption?: string) => string;
}

export type Group = 'bmi' | 'norms' | 'ideal';

export interface PageText {
  /** URL segment, lowercase latin letters and dashes, no year. */
  slug: string;
  nav: string; card: string;
  /** 50 to 60 characters (ja: 24 to 40), key term first, year included. */
  title: string;
  /** 150 to 160 characters (ja: 70 to 120). */
  description: string;
  h1: string; intro: string;
  /** ONE paragraph of 120 words or more (ja: 300 characters or more): the direct answer with the figures. */
  resume: string;
  faqs: FAQ[];
  body: (h: Helpers) => string;
  /** Overrides of the calculator defaults for this language. */
  toolArg?: Record<string, number | string>;
}
export interface PageMeta {
  id: string; group: Group; order: number;
  /** Calculator at the top: a key of tool-specs.ts. */
  tool: string;
  toolArg?: Record<string, number | string>;
  related: string[];
  /** Keys of params-2026.json > sources. */
  sources: string[];
}
export interface HomeText {
  title: string; description: string; h1: string; intro: string; resume: string; trust: string;
  faqs: FAQ[]; body: (h: Helpers) => string; toolArg?: Record<string, number | string>;
}
export interface GuideDef extends PageMeta { en?: PageText; es?: PageText; ar?: PageText; ja?: PageText }
