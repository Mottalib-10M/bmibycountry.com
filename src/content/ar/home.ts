import type { HomeText } from '../../lib/page-types';
const x: HomeText = {
  title: 'BMI by Country 2026: WHO, Asian, Japan, UK and India Cut-offs',
  description: 'BMI calculator with every official scale of 2026 side by side: WHO, NICE, Japan, China, Korea, India and WHO Asia, with your healthy and ideal weight range.',
  h1: 'BMI calculator by country',
  intro: 'Your BMI under eight official scales at once, with the weight range each one calls healthy at your height.',
  resume: 'skeleton',
  trust: 'Cut-offs of 2026 from WHO, NICE and national health bodies',
  faqs: [{ q: 'Is BMI the same in every country?', a: 'skeleton' }],
  body: (h) => `<h2>Test</h2><p>${h.b1(h.bmi(70, 170))}</p>`,
};
export default x;
