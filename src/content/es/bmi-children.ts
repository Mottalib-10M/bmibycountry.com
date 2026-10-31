import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const C = K.P.child;
const ex = { years: 10, cm: 140, kg: 35 };
const exC = K.child(K.bmi(ex.kg, ex.cm), 'm', ex.years);
const x: PageText = {
  slug: 'imc-infantil', nav: 'IMC infantil', card: 'IMC para la edad de la OMS, de 5 a 19 años',
  title: 'IMC infantil 2026: calculadora OMS para niños de 5 a 19 años',
  description: 'IMC infantil en 2026: la referencia de crecimiento de la OMS por sexo y edad, puntuación z y percentiles, y las líneas de delgadez, sobrepeso y obesidad.',
  h1: 'Calculadora de IMC para niños y adolescentes',
  intro: 'Introduzca el sexo, la edad, la estatura y el peso de su hijo o hija: el resultado compara su IMC con la referencia de crecimiento de la OMS para esa edad en meses.',
  resume: `El IMC de un niño se calcula como el de un adulto, peso dividido por la estatura al cuadrado, pero no puede leerse en una tabla de adultos: el IMC normal baja desde la primera infancia hasta los seis años más o menos, sube después hasta la edad adulta y es distinto en niños y niñas. La referencia de crecimiento de la Organización Mundial de la Salud de 2007 da, para cada mes de los ${C.ageMinYears} a los ${C.ageMaxYears} años, la mediana del IMC y la dispersión a su alrededor. Un niño tiene sobrepeso cuando su IMC supera en más de ${C.overweight} desviación estándar la mediana de su sexo y edad, obesidad cuando la supera en más de ${C.obesity}, delgadez cuando queda más de ${-C.thinness} por debajo y delgadez severa más allá de ${-C.thinnessSevere}. Para un niño de ${ex.years} años que mide ${K.cm(ex.cm)} y pesa ${K.kg(ex.kg)}, el IMC es ${K.b1(K.bmi(ex.kg, ex.cm))}: en la referencia de la OMS corresponde a una puntuación z de ${K.dec(exC.z, 1)}, cerca del percentil ${K.num(exC.pct)}, es decir, ${K.childCls(exC.cls).toLowerCase()}. Una medición es una foto fija. El pediatra sigue la curva a lo largo de varias visitas, y nunca se debe poner a dieta a un niño por lo que diga una calculadora.`,
  faqs: [
    { q: '¿Por qué no sirve la tabla de IMC de adultos para un niño?', a: `Porque el IMC saludable cambia con la edad. En la referencia de la OMS, el niño mediano tiene un IMC de ${K.b1(K.childCut('m', 5, 0))} a los cinco años y de ${K.b1(K.childCut('m', 17, 0))} a los diecisiete. Una tabla de adultos calificaría de bajo peso a la mayoría de los niños pequeños y no vería el exceso de peso de muchos adolescentes. La referencia de la OMS compara al niño con otros del mismo sexo y edad, la única comparación justa.` },
    { q: '¿Qué significan la puntuación z y el percentil?', a: 'La puntuación z indica a cuántas desviaciones estándar está el IMC de la mediana de los niños del mismo sexo y edad: 0 es la mediana, +1 la línea de sobrepeso de la OMS y +2 la de obesidad. El percentil dice lo mismo de otra forma: en el percentil 85, 85 de cada cien niños de la referencia tienen un IMC más bajo.' },
    { q: '¿Mi pediatra usa la referencia de la OMS?', a: 'Muchos países la usan para los niños en edad escolar. Otros tienen sus propias curvas: Estados Unidos usa las de los CDC, el Reino Unido las UK90, Japón sus tablas basadas en la estatura, y en España y en América Latina conviven a veces las curvas de la OMS con estudios nacionales. Las líneas difieren un poco, así que un niño cerca de una línea en una curva puede quedar justo debajo en otra.' },
    { q: 'Mi hijo está por encima de la línea de sobrepeso: ¿qué hago?', a: 'Hable con su pediatra antes de cambiar nada. Revisará las medidas, la curva de crecimiento en el tiempo y los antecedentes familiares. Rara vez se pide a un niño que adelgace: lo habitual es mantener el peso estable mientras crece en estatura, con hábitos de toda la familia en comida, sueño, pantallas y actividad, nunca con una dieta solo para el niño.' },
  ],
  body: (h) => {
    const ages = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
    const row = (s: 'm' | 'f') => ages.map((y) => [String(y), h.b1(h.childCut(s, y, C.thinness)), h.b1(h.childCut(s, y, 0)), h.b1(h.childCut(s, y, C.overweight)), h.b1(h.childCut(s, y, C.obesity))]);
    const hd = ['Edad', 'Delgadez por debajo de', 'Mediana', 'Sobrepeso por encima de', 'Obesidad por encima de'];
    return `
<h2>Líneas de IMC para la edad en niños</h2>
<p>IMC en cada cumpleaños, según la ${h.src('who-5-19', 'referencia de crecimiento de la OMS de 2007')}. Entre dos cumpleaños, la calculadora usa el mes exacto.</p>
${h.table(hd, row('m'), 'Niños: IMC a −2, 0, +1 y +2 desviaciones estándar.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Líneas de IMC para la edad en niñas</h2>
${h.table(hd, row('f'), 'Niñas: IMC a −2, 0, +1 y +2 desviaciones estándar.', ['l', 'r', 'r', 'r', 'r'])}
<p>Las líneas de las niñas suben antes que las de los niños en torno a la pubertad y luego se estabilizan; los niños las alcanzan y las superan al final de la adolescencia. Por eso el mismo IMC puede ser normal para una niña de doce años y estar por encima de la línea para un niño de la misma edad.</p>
<h2>Cómo funciona el cálculo</h2>
<p>La OMS publica tres números para cada mes y cada sexo: L, M y S. M es la mediana del IMC, S la dispersión y L una corrección porque la curva no es simétrica. La puntuación z es ((IMC / M)<sup>L</sup> − 1) dividido por (L × S). Más allá de tres desviaciones estándar, la OMS ajusta la fórmula para que los valores extremos no se estiren demasiado, y la calculadora hace lo mismo. El resultado se comprueba en cada compilación contra las tablas publicadas por la OMS.</p>
<h2>La delgadez también cuenta</h2>
<p>La ${h.src('who-factsheet', 'nota descriptiva de la OMS')} usa la misma referencia para los dos extremos. Un IMC más de dos desviaciones estándar por debajo de la mediana es delgadez, y más de tres, delgadez severa. Un niño que se mantiene delgado comiendo con normalidad puede estar perfectamente sano, sobre todo si sus padres eran delgados a la misma edad, pero una caída que cruza las líneas es motivo para ir al pediatra, igual que cualquier señal de restricción alimentaria en un adolescente.</p>
<h2>Cómo medir a un niño en casa</h2>
<p>Mida la estatura contra una pared, sin zapatos, con la cabeza recta y los talones tocando la pared; marque la parte alta de la cabeza con un libro apoyado en horizontal. Pese con ropa ligera. Anote la fecha: la edad en meses importa, y la siguiente medición será más útil que esta. Por debajo de cinco años, la OMS usa un patrón distinto basado en otro estudio, que esta calculadora no cubre.</p>
<p>A partir de los ${h.P.child.adultFromYears} años se aplican las escalas de adultos: consulte ${h.a('bmi-by-age', 'IMC por edad')}.</p>`;
  },
};
export default x;
