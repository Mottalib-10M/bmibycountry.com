import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 163;
const hw = K.healthy('who', H), ha = K.healthy('whoAsia', H);
const id = K.ideal('f', H);
const x: PageText = {
  slug: 'bmi-for-women', nav: 'BMI for women', card: 'Cut-offs, body fat, pregnancy and menopause',
  title: 'BMI Calculator for Women 2026: Official Ranges by Country',
  description: 'BMI calculator for women in 2026: the cut-offs used in each country, the healthy weight at your height, and what changes with pregnancy, menopause and age.',
  h1: 'BMI calculator for women',
  intro: `This BMI calculator for women reads your result on eight official scales and gives the healthy weight range at your height.`,
  resume: `Adult women and men share the same BMI cut-offs on every official scale: normal weight is ${K.band('who', 'normal')} under WHO, ${K.band('whoAsia', 'normal')} under the Asian action points, ${K.band('china', 'normal')} in China. What differs is the body behind the figure. At the same BMI, women carry on average more fat and less muscle than men, so a woman with a BMI of 24 has more body fat than a man with the same figure; the cut-offs do not correct for it. For a woman of ${K.cm(H)}, the median height of many European countries, the healthy weight runs from ${K.wRange(hw.min, hw.max)} under WHO and from ${K.wRange(ha.min, ha.max)} under the Asian points; the four ideal-weight formulas give ${K.wRange(id.min, id.max)}. BMI does not apply during pregnancy, when weight gain is judged against the BMI before pregnancy. After menopause, fat moves towards the waist, which is why a waist under half your height matters as much as BMI at that age.`,
  faqs: [
    { q: 'Is there a different BMI chart for women?', a: 'Not for adults. WHO, NICE and the national scales of Japan, China, Korea and India all use the same cut-offs for women and men from eighteen. The sex only enters the calculation for children, whose BMI is compared with girls or boys of the same age, and in the ideal-weight formulas, which give women a lower base weight.' },
    { q: 'What is a healthy weight for a woman of 5 feet 4 inches?', a: `At five foot four, about ${K.cm(64 * K.P.ideal.inchCm)}, the WHO healthy range is ${K.wRange(K.healthy('who', 64 * K.P.ideal.inchCm).min, K.healthy('who', 64 * K.P.ideal.inchCm).max, true)}, or ${K.wRange(K.healthy('who', 64 * K.P.ideal.inchCm).min, K.healthy('who', 64 * K.P.ideal.inchCm).max)}. Under the Asian action points, used for women of Asian background, it ends at ${K.wt(K.healthy('whoAsia', 64 * K.P.ideal.inchCm).max, true)}. Any weight inside the band is healthy; there is no need to aim for its middle.` },
    { q: 'Can I use BMI when I am pregnant?', a: 'No. Weight during pregnancy includes the baby, the placenta, fluid and blood volume, so BMI would mislead. Midwives and doctors use the BMI measured before pregnancy, or at the first visit, to decide how much weight gain to expect. Enter your pre-pregnancy weight if you want that starting figure, and follow your midwife’s guidance for the rest.' },
    { q: 'Does BMI change after menopause?', a: 'The cut-offs do not change, but the body does: many women gain weight around the waist and lose muscle in the years around menopause. A stable BMI can hide that shift. Measuring the waist once or twice a year is the simplest way to see it, and a waist above half your height is a reason to talk to your doctor.' },
  ],
  body: (h) => {
    const hs = [150, 155, 160, 165, 170, 175, 180];
    const rows = hs.map((c) => [h.cm(c) + ' · ' + h.ftIn(c), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max), h.wRange(h.healthy('whoAsia', c).min, h.healthy('whoAsia', c).max), h.kg(h.standardWeight(c))]);
    return `
<h2>Healthy weight for women by height</h2>
<p>The table covers most adult heights. The second column applies the WHO scale, the third the Asian action points used in Asia and, in the UK, for women of Asian, Middle Eastern or Black background. The last column is the Japanese standard weight, BMI ${h.P.japanStandardBmi.value}.</p>
${h.table(['Height', 'Healthy, WHO', 'Healthy, Asian points', 'BMI 22'], rows, undefined, ['l', 'r', 'r', 'r'])}
<h2>Same figure, more body fat</h2>
<p>BMI counts kilograms, not what they are made of. Measured with scanners, women have roughly ten percentage points more body fat than men at the same BMI, mostly on the hips and thighs before menopause. That fat carries less risk than fat around the organs, which partly explains why the cut-offs work for both sexes. But it also means that a woman who exercises hard, with more muscle than average, may read slightly high, and that a woman with little muscle can read normal with too much fat.</p>
<h2>Three moments when a BMI calculator needs care for women</h2>
<h3>Pregnancy</h3>
<p>BMI is not used during pregnancy. The BMI before pregnancy sets the expected weight gain, which your midwife or doctor will discuss with you.</p>
<h3>After a birth and while breastfeeding</h3>
<p>Weight usually returns over months, not weeks. A BMI taken six weeks after birth says little; the ${h.a('ideal-weight-women', 'ideal weight for women')} page is not a target for that period either.</p>
<h3>Menopause</h3>
<p>Hormonal change moves fat towards the abdomen. The ${h.src('nice-ng246', 'NICE guideline')} asks for the waist-to-height ratio in every adult with a BMI under ${h.P.waistToHeight.bmiMax}; for women in midlife it often says more than BMI. Measure at the level halfway between the lowest rib and the top of the hip bone.</p>
<h2>Age and older women</h2>
<p>After ${h.P.niceOlderAge.from}, a BMI slightly above the healthy band is often associated with better health than one at the bottom of it, because it protects against frailty and fractures. Japan writes this into its targets: ${h.dec(h.japanTarget(70)!.min, 1)} to ${h.dec(h.japanTarget(70)!.max, 1)} from ${h.P.japanTargetByAge.rows[2].from}, against ${h.dec(h.japanTarget(30)!.min, 1)} to ${h.dec(h.japanTarget(30)!.max, 1)} before fifty. The ${h.a('bmi-by-age', 'BMI by age')} page has the full table.</p>
<p>None of these figures is a diagnosis. Weight that changes quickly, in either direction, deserves a visit to a doctor whatever the BMI.</p>`;
  },
};
export default x;
