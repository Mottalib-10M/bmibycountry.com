import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 165;
const hw = K.healthy('who', H), ha = K.healthy('whoAsia', H);
const CUTS = [18.5, 23, 25, 27.5, 30, 35, 40];
const x: PageText = {
  slug: 'bmi-chart', nav: 'BMI chart', card: 'Weight at each height for every official line',
  title: 'BMI Chart 2026: Weight by Height in kg and lb, All Cut-offs',
  description: 'BMI chart for 2026 in centimetres and feet: the weight that reaches 18.5, 23, 25, 27.5, 30, 35 and 40 at each height, so you can read every national scale.',
  h1: 'BMI chart by height and weight',
  intro: 'Find your height, then the first column your weight passes: that is your BMI band on each national scale.',
  resume: `A BMI chart turns the formula around: instead of giving a BMI for a weight, it gives the weight that reaches each BMI at a given height. This one has seven columns, because seven numbers carry all the official lines in use: ${CUTS.slice(0, -1).map((c) => K.dec(c, 1)).join(', ')} and ${K.dec(CUTS[CUTS.length - 1], 0)}. ${K.dec(18.5, 1)} ends underweight almost everywhere. ${K.dec(23, 0)} opens the risk zone for Asian populations, for Korea and India and for people of Asian, Middle Eastern or Black background in the UK. ${K.dec(25, 0)} is overweight for WHO and obesity grade 1 in Japan, Korea and India. ${K.dec(27.5, 1)} is the Asian obesity line, ${K.dec(30, 0)} the WHO one, ${K.dec(35, 0)} and ${K.dec(40, 0)} the higher classes. At ${K.cm(H)}, for example, the healthy range runs from ${K.wRange(hw.min, hw.max)} under WHO and from ${K.wRange(ha.min, ha.max)} under the Asian points. The weights are the lowest that print at each BMI once rounded to one decimal, so a weight one tenth of a kilogram lower stays in the band before.`,
  faqs: [
    { q: 'How do I read a BMI chart?', a: 'Find your height in the first column and move along the row until the weights pass yours. The last column whose weight is lower than or equal to yours is the BMI you have reached. If your weight is between the BMI 23 and BMI 25 columns, for example, you are healthy under WHO but in the increased-risk band of the Asian scales.' },
    { q: 'Why does this BMI chart have columns at 23 and 27.5?', a: 'Because those are the lines used for people of Asian origin by the WHO consultation of 2004 and, in the UK, by NICE for several family backgrounds. A chart that stops at 25 and 30 would hide the threshold that matters for a large share of the world’s population, from Delhi to Manchester.' },
    { q: 'Is the chart the same for women and men?', a: 'Yes. For adults, every official scale uses the same BMI cut-offs for both sexes, so one chart serves everyone over eighteen. Women usually carry more body fat than men at the same BMI, which the cut-offs do not reflect. Children and teenagers need a chart by sex and age, which is on the page about BMI for children.' },
    { q: 'Can I use the chart in stones and pounds?', a: 'The second table gives heights in feet and inches and weights in pounds. To read stones, divide the pounds by fourteen: 168 lb is 12 stone exactly. The calculator above also works in feet and pounds if you switch the units at the top.' },
  ],
  body: (h) => {
    const metric = [145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200];
    const inches = [58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78].map((i) => i * h.P.ideal.inchCm);
    const cuts = CUTS.map((c) => ({ bmi: c, label: h.dec(c, 1).replace(/\.0$/, '') }));
    return `
<h2>BMI chart in centimetres and kilograms</h2>
<p>Each cell is the lowest weight, in kilograms, at which a person of that height reaches the BMI at the top of the column.</p>
${h.heightChart(metric, cuts, false, 'Weight (kg) reaching each BMI, by height.')}
<h2>BMI chart in feet, inches and pounds</h2>
<p>The same lines for heights from four foot ten to six foot six, every two inches, with weights rounded to the pound.</p>
${h.heightChart(inches, cuts, true, 'Weight (lb) reaching each BMI, by height.')}
<h2>Which column matters for you</h2>
<p>The columns do not mean the same thing everywhere. Read them with the scale of the country where you are treated:</p>
${h.table(['Column', 'What it marks', 'Scales'], [
  [h.dec(18.5, 1), 'End of underweight', `${h.normShort('who')}, ${h.normShort('nice')}, ${h.normShort('japan')}, ${h.normShort('china')}, ${h.normShort('korea')}, ${h.normShort('whoAsia')}`],
  [h.dec(23, 0), 'Start of overweight or increased risk', `${h.normShort('niceLower')}, ${h.normShort('whoAsia')}, ${h.normShort('korea')}, ${h.normShort('india')}`],
  [h.dec(24, 0), 'Start of overweight', h.normShort('china')],
  [h.dec(25, 0), 'Overweight, or obesity grade 1', `${h.normShort('who')}, ${h.normShort('nice')}; obesity in ${h.normShort('japan')}, ${h.normShort('korea')}, ${h.normShort('india')}`],
  [h.dec(27.5, 1), 'Obesity or high risk', `${h.normShort('niceLower')}, ${h.normShort('whoAsia')}`],
  [h.dec(28, 0), 'Obesity', h.normShort('china')],
  [h.dec(30, 0), 'Obesity class I', `${h.normShort('who')}, ${h.normShort('nice')}`],
], undefined, ['l', 'l', 'l'])}
<p>China’s lines at ${h.dec(h.overFrom('china'), 0)} and ${h.dec(h.obeseFrom('china'), 0)} fall between two columns of the chart; the calculator above gives them exactly, as does the ${h.a('bmi-cutoffs-by-country', 'comparison of national cut-offs')}.</p>
<h2>Why the figures stop at one decimal</h2>
<p>BMI is reported with one decimal by every health body, and the chart follows the same rounding. A weight that gives a BMI of 24.96 is shown as 25.0 and counts as 25: that is why the weight in the 25 column can look a few grams lighter than a straight multiplication of 25 by the height squared. The calculator applies the same rule, so the chart and the result always match.</p>
<h2>Limits of a chart</h2>
<p>The chart is accurate for adults who are not pregnant. It cannot say whether the weight is muscle or fat, nor where the fat sits. A muscular man of ${h.cm(180)} can pass the 30 column with a slim waist; a woman with a healthy BMI can still carry too much fat around the organs. If you sit near a line, the ${h.a('healthy-bmi', 'healthy BMI page')} explains how waist size completes the picture, and a doctor can tell you which reading applies to you.</p>`;
  },
};
export default x;
