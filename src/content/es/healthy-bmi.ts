import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const common = { from: K.P.norms.who.bands[0].upTo as number, to: K.overFrom('whoAsia') };
const x: PageText = {
  slug: 'imc-normal', nav: 'IMC normal', card: 'La franja normal de cada escala y la que todas comparten',
  title: 'IMC normal 2026: rango saludable según el país y el origen',
  description: 'IMC normal en 2026: de 18,5 a 24,9 según la OMS, límites más bajos en Asia y para algunos orígenes en el Reino Unido, el IMC 22 y los objetivos por edad.',
  h1: 'IMC normal: el rango saludable',
  intro: 'La franja de peso normal en cada escala oficial, la parte en la que todas coinciden y el peso que supone para su estatura.',
  resume: `Un IMC normal, también llamado peso normal o saludable, empieza en ${K.dec(common.from, 1)} en todas las escalas salvo la de India, que empieza en ${K.dec(K.P.norms.india.bands[0].upTo as number, 0)}. Dónde termina depende de la escala. La OMS, que es la referencia en España y en toda América Latina, el NICE británico para las personas de origen europeo blanco y Japón llegan hasta ${K.dec(K.overFrom('who') - 0.1, 1)}. China se detiene en ${K.dec(K.overFrom('china') - 0.1, 1)}. Los puntos de acción de la OMS para Asia, Corea, India y el NICE para las personas de origen asiático, de Oriente Medio o negro se detienen en ${K.dec(K.overFrom('korea') - 0.1, 1)}. La franja que aceptan todas las escalas es, por tanto, de ${K.dec(common.from, 1)} a ${K.dec(common.to - 0.1, 1)}: un IMC ahí se considera saludable viva donde viva y sea cual sea su origen. Dentro de la franja, Japón usa el IMC ${K.P.japanStandardBmi.value} como peso estándar, el punto donde los estudios japoneses encontraron menos enfermedad, y su Ministerio de Sanidad sube el límite inferior del objetivo a ${K.dec(K.japanTarget(70)!.min, 1)} a partir de los ${K.P.japanTargetByAge.rows[2].from} años. Un IMC normal es un resultado de cribado, no un certificado de buena salud: la cintura, la tensión arterial y los análisis siguen contando.`,
  faqs: [
    { q: '¿Cuál es el IMC normal de un adulto?', a: `Según la escala internacional de la OMS, que se aplica en España, México, Colombia, Argentina y la mayoría de los países, ${K.band('who', 'normal')}. Si vive en Asia, o en el Reino Unido con origen familiar asiático, de Oriente Medio o negro, la franja normal suele terminar en ${K.dec(K.overFrom('whoAsia') - 0.1, 1)}, y en China en ${K.dec(K.overFrom('china') - 0.1, 1)}. La calculadora muestra la franja que le corresponde y el peso que supone a su estatura.` },
    { q: '¿Un IMC de 24 es normal?', a: 'Depende de la escala. Con la OMS, con el NICE para personas de origen europeo blanco y con los grados japoneses, 24 está dentro del peso normal. En China, 24 ya abre el sobrepeso. Con los puntos asiáticos de la OMS, las escalas coreana e india y el NICE para personas de origen asiático, de Oriente Medio o negro, 24 queda por encima de la franja saludable.' },
    { q: '¿Un IMC más bajo es siempre más sano?', a: 'No. Por debajo de 18,5 aumentan los riesgos de desnutrición, huesos frágiles, anemia y, en las personas mayores, fragilidad. Japón sube su IMC objetivo después de los cincuenta años por ese motivo. Dentro de la franja normal no hay pruebas de que la parte baja sea mejor que la media, y un peso muy bajo también es una razón para consultar al médico.' },
    { q: '¿Qué es el IMC 22 y por qué se usa en Japón?', a: `El IMC ${K.P.japanStandardBmi.value} es el peso estándar japonés, el IMC con el que los estudios de ese país encontraron menos enfermedades. Allí, los médicos y las revisiones de empresa citan como referencia el peso que da un IMC de ${K.P.japanStandardBmi.value} a su estatura. Es un punto dentro de la franja saludable, no una meta que todo el mundo deba alcanzar.` },
  ],
  body: (h) => {
    const norms = h.NORM_ORDER;
    const rows = norms.map((n) => [h.norm(n), h.band(n, 'normal'), h.wRange(h.healthy(n, 160).min, h.healthy(n, 160).max), h.wRange(h.healthy(n, 175).min, h.healthy(n, 175).max)]);
    const jt = h.P.japanTargetByAge.rows.map((r) => [r.to === null ? `${r.from} y más` : `de ${r.from} a ${r.to}`, `${h.dec(r.min, 1)} a ${h.dec(r.max, 1)}`, h.wRange(h.weightFrom(r.min, 165), h.weightBelow(r.max + 0.1, 165))]);
    const W = h.P.waistToHeight;
    return `
<h2>La franja normal en cada escala</h2>
<p>La tabla da cada franja de peso normal y el rango de peso que supone para dos estaturas, ${h.cm(160)} y ${h.cm(175)}.</p>
${h.table(['Escala', 'IMC normal', `Con ${h.cm(160)}`, `Con ${h.cm(175)}`], rows, undefined, ['l', 'r', 'r', 'r'])}
<p>La diferencia en el límite superior es grande. Con ${h.cm(175)}, el rango saludable termina en ${h.kg(h.healthy('who', 175).max)} según la OMS y en ${h.kg(h.healthy('whoAsia', 175).max)} según los puntos asiáticos: ${h.num(h.healthy('who', 175).max - h.healthy('whoAsia', 175).max)} kilos que una escala llama saludables y otra, riesgo aumentado.</p>
<h2>La franja en la que todas coinciden</h2>
<p>De ${h.dec(common.from, 1)} a ${h.dec(common.to - 0.1, 1)}, las ocho escalas dan la misma respuesta. Si su IMC está ahí, la elección de escala no importa. Si está entre ${h.dec(common.to, 0)} y ${h.dec(h.overFrom('who') - 0.1, 1)}, sí importa, y la página de ${h.a('asian-bmi', 'IMC en asiáticos')} explica por qué existe la línea más baja. Si está por debajo de ${h.dec(common.from, 1)}, todas las escalas salvo la india lo leen como bajo peso.</p>
<h2>Para quien vive en España o en América Latina</h2>
<p>Su médico de familia, su centro de salud y los informes oficiales usan la franja de la OMS, ${h.band('who', 'normal')}. Las demás columnas de la tabla no le cambian el diagnóstico, pero pueden servirle de segunda lectura si su familia procede de Asia, de Oriente Medio o del África subsahariana: los datos que llevaron al NICE a bajar sus umbrales se refieren al origen, no al país de residencia. En ese caso, un IMC entre ${h.dec(common.to, 0)} y ${h.dec(h.overFrom('who') - 0.1, 1)} es un buen motivo para pedir una analítica, no para alarmarse.</p>
<h2>La edad y el rango saludable</h2>
<p>Los umbrales oficiales no cambian con la edad en los adultos. Las ${h.src('japan-dri-2025', 'Ingestas Dietéticas de Referencia 2025')} de Japón añaden un rango objetivo que sube con los años, porque en las personas mayores un peso algo más alto va unido a menos caídas, fracturas e infecciones. Para una estatura de ${h.cm(165)}:</p>
${h.table(['Edad', 'IMC objetivo', `Peso con ${h.cm(165)}`], jt, 'IMC objetivo por edad, Japón, 2025.', ['l', 'r', 'r'])}
<p>El NICE dice lo mismo a su manera: a partir de los ${h.P.niceOlderAge.from} años, el IMC debe leerse con prudencia, porque la pérdida de músculo y de estatura lo distorsiona. Más detalles en ${h.a('bmi-by-age', 'IMC por edad')}.</p>
<h2>Un IMC normal no lo dice todo</h2>
<p>Dos personas con un IMC de 22 pueden tener una salud muy distinta. El NICE, en su ${h.src('nice-ng246', 'guía NG246')}, pide medir el índice cintura/estatura en todo adulto con un IMC inferior a ${W.bmiMax}: el perímetro de la cintura dividido por la estatura, ambos en la misma unidad. Un índice de ${h.dec(W.healthyFrom, 1)} a algo menos de ${h.dec(W.increasedFrom, 1)} es saludable, desde ${h.dec(W.increasedFrom, 1)} aumentado y desde ${h.dec(W.highFrom, 1)} alto. En la práctica: mantenga la cintura por debajo de la mitad de su estatura.</p>
<p>Un IMC normal con una cintura grande, tensión alta, glucosa elevada o antecedentes familiares de diabetes sigue mereciendo una revisión. Un IMC justo por encima de la franja con cintura estrecha y buenos análisis no suele ser urgente. Su médico valorará todo junto; la cifra de esta página es solo el punto de partida de esa conversación.</p>`;
  },
};
export default x;
