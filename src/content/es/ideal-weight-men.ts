import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 175;
const m = K.ideal('m', H);
const D = K.P.ideal.formulas;
const x: PageText = {
  slug: 'peso-ideal-hombre', nav: 'Peso ideal hombre', card: 'Por estatura, de 1,60 a 1,98 metros',
  title: 'Peso ideal hombre 2026: por estatura en kg, cuatro fórmulas',
  description: 'Peso ideal del hombre en 2026 según su estatura: cuatro fórmulas médicas en kg, el peso con IMC 22, el rango saludable y lo que cambian el músculo y la edad.',
  h1: 'Peso ideal del hombre',
  intro: 'Introduzca su estatura: la calculadora da el peso ideal de un hombre según cuatro fórmulas y el rango de peso saludable a esa estatura.',
  resume: `Para un hombre de ${K.cm(H)}, las cuatro fórmulas de peso ideal dan entre ${K.kg(m.min)} y ${K.kg(m.max)}, con una media de ${K.kg(m.mean)}, y el peso estándar japonés con IMC ${K.P.japanStandardBmi.value} es ${K.kg(m.standard22)}. El rango de IMC saludable a esa estatura es ${K.wRange(m.healthy.min, m.healthy.max)} según la OMS, la escala que aplican los médicos en España y en América Latina, y termina en ${K.kg(K.healthy('whoAsia', H).max)} con los puntos de acción asiáticos que se usan para los hombres de origen asiático. Las fórmulas para hombres parten de ${K.dec(D.devine.m[0], 2)} kg a cinco pies en Devine, ${K.dec(D.robinson.m[0], 2)} kg en Robinson y ${K.dec(D.miller.m[0], 2)} kg en Miller, y suman de ${K.dec(D.miller.m[1], 2)} a ${K.dec(D.devine.m[1], 2)} kg por pulgada. En los hombres altos la distancia entre ellas crece, de ${K.kg(K.ideal('m', 168).max - K.ideal('m', 168).min)} con ${K.cm(168)} a ${K.kg(K.ideal('m', 193).max - K.ideal('m', 193).min)} con ${K.cm(193)}, porque Hamwi y Devine suman más por pulgada que Miller. Las fórmulas no saben nada del músculo: un hombre entrenado puede estar diez kilos por encima y gozar de perfecta salud, algo que la medida de la cintura confirmará mejor que cualquier fórmula.`,
  faqs: [
    { q: '¿Cuál es el peso ideal de un hombre que mide 1,80 metros?', a: `Con ${K.cm(180)}, las cuatro fórmulas dan ${K.wRange(K.ideal('m', 180).min, K.ideal('m', 180).max)} y el peso con IMC ${K.P.japanStandardBmi.value} es ${K.kg(K.standardWeight(180))}. El rango saludable de la OMS a esa estatura va de ${K.wRange(K.healthy('who', 180).min, K.healthy('who', 180).max)}, así que las fórmulas quedan en su mitad baja y dejan mucho margen para una complexión más robusta.` },
    { q: 'Hago pesas: ¿me sirven las fórmulas de peso ideal?', a: 'No como meta. Las fórmulas suponen una complexión media y situarán a un hombre musculoso varios kilos por debajo de su peso saludable. En los deportistas de fuerza, las comprobaciones útiles son el índice cintura/estatura y, si hace falta, una medición de la grasa corporal hecha por un profesional. Una cintura inferior a la mitad de la estatura con un peso superior al de las fórmulas suele significar músculo.' },
    { q: '¿El peso ideal del hombre debe subir con la edad?', a: `Las fórmulas no cambian, pero el objetivo saludable sí en Japón: el límite inferior del IMC objetivo sube a ${K.dec(K.japanTarget(55)!.min, 1)} a los cincuenta años y a ${K.dec(K.japanTarget(70)!.min, 1)} a los sesenta y cinco. Los hombres mayores pierden músculo cada año, de modo que evitar que el peso baje, manteniendo la cintura a raya, suele ser la mejor meta a partir de los sesenta.` },
  ],
  body: (h) => {
    const hs = [160, 163, 166, 169, 172, 175, 178, 181, 184, 187, 190, 193, 196];
    const rows = hs.map((c) => { const r = h.ideal('m', c); return [h.cm(c), h.wRange(r.min, r.max), h.kg(r.mean), h.wRange(r.healthy.min, r.healthy.max), h.kg(h.healthy('whoAsia', c).max)]; });
    return `
<h2>Peso ideal del hombre según su estatura</h2>
<p>De ${h.cm(160)} a ${h.cm(196)}: la horquilla de las cuatro fórmulas, su media, el rango saludable de la OMS y el techo saludable con los puntos asiáticos.</p>
${h.table(['Estatura', 'Fórmulas', 'Media', 'Rango saludable, OMS', 'Techo, puntos asiáticos'], rows, 'Hombres: Devine, Robinson, Miller y Hamwi, en kg.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Por qué las fórmulas se separan en los hombres altos</h2>
<p>Cada fórmula suma un peso fijo por pulgada, y las cantidades no son iguales: ${h.FORMULA_IDS.map((id) => { const s = h.P.ideal.formulas[id]; return `${h.formula(id)} ${h.dec(s.m[1], 2)} ${s.unit}`; }).join(', ')}. A lo largo de treinta centímetros de estatura extra, esa diferencia se acumula. El IMC, en cambio, crece con el cuadrado de la estatura, así que el rango saludable no deja de ensancharse: un hombre de ${h.cm(193)} tiene un rango de ${h.kg(h.healthy('who', 193).max - h.healthy('who', 193).min)} de amplitud.</p>
<h2>Músculo y complexión</h2>
<p>Las fórmulas se ajustaron a hombres medios de los años sesenta a ochenta. Un hombre de hombros anchos y huesos pesados, o con años de entrenamiento de fuerza, quedará por encima sin tener grasa de más. Hamwi proponía sumar alrededor de un diez por ciento para una complexión grande, una corrección que nunca se validó. Una prueba mejor: si su cintura es inferior a la mitad de su estatura, es poco probable que un peso por encima de la fórmula sea grasa.</p>
<h2>Hombres de origen asiático</h2>
<p>Para los hombres que usan los puntos de acción asiáticos, el techo del rango saludable llega antes: con ${h.cm(175)}, ${h.kg(h.healthy('whoAsia', 175).max)} en lugar de ${h.kg(h.healthy('who', 175).max)}. Las cifras de las fórmulas apenas se mueven, porque nunca se obtuvieron de datos asiáticos; la mayoría ya queda por debajo del límite asiático. La página de ${h.a('bmi-men', 'IMC para hombres')} trata con más detalle la cintura y el riesgo.</p>
<p>Para una tabla completa por estatura de ambos sexos, consulte el ${h.a('ideal-weight-chart', 'peso ideal por altura')}. Su médico puede decirle si un cambio de peso le ayudaría; las fórmulas no pueden.</p>`;
  },
};
export default x;
