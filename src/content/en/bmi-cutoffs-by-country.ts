import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const x: PageText = {
  slug: 'bmi-cutoffs-by-country', nav: 'Cut-offs by country', card: 'Eight official scales, their dates and their reasons',
  title: 'BMI Cut-offs by Country 2026: Eight Official Scales Compared',
  description: 'BMI cut-offs by country in 2026: the WHO scale, NICE in the UK, Japan, China, Korea, India and the WHO Asian points, with the year and body behind each.',
  h1: 'BMI cut-offs by country',
  intro: 'Choose a country or background and a height: the calculator gives the healthy weight and the weights where each scale places overweight and obesity.',
  resume: `Eight scales cover almost every official use of BMI for adults in 2026. The World Health Organization’s classification of 2000 is the default in Europe, the Americas, Africa, Oceania and the Middle East: overweight from ${K.dec(K.overFrom('who'), 0)}, obesity from ${K.dec(K.obeseFrom('who'), 0)}. The WHO expert consultation of 2004 added action points for Asian populations at ${K.dec(K.overFrom('whoAsia'), 0)} and ${K.dec(K.obeseFrom('whoAsia'), 1)}. The United Kingdom follows WHO for people of white European background and uses those lower points for people of Asian, Middle Eastern or Black background, under NICE guideline NG246. Japan’s grades place obesity at ${K.dec(K.obeseFrom('japan'), 0)} with no overweight step. China’s standard of 2013 sets ${K.dec(K.overFrom('china'), 0)} and ${K.dec(K.obeseFrom('china'), 0)}. Korea’s guideline of 2022 and India’s consensus of 2009 both use ${K.dec(K.overFrom('korea'), 0)} and ${K.dec(K.obeseFrom('korea'), 0)}. Every scale agrees that ${K.band('who', 'under')} is underweight, India excepted at ${K.dec(K.P.norms.india.bands[0].upTo as number, 0)}, and that ${K.dec(K.P.norms.who.bands[0].upTo as number, 1)} to ${K.dec(K.overFrom('korea') - 0.1, 1)} is healthy. The disagreement lies between ${K.dec(K.overFrom('korea'), 0)} and ${K.dec(K.obeseFrom('who'), 0)}.`,
  faqs: [
    { q: 'Which countries use the WHO BMI scale?', a: 'Most of them. The United States, Canada, the European Union countries, Australia, New Zealand, Latin America, Africa and the Gulf states use the WHO bands as written, sometimes with a national name for each class. The exceptions on this page are those that published their own lines: Japan, China, Korea and India, plus the UK for some backgrounds.' },
    { q: 'Why do countries not agree on one BMI scale?', a: 'Because BMI is a proxy for body fat and its effects, and the link between BMI and disease is not the same in every population. Each scale was set where the risk of diabetes and high blood pressure starts to rise clearly in the people that country’s data describe. The WHO scale is kept for comparisons between countries.' },
    { q: 'Do the cut-offs change from year to year?', a: 'Rarely. The WHO scale dates from 2000, the Asian action points from 2004, China’s standard from 2013, India’s consensus from 2009. Korea updated its guideline in 2022 and NICE published NG246 in 2025. This site checks every source at least once a year and dates each review.' },
  ],
  body: (h) => {
    const meta: Array<[import('../../lib/engine/bmi').NormId, string, string, string]> = [
      ['who', 'World Health Organization', '2000', 'Default almost everywhere'],
      ['whoAsia', 'WHO expert consultation', '2004', 'Asian countries without a scale of their own'],
      ['nice', 'NICE, England and Wales', '2025', 'UK, white European background'],
      ['niceLower', 'NICE, England and Wales', '2025', 'UK, Asian, Middle Eastern, Black background'],
      ['japan', 'JASSO, Ministry of Health', '2022', 'Japan'],
      ['china', 'National Health Commission', '2013', 'China'],
      ['korea', 'Korean Society for the Study of Obesity', '2022', 'South Korea'],
      ['india', 'Expert consensus', '2009', 'India'],
    ];
    const rows = meta.map(([n, body, year, who]) => [h.normShort(n), body, year, who]);
    const H = 170;
    const w = h.NORM_ORDER.map((n) => [h.normShort(n), h.kg(h.healthy(n, H).max), h.hasOver(n) ? h.kg(h.weightFrom(h.overFrom(n), H)) : 'no band', h.kg(h.weightFrom(h.obeseFrom(n), H))]);
    return `
<h2>All the cut-offs in one table</h2>
${h.cutTable(undefined, 'Adult BMI bands, kg/m².')}
<h2>Who sets each scale, and for whom</h2>
${h.table(['Scale', 'Published by', 'Version', 'Used for'], rows, undefined, ['l', 'l', 'r', 'l'])}
<p>Sources: ${h.src('who-trs894', 'WHO TRS 894')}, ${h.src('who-asia-2004', 'WHO 2004')}, ${h.src('nice-ng246', 'NICE NG246')}, ${h.src('japan-mhlw-bmi', 'MHLW Japan')}, ${h.src('china-wst428', 'WS/T 428-2013')}, ${h.src('korea-ksso-2022', 'KSSO 2022')}, ${h.src('india-2009', 'Misra 2009')}.</p>
<h2>What the lines mean at one height</h2>
<p>At ${h.cm(H)}, the eight scales put the end of healthy weight, the start of overweight and the start of obesity at these weights:</p>
${h.table(['Scale', 'Healthy up to', 'Overweight from', 'Obesity from'], w, undefined, ['l', 'r', 'r', 'r'])}
<p>Between the strictest and the most lenient scale, the start of obesity moves by ${h.num(h.weightFrom(h.obeseFrom('who'), H) - h.weightFrom(h.obeseFrom('korea'), H))} kilograms for the same person.</p>
<h2>Labels differ as much as numbers</h2>
<p>The words matter as much as the lines. WHO calls ${h.band('who', 'over')} pre-obesity, and most countries translate it as overweight. Korea uses pre-obesity for its band of ${h.band('korea', 'over')}. The WHO Asian points speak of risk, not of weight: acceptable, increased, high. Japan speaks of obesity from 25 but reserves obesity disease, himan-sho, for people who also have a condition linked to weight. A reader comparing results between countries should compare the numbers first, the words second.</p>
<h2>Scales for a purpose</h2>
<p>Some lines serve diagnosis, others public health. The WHO Asian points were proposed to decide when a population needs prevention, not to label a patient. NICE uses its lines to decide who is offered diabetes checks and weight management services. Japan’s grades feed into the definition of obesity disease. A doctor applying any of them will look at you, not only at the table. More on the Asian lines in ${h.a('asian-bmi', 'Asian BMI')}; the full weight grid by height is on the ${h.a('bmi-chart', 'BMI chart')}.</p>`;
  },
};
export default x;
