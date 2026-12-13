import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const common = { from: K.P.norms.who.bands[0].upTo as number, to: K.overFrom('whoAsia') };
const x: PageText = {
  slug: 'healthy-bmi', nav: 'Healthy BMI', card: 'The normal range on each scale, and the band they share',
  title: 'Healthy BMI Range 2026: Normal BMI by Country and Background',
  description: 'Healthy BMI range for 2026: 18.5 to 24.9 for WHO, lower upper limits in Asia and for some UK backgrounds, plus the BMI 22 standard and Japan’s targets by age.',
  h1: 'Healthy BMI range',
  intro: `What is a healthy BMI range? The band of every official scale, the part they all agree on, and the weight it gives at your height.`,
  resume: `A healthy BMI, also called normal weight, starts at ${K.dec(common.from, 1)} on every scale except India’s, which starts at ${K.dec(K.P.norms.india.bands[0].upTo as number, 0)}. Where it ends depends on the scale. WHO, NICE for people of white European background and Japan go up to ${K.dec(K.overFrom('who') - 0.1, 1)}. China stops at ${K.dec(K.overFrom('china') - 0.1, 1)}. The WHO action points for Asia, Korea, India and NICE for people of Asian, Middle Eastern or Black background stop at ${K.dec(K.overFrom('korea') - 0.1, 1)}. The band that every scale accepts is therefore ${K.dec(common.from, 1)} to ${K.dec(common.to - 0.1, 1)}: a BMI there is called healthy wherever you live and whatever your background. Inside the band, Japan uses BMI ${K.P.japanStandardBmi.value} as its standard weight, the point where illness was found to be lowest in Japanese studies, and its Ministry of Health raises the lower end of the target to ${K.dec(K.japanTarget(70)!.min, 1)} from age ${K.P.japanTargetByAge.rows[2].from}. A healthy BMI is a screening result, not a clean bill of health: waist size, blood pressure and blood tests still count.`,
  faqs: [
    { q: 'What is a healthy BMI for an adult?', a: `On the international WHO scale, ${K.band('who', 'normal')}. If you live in Asia, or in the UK with an Asian, Middle Eastern or Black family background, the healthy band usually ends at ${K.dec(K.overFrom('whoAsia') - 0.1, 1)} instead, and in China at ${K.dec(K.overFrom('china') - 0.1, 1)}. The calculator shows the band of the scale used for you and the weight it means at your height.` },
    { q: 'Is a BMI of 24 healthy?', a: 'It depends on the scale. Under WHO, NICE for people of white European background and the Japanese grades, 24 is in the normal band. In China, 24 opens overweight. Under the Asian action points, the Korean and Indian scales and NICE for people of Asian, Middle Eastern or Black background, 24 is already above the healthy band.' },
    { q: 'Is a lower BMI always healthier?', a: 'No. Below 18.5, the risks of undernutrition, weak bones, anaemia and, in older people, frailty go up. Japan raises its target BMI after fifty for that reason. Within the healthy band there is no proof that the bottom is better than the middle, and very low weights are a reason to see a doctor too.' },
    { q: 'What is BMI 22 and why is it used in Japan?', a: `BMI ${K.P.japanStandardBmi.value} is the Japanese standard weight, the BMI at which Japanese studies found the fewest illnesses. Doctors and health checks there quote the weight that gives BMI ${K.P.japanStandardBmi.value} at your height as a reference. It is a point inside the healthy band, not a target that everyone must reach.` },
  ],
  body: (h) => {
    const norms = h.NORM_ORDER;
    const rows = norms.map((n) => [h.norm(n), h.band(n, 'normal'), h.wRange(h.healthy(n, 160).min, h.healthy(n, 160).max), h.wRange(h.healthy(n, 175).min, h.healthy(n, 175).max)]);
    const jt = h.P.japanTargetByAge.rows.map((r) => [r.to === null ? `${r.from} and over` : `${r.from} to ${r.to}`, `${h.dec(r.min, 1)} to ${h.dec(r.max, 1)}`, h.wRange(h.weightFrom(r.min, 165), h.weightBelow(r.max + 0.1, 165))]);
    const W = h.P.waistToHeight;
    return `
<h2>The healthy band on each scale</h2>
<p>The table gives each normal band and the weight range it means for two heights, ${h.cm(160)} and ${h.cm(175)}.</p>
${h.table(['Scale', 'Healthy BMI', `At ${h.cm(160)}`, `At ${h.cm(175)}`], rows, undefined, ['l', 'r', 'r', 'r'])}
<p>The difference at the top is large. At ${h.cm(175)}, the healthy range ends at ${h.kg(h.healthy('who', 175).max)} under WHO and at ${h.kg(h.healthy('whoAsia', 175).max)} under the Asian points: ${h.num(h.healthy('who', 175).max - h.healthy('whoAsia', 175).max)} kilograms that one scale calls healthy and another calls increased risk.</p>
<h2>The band everyone agrees on</h2>
<p>From ${h.dec(common.from, 1)} to ${h.dec(common.to - 0.1, 1)}, all eight scales give the same answer. If your BMI is there, the choice of scale does not matter. If it is between ${h.dec(common.to, 0)} and ${h.dec(h.overFrom('who') - 0.1, 1)}, it does, and the ${h.a('asian-bmi', 'page on Asian cut-offs')} explains why the lower line exists. If it is below ${h.dec(common.from, 1)}, every scale except India’s reads underweight.</p>
<h2>Age and the healthy range</h2>
<p>The official cut-offs do not change with age for adults. Japan’s ${h.src('japan-dri-2025', 'Dietary Reference Intakes 2025')} add a target range that rises with age, because in older people a slightly higher weight goes with fewer falls, fractures and infections. For a height of ${h.cm(165)}:</p>
${h.table(['Age', 'Target BMI', `Weight at ${h.cm(165)}`], jt, 'Target BMI by age, Japan, 2025.', ['l', 'r', 'r'])}
<p>NICE says the same in its own way: from ${h.P.niceOlderAge.from}, BMI should be read with caution, because loss of muscle and height distort it. More on ${h.a('bmi-by-age', 'BMI by age')}.</p>
<h2>Healthy BMI is not the whole picture</h2>
<p>Two people with a BMI of 22 can be in very different health. NICE, in ${h.src('nice-ng246', 'guideline NG246')}, asks for the waist-to-height ratio in every adult with a BMI under ${W.bmiMax}: waist circumference divided by height, both in the same unit. A ratio from ${h.dec(W.healthyFrom, 1)} to just under ${h.dec(W.increasedFrom, 1)} is healthy, from ${h.dec(W.increasedFrom, 1)} increased, from ${h.dec(W.highFrom, 1)} high. In practice: keep your waist under half your height.</p>
<p>A healthy BMI with a large waist, high blood pressure, raised blood sugar or a family history of diabetes is still worth a check-up. A BMI just above the band with a slim waist and good results usually is not an emergency. Your doctor will weigh those elements together; the figure here is a starting point for that conversation.</p>`;
  },
};
export default x;
