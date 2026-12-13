import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 168;
const x: PageText = {
  slug: 'asian-bmi', nav: 'Asian BMI', card: 'Why Asia and NICE draw the lines at 23 and 27.5',
  title: 'Asian BMI 2026: Cut-offs of 23 and 27.5 and Why They Exist',
  description: 'Asian BMI cut-offs in 2026: the WHO action points of 23 and 27.5, the national scales of Japan, China, Korea and India, and NICE’s lower lines in the UK.',
  h1: 'Asian BMI calculator',
  intro: 'Choose your country or background: the calculator applies the Asian line that fits it and shows the weight it means at your height.',
  resume: `People of Asian origin develop type 2 diabetes, high blood pressure and heart disease at a lower BMI than people of European origin, mainly because they carry more body fat, and more of it inside the abdomen, at the same weight. A WHO expert consultation published in 2004 reviewed the evidence and proposed public-health action points for Asian populations: ${K.dec(K.overFrom('whoAsia'), 0)} for increased risk and ${K.dec(K.obeseFrom('whoAsia'), 1)} for high risk, instead of 25 and 30. Several countries then wrote their own lines: China uses ${K.dec(K.overFrom('china'), 0)} and ${K.dec(K.obeseFrom('china'), 0)}, Korea and India ${K.dec(K.overFrom('korea'), 0)} and ${K.dec(K.obeseFrom('korea'), 0)}, while Japan kept 25 but calls it obesity grade 1 rather than overweight. In the United Kingdom, NICE applies ${K.dec(K.overFrom('niceLower'), 0)} and ${K.dec(K.obeseFrom('niceLower'), 1)} to people of South Asian, Chinese and other Asian background, as well as to Middle Eastern, Black African and African-Caribbean backgrounds. At ${K.cm(H)}, the Asian healthy range ends at ${K.kg(K.healthy('whoAsia', H).max)}, against ${K.kg(K.healthy('who', H).max)} under the international scale.`,
  faqs: [
    { q: 'What is a normal BMI for Asians?', a: `Under the WHO action points for Asia, ${K.band('whoAsia', 'normal')}. Korea and India use the same band, and India starts it at ${K.dec(K.P.norms.india.bands[0].upTo as number, 0)}. China goes up to ${K.dec(K.overFrom('china') - 0.1, 1)}, and Japan to ${K.dec(K.overFrom('japan') - 0.1, 1)}. In the UK, NICE uses ${K.band('niceLower', 'normal')} for people of Asian family background.` },
    { q: 'Does the Asian BMI apply to Asians living in Europe or America?', a: 'The biology does not change with the passport: studies of South Asians in the UK and of Asian Americans show the same higher risk at a given BMI. The UK writes it into its guideline. In other countries doctors use the WHO scale, but the American Diabetes Association, for example, advises considering a diabetes test from a BMI of 23 in adults of Asian ancestry with one other risk factor.' },
    { q: 'Why does Japan still use 25?', a: 'Japanese experts judged that 25 was the point where the number of weight-related diseases rose clearly in Japanese data, and they reserved the word obesity disease for people at 25 or more who also have such a disease. Japan therefore did not lower the line but made it stricter in meaning: there is no overweight step, 25 is already obesity grade 1.' },
    { q: 'Is the Asian cut-off only for East Asians?', a: 'No. The WHO consultation covered East, South-East and South Asian populations, and the risk at a given BMI is often highest in South Asians. NICE extends the lower lines to people of Middle Eastern, Black African and African-Caribbean background, for whom the evidence on diabetes is similar.' },
  ],
  body: (h) => {
    const asia = ['whoAsia', 'japan', 'china', 'korea', 'india', 'niceLower'] as const;
    const hs = [150, 155, 160, 165, 170, 175, 180];
    const rows = hs.map((c) => [h.cm(c), h.kg(h.healthy('whoAsia', c).max), h.kg(h.healthy('china', c).max), h.kg(h.healthy('who', c).max), h.kg(h.weightFrom(h.obeseFrom('whoAsia'), c))]);
    return `
<h2>The Asian scales side by side</h2>
${h.cutTable([...asia], 'BMI bands of the scales built for Asian populations.')}
<p>Two families stand out. Korea and India follow the older Asia-Pacific proposal of 2000, with excess weight from ${h.dec(h.overFrom('korea'), 0)} and obesity from ${h.dec(h.obeseFrom('korea'), 0)}. The WHO consultation of 2004 and NICE use ${h.dec(h.overFrom('whoAsia'), 0)} and ${h.dec(h.obeseFrom('whoAsia'), 1)}. China sits between them with its own data, and Japan keeps the international lines with a stricter label.</p>
<h2>What the evidence showed</h2>
<p>The ${h.src('who-asia-2004', '2004 consultation')} pooled studies from China, Hong Kong, India, Japan, Singapore and other countries. In most of them, the share of people with diabetes, high blood pressure or abnormal blood fats at a BMI of 23 to 25 was already as high as in European populations at 25 to 30. The experts found no single line that suited every Asian population, which is why they proposed action points for public health rather than a new classification, and left countries free to choose.</p>
<p>China’s ${h.src('china-wst428', 'standard WS/T 428-2013')} was built on Chinese cohorts; Korea’s ${h.src('korea-ksso-2022', 'KSSO guideline')} on national health insurance data covering millions of adults; India’s ${h.src('india-2009', 'consensus')} on Indian studies of diabetes and fat distribution. The ${h.src('japan-mhlw-bmi', 'Japanese grades')} come from JASSO.</p>
<h2>Healthy weight: Asian and international lines</h2>
<p>The highest healthy weight under each line and the weight where the Asian high-risk band starts, by height:</p>
${h.table(['Height', 'Top of healthy, Asian points', 'Top of healthy, China', 'Top of healthy, WHO', 'High risk from (27.5)'], rows, undefined, ['l', 'r', 'r', 'r', 'r'])}
<h2>The UK rule</h2>
<p>NICE’s ${h.src('nice-ng246', 'guideline NG246')} applies the lower thresholds to adults of South Asian, Chinese, other Asian, Middle Eastern, Black African and African-Caribbean family background, including people of mixed background with one of those heritages. In practice, a GP in England uses ${h.dec(h.overFrom('niceLower'), 0)} and ${h.dec(h.obeseFrom('niceLower'), 1)} for these patients when deciding on diabetes checks or referral to a weight management service.</p>
<h2>Waist size for Asian adults</h2>
<p>Because the extra risk comes from fat around the organs, the waist tells a lot. NICE’s waist-to-height ratio applies to every background: keep the waist under half the height. China, Japan and Korea also have waist lines of their own, different for women and men, which the doctor discusses at the annual health check.</p>
<p>A lower line is not a diagnosis. It is a reason to check blood sugar and blood pressure sooner. The comparison of all eight scales is on ${h.a('bmi-cutoffs-by-country', 'BMI cut-offs by country')}.</p>`;
  },
};
export default x;
