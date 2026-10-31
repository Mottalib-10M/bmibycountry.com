import type { HomeText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';

const K = makeKit('es');
const EX = { cm: 165, kg: 66 };
const exB = K.bmi(EX.kg, EX.cm);
const exAll = K.compareAll(exB);
const exNormal = exAll.filter((x) => x.cls === 'normal').length;
const W = K.P.waistToHeight;

const x: HomeText = {
  title: 'IMC por país 2026: calculadora con escalas OMS, Asia y NICE',
  description: 'Calculadora de IMC por país con las escalas oficiales de 2026: OMS, NICE británico, Japón, China, Corea, India y OMS Asia, y el peso saludable para su estatura.',
  h1: 'Calculadora de IMC por país',
  intro: 'Su índice de masa corporal leído con ocho escalas oficiales a la vez, con el peso que cada una considera saludable para su estatura.',
  resume: `El índice de masa corporal (IMC) es el peso en kilogramos dividido por la estatura en metros al cuadrado, y se calcula igual en todos los países. Lo que cambia es dónde traza cada organismo de salud las líneas. La Organización Mundial de la Salud (OMS) llama peso normal a un IMC de ${K.band('who', 'normal')}, preobesidad o sobrepeso a ${K.band('who', 'over')} y obesidad a partir de ${K.dec(K.obeseFrom('who'), 0)}. Es la escala que usan los médicos en España, México, Colombia, Argentina y el resto de América Latina. Japón conserva la misma franja normal pero no tiene escalón de sobrepeso: ${K.dec(K.obeseFrom('japan'), 0)} ya es obesidad de grado 1. China sitúa el sobrepeso en ${K.dec(K.overFrom('china'), 0)} y la obesidad en ${K.dec(K.obeseFrom('china'), 0)}. Corea e India hablan de exceso de peso desde ${K.dec(K.overFrom('korea'), 0)} y de obesidad desde ${K.dec(K.obeseFrom('korea'), 0)}. En el Reino Unido, el instituto británico NICE aplica ${K.dec(K.overFrom('niceLower'), 0)} y ${K.dec(K.obeseFrom('niceLower'), 1)} a las personas de origen asiático, de Oriente Medio o negro, los mismos puntos que la OMS propuso para Asia en 2004. Así, una persona de ${K.cm(EX.cm)} y ${K.kg(EX.kg)}, con un IMC de ${K.b1(exB)}, está en la franja saludable en ${exNormal} de las ocho escalas y por encima en las otras ${exAll.length - exNormal}. La calculadora las muestra todas, destaca la que corresponde a su país o a su origen y da el rango de peso que cada una significa a su estatura.`,
  trust: 'Umbrales de 2026 de la OMS, del NICE británico y de los organismos nacionales de salud',
  faqs: [
    { q: '¿La fórmula del IMC cambia de un país a otro?', a: 'No. El peso en kilogramos dividido por la estatura en metros al cuadrado es el mismo cálculo en todas partes, y las libras y pulgadas dan la misma cifra una vez convertidas. Lo que cambia es la lectura: los umbrales que convierten un número en peso normal, sobrepeso u obesidad. Japón, China, Corea, India y el Reino Unido fijan algunas de esas líneas más abajo que la OMS, porque en sus poblaciones el riesgo aparece antes.' },
    { q: '¿Qué escala de IMC debo usar si vivo fuera de mi país de origen?', a: 'La que usa su médico, es decir, la del país donde recibe atención, y al lado la de su origen familiar. El Reino Unido ya combina ambas: el NICE aplica umbrales más bajos a las personas de origen asiático, de Oriente Medio o negro, tengan el pasaporte que tengan. En otros países, un umbral más bajo es una razón para revisar antes la cintura y los análisis de sangre, no un segundo diagnóstico.' },
    { q: '¿Por qué los países asiáticos usan umbrales de IMC más bajos?', a: 'Grandes estudios mostraron que, con el mismo IMC, las personas de origen asiático oriental y del sur de Asia tienen más grasa corporal, más de ella alrededor de los órganos, y desarrollan diabetes tipo 2 e hipertensión con menos peso que las de origen europeo. La consulta de expertos de la OMS de 2004 no sustituyó la escala internacional: añadió puntos de acción en 23 y 27,5, que varios países y el NICE adoptaron a su manera.' },
    { q: '¿Un IMC de 25 significa lo mismo en Japón que en México?', a: 'La cifra es la misma, la etiqueta no. Con la escala de la OMS que se usa en México, en España y en casi toda América, 25 abre la franja de sobrepeso. Con la escala japonesa, 25 ya es obesidad de grado 1, porque Japón no tiene escalón de sobrepeso. Un médico japonés buscará entonces enfermedades ligadas al peso, como la diabetes o el hígado graso, antes de hablar de enfermedad por obesidad.' },
    { q: '¿Es fiable el IMC en deportistas y personas mayores?', a: 'Menos. El IMC no distingue el músculo de la grasa, de modo que un jugador de rugby puede salir con obesidad teniendo poca grasa. Después de los 65 años se pierde músculo y algo de estatura, y el NICE pide a los médicos que lean el IMC con prudencia; Japón incluso sube el rango objetivo para las personas mayores. En ambos casos, la cintura y una exploración clínica dicen más que la cifra sola.' },
    { q: '¿Puedo usar esta calculadora para mi hijo o mi hija?', a: `Sí. Entre ${K.P.child.ageMinYears} y ${K.P.child.adultFromYears - 1} años, la calculadora pasa a la referencia de crecimiento de la OMS: compara el IMC con el de niños del mismo sexo y edad en meses y da una puntuación z. Los umbrales de adulto serían erróneos para un niño, cuyo IMC normal cambia cada año. Por debajo de cinco años, la OMS usa otro patrón que este sitio no cubre.` },
    { q: '¿Se guarda o se envía mi resultado a algún sitio?', a: 'No. El cálculo se hace en su navegador y nada de lo que escribe sale de la página. El enlace para compartir solo pone los valores en la dirección para que usted pueda enviarla si quiere. El sitio no usa cookies publicitarias, no pide cuenta y no vende nada, así que no tiene ningún uso para su estatura ni para su peso.' },
  ],
  body: (h) => {
    const rows = exAll.map((r) => [h.norm(r.norm), h.cls(r.norm, r.cls), h.wRange(h.healthy(r.norm, EX.cm).min, h.healthy(r.norm, EX.cm).max)]);
    const jt = h.P.japanTargetByAge.rows.map((r) => [r.to === null ? `${r.from} y más` : `de ${r.from} a ${r.to}`, `${h.dec(r.min, 1)} a ${h.dec(r.max, 1)}`]);
    const heights = [150, 155, 160, 165, 170, 175, 180, 185, 190];
    return `
<h2>Un mismo peso, ocho veredictos</h2>
<p>La forma más rápida de ver por qué una sola tabla no basta es tomar a una persona concreta. Con ${h.cm(EX.cm)} y ${h.kg(EX.kg)}, el IMC es ${h.b1(exB)}. Esto es lo que dice cada escala oficial y el rango de peso que considera saludable a esa estatura.</p>
${h.table(['Escala', 'Categoría con IMC ' + h.b1(exB), `Peso saludable con ${h.cm(EX.cm)}`], rows, undefined, ['l', 'l', 'r'])}
<p>De una fila a otra, el cuerpo no ha cambiado en nada. La diferencia está solo en los datos que pesó cada organismo y en la población que quería proteger. Por eso la pregunta útil no es «qué escala es la correcta», sino «qué escala usa mi médico y si mi origen me da una razón para mirar una segunda».</p>

<h2>Las escalas, una por una</h2>
<h3>Organización Mundial de la Salud</h3>
<p>La clasificación internacional se fijó en el ${h.src('who-trs894', 'informe técnico de la OMS sobre la obesidad')} publicado en el año 2000 y sigue siendo la referencia en la ${h.src('who-factsheet', 'nota descriptiva actual de la OMS')}. El bajo peso es ${h.band('who', 'under')}, el peso normal va de ${h.band('who', 'normal')}, la preobesidad (sobrepeso) de ${h.band('who', 'over')}, y la obesidad se divide en grado I (${h.band('who', 'ob1')}), grado II (${h.band('who', 'ob2')}) y grado III (${h.band('who', 'ob3')}). Europa, América, África, Oceanía y la mayor parte de Oriente Medio la aplican tal cual. Es, por tanto, la escala que encontrará en un centro de salud de Madrid, en una consulta de Ciudad de México o en un hospital de Bogotá o de Buenos Aires.</p>
<h3>Puntos de acción de la OMS para Asia</h3>
<p>En 2004, una ${h.src('who-asia-2004', 'consulta de expertos de la OMS publicada en The Lancet')} estudió a las poblaciones asiáticas y vio que la proporción de personas con diabetes o hipertensión subía mucho antes de 25. Mantuvo las franjas internacionales para comparar países, pero añadió puntos de acción de salud pública en ${h.P.norms.whoAsia.bands.slice(1, -1).map((b) => h.dec(b.upTo as number, 1)).join(', ')}. En este sitio, «OMS Asia» aplica esos puntos: ${h.band('whoAsia', 'normal')} riesgo aceptable, ${h.band('whoAsia', 'over')} riesgo aumentado y ${h.dec(h.obeseFrom('whoAsia'), 1)} o más riesgo alto. Es la escala que conviene leer si vive en un país asiático sin escala nacional propia, de Vietnam a Indonesia o Filipinas.</p>
<h3>Reino Unido: el NICE</h3>
<p>La ${h.src('nice-ng246', 'guía NG246 del NICE')}, el instituto británico que redacta las guías clínicas de la sanidad pública inglesa, mantiene las franjas de la OMS para las personas de origen europeo blanco y las baja para las de origen del sur de Asia, chino, de otros países asiáticos, de Oriente Medio, africano negro o afrocaribeño: sobrepeso desde ${h.dec(h.overFrom('niceLower'), 0)}, obesidad desde ${h.dec(h.obeseFrom('niceLower'), 1)}. El NICE añade dos indicaciones que esta calculadora sigue: leer el IMC con prudencia en las personas mayores y medir la cintura. Un índice cintura/estatura de ${h.dec(W.increasedFrom, 1)} o más indica grasa central aumentada, y de ${h.dec(W.highFrom, 1)} o más, grasa central alta, en adultos con un IMC inferior a ${W.bmiMax}.</p>
<h3>Japón</h3>
<p>El ${h.src('japan-mhlw-bmi', 'Ministerio de Sanidad de Japón')} publica los grados de la Sociedad Japonesa para el Estudio de la Obesidad (JASSO): bajo peso ${h.band('japan', 'under')}, peso normal ${h.band('japan', 'normal')}, y después obesidad de grado 1 (${h.band('japan', 'ob1')}), grado 2 (${h.band('japan', 'ob2')}), grado 3 (${h.band('japan', 'ob3')}) y grado 4 (${h.band('japan', 'ob4')}). No existe franja de sobrepeso. Japón usa además un peso estándar, el que da un IMC de ${h.P.japanStandardBmi.value} a su estatura, y un rango objetivo distinto según la edad, que se muestra más abajo.</p>
<h3>China</h3>
<p>La ${h.src('china-wst428', 'norma sanitaria china WS/T 428-2013')} sitúa el peso normal en ${h.band('china', 'normal')}, el sobrepeso en ${h.band('china', 'over')} y la obesidad en ${h.dec(h.obeseFrom('china'), 0)} o más. Estas cifras salen de un análisis conjunto de cohortes chinas en el que el riesgo de hipertensión y de diabetes subía con claridad a partir de ${h.dec(h.overFrom('china'), 0)}.</p>
<h3>Corea del Sur</h3>
<p>La ${h.src('korea-ksso-2022', 'guía de 2022 de la Sociedad Coreana para el Estudio de la Obesidad')} usa ${h.band('korea', 'normal')} para el peso normal, ${h.band('korea', 'over')} para la preobesidad, y después obesidad de grado I (${h.band('korea', 'ob1')}), grado II (${h.band('korea', 'ob2')}) y grado III (${h.band('korea', 'ob3')}). Con obesidad desde ${h.dec(h.obeseFrom('korea'), 0)}, Corea e India dan la lectura más estricta del sitio.</p>
<h3>India</h3>
<p>El ${h.src('india-2009', 'consenso para la población india')} publicado en 2009 por expertos de ese país fija el peso normal en ${h.band('india', 'normal')}, el sobrepeso en ${h.band('india', 'over')} y la obesidad en ${h.dec(h.obeseFrom('india'), 0)} o más. Es también la única escala del sitio cuya línea de bajo peso está en ${h.dec(h.P.norms.india.bands[0].upTo as number, 0)} y no en 18,5.</p>

<h2>Cuál es su escala</h2>
<p>La calculadora elige la primera escala según el país o el origen que usted indique. La regla es la que siguen los propios servicios de salud:</p>
<ul>
<li>Vive en España o en América Latina: la OMS, que es la que usan su médico de familia, su pediatra y los informes de salud pública.</li>
<li>Vive en el Reino Unido: el NICE, con los umbrales más bajos si su familia es de origen asiático, de Oriente Medio o negro.</li>
<li>Vive en Japón, China, Corea del Sur o India: la escala de ese país, que es la que aplicará cualquier revisión médica.</li>
<li>Vive en otro país de Asia: los puntos de acción de la OMS para Asia, salvo que su ministerio de sanidad publique los suyos.</li>
<li>Cualquier otro lugar: la OMS. Si su familia procede de Asia, de Oriente Medio o de África, los umbrales bajos del NICE son una segunda lectura razonable, porque los datos que los justifican no se detienen en la frontera británica.</li>
</ul>
<p>Un umbral más bajo no es un veredicto más duro. Es una invitación a revisar antes lo que el IMC no ve: la cintura, la tensión arterial, la glucosa y los lípidos en sangre.</p>

<h2>Peso saludable para cada estatura</h2>
<p>La tabla da, para cada estatura, el peso más bajo que alcanza cada una de las líneas principales. Busque su estatura y compare su peso con las columnas: por debajo de la primera columna hay bajo peso en casi todas las escalas, entre la primera y la segunda el peso es saludable en todas, y cada columna siguiente cruza la línea de algún país más.</p>
${h.heightChart(heights, [{ bmi: 18.5, label: 'IMC 18,5' }, { bmi: 23, label: 'IMC 23' }, { bmi: 24, label: 'IMC 24' }, { bmi: 25, label: 'IMC 25' }, { bmi: 27.5, label: 'IMC 27,5' }, { bmi: 30, label: 'IMC 30' }], false, 'Peso más bajo que alcanza cada IMC a una estatura (kg).')}
<p>Para todas las estaturas de 140 a 200 centímetros, consulte la ${h.a('bmi-chart', 'tabla de IMC por altura')}. La página de ${h.a('bmi-cutoffs-by-country', 'clasificación del IMC por país')} explica las razones de cada línea y los países que la usan.</p>

<h2>El peso ideal es otra pregunta</h2>
<p>El peso ideal, en el sentido clásico, es una sola cifra. Las cuatro ecuaciones que aún se usan, ${h.formula('devine')}, ${h.formula('robinson')}, ${h.formula('miller')} y ${h.formula('hamwi')}, se escribieron para calcular dosis de medicamentos y proceden de ${h.src('pai-2000', 'una revisión de Pai y Paloucek')}, de ${h.src('robinson-1983', 'Robinson')} y de ${h.src('miller-1983', 'Miller')}. Suman una cantidad fija por cada pulgada (${h.dec(h.P.ideal.inchCm, 2)} cm) por encima de cinco pies, es decir, de ${h.cm(h.P.ideal.baseInches * h.P.ideal.inchCm)}. Con ${h.cm(175)}, dan a un hombre ${h.wRange(h.ideal('m', 175).min, h.ideal('m', 175).max)} y a una mujer ${h.wRange(h.ideal('f', 175).min, h.ideal('f', 175).max)}, mientras que el rango saludable de la OMS a esa estatura va de ${h.wRange(h.healthy('who', 175).min, h.healthy('who', 175).max)}. Cualquier peso dentro del rango es tan saludable como la cifra de la fórmula. La ${h.a('ideal-weight', 'calculadora de peso ideal')} muestra los cuatro resultados con el rango que los rodea.</p>

<h2>La edad cambia la lectura, no la fórmula</h2>
<p>En los adultos, ningún país mueve sus umbrales de IMC con la edad. Japón hace otra cosa: sus ${h.src('japan-dri-2025', 'Ingestas Dietéticas de Referencia 2025')} fijan un IMC objetivo que sube a partir de los cincuenta años, porque un poco de peso de más protege a las personas mayores frente a la fragilidad.</p>
${h.table(['Edad', 'IMC objetivo en Japón'], jt, 'IMC objetivo por edad, Ministerio de Sanidad, Trabajo y Bienestar de Japón (2025).', ['l', 'r'])}
<p>Antes de los ${h.P.child.adultFromYears} años, las tablas de adultos no sirven. Los niños se comparan con otros del mismo sexo y edad mediante la ${h.src('who-5-19', 'referencia de crecimiento de la OMS')}: hay sobrepeso cuando el IMC supera en más de una desviación estándar la mediana, y obesidad cuando la supera en más de dos. La página de ${h.a('bmi-children', 'IMC infantil')} explica los percentiles, y la de ${h.a('bmi-by-age', 'IMC por edad')} cubre a los adultos de veinte a noventa años.</p>

<h2>Lo que el IMC no ve</h2>
<p>El IMC se creó para comparar poblaciones y para eso funciona bien. Para una persona concreta no ve dónde está la grasa, cuánto es músculo, ni el embarazo. La medida de la cintura cubre parte de ese hueco: la mitad de la estatura es la línea que el NICE usa para todo el mundo, sea cual sea su origen. Mida a medio camino entre la última costilla y la parte alta del hueso de la cadera, después de soltar el aire. Un índice inferior a ${h.dec(W.increasedFrom, 1)} con un IMC en la franja saludable es tranquilizador; uno superior merece comentarse con el médico aunque el IMC parezca correcto.</p>
${h.box('Cómo medirse para obtener un resultado fiable', '<p>Estatura sin zapatos, de espaldas a la pared, con los talones juntos. Peso por la mañana, después de ir al baño y antes de comer, con ropa ligera. Una báscula doméstica puede equivocarse en un kilo: use siempre la misma y compare tendencias, no días sueltos.</p>')}
<p>Este sitio no fija un peso objetivo para nadie. Si una cifra le preocupa, el paso útil es una consulta con su médico o con un dietista-nutricionista, que mirará a la persona y no solo el número.</p>`;
  },
};
export default x;
