import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 165;
const x: PageText = {
  slug: 'imc-asiaticos', nav: 'IMC en asiáticos', card: 'Por qué Asia y el NICE trazan las líneas en 23 y 27,5',
  title: 'IMC asiáticos 2026: umbrales de 23 y 27,5 y por qué existen',
  description: 'IMC en asiáticos en 2026: los puntos de acción de la OMS en 23 y 27,5, las escalas de Japón, China, Corea e India y las líneas bajas del NICE británico.',
  h1: 'Calculadora de IMC para personas de origen asiático',
  intro: 'Elija su país o su origen: la calculadora aplica la línea asiática que le corresponde y muestra el peso que supone a su estatura.',
  resume: `Las personas de origen asiático desarrollan diabetes tipo 2, hipertensión y enfermedades del corazón con un IMC más bajo que las de origen europeo, sobre todo porque, con el mismo peso, tienen más grasa corporal y una parte mayor de ella dentro del abdomen. Una consulta de expertos de la OMS publicada en 2004 revisó los datos y propuso para las poblaciones asiáticas puntos de acción de salud pública: ${K.dec(K.overFrom('whoAsia'), 0)} para el riesgo aumentado y ${K.dec(K.obeseFrom('whoAsia'), 1)} para el riesgo alto, en lugar de 25 y 30. Después, varios países escribieron sus propias líneas: China usa ${K.dec(K.overFrom('china'), 0)} y ${K.dec(K.obeseFrom('china'), 0)}, Corea e India ${K.dec(K.overFrom('korea'), 0)} y ${K.dec(K.obeseFrom('korea'), 0)}, mientras que Japón mantuvo 25 pero lo llama obesidad de grado 1 y no sobrepeso. En el Reino Unido, el NICE aplica ${K.dec(K.overFrom('niceLower'), 0)} y ${K.dec(K.obeseFrom('niceLower'), 1)} a las personas de origen del sur de Asia, chino y de otros países asiáticos, y también a las de origen de Oriente Medio, africano negro y afrocaribeño. Con ${K.cm(H)}, el rango saludable asiático termina en ${K.kg(K.healthy('whoAsia', H).max)}, frente a ${K.kg(K.healthy('who', H).max)} con la escala internacional. Estas líneas interesan también a las comunidades de origen chino, filipino, coreano o japonés que viven en España o en América Latina.`,
  faqs: [
    { q: '¿Cuál es el IMC normal para personas asiáticas?', a: `Con los puntos de acción de la OMS para Asia, ${K.band('whoAsia', 'normal')}. Corea e India usan la misma franja, e India la empieza en ${K.dec(K.P.norms.india.bands[0].upTo as number, 0)}. China llega hasta ${K.dec(K.overFrom('china') - 0.1, 1)} y Japón hasta ${K.dec(K.overFrom('japan') - 0.1, 1)}. En el Reino Unido, el NICE usa ${K.band('niceLower', 'normal')} para las personas de origen familiar asiático.` },
    { q: '¿El IMC asiático se aplica a quien vive en Europa o en América?', a: 'La biología no cambia con el pasaporte: los estudios sobre personas del sur de Asia en el Reino Unido y sobre estadounidenses de origen asiático muestran el mismo riesgo mayor con un IMC dado. El Reino Unido lo recoge en su guía. En otros países los médicos usan la escala de la OMS, aunque la Asociación Americana de Diabetes, por ejemplo, aconseja valorar un análisis de diabetes desde un IMC de 23 en adultos de origen asiático con otro factor de riesgo.' },
    { q: '¿Por qué Japón sigue usando 25?', a: 'Los expertos japoneses consideraron que 25 era el punto en que el número de enfermedades ligadas al peso subía con claridad en los datos de su país, y reservaron la expresión enfermedad por obesidad para quien está en 25 o más y además tiene una de esas enfermedades. Japón no bajó la línea, la hizo más exigente en su significado: no hay escalón de sobrepeso y 25 ya es obesidad de grado 1.' },
    { q: '¿El umbral asiático es solo para Asia oriental?', a: 'No. La consulta de la OMS abarcó a poblaciones de Asia oriental, del Sudeste Asiático y del sur de Asia, y el riesgo con un IMC dado suele ser mayor en el sur de Asia. El NICE extiende las líneas bajas a las personas de origen de Oriente Medio, africano negro y afrocaribeño, para quienes los datos sobre la diabetes son parecidos.' },
  ],
  body: (h) => {
    const asia = ['whoAsia', 'japan', 'china', 'korea', 'india', 'niceLower'] as const;
    const hs = [150, 155, 160, 165, 170, 175, 180];
    const rows = hs.map((c) => [h.cm(c), h.kg(h.healthy('whoAsia', c).max), h.kg(h.healthy('china', c).max), h.kg(h.healthy('who', c).max), h.kg(h.weightFrom(h.obeseFrom('whoAsia'), c))]);
    return `
<h2>Las escalas asiáticas, una al lado de otra</h2>
${h.cutTable([...asia], 'Franjas de IMC de las escalas pensadas para poblaciones asiáticas.')}
<p>Destacan dos familias. Corea e India siguen la propuesta Asia-Pacífico más antigua, del año 2000, con exceso de peso desde ${h.dec(h.overFrom('korea'), 0)} y obesidad desde ${h.dec(h.obeseFrom('korea'), 0)}. La consulta de la OMS de 2004 y el NICE usan ${h.dec(h.overFrom('whoAsia'), 0)} y ${h.dec(h.obeseFrom('whoAsia'), 1)}. China se sitúa entre ambas con sus propios datos, y Japón conserva las líneas internacionales con una etiqueta más estricta.</p>
<h2>Lo que mostraron los datos</h2>
<p>La ${h.src('who-asia-2004', 'consulta de 2004')} reunió estudios de China, Hong Kong, India, Japón, Singapur y otros países. En la mayoría, la proporción de personas con diabetes, hipertensión o lípidos alterados con un IMC de 23 a 25 ya era tan alta como en las poblaciones europeas con 25 a 30. Los expertos no encontraron una línea única válida para todas las poblaciones asiáticas; por eso propusieron puntos de acción de salud pública en vez de una nueva clasificación, y dejaron a cada país libre de elegir.</p>
<p>La ${h.src('china-wst428', 'norma china WS/T 428-2013')} se basó en cohortes chinas; la ${h.src('korea-ksso-2022', 'guía coreana de la KSSO')}, en datos del seguro nacional de salud que cubren a millones de adultos; el ${h.src('india-2009', 'consenso indio')}, en estudios indios sobre diabetes y distribución de la grasa. Los ${h.src('japan-mhlw-bmi', 'grados japoneses')} proceden de la JASSO.</p>
<h2>Peso saludable: líneas asiáticas e internacionales</h2>
<p>El peso saludable más alto con cada línea y el peso donde empieza la franja asiática de riesgo alto, por estatura:</p>
${h.table(['Estatura', 'Máximo saludable, puntos asiáticos', 'Máximo saludable, China', 'Máximo saludable, OMS', 'Riesgo alto desde (27,5)'], rows, undefined, ['l', 'r', 'r', 'r', 'r'])}
<h2>La regla británica</h2>
<p>La ${h.src('nice-ng246', 'guía NG246 del NICE')} aplica los umbrales bajos a los adultos de origen familiar del sur de Asia, chino, de otros países asiáticos, de Oriente Medio, africano negro y afrocaribeño, incluidas las personas de origen mixto con una de esas herencias. En la práctica, un médico de familia en Inglaterra usa ${h.dec(h.overFrom('niceLower'), 0)} y ${h.dec(h.obeseFrom('niceLower'), 1)} con estos pacientes para decidir un control de diabetes o una derivación a un servicio de control de peso.</p>
<h2>Si vive en España o en América Latina</h2>
<p>Ni España ni los países latinoamericanos tienen una escala propia para la población de origen asiático: su médico usará la OMS. Si su familia procede de China, de Filipinas, de Corea, de Japón o del sur de Asia, la lectura asiática es una información útil para llevar a la consulta, sobre todo si hay diabetes en la familia. No sustituye al criterio de su médico.</p>
<h2>La cintura en adultos de origen asiático</h2>
<p>Como el riesgo añadido procede de la grasa que rodea los órganos, la cintura dice mucho. El índice cintura/estatura del NICE sirve para cualquier origen: mantenga la cintura por debajo de la mitad de su estatura. Las líneas nacionales de cintura que se usan en Asia son más bajas para las mujeres que para los hombres y se comentan con el médico en la revisión anual.</p>
<p>Una línea más baja no es un diagnóstico. Es una razón para revisar antes la glucosa y la tensión. La comparación de las ocho escalas está en ${h.a('bmi-cutoffs-by-country', 'clasificación del IMC por país')}.</p>`;
  },
};
export default x;
