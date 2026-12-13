import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const F = K.P.ideal.formulas;
const H = 170;
const m = K.ideal('m', H), f = K.ideal('f', H);
const x: PageText = {
  slug: 'ideal-weight', nav: 'Ideal weight', card: 'Devine, Robinson, Miller, Hamwi and the healthy range',
  title: 'Ideal Weight Calculator 2026: Four Formulas and BMI Range',
  description: 'Ideal weight calculator for 2026: Devine, Robinson, Miller and Hamwi formulas side by side, the Japanese BMI 22 weight and the healthy range for your height.',
  h1: 'Ideal weight calculator',
  intro: 'Enter your sex and height: the calculator gives the ideal weight of four medical formulas, the BMI 22 weight and the healthy range around them.',
  resume: `There is no single ideal weight, but there are four formulas that medicine still uses to estimate one, all built the same way: a base weight at five feet (${K.cm(K.P.ideal.baseInches * K.P.ideal.inchCm)}) plus a fixed amount per inch above it. Devine (1974) gives men ${F.devine.m[0]} kg plus ${F.devine.m[1]} kg per inch and women ${F.devine.f[0]} kg plus ${F.devine.f[1]} kg. Robinson (1983) and Miller (1983) refined the figures from life-insurance and population data; Hamwi (1964) worked in pounds. For a height of ${K.cm(H)}, they give a man ${K.wRange(m.min, m.max)} and a woman ${K.wRange(f.min, f.max)}. Japan uses another reference, the standard weight at BMI ${K.P.japanStandardBmi.value}: ${K.kg(m.standard22)} at that height for both sexes. All of these fall inside the healthy BMI range, ${K.wRange(m.healthy.min, m.healthy.max)} at ${K.cm(H)} under WHO, which is the more useful guide for a person: any weight in that range is as healthy as the formula’s figure. The formulas were written to dose medicines and to set ventilators, not to give anyone a target.`,
  faqs: [
    { q: 'Which ideal weight formula is the most accurate?', a: 'None is accurate for an individual, because none measures the body. Robinson and Miller were fitted to population weight tables, Hamwi was a quick bedside rule, and Devine remains the standard in hospitals for drug doses. When the four disagree, the spread is the honest answer: any weight between them, and more widely in the healthy BMI range, is reasonable.' },
    { q: 'Why does my ideal weight differ from the healthy BMI range?', a: 'Because they answer different questions. A formula gives one figure for a height, close to the middle of the range. The healthy BMI range gives all the weights at which health risks are low, usually fifteen to twenty kilograms wide for an adult. The formula figure sits inside the range, not above it.' },
    { q: 'Can I use these formulas if I am under 5 feet?', a: `They were designed for heights of five feet, ${K.cm(K.P.ideal.baseInches * K.P.ideal.inchCm)}, and more. Below that, subtracting the amount per inch gives weights that are often too low. The calculator still shows the figures but warns you, and for short adults the healthy BMI range and the BMI ${K.P.japanStandardBmi.value} weight are better guides.` },
    { q: 'Do the formulas take age or frame size into account?', a: 'No. They depend only on sex and height. Hamwi’s original method suggested adding or removing about ten percent for a large or small frame, measured at the wrist, but that adjustment was never validated and is rarely used today. Age is handled better by the healthy range, which Japan widens upwards for older adults.' },
  ],
  body: (h) => {
    const hs = [155, 160, 165, 170, 175, 180, 185];
    const fm = (s: 'm' | 'f') => hs.map((c) => [h.cm(c), ...h.FORMULA_IDS.map((id) => h.kg(h.idealOne(id, s, c))), h.kg(h.standardWeight(c))]);
    const hd = ['Height', ...h.FORMULA_IDS.map((id) => h.formula(id).replace(/ \(\d+\)/, '')), 'BMI 22'];
    return `
<h2>The four formulas of the ideal weight calculator</h2>
<ul>
${h.FORMULA_IDS.map((id) => { const s = h.P.ideal.formulas[id]; return `<li><strong>${h.formula(id)}</strong>: men ${s.m[0]} ${s.unit} + ${s.m[1]} ${s.unit} per inch over five feet; women ${s.f[0]} ${s.unit} + ${s.f[1]} ${s.unit} per inch.</li>`; }).join('\n')}
</ul>
<p>Coefficients as published in ${h.src('pai-2000', 'Pai and Paloucek, 2000')}, ${h.src('robinson-1983', 'Robinson, 1983')} and ${h.src('miller-1983', 'Miller, 1983')}. One inch is ${h.P.ideal.inchCm} cm and one pound ${h.P.ideal.lbKg} kg.</p>
<h2>Results for men</h2>
${h.table(hd, fm('m'), 'Ideal weight in kg, men.', ['l', 'r', 'r', 'r', 'r', 'r'])}
<h2>Results for women</h2>
${h.table(hd, fm('f'), 'Ideal weight in kg, women.', ['l', 'r', 'r', 'r', 'r', 'r'])}
<p>Two patterns show. For men, Hamwi and Devine rise fastest with height, so they give the highest figures for tall men; Miller rises slowest. For women, Miller and Robinson give more than Devine at small heights and less at tall ones: the lines cross in the middle of the table. BMI ${h.P.japanStandardBmi.value} rises with the square of the height and passes the formulas for very tall people.</p>
<h2>Where the formulas come from</h2>
<p>Hamwi published his rule in 1964 in a book on diabetes care, as a quick way to set diets. Devine proposed his in 1974 to dose the antibiotic gentamicin, and it spread to every drug dosed on lean body weight. Robinson and Miller, both in 1983, tried to fit the formulas to the Metropolitan Life insurance tables of the time. None was intended as a weight to aim for, and none was tested on people of Asian or African origin.</p>
<h2>A range is better than a number</h2>
<p>The calculator above gives all four figures, the BMI ${h.P.japanStandardBmi.value} weight and the healthy range of the scale you choose. Use the range as the guide and the figures as the centre of it. For charts by height, see ${h.a('ideal-weight-chart', 'ideal weight chart')}; for each sex, ${h.a('ideal-weight-women', 'ideal weight for women')} and ${h.a('ideal-weight-men', 'ideal weight for men')}. A dietitian can help turn a range into a realistic plan, if a plan is needed at all.</p>`;
  },
};
export default x;
