import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('en');
const H = 176;
const hw = K.healthy('who', H), hk = K.healthy('korea', H);
const x: PageText = {
  slug: 'bmi-for-men', nav: 'BMI for men', card: 'Cut-offs, muscle and the waist line',
  title: 'BMI Calculator for Men 2026: Official Cut-offs and Waist',
  description: 'BMI calculator for men in 2026: the healthy range and obesity line on each national scale, what muscle does to the figure and why the waist line matters most.',
  h1: 'BMI calculator for men',
  intro: `This BMI calculator for men reads your result on eight official scales, with the weight where each one places overweight and obesity.`,
  resume: `Men and women share the same adult BMI cut-offs. For a man of ${K.cm(H)}, the healthy range runs from ${K.wRange(hw.min, hw.max)} under WHO, overweight starts at ${K.kg(K.weightFrom(K.overFrom('who'), H))} and obesity at ${K.kg(K.weightFrom(K.obeseFrom('who'), H))}. Under the Korean scale, which also applies the lower Asian lines, the healthy range ends at ${K.kg(hk.max)} and obesity starts at ${K.kg(K.weightFrom(K.obeseFrom('korea'), H))}, ${K.num(K.weightFrom(K.obeseFrom('who'), H) - K.weightFrom(K.obeseFrom('korea'), H))} kilograms earlier than WHO for the same man. Two things make BMI less reliable for men than its simplicity suggests. Muscle weighs: a man who lifts weights or works physically can read overweight with little fat. And men store excess fat around the abdomen first, the kind most linked with diabetes and heart disease, so a man with a normal BMI and a large belly is at more risk than the figure says. That is why the waist, kept under half the height, is the second number to check.`,
  faqs: [
    { q: 'What is a healthy BMI for a man?', a: `The same as for a woman: ${K.band('who', 'normal')} on the WHO scale used in most of the world. Men in Japan use the same band. In China it ends at ${K.dec(K.overFrom('china') - 0.1, 1)}, and in Korea, India and under the Asian points at ${K.dec(K.overFrom('korea') - 0.1, 1)}. In the UK, men of Asian, Middle Eastern or Black background are read on the lower NICE thresholds.` },
    { q: 'I am muscular. Is my BMI wrong?', a: 'It is not wrong, it is blind. BMI cannot tell muscle from fat, so trained men often read overweight and sometimes obese while carrying little fat. In that case the waist-to-height ratio, a body fat measurement or simply a doctor’s examination give a fairer picture. If your waist is under half your height, a high BMI from muscle is unlikely to be a health problem.' },
    { q: 'What waist size is too big for a man?', a: `NICE uses the ratio of waist to height for everyone: from ${K.dec(K.P.waistToHeight.increasedFrom, 1)} the central fat is increased, from ${K.dec(K.P.waistToHeight.highFrom, 1)} it is high. For a man of ${K.cm(H)}, that means a waist of ${K.cm(H * K.P.waistToHeight.increasedFrom)} or more is increased and ${K.cm(H * K.P.waistToHeight.highFrom)} or more is high. Measure halfway between the lowest rib and the hip bone.` },
  ],
  body: (h) => {
    const hs = [165, 170, 175, 180, 185, 190, 195];
    const rows = hs.map((c) => [h.cm(c) + ' · ' + h.ftIn(c), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max), h.kg(h.weightFrom(h.obeseFrom('who'), c)), h.kg(h.weightFrom(h.obeseFrom('korea'), c)), h.cm(c * h.P.waistToHeight.increasedFrom)]);
    return `
<h2>Weights and waist for men by height</h2>
<p>For each height: the WHO healthy range, the weight where WHO obesity starts, the weight where Korean, Japanese and Indian obesity starts, and the waist above which NICE calls central fat increased.</p>
${h.table(['Height', 'Healthy, WHO', 'Obesity, WHO', 'Obesity, Korea, Japan, India', 'Waist limit'], rows, undefined, ['l', 'r', 'r', 'r', 'r'])}
<h2>Why the waist comes first for men</h2>
<p>Before middle age, men tend to store extra fat inside the abdomen rather than under the skin of the hips. That visceral fat feeds the liver with fatty acids and drives insulin resistance, which is why a man’s waist predicts diabetes and heart disease better than his BMI. The ${h.src('nice-ng246', 'NICE guideline NG246')} therefore asks for a waist measurement in every adult with a BMI under ${h.P.waistToHeight.bmiMax}, whatever the sex: half the height is the line.</p>
<h2>Asian men and the lower lines</h2>
<p>The Asian scales were built on the observation that men in East and South Asia develop diabetes at lower weights. The ${h.src('korea-ksso-2022', 'Korean guideline')} calls ${h.band('korea', 'over')} pre-obesity and starts obesity at ${h.dec(h.obeseFrom('korea'), 0)}; the ${h.src('india-2009', 'Indian consensus')} uses the same two lines. In Japan, a man at BMI ${h.dec(h.obeseFrom('japan'), 0)} is in obesity grade 1, and the annual health check measures the waist as well as weight. The ${h.a('asian-bmi', 'Asian BMI')} page sets out the evidence.</p>
<h2>Muscle and sport: what a BMI calculator misses in men</h2>
<p>For a man of ${h.cm(180)} with a lot of muscle, ${h.kg(h.weightFrom(27, 180))} gives a BMI of 27 that is overweight for WHO and obesity in Japan, Korea and India. If his waist is under ${h.cm(180 * h.P.waistToHeight.increasedFrom)}, that BMI is probably muscle. If it is above, the BMI and the waist point the same way. Strength athletes, rugby players and manual workers are the classic cases where the figure overstates the risk.</p>
<h2>Older men</h2>
<p>From around sixty, men lose muscle each year even if their weight stays the same, so a stable BMI can hide more fat and less strength. NICE asks for caution from ${h.P.niceOlderAge.from}; Japan raises its target range for older adults, as shown on ${h.a('bmi-by-age', 'BMI by age')}. For your healthy weight as a single figure, see ${h.a('ideal-weight-men', 'ideal weight for men')}.</p>
<p>A doctor will put BMI next to blood pressure, blood sugar and cholesterol. This calculator gives the first of those numbers, not a diagnosis.</p>`;
  },
};
export default x;
