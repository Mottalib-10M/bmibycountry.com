import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const R = K.P.japanTargetByAge.rows;
const x: PageText = {
  slug: 'imc-por-edad', nav: 'IMC por edad', card: 'Objetivos para adultos de 18 a más de 75 años',
  title: 'IMC por edad 2026: rango saludable en adultos de 18 a 75+',
  description: 'IMC por edad en 2026: por qué los umbrales de adulto no cambian, cómo Japón sube su objetivo a partir de los 50 y los 65 años y qué dice el NICE británico.',
  h1: 'IMC por edad',
  intro: 'Introduzca su edad junto con su estatura y su peso: el IMC por edad usa los mismos umbrales desde los 18 años, con cautela después de los 65. El único objetivo nacional por edad, el de Japón, está en la tabla por edad.',
  resume: `Ninguna escala oficial mueve sus umbrales de IMC para adultos con la edad: de los ${K.P.child.adultFromYears} a los noventa años, la OMS llama peso normal a ${K.band('who', 'normal')}, y las escalas nacionales mantienen sus propias líneas en toda la vida adulta. Lo que cambia es el objetivo. El Ministerio de Sanidad de Japón, en sus Ingestas Dietéticas de Referencia 2025, fija un IMC objetivo de ${K.dec(R[0].min, 1)} a ${K.dec(R[0].max, 1)} de los ${R[0].from} a los ${R[0].to} años, de ${K.dec(R[1].min, 1)} a ${K.dec(R[1].max, 1)} de los ${R[1].from} a los ${R[1].to}, y de ${K.dec(R[2].min, 1)} a ${K.dec(R[2].max, 1)} desde los ${R[2].from}, porque en las personas mayores un IMC bajo va unido a fragilidad, caídas y mayor riesgo de muerte, mientras que un ligero exceso no es perjudicial. El instituto británico NICE da el mismo aviso sin cifras: desde los ${K.P.niceOlderAge.from} años, el IMC debe leerse con prudencia, porque la pérdida de músculo y de estatura lo hace menos fiable. Por debajo de los ${K.P.child.adultFromYears} años, los umbrales de adulto no sirven: el IMC de un niño o adolescente se compara con el de otros del mismo sexo y edad en la referencia de crecimiento de la OMS. Introduzca su edad en la calculadora y pasará sola a la referencia adecuada.`,
  faqs: [
    { q: '¿El IMC saludable cambia al envejecer?', a: `Los umbrales oficiales no. El objetivo recomendado sí cambia en Japón: el límite inferior sube de ${K.dec(R[0].min, 1)} a ${K.dec(R[1].min, 1)} a los ${R[1].from} años y a ${K.dec(R[2].min, 1)} a los ${R[2].from}. Varios estudios de otros países apuntan en la misma dirección, con la menor mortalidad de las personas mayores en un IMC algo superior al óptimo del adulto joven; por eso el NICE pide prudencia después de los ${K.P.niceOlderAge.from}.` },
    { q: '¿Qué IMC es bueno a los 70 años?', a: `En Japón, el objetivo a los 70 años es de ${K.dec(K.japanTarget(70)!.min, 1)} a ${K.dec(K.japanTarget(70)!.max, 1)}. En España, en América Latina y en el resto del mundo se sigue aplicando la franja de la OMS, pero a esa edad los médicos se fijan más en una pérdida de peso que en un IMC algo alto. Adelgazar sin proponérselo, perder fuerza o comer menos que antes importan más que la cifra misma.` },
    { q: '¿A partir de qué edad sirve la tabla de IMC de adultos?', a: `A partir de los ${K.P.child.adultFromYears} años. La referencia de crecimiento de la OMS llega hasta los ${K.P.child.ageMaxYears} y, a esa edad, sus líneas de sobrepeso y obesidad están cerca de 25 y 30, de modo que los dos sistemas se encuentran. Antes de los ${K.P.child.adultFromYears}, la calculadora usa automáticamente la referencia de crecimiento en cuanto introduce una edad inferior a dieciocho años.` },
  ],
  body: (h) => {
    const H = 165;
    const rows = R.map((r) => [r.to === null ? `${r.from} y más` : `de ${r.from} a ${r.to}`, `${h.dec(r.min, 1)} a ${h.dec(r.max, 1)}`, h.wRange(h.weightFrom(r.min, H), h.weightBelow(r.max + 0.1, H)), h.wRange(h.healthy('who', H).min, h.healthy('who', H).max)]);
    const teen = [15, 16, 17].map((y) => [String(y), h.b1(h.childCut('m', y, h.P.child.overweight)), h.b1(h.childCut('m', y, h.P.child.obesity)), h.b1(h.childCut('f', y, h.P.child.overweight)), h.b1(h.childCut('f', y, h.P.child.obesity))]);
    return `
<h2>IMC objetivo por grupo de edad</h2>
<p>Los objetivos japoneses son las únicas cifras oficiales por edad para adultos. La tabla las pone junto a la franja de la OMS, para una estatura de ${h.cm(H)}.</p>
${h.table(['Edad', 'IMC objetivo, Japón', `Objetivo con ${h.cm(H)}`, `Saludable OMS con ${h.cm(H)}`], rows, `Fuentes: ${h.src('japan-dri-2025', 'Ministerio de Sanidad de Japón, 2025')}, ${h.src('who-trs894', 'OMS, 2000')}.`, ['l', 'r', 'r', 'r'])}
<p>El techo del objetivo se queda en ${h.dec(R[0].max, 1)} a cualquier edad: pesar más no se recomienda a los 70 años más que a los 30. Solo sube el suelo, de modo que un peso saludable a los 40 puede ser demasiado bajo a los 75.</p>
<h2>Por qué las personas mayores leen el IMC de otra manera</h2>
<p>Con la edad, el músculo deja paso a la grasa aunque el peso no cambie, y la columna pierde unos centímetros. Las dos cosas empujan el IMC en sentidos opuestos: menos músculo lo baja, menos estatura lo sube. El resultado es una cifra que dice menos sobre la grasa corporal que a los cuarenta. La ${h.src('nice-ng246', 'guía del NICE')} pide por eso criterio clínico desde los ${h.P.niceOlderAge.from} años. Los médicos se fijan en la pérdida de peso no buscada, la fuerza de la mano y la velocidad al caminar, signos de fragilidad que el IMC no ve.</p>
<h2>Jóvenes: de las curvas de crecimiento a la escala adulta</h2>
<p>Hasta los ${h.P.child.adultFromYears} años se usa la ${h.src('who-5-19', 'referencia de crecimiento de la OMS')}. Sus líneas suben con la edad y a los diecisiete se acercan a las del adulto:</p>
${h.table(['Edad', 'Chicos, sobrepeso desde', 'Chicos, obesidad desde', 'Chicas, sobrepeso desde', 'Chicas, obesidad desde'], teen, 'IMC a +1 y +2 desviaciones estándar, OMS 2007, el día del cumpleaños.', ['l', 'r', 'r', 'r', 'r'])}
<p>Un chico de diecisiete años con un IMC de 24 está, por tanto, cerca de la línea de sobrepeso de la referencia de crecimiento, no muy por debajo. Para niños más pequeños, consulte ${h.a('bmi-children', 'IMC infantil')}.</p>
<h2>La mediana edad</h2>
<p>Entre los 40 y los 60 años, el peso tiende a subir unos cientos de gramos al año y la cintura se ensancha más deprisa que el IMC. Los objetivos japoneses no cambian antes de los ${R[1].from} y la franja de la OMS no cambia nunca, así que en esta etapa un IMC estable puede engañar en el otro sentido. Una cintura inferior a la mitad de la estatura es la comprobación más sencilla; la página de ${h.a('healthy-bmi', 'IMC normal')} la explica.</p>
<p>Sea cual sea la edad, un cambio de peso que usted no ha buscado merece una visita al médico, deje el IMC donde lo deje.</p>`;
  },
};
export default x;
