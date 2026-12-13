import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 160;
const x: PageText = {
  slug: 'ideal-weight-chart', nav: 'Ideal weight chart', card: 'One grid for both sexes, metric and imperial',
  title: 'Ideal Weight Chart 2026: Weight for Height, Women and Men',
  description: 'Ideal weight chart for 2026: average of four formulas for women and men at each height, the BMI 22 weight and the healthy range, in centimetres and in feet.',
  h1: 'Ideal weight chart by height',
  intro: `An ideal weight chart by height for women and men: find your line, or enter your height for the four formulas one by one.`,
  resume: `This chart gives, for each height, one ideal weight for women and one for men, the average of the Devine, Robinson, Miller and Hamwi formulas, then two references that are the same for both sexes: the Japanese standard weight at BMI ${K.P.japanStandardBmi.value} and the healthy WHO range. At ${K.cm(H)}, for example, the average formula gives a woman ${K.kg(K.ideal('f', H).mean)} and a man ${K.kg(K.ideal('m', H).mean)}; BMI ${K.P.japanStandardBmi.value} gives ${K.kg(K.standardWeight(H))} and the healthy range runs from ${K.wRange(K.healthy('who', H).min, K.healthy('who', H).max)}. The average hides the spread between formulas, which can reach several kilograms for tall people; the calculator above shows each one. Read the chart as a centre, not a target. Every weight inside the healthy range carries a low risk for adults, and for people of Asian background the top of that range is lower, which the calculator applies when you choose your country. The chart in feet and pounds follows the metric one.`,
  faqs: [
    { q: 'Why is there one column for women and one for men?', a: 'Because the four formulas use different base weights and increments for each sex. The two other columns, BMI 22 and the healthy range, are the same for both sexes: BMI does not distinguish them in adults. At most heights, the women’s figure is a few kilograms below the men’s.' },
    { q: 'How was the average ideal weight calculated?', a: 'For each height and sex, the four formulas are computed exactly, with Hamwi converted from pounds, and their mean is shown rounded to a tenth of a kilogram or to the pound. The individual results are in the calculator above and on the pages for women and men.' },
    { q: 'Which column should I use?', a: 'The healthy range is the one that matters for your health; the other columns show where its centre lies according to different methods. If you live in Japan, the BMI 22 weight is the reference your doctor will quote. If a medicine is dosed on ideal body weight, the pharmacist uses Devine, which the calculator shows separately.' },
  ],
  body: (h) => {
    const metric = [150, 155, 160, 165, 170, 175, 180, 185, 190];
    const imp = [59, 61, 63, 65, 67, 69, 71, 73, 75].map((i) => i * h.P.ideal.inchCm);
    const row = (c: number, imperial: boolean) => [imperial ? h.ftIn(c) : h.cm(c), h.wt(h.ideal('f', c).mean, imperial), h.wt(h.ideal('m', c).mean, imperial), h.wt(h.standardWeight(c), imperial), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max, imperial)];
    const hd = ['Height', 'Women, formulas', 'Men, formulas', 'BMI 22', 'Healthy range'];
    return `
<h2>Ideal weight chart in centimetres and kilograms</h2>
${h.table(hd, metric.map((c) => row(c, false)), 'Average of four formulas; BMI 22 and WHO healthy range for both sexes.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Ideal weight chart in feet and pounds</h2>
${h.table(hd, imp.map((c) => row(c, true)), 'The same columns, in feet, inches and pounds.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Reading the chart</h2>
<p>Look at where the columns sit inside the range. For short heights, the formulas are near the bottom of the healthy range; for tall men, they move towards the middle. BMI ${h.P.japanStandardBmi.value} stays at the same place in the range at every height, since it is itself a BMI. None of the columns is better than another: they are three ways of naming a point inside a range that is healthy as a whole.</p>
<h2>The healthy range with Asian lines</h2>
<p>The last column uses WHO. Under the Asian action points, the top of the range is lower: at ${h.cm(165)}, ${h.kg(h.healthy('whoAsia', 165).max)} instead of ${h.kg(h.healthy('who', 165).max)}. In China, it is ${h.kg(h.healthy('china', 165).max)}. The calculator applies the scale of the country you choose, and the ${h.a('bmi-chart', 'BMI chart')} shows every line by height.</p>
<h2>What the chart leaves out</h2>
<p>Age, frame, muscle and pregnancy are absent from the formulas. For older adults, Japan’s targets move the bottom of the range up (see ${h.a('bmi-by-age', 'BMI by age')}); for athletes, a weight above the chart is common and healthy. Children need the ${h.a('bmi-children', 'WHO growth reference')} instead. The four formulas are explained on the ${h.a('ideal-weight', 'ideal weight calculator')}.</p>
<p>If you use the chart to decide on a weight goal, discuss it with a doctor or dietitian first.</p>`;
  },
};
export default x;
