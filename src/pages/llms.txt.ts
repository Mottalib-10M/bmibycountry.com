/** llms.txt (RECETTE §21), generated from the page registry. */
import { GUIDES } from '../lib/pages';
import { SITE_URL, LAST_UPDATED, SITE_NAMES } from '../data/site-config';
import { route, hasRoute, LOCALES } from '../i18n/routes';
import { GROUPS } from '../i18n/nav';
export function GET() {
  const lines = [
    `# ${SITE_NAMES.en}`, '',
    `> Body mass index read against the official cut-offs of eight bodies side by side: WHO (18.5, 25, 30), the WHO Asian action points of 2004 (23, 27.5), China's WS/T 428-2013 (24, 28), Japan's JASSO grades (25 = obesity), Korea's KSSO 2022 (23, 25), the 2009 Indian consensus (23, 25) and the UK's NICE NG246 with its lower thresholds for South Asian, Chinese, other Asian, Middle Eastern, Black African and African-Caribbean backgrounds. Ideal weight by the Devine, Robinson, Miller and Hamwi equations and the healthy BMI range; WHO BMI-for-age (5 to 19 years) for children; Japan's target BMI by age (Dietary Reference Intakes 2025). In English, Spanish, Arabic and Japanese. Independent site published by Radif Partners: a screening estimate, not medical advice. Last updated ${LAST_UPDATED}.`, '',
    ...GROUPS.flatMap((g) => [`## ${g.long.en}`, ...GUIDES.filter((p) => p.group === g.id && p.en).map((p) => `- [${p.en!.nav}](${SITE_URL}${route(p.id, 'en')}): ${p.en!.card}${LOCALES.filter((l) => l !== 'en' && hasRoute(p.id, l)).map((l) => ` (${l}: ${SITE_URL}${route(p.id, l)})`).join('')}`), '']),
    '## About', `- [How we calculate](${SITE_URL}${route('method', 'en')})`, `- [About](${SITE_URL}${route('about', 'en')})`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
