import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 165;
const hw = K.healthy('who', H), ha = K.healthy('whoAsia', H);
const CUTS = [18.5, 23, 25, 27.5, 30, 35, 40];
const x: PageText = {
  slug: 'tabla-de-imc-por-altura', nav: 'Tabla de IMC', card: 'El peso de cada línea oficial para cada estatura',
  title: 'Tabla de IMC 2026: peso por altura en kg, todos los umbrales',
  description: 'Tabla de IMC 2026 por estatura en centímetros: el peso que alcanza 18,5, 23, 25, 27,5, 30, 35 y 40 para cada altura, y la tabla de doble entrada peso y altura.',
  h1: 'Tabla de IMC por altura y peso',
  intro: 'Busque su estatura y después la primera columna que supera su peso: esa es su franja de IMC en cada escala nacional.',
  resume: `Una tabla de IMC da la vuelta a la fórmula: en lugar de dar el IMC para un peso, da el peso que alcanza cada IMC a una estatura concreta. Esta tiene siete columnas, porque siete números reúnen todas las líneas oficiales en uso: ${CUTS.slice(0, -1).map((c) => K.dec(c, 1)).join(', ')} y ${K.dec(CUTS[CUTS.length - 1], 0)}. El ${K.dec(18.5, 1)} cierra el bajo peso casi en todas partes. El ${K.dec(23, 0)} abre la zona de riesgo para las poblaciones asiáticas, para Corea e India y, en el Reino Unido, para las personas de origen asiático, de Oriente Medio o negro. El ${K.dec(25, 0)} es sobrepeso para la OMS, la escala de España y de América Latina, y obesidad de grado 1 en Japón, Corea e India. El ${K.dec(27.5, 1)} es la línea asiática de obesidad, el ${K.dec(30, 0)} la de la OMS, y ${K.dec(35, 0)} y ${K.dec(40, 0)} marcan los grados superiores. Con ${K.cm(H)}, por ejemplo, el rango saludable va de ${K.wRange(hw.min, hw.max)} según la OMS y de ${K.wRange(ha.min, ha.max)} según los puntos asiáticos. Los pesos son los más bajos que dan cada IMC una vez redondeado a un decimal, de modo que una décima de kilo menos queda en la franja anterior.`,
  faqs: [
    { q: '¿Cómo se lee una tabla de IMC?', a: 'Busque su estatura en la primera columna y recorra la fila hasta que los pesos superen el suyo. La última columna cuyo peso es igual o inferior al suyo es el IMC que ha alcanzado. Si su peso queda entre las columnas de IMC 23 y de IMC 25, por ejemplo, su peso es saludable para la OMS pero está en la franja de riesgo aumentado de las escalas asiáticas.' },
    { q: '¿Por qué esta tabla de IMC tiene columnas en 23 y 27,5?', a: 'Porque son las líneas que la consulta de la OMS de 2004 propuso para las personas de origen asiático y que el NICE británico aplica a varios orígenes familiares. Una tabla que se detuviera en 25 y 30 ocultaría el umbral que cuenta para una gran parte de la población mundial. Si usted vive en España o en América Latina, sus columnas de referencia siguen siendo 18,5, 25 y 30.' },
    { q: '¿La tabla es la misma para mujeres y hombres?', a: 'Sí. En los adultos, todas las escalas oficiales usan los mismos umbrales de IMC para ambos sexos, así que una sola tabla sirve para cualquier persona mayor de dieciocho años. Con el mismo IMC, las mujeres suelen tener más grasa corporal que los hombres, algo que los umbrales no recogen. Los niños y adolescentes necesitan una tabla por sexo y edad, que está en la página de IMC infantil.' },
    { q: '¿Qué IMC sale con 70 kilos y 1,70 metros?', a: `Un IMC de ${K.b1(K.bmi(70, 170))}, que es ${K.clsOf(K.bmi(70, 170), 'who').toLowerCase()} para la OMS, ${K.clsOf(K.bmi(70, 170), 'china').toLowerCase()} en China y queda por encima del punto de 23 que usan las escalas asiáticas, Corea, India y el NICE para ciertos orígenes. Busque esa casilla en la tabla de doble entrada de esta página: cada fila es una estatura, cada columna un peso, y la cifra del cruce es el IMC ya redondeado a un decimal.` },
  ],
  body: (h) => {
    const metric = [140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200];
    const cuts = CUTS.map((c) => ({ bmi: c, label: 'IMC ' + h.dec(c, 1) }));
    const ws = [50, 60, 70, 80, 90, 100, 110];
    const grid = [150, 155, 160, 165, 170, 175, 180, 185, 190].map((c) => [h.cm(c), ...ws.map((w) => h.b1(h.bmi(w, c)))]);
    return `
<h2>Tabla de IMC en centímetros y kilogramos</h2>
<p>Cada casilla es el peso más bajo, en kilogramos, con el que una persona de esa estatura alcanza el IMC indicado arriba de la columna.</p>
${h.heightChart(metric, cuts, false, 'Peso (kg) que alcanza cada IMC, por estatura.')}
<h2>Tabla de doble entrada: IMC según peso y altura</h2>
<p>Muchas consultas y farmacias usan la presentación inversa: una fila por estatura, una columna por peso y el IMC en el cruce. Aquí va cada diez kilos, de ${h.kg(50)} a ${h.kg(110)}.</p>
${h.table(['Estatura', ...ws.map((w) => h.kg(w))], grid, 'IMC según estatura (filas) y peso (columnas).', ['l', 'r', 'r', 'r', 'r', 'r', 'r', 'r'])}
<p>Para un peso intermedio, la calculadora de arriba da la cifra exacta. Las dos tablas dicen lo mismo con distinta entrada: la primera responde a «cuánto puedo pesar antes de cruzar una línea», la segunda a «qué IMC tengo con este peso».</p>
<h2>Qué columna le importa</h2>
<p>Las columnas no significan lo mismo en todas partes. Léalas con la escala del país donde le atienden:</p>
${h.table(['Columna', 'Qué marca', 'Escalas'], [
  [h.dec(18.5, 1), 'Fin del bajo peso', `${h.normShort('who')}, ${h.normShort('nice')}, ${h.normShort('japan')}, ${h.normShort('china')}, ${h.normShort('korea')}, ${h.normShort('whoAsia')}`],
  [h.dec(23, 0), 'Inicio del sobrepeso o del riesgo aumentado', `${h.normShort('niceLower')}, ${h.normShort('whoAsia')}, ${h.normShort('korea')}, ${h.normShort('india')}`],
  [h.dec(24, 0), 'Inicio del sobrepeso', h.normShort('china')],
  [h.dec(25, 0), 'Sobrepeso, u obesidad de grado 1', `${h.normShort('who')}, ${h.normShort('nice')}; obesidad en ${h.normShort('japan')}, ${h.normShort('korea')}, ${h.normShort('india')}`],
  [h.dec(27.5, 1), 'Obesidad o riesgo alto', `${h.normShort('niceLower')}, ${h.normShort('whoAsia')}`],
  [h.dec(28, 0), 'Obesidad', h.normShort('china')],
  [h.dec(30, 0), 'Obesidad de grado I', `${h.normShort('who')}, ${h.normShort('nice')}`],
], undefined, ['l', 'l', 'l'])}
<p>Las líneas chinas de ${h.dec(h.overFrom('china'), 0)} y ${h.dec(h.obeseFrom('china'), 0)} caen entre dos columnas de la tabla; la calculadora las aplica con exactitud, igual que la ${h.a('bmi-cutoffs-by-country', 'clasificación del IMC por país')}.</p>
<h2>Por qué las cifras se quedan en un decimal</h2>
<p>Todos los organismos de salud expresan el IMC con un decimal, y la tabla sigue el mismo redondeo. Un peso que da un IMC de 24,96 se muestra como 25,0 y cuenta como 25: por eso el peso de la columna 25 puede parecer unos gramos más ligero que una simple multiplicación de 25 por la estatura al cuadrado. La calculadora aplica la misma regla, así que la tabla y el resultado coinciden siempre.</p>
<h2>Límites de una tabla</h2>
<p>La tabla es exacta para adultos que no estén embarazadas. No puede decir si el peso es músculo o grasa, ni dónde se acumula la grasa. Un hombre musculoso de ${h.cm(180)} puede pasar la columna 30 con una cintura estrecha; una mujer con IMC saludable puede tener demasiada grasa alrededor de los órganos. Si está cerca de una línea, la página de ${h.a('healthy-bmi', 'IMC normal')} explica cómo la cintura completa la lectura, y su médico puede decirle qué escala se aplica en su caso.</p>`;
  },
};
export default x;
