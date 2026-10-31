import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 160;
const f = K.ideal('f', H);
const x: PageText = {
  slug: 'peso-ideal-mujer', nav: 'Peso ideal mujer', card: 'Por estatura, de 1,48 a 1,82 metros',
  title: 'Peso ideal mujer 2026: por estatura, fórmulas y rango sano',
  description: 'Peso ideal de la mujer en 2026 según su estatura: las fórmulas de Devine, Robinson, Miller y Hamwi, el peso con IMC 22 y los rangos saludables OMS y Asia.',
  h1: 'Peso ideal de la mujer',
  intro: 'Introduzca su estatura: la calculadora da el peso ideal de una mujer según cuatro fórmulas y el rango saludable que lo rodea.',
  resume: `Para una mujer de ${K.cm(H)}, las cuatro fórmulas de peso ideal dan entre ${K.kg(f.min)} y ${K.kg(f.max)}, con una media de ${K.kg(f.mean)}. El rango de IMC saludable a esa estatura es más amplio: ${K.wRange(f.healthy.min, f.healthy.max)} según la OMS, la escala de España y de América Latina, y ${K.wRange(K.healthy('whoAsia', H).min, K.healthy('whoAsia', H).max)} según los puntos de acción asiáticos, que se aplican a las mujeres de origen asiático y, en el Reino Unido, también a las de origen de Oriente Medio o negro. Las fórmulas para mujeres parten de una base más baja que las de los hombres, ${K.dec(K.P.ideal.formulas.devine.f[0], 1)} kg a cinco pies en Devine frente a ${K.dec(K.P.ideal.formulas.devine.m[0], 1)} kg, y suman algo menos por pulgada en Robinson, Miller y Hamwi. Se crearon hace décadas para dosificar medicamentos y para tablas de seguros, y no tienen en cuenta la edad, los embarazos ni el músculo. Una mujer cuyo peso está dentro del rango saludable pero por encima de la cifra de la fórmula no tiene ninguna razón médica para perseguir esa cifra. La calculadora muestra los cuatro resultados, el peso estándar japonés con IMC ${K.P.japanStandardBmi.value} y el rango.`,
  faqs: [
    { q: '¿Cuál es el peso ideal de una mujer que mide 1,65 metros?', a: `Con ${K.cm(165)}, las cuatro fórmulas dan ${K.wRange(K.ideal('f', 165).min, K.ideal('f', 165).max)}, y el peso con IMC ${K.P.japanStandardBmi.value} es ${K.kg(K.standardWeight(165))}. El rango saludable de la OMS a esa estatura es ${K.wRange(K.healthy('who', 165).min, K.healthy('who', 165).max)}. Cualquier peso dentro de ese rango es un peso saludable, digan lo que digan las cuatro fórmulas.` },
    { q: '¿El peso ideal de la mujer cambia después de los 50?', a: `Las fórmulas no cambian con la edad. Japón sube el límite inferior de su IMC objetivo de ${K.dec(K.japanTarget(40)!.min, 1)} a ${K.dec(K.japanTarget(55)!.min, 1)} a los cincuenta años y a ${K.dec(K.japanTarget(70)!.min, 1)} a los sesenta y cinco, lo que desplaza el rango saludable unos kilos hacia arriba. Un poco de peso de más protege los huesos y la fuerza en la vejez, así que una mujer de sesenta y cinco años no necesita igualar el peso que tenía a los treinta.` },
    { q: '¿Por qué el peso ideal de la mujer es más bajo que el del hombre de igual estatura?', a: 'Las mujeres tienen de media menos músculo y huesos más ligeros, así que las fórmulas empiezan más abajo. La diferencia está solo en las fórmulas: el rango de IMC saludable es el mismo para ambos sexos. A igual estatura, una mujer y un hombre tienen el mismo rango saludable, y las cifras de las fórmulas de ambos quedan dentro de él.' },
  ],
  body: (h) => {
    const hs = [148, 150, 152, 154, 156, 158, 160, 162, 164, 166, 168, 170, 172, 174, 176, 178, 180, 182];
    const rows = hs.map((c) => { const r = h.ideal('f', c); return [h.cm(c), h.wRange(r.min, r.max), h.kg(r.mean), h.kg(r.standard22), h.wRange(r.healthy.min, r.healthy.max)]; });
    return `
<h2>Peso ideal de la mujer según su estatura</h2>
<p>Para cada estatura, de ${h.cm(148)} a ${h.cm(182)} cada dos centímetros: la horquilla de las cuatro fórmulas, su media, el peso con IMC ${h.P.japanStandardBmi.value} y el rango saludable de la OMS.</p>
${h.table(['Estatura', 'Fórmulas', 'Media', 'IMC 22', 'Rango saludable, OMS'], rows, 'Mujeres: Devine, Robinson, Miller y Hamwi, en kg.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Cómo se comportan las cuatro fórmulas en la mujer</h2>
<p>A cinco pies, unos ${h.cm(h.P.ideal.baseInches * h.P.ideal.inchCm)}, Miller da la cifra más alta, ${h.kg(h.idealOne('miller', 'f', 60 * h.P.ideal.inchCm))}, y Devine y Hamwi las más bajas, alrededor de ${h.kg(h.idealOne('devine', 'f', 60 * h.P.ideal.inchCm))}. Al aumentar la estatura, Devine y Hamwi suben más deprisa, de modo que las mujeres altas obtienen de ellas su cifra más alta, mientras que Robinson y Miller son las que suben más despacio. Por debajo de cinco pies las fórmulas no se diseñaron para usarse y dan cifras a menudo demasiado bajas: por debajo de ${h.cm(h.P.ideal.baseInches * h.P.ideal.inchCm)}, guíese por el rango saludable.</p>
<h2>Embarazo, lactancia y menopausia</h2>
<p>Un peso ideal no significa nada durante el embarazo; el IMC anterior es la referencia para el aumento de peso que su matrona esperará. Después del parto, volver al rango lleva meses. En torno a la menopausia, el peso suele subir unos kilos y se desplaza a la cintura; las fórmulas no lo ven, la medida de la cintura sí. Mantener la cintura por debajo de la mitad de la estatura es en esa etapa una meta mejor que cualquier cifra aislada.</p>
<h2>Mujeres de origen asiático</h2>
<p>Si usa los puntos de acción asiáticos, el techo de su rango saludable es más bajo: con ${h.cm(160)}, ${h.kg(h.healthy('whoAsia', 160).max)} en lugar de ${h.kg(h.healthy('who', 160).max)}. Las cifras de las fórmulas apenas cambian, porque nunca se construyeron con datos por origen. La página de ${h.a('bmi-women', 'IMC para mujeres')} explica con más detalle las líneas asiáticas y las del NICE para mujeres.</p>
<p>Si el resultado está lejos de su peso actual, consulte a su médico o a un dietista-nutricionista antes de fijarse ninguna meta. La ${h.a('ideal-weight', 'calculadora de peso ideal')} explica de dónde viene cada fórmula.</p>`;
  },
};
export default x;
