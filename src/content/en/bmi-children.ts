import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const C = K.P.child;
const ex = { years: 10, cm: 140, kg: 35 };
const exC = K.child(K.bmi(ex.kg, ex.cm), 'm', ex.years);
const x: PageText = {
  slug: 'bmi-for-children', nav: 'BMI for children', card: 'WHO BMI-for-age from 5 to 19',
  title: 'BMI for Children 2026: WHO BMI-for-Age Calculator, 5 to 19',
  description: 'BMI for children and teenagers in 2026: the WHO growth reference by sex and age, z-scores and percentiles, and the lines for thinness, overweight and obesity.',
  h1: 'BMI calculator for children and teenagers',
  intro: 'Enter your child’s sex, age, height and weight: the result compares their BMI with the WHO growth reference for that age in months.',
  resume: `A child’s BMI is calculated like an adult’s, weight divided by height squared, but it cannot be read on an adult chart: the normal BMI falls from infancy to about six and then rises until adulthood, and differs between boys and girls. The World Health Organization’s growth reference of 2007 gives, for every month from ${C.ageMinYears} to ${C.ageMaxYears} years, the median BMI and the spread around it. A child is overweight when their BMI is more than ${C.overweight} standard deviation above the median for their sex and age, obese when it is more than ${C.obesity}, thin when it is more than ${-C.thinness} below and severely thin beyond ${-C.thinnessSevere}. For a boy of ${ex.years} who measures ${K.cm(ex.cm)} and weighs ${K.kg(ex.kg)}, BMI is ${K.b1(K.bmi(ex.kg, ex.cm))}: on the WHO reference that is a z-score of ${K.dec(exC.z, 1)}, about the ${K.num(exC.pct)}th percentile, ${K.childCls(exC.cls).toLowerCase()}. One measurement is a snapshot. Paediatricians follow the curve over several visits, and a child should never be put on a diet on the strength of a calculator.`,
  faqs: [
    { q: 'Why can’t I use the adult BMI chart for my child?', a: `Because a healthy BMI changes with age. On the WHO reference, the median boy has a BMI of ${K.b1(K.childCut('m', 5, 0))} at five and ${K.b1(K.childCut('m', 17, 0))} at seventeen. An adult chart would call most young children underweight and miss excess weight in many teenagers. The WHO reference compares the child with others of the same sex and age, which is the only fair comparison.` },
    { q: 'What do the z-score and the percentile mean?', a: 'The z-score says how many standard deviations the BMI sits from the median of children of the same sex and age: 0 is the median, +1 is the WHO overweight line, +2 the obesity line. The percentile says the same in another way: at the 85th percentile, 85 children in a hundred of the reference have a lower BMI.' },
    { q: 'Does my country use the WHO reference?', a: 'Many countries do, for school-age children. Some use their own charts: the United States has the CDC charts, the United Kingdom the UK90 charts, Japan its own standard tables based on height. The lines differ slightly, so a child near a line on one chart may be just below it on another. Your paediatrician will use the national chart.' },
    { q: 'My child is above the overweight line. What should I do?', a: 'Talk to your child’s doctor before changing anything. They will check the measurements, look at the growth curve over time and at the family history. Children are rarely asked to lose weight; the usual advice is to keep weight stable while they grow taller, through family habits around food, sleep, screens and activity, never through a diet for the child alone.' },
  ],
  body: (h) => {
    const ages = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
    const row = (s: 'm' | 'f') => ages.map((y) => [String(y), h.b1(h.childCut(s, y, C.thinness)), h.b1(h.childCut(s, y, 0)), h.b1(h.childCut(s, y, C.overweight)), h.b1(h.childCut(s, y, C.obesity))]);
    const hd = ['Age', 'Thinness below', 'Median', 'Overweight above', 'Obesity above'];
    return `
<h2>BMI-for-age lines for boys</h2>
<p>BMI at each birthday, from the ${h.src('who-5-19', 'WHO Growth Reference 2007')}. Between two birthdays the calculator uses the month.</p>
${h.table(hd, row('m'), 'Boys: BMI at −2, 0, +1 and +2 standard deviations.', ['l', 'r', 'r', 'r', 'r'])}
<h2>BMI-for-age lines for girls</h2>
${h.table(hd, row('f'), 'Girls: BMI at −2, 0, +1 and +2 standard deviations.', ['l', 'r', 'r', 'r', 'r'])}
<p>Girls’ lines rise earlier than boys’ around puberty, then level off; boys catch up and pass them in late adolescence. That is why the same BMI can be normal for a girl of twelve and above the line for a boy of the same age.</p>
<h2>How the calculation works</h2>
<p>WHO publishes three numbers for each month and sex: L, M and S. M is the median BMI, S the spread, L a correction for the curve being lopsided. The z-score is ((BMI / M)<sup>L</sup> − 1) divided by (L × S). Beyond three standard deviations, WHO adjusts the formula so that extreme values do not stretch too far; the calculator does the same. The result is checked at each build against the published WHO tables.</p>
<h2>Thinness counts too</h2>
<p>The ${h.src('who-factsheet', 'WHO fact sheet')} uses the same reference for both sides. A BMI more than two standard deviations below the median is thinness, more than three is severe thinness. A child who stays thin while eating normally can be perfectly healthy, especially if the parents were thin at the same age, but a drop across the lines is a reason to see the doctor, as is any sign of restrictive eating in a teenager.</p>
<h2>Measuring a child at home</h2>
<p>Measure height against a wall, without shoes, with the head straight and the heels touching the wall; mark the top of the head with a book held flat. Weigh in light clothes. Write down the date: the age in months matters, and the next measurement is more useful than this one. Under five, WHO uses a different standard based on another study, which this calculator does not cover.</p>
<p>From ${h.P.child.adultFromYears}, the adult scales apply: see ${h.a('bmi-by-age', 'BMI by age')}.</p>`;
  },
};
export default x;
