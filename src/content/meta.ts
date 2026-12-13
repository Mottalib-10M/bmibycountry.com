/** Every content page of the site: what it calculates, where it sits in the menu, what it links to. The texts are in
 *  src/content/<lang>/<id>.ts. 13 pages per language with the home (RECETTE §3: 100 HTML pages at most in all). */
import type { PageMeta } from '../lib/page-types';
const ALL_NORMS = ['who-trs894', 'who-asia-2004', 'nice-ng246', 'japan-mhlw-bmi', 'china-wst428', 'korea-ksso-2022', 'india-2009'];
const IDEAL = ['pai-2000', 'robinson-1983', 'miller-1983', 'japan-mhlw-bmi', 'who-trs894'];
export const META: PageMeta[] = [
  { id: 'bmi-chart', group: 'bmi', order: 10, tool: 'range', related: ['healthy-bmi', 'ideal-weight-chart', 'bmi-cutoffs-by-country', 'bmi-women', 'bmi-men'], sources: ['who-trs894', 'nice-ng246', 'who-asia-2004', 'japan-mhlw-bmi'] },
  { id: 'healthy-bmi', group: 'bmi', order: 20, tool: 'range', toolArg: { h: 165, ft: 5, inch: 5 }, related: ['bmi-chart', 'bmi-by-age', 'asian-bmi', 'ideal-weight'], sources: ['who-trs894', 'who-factsheet', 'nice-ng246', 'japan-dri-2025'] },
  { id: 'bmi-women', group: 'bmi', order: 30, tool: 'bmi', toolArg: { sex: 'f', h: 163, w: 62, lb: 137, ft: 5, inch: 4 }, related: ['ideal-weight-women', 'bmi-men', 'bmi-by-age', 'bmi-chart'], sources: ['who-trs894', 'nice-ng246', 'japan-dri-2025'] },
  { id: 'bmi-men', group: 'bmi', order: 40, tool: 'bmi', toolArg: { sex: 'm', h: 176, w: 80, lb: 176, ft: 5, inch: 9 }, related: ['ideal-weight-men', 'bmi-women', 'bmi-by-age', 'bmi-chart'], sources: ['who-trs894', 'nice-ng246', 'korea-ksso-2022'] },
  { id: 'bmi-by-age', group: 'bmi', order: 50, tool: 'bmi', toolArg: { age: 68 }, related: ['bmi-children', 'healthy-bmi', 'bmi-women', 'bmi-men'], sources: ['japan-dri-2025', 'nice-ng246', 'who-5-19', 'who-trs894'] },
  { id: 'bmi-children', group: 'bmi', order: 60, tool: 'child', related: ['bmi-by-age', 'bmi-chart', 'healthy-bmi'], sources: ['who-5-19', 'who-factsheet'] },
  { id: 'asian-bmi', group: 'norms', order: 70, tool: 'bmi', toolArg: { origin: 'asia' }, related: ['bmi-cutoffs-by-country', 'healthy-bmi', 'bmi-chart'], sources: ['who-asia-2004', 'nice-ng246', 'japan-mhlw-bmi', 'china-wst428', 'korea-ksso-2022', 'india-2009'] },
  { id: 'bmi-cutoffs-by-country', group: 'norms', order: 80, tool: 'range', toolArg: { origin: 'korea' }, related: ['asian-bmi', 'bmi-chart', 'healthy-bmi'], sources: ALL_NORMS },
  { id: 'ideal-weight', group: 'ideal', order: 90, tool: 'ideal', related: ['ideal-weight-chart', 'ideal-weight-women', 'ideal-weight-men', 'healthy-bmi'], sources: IDEAL },
  { id: 'ideal-weight-women', group: 'ideal', order: 100, tool: 'ideal', toolArg: { sex: 'f', h: 163, ft: 5, inch: 4 }, related: ['ideal-weight', 'bmi-women', 'ideal-weight-chart'], sources: IDEAL },
  { id: 'ideal-weight-men', group: 'ideal', order: 110, tool: 'ideal', toolArg: { sex: 'm', h: 178, ft: 5, inch: 10 }, related: ['ideal-weight', 'bmi-men', 'ideal-weight-chart'], sources: IDEAL },
  { id: 'ideal-weight-chart', group: 'ideal', order: 120, tool: 'ideal', toolArg: { h: 175, ft: 5, inch: 9 }, related: ['ideal-weight', 'bmi-chart', 'ideal-weight-women', 'ideal-weight-men'], sources: IDEAL },
];
