import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('ja');
const H = 171;
const m = K.ideal('m', H);
const STD = K.P.japanStandardBmi.value;
const x: PageText = {
  slug: 'ideal-weight-for-men', nav: '男性の標準体重', card: '身長155〜195cmの男性の標準体重と範囲',
  title: '標準体重 男性 2026｜身長別の標準体重と筋肉・年齢の影響',
  description: '男性の標準体重（2026年版）を身長155〜195cmで一覧に。BMI 22の標準体重、海外4式の理想体重、普通体重の範囲と、筋肉量や年齢で変わる読み方を説明します。',
  h1: '男性の標準体重',
  intro: '身長を入れると、男性の標準体重（BMI 22）、四つの理想体重の式、その身長での普通体重の範囲を表示します。',
  resume: `例として身長${K.cm(H)}の男性では、日本の標準体重（BMI ${STD}）は${K.kg(m.standard22)}で、海外の四つの理想体重の式は${K.kg(m.min)}から${K.kg(m.max)}、平均${K.kg(m.mean)}です。普通体重の範囲は日本肥満学会とWHOの基準で${K.wRange(m.healthy.min, m.healthy.max)}、アジア系の男性に使われるWHOのアジア向けの目安では上限が${K.kg(K.healthy('whoAsia', H).max)}になります。男性用の式は5フィートでの基礎体重がDevine式${K.P.ideal.formulas.devine.m[0]}kg、Robinson式${K.P.ideal.formulas.robinson.m[0]}kg、Miller式${K.P.ideal.formulas.miller.m[0]}kgで、1インチごとに${K.P.ideal.formulas.miller.m[1]}〜${K.P.ideal.formulas.devine.m[1]}kgを足します。背が高くなるほど式どうしの差は広がり、身長${K.cm(170)}での幅は${K.kg(K.ideal('m', 170).max - K.ideal('m', 170).min)}ですが、${K.cm(190)}では${K.kg(K.ideal('m', 190).max - K.ideal('m', 190).min)}になります。Hamwi式とDevine式がMiller式より1インチあたり多く足すためです。どの式も筋肉のことは知りません。鍛えている男性は式より10キログラム重くても健康なことがあり、それを確かめるには式より腹囲のほうが確かです。`,
  faqs: [
    { q: '身長175cmの男性の標準体重は何kgですか？', a: `身長${K.cm(175)}の標準体重（BMI ${STD}）は${K.kg(K.standardWeight(175))}です。海外の四つの式は${K.wRange(K.ideal('m', 175).min, K.ideal('m', 175).max)}、日本肥満学会の普通体重の範囲は${K.wRange(K.healthy('japan', 175).min, K.healthy('japan', 175).max)}です。式の数字は範囲の中ほどにあり、体格のがっしりした人にも十分な余裕があります。腹囲もあわせて確認しましょう。` },
    { q: '筋トレをしていても理想体重の式を使うべきですか？', a: '目標としては使わないほうがよいでしょう。式は平均的な体格を前提にしているので、筋肉の多い男性には健康な体重より数キログラム低い数字を示してしまいます。筋力トレーニングをしている人には、腹囲と身長の比や、必要なら専門家による体脂肪の測定が役に立ちます。腹囲が身長の半分未満で体重が式より重いなら、たいていは筋肉です。' },
    { q: '男性の標準体重は年齢とともに上がりますか？', a: `式は変わりませんが、日本の目標とするBMIは変わります。下限は50歳で${K.dec(K.japanTarget(55)!.min, 1)}、65歳で${K.dec(K.japanTarget(70)!.min, 1)}に上がります。高齢の男性は毎年筋肉を失うので、60歳を過ぎたら、腹囲に気をつけながら体重を落としすぎないことのほうが、一般によい目標になります。意図しない体重減少があれば医師に相談してください。` },
  ],
  body: (h) => {
    const hs = [155, 160, 163, 165, 168, 170, 173, 175, 178, 180, 185, 190, 195];
    const rows = hs.map((c) => { const r = h.ideal('m', c); return [h.cm(c), h.kg(r.standard22), h.wRange(r.min, r.max), h.wRange(r.healthy.min, r.healthy.max), h.kg(h.weightFrom(h.obeseFrom('japan'), c))]; });
    return `
<h2>男性の身長別の標準体重</h2>
<p>身長${h.cm(155)}から${h.cm(195)}まで、標準体重、四つの式の幅、日本肥満学会の普通体重の範囲、そして日本で肥満（1度）が始まる体重です。</p>
${h.table(['身長', '標準体重', '理想体重の式（4式）', '普通体重（日本）', '肥満1度の始まり'], rows, '男性：BMI 22、Devine・Robinson・Miller・Hamwi', ['l', 'r', 'r', 'r', 'r'])}
<h2>背の高い男性で式がばらつく理由</h2>
<p>どの式も1インチごとに一定の重さを足しますが、その量が違います。${h.FORMULA_IDS.map((id) => { const s = h.P.ideal.formulas[id]; return `${h.formula(id)}は${s.m[1]}${s.unit}`; }).join('、')}です。身長が30センチ違えば、その差が積み重なります。一方BMIは身長の2乗とともに増えるので、普通体重の範囲はどんどん広がり、身長${h.cm(190)}の男性では${h.kg(h.healthy('japan', 190).max - h.healthy('japan', 190).min)}もの幅になります。</p>
<h2>筋肉と骨格</h2>
<p>四つの式は、1960年代から80年代の平均的な男性に合わせて作られました。肩幅が広く骨太な人や、長年筋力トレーニングをしてきた人は、余分な脂肪がなくても式より重くなります。Hamwiは骨格が大きい人では約10パーセント足すことを提案しましたが、この補正は検証されていません。より確かな確認方法は、腹囲が身長の半分未満かどうかです。そうであれば、式より重い体重が脂肪である可能性は低いでしょう。</p>
<h2>アジア向けの目安で見ると</h2>
<p>アジア向けの目安を使う男性では、普通体重の上限が早く来ます。身長${h.cm(175)}では${h.kg(h.healthy('japan', 175).max)}ではなく${h.kg(h.healthy('whoAsia', 175).max)}です。式の数字はアジアのデータから作られていないのでほとんど動かず、その多くはもともとアジア向けの上限より下にあります。腹囲とリスクについては${h.a('bmi-men', '男性のBMI')}で詳しく説明しています。</p>
<h2>日本の健診で見る数字</h2>
<p>日本の健診結果には、BMIと腹囲が並んで記載されます。標準体重はそのBMIを体重に直したものにすぎず、判定は${h.src('japan-mhlw-bmi', '日本肥満学会の肥満度分類')}で行われます。体重が普通体重の範囲にあり、腹囲や血液検査にも問題がなければ、標準体重との差を気にする必要はほとんどありません。</p>
<p>男女の一覧は${h.a('ideal-weight-chart', '標準体重表')}にあります。体重を変えることが自分に役立つかどうかは、式ではなく医師が判断します。</p>`;
  },
  toolArg: { h: 171 },
};
export default x;
