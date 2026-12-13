import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const R = K.P.japanTargetByAge.rows;
const x: PageText = {
  slug: 'bmi-by-age', nav: 'BMI by age', card: 'Adult targets from 18 to over 75',
  title: 'BMI by Age 2026: Healthy Range for Adults from 18 to 75+',
  description: 'BMI by age for 2026: why adult cut-offs stay the same, how Japan raises its target after 50 and 65, what NICE says after 65, and when the child charts apply.',
  h1: 'BMI by age',
  intro: 'Enter your age with your height and weight: BMI by age uses the same adult cut-offs from 18, with a caution after 65. The one national target by age, Japan’s, is in the table by age.',
  resume: `No official scale moves its adult BMI cut-offs with age: from ${K.P.child.adultFromYears} to ninety, WHO calls ${K.band('who', 'normal')} normal, and the national scales keep their own lines for every adult age. What changes is the target. Japan’s Ministry of Health, in its Dietary Reference Intakes 2025, sets a target BMI of ${K.dec(R[0].min, 1)} to ${K.dec(R[0].max, 1)} from ${R[0].from} to ${R[0].to}, ${K.dec(R[1].min, 1)} to ${K.dec(R[1].max, 1)} from ${R[1].from} to ${R[1].to}, and ${K.dec(R[2].min, 1)} to ${K.dec(R[2].max, 1)} from ${R[2].from}, because in older people a low BMI goes with frailty, falls and a higher risk of death, while a modest excess is not harmful. NICE gives the same warning without figures: from ${K.P.niceOlderAge.from}, read BMI with caution, as loss of muscle and height make it less reliable. Below ${K.P.child.adultFromYears}, adult cut-offs do not apply: a child’s BMI is compared with children of the same sex and age on the WHO growth reference. Enter your age in the calculator and it switches to the right reference by itself.`,
  faqs: [
    { q: 'Does the healthy BMI change as you get older?', a: `The official cut-offs do not. The recommended target does in Japan: the bottom of the range rises from ${K.dec(R[0].min, 1)} to ${K.dec(R[1].min, 1)} at ${R[1].from} and to ${K.dec(R[2].min, 1)} at ${R[2].from}. Several studies in other countries point the same way, with the lowest mortality in older adults at a BMI slightly above the young-adult optimum, which is why NICE asks for caution after ${K.P.niceOlderAge.from}.` },
    { q: 'What is a good BMI at 70?', a: `In Japan, the target at 70 is ${K.dec(K.japanTarget(70)!.min, 1)} to ${K.dec(K.japanTarget(70)!.max, 1)}. Elsewhere the WHO band still applies, but doctors pay more attention to weight loss than to a slightly high BMI at that age. Losing weight without trying, losing strength or eating less than before matter more than the figure itself.` },
    { q: 'At what age can I use the adult BMI chart?', a: `From ${K.P.child.adultFromYears}. The WHO growth reference goes up to ${K.P.child.ageMaxYears} and, at that age, its overweight and obesity lines are close to 25 and 30, so the two systems meet. Before ${K.P.child.adultFromYears}, the calculator uses the growth reference automatically, as soon as you enter an age under eighteen.` },
  ],
  body: (h) => {
    const H = 165;
    const rows = R.map((r) => [r.to === null ? `${r.from} and over` : `${r.from} to ${r.to}`, `${h.dec(r.min, 1)} to ${h.dec(r.max, 1)}`, h.wRange(h.weightFrom(r.min, H), h.weightBelow(r.max + 0.1, H)), h.wRange(h.healthy('who', H).min, h.healthy('who', H).max)]);
    const teen = [15, 16, 17].map((y) => [String(y), h.b1(h.childCut('m', y, h.P.child.overweight)), h.b1(h.childCut('m', y, h.P.child.obesity)), h.b1(h.childCut('f', y, h.P.child.overweight)), h.b1(h.childCut('f', y, h.P.child.obesity))]);
    return `
<h2>Target BMI by age group</h2>
<p>The Japanese targets are the only official age-by-age figures for adults. The table puts them next to the WHO band, for a height of ${h.cm(H)}.</p>
${h.table(['Age', 'Japan target BMI', `Japan target at ${h.cm(H)}`, `WHO healthy at ${h.cm(H)}`], rows, `Sources: ${h.src('japan-dri-2025', 'MHLW 2025')}, ${h.src('who-trs894', 'WHO 2000')}.`, ['l', 'r', 'r', 'r'])}
<p>The top of the target stays at ${h.dec(R[0].max, 1)} for every age: being heavier is not recommended at 70 any more than at 30. Only the floor rises, so a weight that would be healthy at 40 can be too low at 75.</p>
<h2>Why older adults read BMI differently</h2>
<p>With age, muscle gives way to fat even when weight stays the same, and the spine loses a few centimetres. Both push BMI in opposite directions: less muscle lowers it, a shorter height raises it. The result is a figure that says less about body fat than at forty. The ${h.src('nice-ng246', 'NICE guideline')} therefore asks for clinical judgement from ${h.P.niceOlderAge.from}. Doctors look at unintended weight loss, grip strength and walking speed, signs of frailty that BMI does not see.</p>
<h2>Young adults: from growth charts to the adult scale</h2>
<p>Until ${h.P.child.adultFromYears}, the ${h.src('who-5-19', 'WHO growth reference')} is used. Its lines rise with age, and by seventeen they approach the adult ones:</p>
${h.table(['Age', 'Boys, overweight above', 'Boys, obesity above', 'Girls, overweight above', 'Girls, obesity above'], teen, 'BMI at +1 and +2 standard deviations, WHO 2007, at the birthday.', ['l', 'r', 'r', 'r', 'r'])}
<p>A seventeen-year-old with a BMI of 24 is therefore near the overweight line of the growth reference, not far below it. For younger children, see ${h.a('bmi-children', 'BMI for children')}.</p>
<h2>Middle age</h2>
<p>Between 40 and 60, weight tends to creep up by a few hundred grams a year and the waist widens faster than BMI. Japan’s targets do not change before ${R[1].from}, and the WHO band never does, so this is the period when a stable BMI can be misleading in the other direction. A waist under half your height is the simplest check; the ${h.a('healthy-bmi', 'healthy BMI page')} explains it.</p>
<p>Whatever the age, a change of weight that you did not intend is worth a visit to the doctor, whatever BMI it leaves you with.</p>`;
  },
};
export default x;
