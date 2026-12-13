import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const F = K.P.ideal.formulas;
const H = 170;
const m = K.ideal('m', H), f = K.ideal('f', H);
const IN = K.P.ideal.inchCm;
const x: PageText = {
  slug: 'peso-ideal', nav: 'Peso ideal', card: 'Devine, Robinson, Miller, Hamwi y el rango saludable',
  title: 'Peso ideal 2026: calculadora con cuatro fórmulas y rango IMC',
  description: 'Calculadora de peso ideal 2026: fórmulas de Devine, Robinson, Miller y Hamwi lado a lado, el peso con IMC 22 de Japón y el rango saludable para su estatura.',
  h1: 'Calculadora de peso ideal',
  intro: 'Indique su sexo y su estatura: la calculadora da el peso ideal de cuatro fórmulas médicas, el peso con IMC 22 y el rango saludable que los rodea.',
  resume: `No existe un único peso ideal, pero la medicina sigue usando cuatro fórmulas para estimarlo, todas construidas igual: un peso de base a cinco pies (${K.cm(K.P.ideal.baseInches * IN)}) más una cantidad fija por cada pulgada (${K.dec(IN, 2)} cm) por encima. Devine (1974) da a los hombres ${K.dec(F.devine.m[0], 2)} kg más ${K.dec(F.devine.m[1], 2)} kg por pulgada y a las mujeres ${K.dec(F.devine.f[0], 2)} kg más ${K.dec(F.devine.f[1], 2)} kg. Robinson (1983) y Miller (1983) ajustaron las cifras con datos de seguros de vida y de población; Hamwi (1964) trabajaba en libras. Para una estatura de ${K.cm(H)}, dan a un hombre ${K.wRange(m.min, m.max)} y a una mujer ${K.wRange(f.min, f.max)}. Japón usa otra referencia, el peso estándar con IMC ${K.P.japanStandardBmi.value}: ${K.kg(m.standard22)} a esa estatura para ambos sexos. Todas estas cifras caen dentro del rango de IMC saludable, ${K.wRange(m.healthy.min, m.healthy.max)} con ${K.cm(H)} según la OMS, que es la guía más útil para una persona: cualquier peso dentro de ese rango es tan sano como la cifra de la fórmula. Las fórmulas se escribieron para dosificar medicamentos y ajustar respiradores, no para dar a nadie una meta.`,
  faqs: [
    { q: '¿Qué fórmula de peso ideal es la más exacta?', a: 'Ninguna es exacta para una persona, porque ninguna mide el cuerpo. Robinson y Miller se ajustaron a tablas de peso de población, Hamwi era una regla rápida de cabecera y Devine sigue siendo la norma en los hospitales para las dosis de medicamentos. Cuando las cuatro no coinciden, la dispersión es la respuesta honesta: cualquier peso entre ellas, y más ampliamente dentro del rango de IMC saludable, es razonable.' },
    { q: '¿Por qué mi peso ideal no coincide con el rango de IMC saludable?', a: 'Porque responden a preguntas distintas. Una fórmula da una sola cifra para una estatura, cerca del centro del rango. El rango de IMC saludable reúne todos los pesos con los que el riesgo para la salud es bajo, normalmente de quince a veinte kilos de amplitud en un adulto. La cifra de la fórmula queda dentro del rango, no por encima.' },
    { q: '¿Sirven estas fórmulas si mido menos de 1,52 metros?', a: `Se diseñaron para estaturas de cinco pies, ${K.cm(K.P.ideal.baseInches * IN)}, o más. Por debajo, restar la cantidad por pulgada da pesos que a menudo son demasiado bajos. La calculadora muestra las cifras igualmente pero le avisa, y para los adultos de baja estatura el rango de IMC saludable y el peso con IMC ${K.P.japanStandardBmi.value} son mejores guías.` },
    { q: '¿Las fórmulas tienen en cuenta la edad o la complexión?', a: 'No. Dependen solo del sexo y de la estatura. El método original de Hamwi proponía sumar o restar alrededor de un diez por ciento según la complexión, grande o pequeña, medida en la muñeca, pero ese ajuste nunca se validó y hoy apenas se usa. La edad la recoge mejor el rango saludable, que Japón amplía hacia arriba para las personas mayores.' },
  ],
  body: (h) => {
    const hs = [150, 155, 160, 165, 170, 175, 180, 185, 190];
    const fm = (s: 'm' | 'f') => hs.map((c) => [h.cm(c), ...h.FORMULA_IDS.map((id) => h.kg(h.idealOne(id, s, c))), h.kg(h.standardWeight(c))]);
    const hd = ['Estatura', ...h.FORMULA_IDS.map((id) => h.formula(id).replace(/ \(\d+\)/, '')), 'IMC 22'];
    return `
<h2>Peso ideal: las cuatro fórmulas</h2>
<ul>
${h.FORMULA_IDS.map((id) => { const s = h.P.ideal.formulas[id]; return `<li><strong>${h.formula(id)}</strong>: hombres ${h.dec(s.m[0], 2)} ${s.unit} + ${h.dec(s.m[1], 2)} ${s.unit} por pulgada por encima de cinco pies; mujeres ${h.dec(s.f[0], 2)} ${s.unit} + ${h.dec(s.f[1], 2)} ${s.unit} por pulgada.</li>`; }).join('\n')}
</ul>
<p>Coeficientes tal como se publicaron en ${h.src('pai-2000', 'Pai y Paloucek, 2000')}, ${h.src('robinson-1983', 'Robinson, 1983')} y ${h.src('miller-1983', 'Miller, 1983')}. Una pulgada son ${h.dec(h.P.ideal.inchCm, 2)} cm y una libra ${h.dec(h.P.ideal.lbKg, 4)} kg. Las fórmulas son estadounidenses, de ahí los pies y las pulgadas; la calculadora hace la conversión y le da el resultado en kilos a partir de su estatura en centímetros.</p>
<h2>Resultados para hombres</h2>
${h.table(hd, fm('m'), 'Peso ideal en kg, hombres.', ['l', 'r', 'r', 'r', 'r', 'r'])}
<h2>Resultados para mujeres</h2>
${h.table(hd, fm('f'), 'Peso ideal en kg, mujeres.', ['l', 'r', 'r', 'r', 'r', 'r'])}
<p>Se ven dos tendencias. En los hombres, Hamwi y Devine suben más deprisa con la estatura y dan las cifras más altas a los hombres altos; Miller es la que sube más despacio. En las mujeres, Miller y Robinson dan más que Devine a estaturas bajas y menos a estaturas altas: las líneas se cruzan en mitad de la tabla. El IMC ${h.P.japanStandardBmi.value} crece con el cuadrado de la estatura y supera a las fórmulas en las personas muy altas.</p>
<h2>De dónde vienen las fórmulas</h2>
<p>Hamwi publicó su regla en 1964, en un libro sobre el tratamiento de la diabetes, como forma rápida de fijar dietas. Devine propuso la suya en 1974 para dosificar el antibiótico gentamicina, y se extendió a todos los fármacos que se dosifican según el peso magro. Robinson y Miller, ambos en 1983, intentaron ajustar las fórmulas a las tablas de la aseguradora Metropolitan Life de la época. Ninguna se pensó como un peso al que aspirar, y ninguna se probó en personas de origen asiático o africano.</p>
<h2>Mejor un rango que un número</h2>
<p>La calculadora de arriba da las cuatro cifras, el peso con IMC ${h.P.japanStandardBmi.value} y el rango saludable de la escala que elija. Use el rango como guía y las cifras como su centro. Para tablas por estatura, consulte el ${h.a('ideal-weight-chart', 'peso ideal por altura')}; para cada sexo, el ${h.a('ideal-weight-women', 'peso ideal de la mujer')} y el ${h.a('ideal-weight-men', 'peso ideal del hombre')}. Un dietista-nutricionista puede ayudarle a convertir un rango en un plan realista, si es que hace falta un plan.</p>`;
  },
};
export default x;
