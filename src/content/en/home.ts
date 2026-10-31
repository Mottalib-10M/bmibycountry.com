import type { HomeText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';

const K = makeKit('en');
const EX = { cm: 170, kg: 70 };
const exB = K.bmi(EX.kg, EX.cm);
const exAll = K.compareAll(exB);
const exNormal = exAll.filter((x) => x.cls === 'normal').length;
const W = K.P.waistToHeight;

const x: HomeText = {
  title: 'BMI Calculator 2026 by Country: WHO, Asian, UK, Japan Scales',
  description: 'BMI calculator with the official scales of 2026 side by side: WHO, NICE, Japan, China, Korea, India and WHO Asia, plus the healthy weight at your height.',
  h1: 'BMI calculator by country',
  intro: 'Your BMI read on eight official scales at once, with the weight each one calls healthy at your height.',
  resume: `Body mass index is weight in kilograms divided by height in metres squared, and every country computes it the same way. What differs is where each health body draws the lines. The World Health Organization calls ${K.band('who', 'normal')} normal, ${K.band('who', 'over')} pre-obesity and ${K.dec(K.obeseFrom('who'), 0)} or more obesity. Japan keeps the same normal band but has no overweight step: ${K.dec(K.obeseFrom('japan'), 0)} is already obesity grade 1. China starts overweight at ${K.dec(K.overFrom('china'), 0)} and obesity at ${K.dec(K.obeseFrom('china'), 0)}. Korea and India call ${K.dec(K.overFrom('korea'), 0)} the start of excess weight and ${K.dec(K.obeseFrom('korea'), 0)} obesity. In the United Kingdom, NICE uses ${K.dec(K.overFrom('niceLower'), 0)} and ${K.dec(K.obeseFrom('niceLower'), 1)} for people of South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean background, the same action points WHO proposed for Asia in 2004. So a person of ${K.cm(EX.cm)} and ${K.kg(EX.kg)}, BMI ${K.b1(exB)}, is in the healthy band on ${exNormal} of the eight scales and above it on the other ${exAll.length - exNormal}. The calculator shows all of them, highlights the one used where you live or for your background, and gives the weight range each one means at your height.`,
  trust: 'Cut-offs of 2026 from WHO, NICE and national health bodies',
  faqs: [
    { q: 'Is the BMI formula different from one country to another?', a: 'No. Weight in kilograms divided by height in metres squared is the same calculation everywhere, and pounds and inches give the same figure once converted. What changes is the reading: the cut-offs that turn a number into normal weight, overweight or obesity. Japan, China, Korea, India and the UK set some of those lines lower than the WHO scale because health risks appear at a lower BMI in their populations.' },
    { q: 'Which BMI scale should I use if I live outside my country of origin?', a: 'Use the scale your own doctor uses, which is the one of the country where you receive care, and read the scale of your family background alongside it. The UK already combines both: NICE applies lower thresholds to people of Asian, Middle Eastern or Black family background whatever their passport. Elsewhere, a lower threshold is a reason to check waist size and blood tests earlier, not a second diagnosis.' },
    { q: 'Why do Asian countries use lower BMI cut-offs?', a: 'Large studies found that, at the same BMI, people of East and South Asian origin carry more body fat, more of it around the organs, and develop type 2 diabetes and high blood pressure at lower weights than people of European origin. The 2004 WHO expert consultation did not replace the international scale but added action points at 23 and 27.5, which several Asian countries and NICE then adopted in their own way.' },
    { q: 'Does a BMI of 25 mean the same thing in Japan and in the United States?', a: 'The figure is the same, the label is not. Under the WHO scale used in the United States, 25 opens the overweight band. Under the Japanese scale, 25 is obesity grade 1, because Japan has no separate overweight step. A Japanese doctor will then look for conditions linked to weight, such as diabetes or fatty liver, before speaking of obesity disease.' },
    { q: 'Is BMI accurate for athletes and older people?', a: 'Less so. BMI does not separate muscle from fat, so a rugby player can read obese with little body fat. After 65, people lose muscle and height, and NICE asks doctors to read BMI with caution; Japan even raises the target range for older adults. In both cases, waist size and a clinical examination tell more than the figure alone.' },
    { q: 'Can I use this calculator for my child?', a: `Yes, between ${K.P.child.ageMinYears} and ${K.P.child.adultFromYears - 1}, the calculator switches to the WHO growth reference: it compares the BMI with children of the same sex and age in months and gives a z-score. Adult cut-offs would be wrong for a child, whose normal BMI changes every year. Under five, WHO uses another standard that this site does not cover.` },
    { q: 'Is my result saved or sent anywhere?', a: 'No. The calculation runs in your browser and nothing you type leaves the page. The share link only puts the values in the address so that you can send them yourself. The site sets no advertising cookie, asks for no account and sells nothing, so it has no use for your height or weight.' },
  ],
  body: (h) => {
    const rows = exAll.map((r) => [h.norm(r.norm), h.cls(r.norm, r.cls), h.wRange(h.healthy(r.norm, EX.cm).min, h.healthy(r.norm, EX.cm).max)]);
    const jt = h.P.japanTargetByAge.rows.map((r) => [r.to === null ? `${r.from} and over` : `${r.from} to ${r.to}`, `${h.dec(r.min, 1)} to ${h.dec(r.max, 1)}`]);
    const heights = [150, 155, 160, 165, 170, 175, 180, 185, 190];
    return `
<h2>One weight, eight verdicts</h2>
<p>The quickest way to see why one table is not enough is to take a single person. At ${h.cm(EX.cm)} and ${h.kg(EX.kg)}, BMI is ${h.b1(exB)}. Here is what each official scale calls it, and the weight range it treats as healthy at that height.</p>
${h.table(['Scale', 'Category at BMI ' + h.b1(exB), `Healthy weight at ${h.cm(EX.cm)}`], rows, undefined, ['l', 'l', 'r'])}
<p>Nothing in the body has changed from one row to the next. The difference is only in the evidence each body weighed, and in the population it was protecting. That is also why the right question is not “which scale is correct” but “which scale does my doctor use, and does my background give me a reason to look at a second one”.</p>

<h2>The scales, one by one</h2>
<h3>World Health Organization</h3>
<p>The international classification was set out in the ${h.src('who-trs894', 'WHO technical report on obesity')} published in 2000 and is still the reference in the ${h.src('who-factsheet', 'current WHO fact sheet')}. Underweight is ${h.band('who', 'under')}, normal weight runs from ${h.band('who', 'normal')}, pre-obesity (overweight) from ${h.band('who', 'over')}, and obesity is split into class I (${h.band('who', 'ob1')}), class II (${h.band('who', 'ob2')}) and class III (${h.band('who', 'ob3')}). Europe, the Americas, Africa, Australia and most of the Middle East use it as written.</p>
<h3>WHO action points for Asia</h3>
<p>In 2004 a ${h.src('who-asia-2004', 'WHO expert consultation published in The Lancet')} looked at Asian populations and found that the share of people with diabetes or high blood pressure rose well below 25. It kept the international bands for comparison between countries but added public-health action points at ${h.P.norms.whoAsia.bands.slice(1, -1).map((b) => h.dec(b.upTo as number, 1)).join(', ')}. On this site, “WHO Asia” applies those points: ${h.band('whoAsia', 'normal')} acceptable risk, ${h.band('whoAsia', 'over')} increased risk and ${h.dec(h.obeseFrom('whoAsia'), 1)} or more high risk. It is the scale to read when you live in an Asian country without a national scale of its own, from Vietnam to Indonesia or the Philippines.</p>
<h3>United Kingdom: NICE</h3>
<p>The ${h.src('nice-ng246', 'NICE guideline NG246')} keeps the WHO bands for people of white European background and lowers them for people of South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean family background: overweight from ${h.dec(h.overFrom('niceLower'), 0)}, obesity from ${h.dec(h.obeseFrom('niceLower'), 1)}. NICE adds two instructions that this calculator follows: read BMI with caution in older people, and measure the waist. A waist-to-height ratio of ${h.dec(W.increasedFrom, 1)} or more signals increased central fat, ${h.dec(W.highFrom, 1)} or more high central fat, for adults with a BMI under ${W.bmiMax}.</p>
<h3>Japan</h3>
<p>The ${h.src('japan-mhlw-bmi', 'Japanese Ministry of Health')} publishes the grades of the Japan Society for the Study of Obesity: low weight ${h.band('japan', 'under')}, normal weight ${h.band('japan', 'normal')}, then obesity grade 1 (${h.band('japan', 'ob1')}), grade 2 (${h.band('japan', 'ob2')}), grade 3 (${h.band('japan', 'ob3')}) and grade 4 (${h.band('japan', 'ob4')}). There is no overweight band at all. Japan also uses a standard weight, the weight that gives BMI ${h.P.japanStandardBmi.value} at your height, and a separate target range by age, shown further down.</p>
<h3>China</h3>
<p>China’s ${h.src('china-wst428', 'health standard WS/T 428-2013')} puts normal weight at ${h.band('china', 'normal')}, overweight at ${h.band('china', 'over')} and obesity at ${h.dec(h.obeseFrom('china'), 0)} or more. Those figures came out of a pooled analysis of Chinese cohorts in which the risk of hypertension and diabetes rose clearly from ${h.dec(h.overFrom('china'), 0)}.</p>
<h3>South Korea</h3>
<p>The ${h.src('korea-ksso-2022', '2022 guideline of the Korean Society for the Study of Obesity')} uses ${h.band('korea', 'normal')} for normal weight, ${h.band('korea', 'over')} for pre-obesity, then obesity class I (${h.band('korea', 'ob1')}), class II (${h.band('korea', 'ob2')}) and class III (${h.band('korea', 'ob3')}). With obesity from ${h.dec(h.obeseFrom('korea'), 0)}, Korea and India give the strictest reading on the site.</p>
<h3>India</h3>
<p>The ${h.src('india-2009', 'consensus statement for Asian Indians')} published in 2009 by Indian experts sets normal weight at ${h.band('india', 'normal')}, overweight at ${h.band('india', 'over')} and obesity at ${h.dec(h.obeseFrom('india'), 0)} or more. It is also the only scale on the site whose underweight line sits at ${h.dec(h.P.norms.india.bands[0].upTo as number, 0)} rather than 18.5.</p>

<h2>Which scale is yours</h2>
<p>The calculator chooses the first scale from the country or background you pick. The rule is the one the health services themselves follow:</p>
<ul>
<li>You live in the United Kingdom: NICE, with the lower thresholds if your family background is Asian, Middle Eastern or Black.</li>
<li>You live in Japan, China, South Korea or India: that country’s scale, which is what your doctor and any health check will use.</li>
<li>You live elsewhere in Asia: the WHO action points for Asia, unless your health ministry publishes its own.</li>
<li>Anywhere else: WHO. If your family comes from Asia, the Middle East or Africa, the lower NICE thresholds are a fair second reading, since the evidence behind them does not stop at the UK border.</li>
</ul>
<p>A lower threshold is not a harsher verdict. It is an earlier invitation to check what BMI cannot see: waist size, blood pressure, blood sugar and blood fats.</p>

<h2>Healthy weight at each height</h2>
<p>The table gives, for each height, the lowest weight that reaches each of the main lines. Read your height, then compare your weight with the columns: below the first column is underweight on almost every scale, between the first and second columns is healthy everywhere, and each column after that crosses one more country’s line.</p>
${h.heightChart(heights, [{ bmi: 18.5, label: 'BMI 18.5' }, { bmi: 23, label: 'BMI 23' }, { bmi: 24, label: 'BMI 24' }, { bmi: 25, label: 'BMI 25' }, { bmi: 27.5, label: 'BMI 27.5' }, { bmi: 30, label: 'BMI 30' }], false, 'Lowest weight reaching each BMI at a height (kg).')}
<p>For every height, in feet and inches as well, see the ${h.a('bmi-chart', 'BMI chart by height')}. The ${h.a('bmi-cutoffs-by-country', 'cut-offs by country')} page goes through the reasons behind each line and the countries that use it.</p>

<h2>Ideal weight is a different question</h2>
<p>An ideal weight in the old sense is a single figure. The four equations still in use, ${h.formula('devine')}, ${h.formula('robinson')}, ${h.formula('miller')} and ${h.formula('hamwi')}, were written to compute drug doses and are taken from ${h.src('pai-2000', 'a review by Pai and Paloucek')}, ${h.src('robinson-1983', 'Robinson')} and ${h.src('miller-1983', 'Miller')}. They add a fixed amount for each inch above five feet. At ${h.cm(175)}, they give a man ${h.wRange(h.ideal('m', 175).min, h.ideal('m', 175).max)} and a woman ${h.wRange(h.ideal('f', 175).min, h.ideal('f', 175).max)}, while the healthy WHO range at that height spans ${h.wRange(h.healthy('who', 175).min, h.healthy('who', 175).max)}. A weight anywhere in the range is as healthy as the formula’s single figure. The ${h.a('ideal-weight', 'ideal weight calculator')} shows the four results with the range around them.</p>

<h2>Age changes the reading, not the formula</h2>
<p>For adults, no country moves its BMI cut-offs with age. Japan does something else: its ${h.src('japan-dri-2025', 'Dietary Reference Intakes 2025')} set a target BMI range that rises after fifty, because a little extra weight protects older people against frailty.</p>
${h.table(['Age', 'Japan target BMI'], jt, 'Target BMI by age, Ministry of Health, Labour and Welfare (2025).', ['l', 'r'])}
<p>Before ${h.P.child.adultFromYears}, adult tables do not apply at all. Children are compared with others of the same sex and age using the ${h.src('who-5-19', 'WHO Growth Reference')}: overweight is more than one standard deviation above the median, obesity more than two. The ${h.a('bmi-children', 'BMI for children')} page explains the percentiles, and ${h.a('bmi-by-age', 'BMI by age')} covers adults from twenty to ninety.</p>

<h2>What BMI does not see</h2>
<p>BMI was built to compare populations, and it works well for that. For one person it misses where fat sits, how much is muscle, and pregnancy. The waist measure fills part of that gap: half your height is the line NICE uses for everyone, whatever the background. Measure at the midpoint between the lowest rib and the top of the hip bone, after breathing out. A ratio under ${h.dec(W.increasedFrom, 1)} with a BMI in the healthy band is reassuring; a ratio above it is worth raising with a doctor even when BMI looks fine.</p>
${h.box('How to measure for a fair result', '<p>Height without shoes, back against a wall, heels together. Weight in the morning, after the toilet and before eating, in light clothes. A home scale can be a kilogram out: use the same one each time and compare trends, not single days.</p>')}
<p>The site does not set a weight target for anyone. When a figure here worries you, the useful next step is a consultation with a doctor or a registered dietitian, who will look at the person and not only at the number.</p>`;
  },
};
export default x;
