import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 163;
const f = K.ideal('f', H);
const IN = K.P.ideal.inchCm;
const x: PageText = {
  slug: 'ideal-weight-for-women', nav: 'Ideal weight for women', card: 'By height, from 4 ft 11 to 6 ft',
  title: 'Ideal Weight for Women 2026: By Height, Formulas and Range',
  description: 'Ideal weight for women in 2026 by height, in kg and lb: the Devine, Robinson, Miller and Hamwi results, the BMI 22 weight and the healthy WHO and Asian ranges.',
  h1: 'Ideal weight for women',
  intro: 'Enter your height: the calculator gives a woman’s ideal weight under four formulas and the healthy range around it.',
  resume: `For a woman of ${K.cm(H)}, about five foot four, the four ideal-weight formulas give between ${K.kg(f.min)} and ${K.kg(f.max)}, an average of ${K.kg(f.mean)}. The healthy BMI range at that height is wider: ${K.wRange(f.healthy.min, f.healthy.max)} under WHO and ${K.wRange(K.healthy('whoAsia', H).min, K.healthy('whoAsia', H).max)} under the Asian action points, which apply to women of Asian background and, in the UK, of Middle Eastern or Black background too. The women’s formulas start from a lower base than the men’s, ${K.P.ideal.formulas.devine.f[0]} kg at five feet for Devine against ${K.P.ideal.formulas.devine.m[0]} kg, and add slightly less per inch for Robinson, Miller and Hamwi. They were built for drug dosing and insurance tables decades ago and take no account of age, pregnancy history or muscle. A woman whose weight is inside the healthy range but above the formula figure has no medical reason to aim for the figure. The calculator shows the four results, the Japanese standard weight at BMI ${K.P.japanStandardBmi.value} and the range, in kilograms or pounds.`,
  faqs: [
    { q: 'What is the ideal weight for a woman of 5 feet 5 inches?', a: `At five foot five, ${K.cm(65 * IN)}, the four formulas give ${K.wRange(K.ideal('f', 65 * IN).min, K.ideal('f', 65 * IN).max, true)}, that is ${K.wRange(K.ideal('f', 65 * IN).min, K.ideal('f', 65 * IN).max)}. The WHO healthy range at that height is ${K.wRange(K.healthy('who', 65 * IN).min, K.healthy('who', 65 * IN).max, true)}. Any weight in that range is a healthy weight, whatever the four formulas happen to say.` },
    { q: 'Is ideal weight different for women after 50?', a: `The formulas do not change with age. Japan raises the lower end of its target BMI from ${K.dec(K.japanTarget(40)!.min, 1)} to ${K.dec(K.japanTarget(55)!.min, 1)} at fifty and to ${K.dec(K.japanTarget(70)!.min, 1)} at sixty-five, which shifts the healthy range up by a few kilograms. A little extra weight protects bones and strength in later life, so a woman of sixty-five does not need to match the figure she had at thirty.` },
    { q: 'Why is the ideal weight lower for women than for men of the same height?', a: 'Women have on average less muscle and smaller bones, so the formulas start lower. The difference is only in the formulas: the healthy BMI range is the same for both sexes. At the same height, a woman and a man have the same healthy range, and the formula figures for both sit inside it.' },
  ],
  body: (h) => {
    const ins = [59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72];
    const rows = ins.map((i) => { const c = i * h.P.ideal.inchCm; const r = h.ideal('f', c); return [h.ftIn(c) + ' · ' + h.cm(c), h.wRange(r.min, r.max), h.wRange(r.min, r.max, true), h.wRange(r.healthy.min, r.healthy.max)]; });
    return `
<h2>Ideal weight for women by height</h2>
<p>For each height, from four foot eleven to six foot: the spread of the four formulas in kilograms and pounds, and the WHO healthy range.</p>
${h.table(['Height', 'Formulas, kg', 'Formulas, lb', 'Healthy range, WHO'], rows, 'Women, Devine, Robinson, Miller and Hamwi.', ['l', 'r', 'r', 'r'])}
<h2>How the four formulas behave for women</h2>
<p>At five feet Miller gives the highest figure, ${h.kg(h.idealOne('miller', 'f', 60 * h.P.ideal.inchCm))}, and Devine and Hamwi the lowest, about ${h.kg(h.idealOne('devine', 'f', 60 * h.P.ideal.inchCm))}. As height increases, Devine and Hamwi climb faster, so tall women get their highest figure from them, while Robinson and Miller climb slowest. Below five feet the formulas were not designed to be used and give figures that are often too low: under ${h.cm(h.P.ideal.baseInches * h.P.ideal.inchCm)}, rely on the healthy range.</p>
<h2>Pregnancy, breastfeeding and menopause</h2>
<p>An ideal weight means nothing during pregnancy; the BMI before pregnancy is the reference for the weight gain your midwife will expect. After birth, return to the range takes months. Around menopause, weight often rises by a few kilograms and moves to the waist; the formulas do not see it, the waist measure does. Keeping the waist under half your height is a better aim at that stage than any single figure.</p>
<h2>Women of Asian background</h2>
<p>If you use the Asian action points, the top of your healthy range is lower: at ${h.cm(160)}, ${h.kg(h.healthy('whoAsia', 160).max)} instead of ${h.kg(h.healthy('who', 160).max)}. The formula figures change little, since they were never built on ethnic data. The ${h.a('bmi-women', 'BMI for women')} page explains the Asian and NICE lines for women in more detail.</p>
<p>If the result here is far from your current weight, see your doctor or a dietitian before setting any goal. The ${h.a('ideal-weight', 'ideal weight calculator')} explains where each formula comes from.</p>`;
  },
};
export default x;
