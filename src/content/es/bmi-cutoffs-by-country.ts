import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('es');
const x: PageText = {
  slug: 'imc-por-pais', nav: 'Clasificación por país', card: 'Ocho escalas oficiales, sus fechas y sus razones',
  title: 'Clasificación del IMC por país 2026: ocho escalas oficiales',
  description: 'Clasificación del IMC por país en 2026: OMS, NICE británico, Japón, China, Corea, India y puntos asiáticos, con el año y el organismo detrás de cada escala.',
  h1: 'Clasificación del IMC por país',
  intro: 'Elija un país o un origen y una estatura: la calculadora da el peso saludable y los pesos en los que cada escala sitúa el sobrepeso y la obesidad.',
  resume: `Ocho escalas cubren casi todos los usos oficiales del IMC en adultos en 2026. La clasificación de la Organización Mundial de la Salud del año 2000 es la referencia en Europa, América, África, Oceanía y Oriente Medio, y por tanto en España, México, Colombia, Argentina, Chile o Perú: sobrepeso desde ${K.dec(K.overFrom('who'), 0)}, obesidad desde ${K.dec(K.obeseFrom('who'), 0)}. La consulta de expertos de la OMS de 2004 añadió puntos de acción para las poblaciones asiáticas en ${K.dec(K.overFrom('whoAsia'), 0)} y ${K.dec(K.obeseFrom('whoAsia'), 1)}. El Reino Unido sigue a la OMS para las personas de origen europeo blanco y usa esos puntos más bajos para las de origen asiático, de Oriente Medio o negro, según la guía NG246 del NICE. Los grados japoneses sitúan la obesidad en ${K.dec(K.obeseFrom('japan'), 0)} sin escalón de sobrepeso. La norma china de 2013 fija ${K.dec(K.overFrom('china'), 0)} y ${K.dec(K.obeseFrom('china'), 0)}. La guía coreana de 2022 y el consenso indio de 2009 usan los dos ${K.dec(K.overFrom('korea'), 0)} y ${K.dec(K.obeseFrom('korea'), 0)}. Todas coinciden en que ${K.band('who', 'under')} es bajo peso, salvo India, que pone la línea en ${K.dec(K.P.norms.india.bands[0].upTo as number, 0)}, y en que de ${K.dec(K.P.norms.who.bands[0].upTo as number, 1)} a ${K.dec(K.overFrom('korea') - 0.1, 1)} el peso es saludable. El desacuerdo está entre ${K.dec(K.overFrom('korea'), 0)} y ${K.dec(K.obeseFrom('who'), 0)}.`,
  faqs: [
    { q: '¿Qué países usan la escala de IMC de la OMS?', a: 'La mayoría. Estados Unidos, Canadá, España y el resto de la Unión Europea, Australia, Nueva Zelanda, América Latina, África y los países del Golfo aplican las franjas de la OMS tal cual, a veces con un nombre nacional para cada clase. Las excepciones de esta página son los países que publicaron sus propias líneas: Japón, China, Corea e India, además del Reino Unido para ciertos orígenes.' },
    { q: '¿Por qué los países no se ponen de acuerdo en una sola escala?', a: 'Porque el IMC es una aproximación a la grasa corporal y a sus efectos, y la relación entre IMC y enfermedad no es la misma en todas las poblaciones. Cada escala se fijó donde el riesgo de diabetes y de hipertensión empieza a subir con claridad en las personas que describen los datos de ese país. La escala de la OMS se conserva para comparar países entre sí.' },
    { q: '¿Los umbrales cambian de un año a otro?', a: 'Rara vez. La escala de la OMS es del año 2000, los puntos asiáticos de 2004, la norma china de 2013 y el consenso indio de 2009. Corea actualizó su guía en 2022 y el NICE publicó la NG246 en 2025. Este sitio revisa todas las fuentes al menos una vez al año y fecha cada revisión, para que usted sepa de cuándo es la cifra que lee.' },
  ],
  body: (h) => {
    const meta: Array<[import('../../lib/engine/bmi').NormId, string, string, string]> = [
      ['who', 'Organización Mundial de la Salud', '2000', 'Referencia casi en todas partes, incluidas España y América Latina'],
      ['whoAsia', 'Consulta de expertos de la OMS', '2004', 'Países asiáticos sin escala propia'],
      ['nice', 'NICE, Inglaterra y Gales', '2025', 'Reino Unido, origen europeo blanco'],
      ['niceLower', 'NICE, Inglaterra y Gales', '2025', 'Reino Unido, origen asiático, de Oriente Medio o negro'],
      ['japan', 'JASSO, Ministerio de Sanidad', '2022', 'Japón'],
      ['china', 'Comisión Nacional de Salud', '2013', 'China'],
      ['korea', 'Sociedad Coreana para el Estudio de la Obesidad', '2022', 'Corea del Sur'],
      ['india', 'Consenso de expertos', '2009', 'India'],
    ];
    const rows = meta.map(([n, body, year, who]) => [h.normShort(n), body, year, who]);
    const H = 170;
    const w = h.NORM_ORDER.map((n) => [h.normShort(n), h.kg(h.healthy(n, H).max), h.hasOver(n) ? h.kg(h.weightFrom(h.overFrom(n), H)) : 'sin franja', h.kg(h.weightFrom(h.obeseFrom(n), H))]);
    return `
<h2>Todos los umbrales en una tabla</h2>
${h.cutTable(undefined, 'Franjas de IMC en adultos, kg/m².')}
<h2>Quién fija cada escala y para quién</h2>
${h.table(['Escala', 'Publicada por', 'Versión', 'Se usa para'], rows, undefined, ['l', 'l', 'r', 'l'])}
<p>Fuentes: ${h.src('who-trs894', 'OMS, serie de informes técnicos 894')}, ${h.src('who-asia-2004', 'OMS 2004')}, ${h.src('nice-ng246', 'NICE NG246')}, ${h.src('japan-mhlw-bmi', 'Ministerio de Sanidad de Japón')}, ${h.src('china-wst428', 'WS/T 428-2013')}, ${h.src('korea-ksso-2022', 'KSSO 2022')}, ${h.src('india-2009', 'Misra 2009')}.</p>
<h2>Lo que significan las líneas a una misma estatura</h2>
<p>Con ${h.cm(H)}, las ocho escalas sitúan el final del peso saludable, el inicio del sobrepeso y el inicio de la obesidad en estos pesos:</p>
${h.table(['Escala', 'Saludable hasta', 'Sobrepeso desde', 'Obesidad desde'], w, undefined, ['l', 'r', 'r', 'r'])}
<p>Entre la escala más estricta y la más indulgente, el inicio de la obesidad se desplaza ${h.num(h.weightFrom(h.obeseFrom('who'), H) - h.weightFrom(h.obeseFrom('korea'), H))} kilos para la misma persona.</p>
<h2>Las etiquetas difieren tanto como los números</h2>
<p>Las palabras importan tanto como las líneas. La OMS llama preobesidad a ${h.band('who', 'over')}, y la mayoría de los países lo traducen como sobrepeso; en España y en América Latina es la palabra habitual en la consulta. Corea usa preobesidad para su franja de ${h.band('korea', 'over')}. Los puntos asiáticos de la OMS hablan de riesgo y no de peso: aceptable, aumentado, alto. Japón habla de obesidad desde 25, pero reserva la expresión enfermedad por obesidad, himan-sho, para quien además tiene una enfermedad ligada al peso. Quien compare resultados entre países debe comparar primero los números y después las palabras.</p>
<h2>Escalas con una finalidad</h2>
<p>Unas líneas sirven para diagnosticar, otras para la salud pública. Los puntos asiáticos de la OMS se propusieron para decidir cuándo una población necesita prevención, no para etiquetar a un paciente. El NICE usa sus líneas para decidir a quién se ofrece un control de diabetes o un servicio de control de peso. Los grados japoneses alimentan la definición de enfermedad por obesidad. Un médico que aplique cualquiera de ellas le mirará a usted, no solo a la tabla. Más sobre las líneas asiáticas en ${h.a('asian-bmi', 'IMC en asiáticos')}; la tabla completa de pesos por estatura está en la ${h.a('bmi-chart', 'tabla de IMC')}.</p>`;
  },
};
export default x;
