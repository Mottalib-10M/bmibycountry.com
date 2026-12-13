import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 175;
const hw = K.healthy('who', H), hk = K.healthy('korea', H);
const x: PageText = {
  slug: 'imc-para-hombres', nav: 'IMC hombre', card: 'Umbrales, músculo y perímetro de cintura',
  title: 'IMC hombre 2026: calculadora, umbrales oficiales y cintura',
  description: 'IMC para hombres en 2026: rango saludable y línea de obesidad de cada escala nacional, lo que el músculo hace a la cifra y por qué la cintura cuenta tanto.',
  h1: 'Calculadora de IMC para hombres',
  intro: 'Su IMC con ocho escalas oficiales y el peso con el que cada una sitúa el sobrepeso y la obesidad a su estatura.',
  resume: `Hombres y mujeres comparten los mismos umbrales de IMC en la edad adulta. Para un hombre de ${K.cm(H)}, el rango saludable va de ${K.wRange(hw.min, hw.max)} según la OMS, la escala que usan los médicos en España y en América Latina; el sobrepeso empieza en ${K.kg(K.weightFrom(K.overFrom('who'), H))} y la obesidad en ${K.kg(K.weightFrom(K.obeseFrom('who'), H))}. Con la escala coreana, que aplica también las líneas asiáticas más bajas, el rango saludable termina en ${K.kg(hk.max)} y la obesidad empieza en ${K.kg(K.weightFrom(K.obeseFrom('korea'), H))}, ${K.num(K.weightFrom(K.obeseFrom('who'), H) - K.weightFrom(K.obeseFrom('korea'), H))} kilos antes que con la OMS para el mismo hombre. Dos cosas hacen que el IMC sea menos fiable en los hombres de lo que su sencillez sugiere. El músculo pesa: un hombre que levanta pesas o tiene un trabajo físico puede salir con sobrepeso teniendo poca grasa. Y los hombres acumulan el exceso de grasa primero en el abdomen, el tipo más ligado a la diabetes y a las enfermedades del corazón, de modo que un hombre con IMC normal y mucha barriga corre más riesgo del que indica la cifra. Por eso la cintura, por debajo de la mitad de la estatura, es el segundo número que conviene mirar.`,
  faqs: [
    { q: '¿Cuál es el IMC saludable de un hombre?', a: `El mismo que el de una mujer: ${K.band('who', 'normal')} en la escala de la OMS que se usa en la mayor parte del mundo. Los hombres en Japón usan la misma franja. En China termina en ${K.dec(K.overFrom('china') - 0.1, 1)}, y en Corea, en India y con los puntos asiáticos en ${K.dec(K.overFrom('korea') - 0.1, 1)}. En el Reino Unido, a los hombres de origen asiático, de Oriente Medio o negro se les aplican los umbrales bajos del NICE.` },
    { q: 'Soy musculoso: ¿mi IMC está mal?', a: 'No está mal, está ciego. El IMC no distingue el músculo de la grasa, así que muchos hombres entrenados salen con sobrepeso, y a veces con obesidad, con poca grasa. En ese caso, el índice cintura/estatura, una medición de la grasa corporal o una simple exploración médica dan una imagen más justa. Si su cintura es inferior a la mitad de su estatura, es poco probable que un IMC alto debido al músculo sea un problema de salud.' },
    { q: '¿Qué perímetro de cintura es demasiado para un hombre?', a: `El NICE usa para todo el mundo el cociente entre cintura y estatura: desde ${K.dec(K.P.waistToHeight.increasedFrom, 1)} la grasa central está aumentada, desde ${K.dec(K.P.waistToHeight.highFrom, 1)} es alta. Para un hombre de ${K.cm(H)}, eso supone que una cintura de ${K.cm(H * K.P.waistToHeight.increasedFrom)} o más es aumentada, y de ${K.cm(H * K.P.waistToHeight.highFrom)} o más, alta. Mida a medio camino entre la última costilla y el hueso de la cadera.` },
  ],
  body: (h) => {
    const hs = [160, 165, 170, 175, 180, 185, 190, 195];
    const rows = hs.map((c) => [h.cm(c), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max), h.kg(h.weightFrom(h.obeseFrom('who'), c)), h.kg(h.weightFrom(h.obeseFrom('korea'), c)), h.cm(c * h.P.waistToHeight.increasedFrom)]);
    return `
<h2>Peso y cintura del hombre según su estatura</h2>
<p>Para cada estatura: el rango saludable de la OMS, el peso donde empieza la obesidad según la OMS, el peso donde empieza la obesidad según las escalas coreana, japonesa e india, y la cintura por encima de la cual el NICE habla de grasa central aumentada.</p>
${h.table(['Estatura', 'Saludable, OMS', 'Obesidad, OMS', 'Obesidad, Corea, Japón, India', 'Cintura límite'], rows, undefined, ['l', 'r', 'r', 'r', 'r'])}
<h2>Por qué en el hombre la cintura va primero</h2>
<p>Antes de la mediana edad, los hombres tienden a guardar la grasa sobrante dentro del abdomen más que bajo la piel de las caderas. Esa grasa visceral envía ácidos grasos al hígado y favorece la resistencia a la insulina, y por eso la cintura de un hombre predice la diabetes y las enfermedades cardiacas mejor que su IMC. La ${h.src('nice-ng246', 'guía NG246 del NICE')} pide por ello medir la cintura en todo adulto con un IMC inferior a ${h.P.waistToHeight.bmiMax}, sea cual sea su sexo: la mitad de la estatura es la línea.</p>
<h2>Hombres de origen asiático y las líneas bajas</h2>
<p>Las escalas asiáticas se construyeron a partir de una observación: los hombres de Asia oriental y del sur de Asia desarrollan diabetes con menos peso. La ${h.src('korea-ksso-2022', 'guía coreana')} llama preobesidad a ${h.band('korea', 'over')} y sitúa la obesidad en ${h.dec(h.obeseFrom('korea'), 0)}; el ${h.src('india-2009', 'consenso indio')} usa las mismas dos líneas. En Japón, un hombre con IMC ${h.dec(h.obeseFrom('japan'), 0)} está en obesidad de grado 1, y la revisión anual mide la cintura además del peso. La página de ${h.a('asian-bmi', 'IMC en asiáticos')} expone los datos.</p>
<h2>Músculo, deporte e IMC</h2>
<p>Para un hombre de ${h.cm(180)} con mucho músculo, ${h.kg(h.weightFrom(27, 180))} dan un IMC de 27, que es sobrepeso para la OMS y obesidad en Japón, Corea y la India. Si su cintura es inferior a ${h.cm(180 * h.P.waistToHeight.increasedFrom)}, ese IMC probablemente es músculo. Si es superior, el IMC y la cintura apuntan en la misma dirección. Los deportistas de fuerza, los jugadores de rugby y los trabajadores manuales son los casos clásicos en que la cifra exagera el riesgo.</p>
<h2>Hombres mayores</h2>
<p>A partir de los sesenta años, más o menos, los hombres pierden músculo cada año aunque el peso no cambie, de modo que un IMC estable puede ocultar más grasa y menos fuerza. El NICE pide prudencia desde los ${h.P.niceOlderAge.from} años; Japón sube su rango objetivo para las personas mayores, como se ve en ${h.a('bmi-by-age', 'IMC por edad')}. Para su peso saludable expresado en una sola cifra, consulte el ${h.a('ideal-weight-men', 'peso ideal del hombre')}.</p>
<p>Su médico pondrá el IMC junto a la tensión arterial, la glucosa y el colesterol. Esta calculadora da el primero de esos números, no un diagnóstico.</p>`;
  },
};
export default x;
