import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 178;
const m = K.ideal('m', H);
const IN = K.P.ideal.inchCm;
const x: PageText = {
  slug: 'ideal-weight-for-men', nav: 'Ideal weight for men', card: 'By height, from 5 ft 3 to 6 ft 6',
  title: 'Ideal Weight for Men 2026: By Height in kg and lb, Formulas',
  description: 'Ideal weight for men in 2026 by height: the four medical formulas in kg and lb, the BMI 22 weight, the healthy range, and what muscle and age change in it.',
  h1: 'Ideal weight for men',
  intro: 'Enter your height: the calculator gives a man’s ideal weight under four formulas and the healthy weight range at that height.',
  resume: `For a man of ${K.cm(H)}, about five foot ten, the four ideal-weight formulas give between ${K.kg(m.min)} and ${K.kg(m.max)}, an average of ${K.kg(m.mean)}, and the Japanese standard weight at BMI ${K.P.japanStandardBmi.value} is ${K.kg(m.standard22)}. The healthy BMI range at that height is ${K.wRange(m.healthy.min, m.healthy.max)} under WHO and ends at ${K.kg(K.healthy('whoAsia', H).max)} under the Asian action points used for men of Asian background. The men’s formulas start at ${K.P.ideal.formulas.devine.m[0]} kg at five feet for Devine, ${K.P.ideal.formulas.robinson.m[0]} kg for Robinson and ${K.P.ideal.formulas.miller.m[0]} kg for Miller, and add ${K.P.ideal.formulas.miller.m[1]} to ${K.P.ideal.formulas.devine.m[1]} kg per inch. For tall men the gap between them widens, from ${K.kg(K.ideal('m', 66 * IN).max - K.ideal('m', 66 * IN).min)} at five foot six to ${K.kg(K.ideal('m', 76 * IN).max - K.ideal('m', 76 * IN).min)} at six foot four, because Hamwi and Devine add more per inch than Miller. The formulas know nothing of muscle: a trained man can be ten kilograms above them and perfectly healthy, which the waist measurement will confirm better than any formula.`,
  faqs: [
    { q: 'What is the ideal weight for a man of 6 feet?', a: `Six feet is ${K.cm(72 * IN)}. The four equations land on ${K.wRange(K.ideal('m', 72 * IN).min, K.ideal('m', 72 * IN).max, true)}, or ${K.wRange(K.ideal('m', 72 * IN).min, K.ideal('m', 72 * IN).max)}. The WHO healthy range at that height runs from ${K.wRange(K.healthy('who', 72 * IN).min, K.healthy('who', 72 * IN).max, true)}, which leaves a broad-shouldered man plenty of room above the equations while his weight still counts as healthy.` },
    { q: 'I lift weights. Should I use the ideal weight formulas?', a: 'Not as a target. The formulas assume an average build and will set a muscular man several kilograms below his healthy weight. For strength athletes, the waist-to-height ratio and, if needed, a body fat measurement by a professional are the useful checks. A waist under half the height with a weight above the formulas usually means muscle.' },
    { q: 'Should a man’s ideal weight go up with age?', a: `On paper, no: the equations have no age in them. Japan is the exception on the BMI side, where the lowest advised figure climbs to ${K.dec(K.japanTarget(55)!.min, 1)} at fifty and ${K.dec(K.japanTarget(70)!.min, 1)} at sixty-five. Older men lose muscle each year, so keeping weight from falling, while the waist stays in check, is generally the better aim after sixty.` },
  ],
  body: (h) => {
    const ins = [63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 78];
    const rows = ins.map((i) => { const c = i * h.P.ideal.inchCm; const r = h.ideal('m', c); return [h.ftIn(c) + ' · ' + h.cm(c), h.wRange(r.min, r.max), h.wRange(r.min, r.max, true), h.wRange(r.healthy.min, r.healthy.max)]; });
    return `
<h2>Ideal weight for men by height</h2>
<p>Find your row, from five foot three to six foot six. The second and third columns show how far apart the equations land; the last one is the WHO band.</p>
${h.table(['Height', 'Formulas, kg', 'Formulas, lb', 'Healthy range, WHO'], rows, 'Men, Devine, Robinson, Miller and Hamwi.', ['l', 'r', 'r', 'r'])}
<h2>Why the formulas spread for tall men</h2>
<p>Each formula adds a fixed weight per inch, and the amounts differ: ${h.FORMULA_IDS.map((id) => { const s = h.P.ideal.formulas[id]; return `${h.formula(id)} ${s.m[1]} ${s.unit}`; }).join(', ')}. Over a foot of extra height that difference adds up. BMI, by contrast, grows with the square of the height, so the healthy range keeps widening, and a man of six foot four has a range ${h.kg(h.healthy('who', 76 * h.P.ideal.inchCm).max - h.healthy('who', 76 * h.P.ideal.inchCm).min)} wide.</p>
<h2>Muscle and frame</h2>
<p>Shoulders, bones and barbells all weigh. The equations date from the 1960s to the 1980s and describe an average build, so a broad man or a regular lifter lands above them without surplus fat. Hamwi proposed ten percent more for a large frame, but nobody validated that correction. The belt gives a better clue: when it closes at less than half your height, the extra kilograms are probably not fat.</p>
<h2>Men of Asian background</h2>
<p>Most Asian men already fall under the stricter line if they match one of the four equations: ${h.kg(h.ideal('m', 175).mean)} on average at ${h.cm(175)}, against a ceiling of ${h.kg(h.healthy('whoAsia', 175).max)} with the WHO action points and ${h.kg(h.healthy('who', 175).max)} on the international scale. So the two readings only part ways for a man heavier than the equations, and that is where a tape measure settles the question. The ${h.a('bmi-men', 'BMI for men')} page covers waist and risk in more detail.</p>
<p>For a full grid by height for both sexes, see the ${h.a('ideal-weight-chart', 'ideal weight chart')}. A doctor can say whether a change of weight would help you; the formulas cannot.</p>`;
  },
};
export default x;
