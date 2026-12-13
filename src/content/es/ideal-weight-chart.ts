import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 160;
const x: PageText = {
  slug: 'peso-ideal-por-altura', nav: 'Peso ideal por altura', card: 'Una sola tabla para mujeres y hombres, en cm y kg',
  title: 'Peso ideal por altura 2026: tabla para mujeres y hombres',
  description: 'Tabla de peso ideal por altura 2026: media de cuatro fórmulas para mujeres y hombres en cada estatura, el peso con IMC 22 y el rango saludable de la OMS.',
  h1: 'Tabla de peso ideal por altura',
  intro: `El peso ideal por altura en una tabla: busque su estatura, o introdúzcala en la calculadora para ver las cuatro fórmulas.`,
  resume: `Esta tabla da, para cada estatura, un peso ideal para la mujer y otro para el hombre, la media de las fórmulas de Devine, Robinson, Miller y Hamwi, y después dos referencias iguales para ambos sexos: el peso estándar japonés con IMC ${K.P.japanStandardBmi.value} y el rango saludable de la OMS, la escala de referencia en España y en América Latina. Con ${K.cm(H)}, por ejemplo, la media de las fórmulas da a una mujer ${K.kg(K.ideal('f', H).mean)} y a un hombre ${K.kg(K.ideal('m', H).mean)}; el IMC ${K.P.japanStandardBmi.value} da ${K.kg(K.standardWeight(H))} y el rango saludable va de ${K.wRange(K.healthy('who', H).min, K.healthy('who', H).max)}. La media oculta la distancia entre fórmulas, que puede llegar a varios kilos en las personas altas; la calculadora de arriba muestra cada una. Lea la tabla como un centro, no como una meta. Cualquier peso dentro del rango saludable supone un riesgo bajo para un adulto, y para las personas de origen asiático el techo de ese rango es más bajo, algo que la calculadora aplica cuando usted elige su país. La segunda tabla da los extremos del rango de cinco en cinco centímetros con las líneas asiáticas.`,
  faqs: [
    { q: '¿Por qué hay una columna para mujeres y otra para hombres?', a: 'Porque las cuatro fórmulas usan pesos de base y aumentos distintos para cada sexo. Las otras dos columnas, IMC 22 y rango saludable, son iguales para ambos: el IMC no distingue entre sexos en los adultos. En la mayoría de las estaturas, la cifra de la mujer queda unos kilos por debajo de la del hombre, aunque la diferencia se reduce en las estaturas bajas.' },
    { q: '¿Cómo se calculó el peso ideal medio?', a: 'Para cada estatura y cada sexo se calculan las cuatro fórmulas con exactitud, convirtiendo Hamwi desde libras, y se muestra su media redondeada a la décima de kilo. Los resultados de cada fórmula por separado están en la calculadora de arriba y en las páginas dedicadas a la mujer y al hombre, con la horquilla completa de cada estatura.' },
    { q: '¿Qué columna debo mirar?', a: 'El rango saludable es el que importa para su salud; las demás columnas muestran dónde está su centro según distintos métodos. Si vive en Japón, el peso con IMC 22 es la referencia que citará su médico. Si un medicamento se dosifica según el peso ideal, el farmacéutico usa la fórmula de Devine, que la calculadora muestra por separado.' },
  ],
  body: (h) => {
    const metric = [145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200];
    const row = (c: number) => [h.cm(c), h.kg(h.ideal('f', c).mean), h.kg(h.ideal('m', c).mean), h.kg(h.standardWeight(c)), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max)];
    const hd = ['Estatura', 'Mujeres, fórmulas', 'Hombres, fórmulas', 'IMC 22', 'Rango saludable'];
    const asia = [150, 155, 160, 165, 170, 175, 180, 185].map((c) => [h.cm(c), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max), h.wRange(h.healthy('whoAsia', c).min, h.healthy('whoAsia', c).max), h.wRange(h.healthy('china', c).min, h.healthy('china', c).max)]);
    return `
<h2>Tabla de peso ideal en centímetros y kilos</h2>
${h.table(hd, metric.map(row), 'Media de cuatro fórmulas; IMC 22 y rango saludable de la OMS para ambos sexos.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Rango saludable por altura con las líneas asiáticas</h2>
<p>La última columna de la tabla anterior usa la OMS. Con los puntos de acción asiáticos, el techo del rango es más bajo; en China, la línea queda en medio. Esta segunda tabla pone los tres rangos uno al lado de otro.</p>
${h.table(['Estatura', 'OMS', 'Puntos asiáticos', 'China'], asia, 'Rango de peso saludable por estatura según tres escalas, en kg.', ['l', 'r', 'r', 'r'])}
<p>Con ${h.cm(165)}, el techo es ${h.kg(h.healthy('whoAsia', 165).max)} con los puntos asiáticos en lugar de ${h.kg(h.healthy('who', 165).max)} con la OMS, y ${h.kg(h.healthy('china', 165).max)} en China. La calculadora aplica la escala del país que elija, y la ${h.a('bmi-chart', 'tabla de IMC')} muestra cada línea por estatura.</p>
<h2>Cómo leer la tabla</h2>
<p>Fíjese en dónde caen las columnas dentro del rango. En las estaturas bajas, las fórmulas quedan cerca del extremo inferior del rango saludable; en los hombres altos se desplazan hacia el centro. El IMC ${h.P.japanStandardBmi.value} ocupa siempre el mismo lugar dentro del rango, sea cual sea la estatura, porque es en sí mismo un IMC. Ninguna columna es mejor que otra: son tres maneras de nombrar un punto dentro de un rango que es saludable en su conjunto.</p>
<h2>Lo que la tabla deja fuera</h2>
<p>La edad, la complexión, el músculo y el embarazo no aparecen en las fórmulas. En las personas mayores, los objetivos japoneses suben el extremo inferior del rango (consulte ${h.a('bmi-by-age', 'IMC por edad')}); en los deportistas, un peso por encima de la tabla es frecuente y sano. Los niños necesitan en su lugar la ${h.a('bmi-children', 'referencia de crecimiento de la OMS')}. Las cuatro fórmulas se explican en la ${h.a('ideal-weight', 'calculadora de peso ideal')}.</p>
<p>Si usa la tabla para decidir una meta de peso, coméntela antes con su médico o con un dietista-nutricionista.</p>`;
  },
};
export default x;
