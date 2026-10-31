import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const H = 160;
const hw = K.healthy('who', H), ha = K.healthy('whoAsia', H);
const id = K.ideal('f', H);
const x: PageText = {
  slug: 'imc-para-mujeres', nav: 'IMC mujer', card: 'Umbrales, grasa corporal, embarazo y menopausia',
  title: 'IMC mujer 2026: calculadora y rangos oficiales por país',
  description: 'IMC para mujeres en 2026: los umbrales de cada país, el peso saludable según su estatura y lo que cambia con el embarazo, la menopausia y la edad avanzada.',
  h1: 'Calculadora de IMC para mujeres',
  intro: 'Introduzca su estatura y su peso para ver su IMC con ocho escalas oficiales y el rango de peso saludable a su estatura.',
  resume: `Las mujeres y los hombres adultos comparten los mismos umbrales de IMC en todas las escalas oficiales: el peso normal es ${K.band('who', 'normal')} según la OMS, ${K.band('whoAsia', 'normal')} según los puntos de acción asiáticos y ${K.band('china', 'normal')} en China. Lo que cambia es el cuerpo que hay detrás de la cifra. Con el mismo IMC, las mujeres tienen de media más grasa y menos músculo que los hombres, de modo que una mujer con un IMC de 24 tiene más grasa corporal que un hombre con la misma cifra; los umbrales no lo corrigen. Para una mujer de ${K.cm(H)}, una estatura frecuente en España y en buena parte de América Latina, el peso saludable va de ${K.wRange(hw.min, hw.max)} según la OMS y de ${K.wRange(ha.min, ha.max)} según los puntos asiáticos; las cuatro fórmulas de peso ideal dan ${K.wRange(id.min, id.max)}. El IMC no se aplica durante el embarazo, cuando el aumento de peso se valora a partir del IMC previo. Después de la menopausia, la grasa se desplaza hacia la cintura, y por eso una cintura inferior a la mitad de la estatura importa tanto como el IMC a esa edad.`,
  faqs: [
    { q: '¿Existe una tabla de IMC distinta para mujeres?', a: 'No en las adultas. La OMS, el NICE británico y las escalas nacionales de Japón, China, Corea e India usan los mismos umbrales para mujeres y hombres a partir de los dieciocho años. El sexo solo interviene en los niños, cuyo IMC se compara con el de niñas o niños de la misma edad, y en las fórmulas de peso ideal, que dan a las mujeres un peso de base más bajo.' },
    { q: '¿Cuál es el peso saludable de una mujer que mide 1,60 metros?', a: `Con ${K.cm(H)}, el rango saludable de la OMS es ${K.wRange(hw.min, hw.max)}. Con los puntos de acción asiáticos, que se usan para mujeres de origen asiático, termina en ${K.kg(ha.max)}. Cualquier peso dentro de la franja es saludable: no hace falta apuntar a su centro. Si su peso queda fuera, lo razonable es comentarlo con su médico antes de fijarse ninguna meta.` },
    { q: '¿Puedo calcular mi IMC si estoy embarazada?', a: 'No tiene sentido. El peso durante el embarazo incluye al bebé, la placenta, el líquido amniótico y un mayor volumen de sangre, así que el IMC confundiría. La matrona y el médico usan el IMC anterior al embarazo, o el de la primera visita, para estimar cuánto peso conviene ganar. Introduzca su peso previo si quiere esa cifra de partida y siga sus indicaciones para el resto.' },
    { q: '¿El IMC cambia después de la menopausia?', a: 'Los umbrales no cambian, pero el cuerpo sí: muchas mujeres ganan peso en la cintura y pierden músculo en los años que rodean la menopausia. Un IMC estable puede esconder ese cambio. Medirse la cintura una o dos veces al año es la forma más sencilla de verlo, y una cintura superior a la mitad de la estatura es motivo para hablar con su médico.' },
  ],
  body: (h) => {
    const hs = [148, 152, 156, 160, 164, 168, 172, 176, 180];
    const rows = hs.map((c) => [h.cm(c), h.wRange(h.healthy('who', c).min, h.healthy('who', c).max), h.wRange(h.healthy('whoAsia', c).min, h.healthy('whoAsia', c).max), h.kg(h.standardWeight(c)), h.cm(c * h.P.waistToHeight.increasedFrom)]);
    return `
<h2>Peso saludable de la mujer según su estatura</h2>
<p>La tabla cubre la mayoría de las estaturas adultas. La segunda columna aplica la escala de la OMS; la tercera, los puntos de acción asiáticos que se usan en Asia y, en el Reino Unido, para mujeres de origen asiático, de Oriente Medio o negro. La cuarta es el peso estándar japonés, IMC ${h.P.japanStandardBmi.value}, y la última la cintura a partir de la cual el NICE habla de grasa central aumentada.</p>
${h.table(['Estatura', 'Saludable, OMS', 'Saludable, puntos asiáticos', 'IMC 22', 'Cintura límite'], rows, undefined, ['l', 'r', 'r', 'r', 'r'])}
<h2>La misma cifra, más grasa</h2>
<p>El IMC cuenta kilos, no de qué están hechos. Medidas con escáner, las mujeres tienen unos diez puntos porcentuales más de grasa corporal que los hombres con el mismo IMC, sobre todo en caderas y muslos antes de la menopausia. Esa grasa entraña menos riesgo que la que rodea los órganos, lo que explica en parte que los umbrales sirvan para ambos sexos. Pero también significa que una mujer que entrena mucho, con más músculo que la media, puede salir algo alta, y que una mujer con poco músculo puede salir normal con demasiada grasa.</p>
<h2>Tres momentos en que el IMC pide cuidado</h2>
<h3>Embarazo</h3>
<p>El IMC no se usa durante el embarazo. El IMC anterior marca el aumento de peso esperado, que su matrona o su ginecólogo comentarán con usted.</p>
<h3>Después del parto y durante la lactancia</h3>
<p>El peso suele volver en meses, no en semanas. Un IMC tomado seis semanas después del parto dice poco, y la página de ${h.a('ideal-weight-women', 'peso ideal de la mujer')} tampoco es una meta para ese periodo.</p>
<h3>Menopausia</h3>
<p>El cambio hormonal lleva la grasa hacia el abdomen. La ${h.src('nice-ng246', 'guía del NICE')} pide el índice cintura/estatura en todo adulto con un IMC inferior a ${h.P.waistToHeight.bmiMax}; en las mujeres de mediana edad suele decir más que el IMC. Mida a la altura del punto medio entre la última costilla y la parte alta del hueso de la cadera.</p>
<h2>La edad y las mujeres mayores</h2>
<p>A partir de los ${h.P.niceOlderAge.from} años, un IMC ligeramente por encima de la franja saludable suele asociarse a mejor salud que uno en su parte baja, porque protege frente a la fragilidad y las fracturas. Japón lo recoge en sus objetivos: de ${h.dec(h.japanTarget(70)!.min, 1)} a ${h.dec(h.japanTarget(70)!.max, 1)} desde los ${h.P.japanTargetByAge.rows[2].from} años, frente a ${h.dec(h.japanTarget(30)!.min, 1)} a ${h.dec(h.japanTarget(30)!.max, 1)} antes de los cincuenta. La página de ${h.a('bmi-by-age', 'IMC por edad')} tiene la tabla completa.</p>
<p>Ninguna de estas cifras es un diagnóstico. Un peso que cambia deprisa, en un sentido o en otro, merece una consulta médica sea cual sea el IMC.</p>`;
  },
};
export default x;
