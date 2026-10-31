import type { PageText } from '../../lib/page-types';
import { makeKit } from '../../lib/kit';
const K = makeKit('ja');
const H = 158;
const f = K.ideal('f', H);
const STD = K.P.japanStandardBmi.value;
const x: PageText = {
  slug: 'ideal-weight-for-women', nav: '女性の標準体重', card: '身長145〜175cmの女性の標準体重と範囲',
  title: '標準体重 女性 2026｜身長別の標準体重と美容体重との違い',
  description: '女性の標準体重（2026年版）を身長145〜175cmで一覧に。BMI 22の標準体重、海外の理想体重式、日本とアジアの普通体重の範囲、やせすぎへの注意をまとめました。',
  h1: '女性の標準体重',
  intro: '身長を入れると、女性の標準体重（BMI 22）、四つの理想体重の式、その周りの普通体重の範囲がわかります。',
  resume: `例として身長${K.cm(H)}の女性では、日本の標準体重（BMI ${STD}）は${K.kg(f.standard22)}です。海外の四つの理想体重の式は${K.kg(f.min)}から${K.kg(f.max)}、平均${K.kg(f.mean)}を示します。普通体重の範囲はそれよりずっと広く、日本肥満学会とWHOの基準では${K.wRange(f.healthy.min, f.healthy.max)}、WHOのアジア向けの目安では${K.wRange(K.healthy('whoAsia', H).min, K.healthy('whoAsia', H).max)}です。標準体重の式は男女共通ですが、海外の女性用の式は男性より低い基礎体重から始まり、Devine式では5フィートで${K.P.ideal.formulas.devine.f[0]}kg（男性は${K.P.ideal.formulas.devine.m[0]}kg）、Robinson式、Miller式、Hamwi式では1インチごとの加算もやや少なくなっています。これらは数十年前に薬の量や保険の体重表のために作られたもので、年齢、出産の経験、筋肉量は考慮していません。体重が普通体重の範囲内にあれば、標準体重より重くても、医学的にそこへ合わせる理由はありません。反対に、インターネットでよく見かける「美容体重」や「モデル体重」は公的な基準ではなく、BMIに直すと低体重（やせ）の範囲に入るものもあるので注意が必要です。`,
  faqs: [
    { q: '身長160cmの女性の標準体重は何kgですか？', a: `身長${K.cm(160)}の標準体重（BMI ${STD}）は${K.kg(K.standardWeight(160))}です。日本肥満学会の普通体重の範囲は${K.wRange(K.healthy('japan', 160).min, K.healthy('japan', 160).max)}、海外の四つの式は${K.wRange(K.ideal('f', 160).min, K.ideal('f', 160).max)}を示します。範囲の中であれば、標準体重ちょうどでなくても健康的な体重です。数字に合わせて無理に減量する必要はありません。` },
    { q: '50歳を過ぎたら女性の標準体重は変わりますか？', a: `標準体重や式そのものは年齢で変わりません。ただし日本の目標とするBMIは、下限が50歳で${K.dec(K.japanTarget(40)!.min, 1)}から${K.dec(K.japanTarget(55)!.min, 1)}へ、65歳で${K.dec(K.japanTarget(70)!.min, 1)}へと上がり、健康的な範囲が数キログラム上にずれます。年をとってからの少し多めの体重は骨や筋力を守るので、65歳の女性が30歳のころの体重に合わせる必要はありません。` },
    { q: '美容体重やシンデレラ体重を目指しても大丈夫ですか？', a: `これらはインターネットや雑誌で広まった呼び名で、厚生労働省や日本肥満学会の基準ではありません。中には、BMIに直すと${K.dec(K.P.norms.japan.bands[0].upTo as number, 1)}を下回り、日本の判定で低体重（やせ）に入るものもあります。やせすぎは月経の乱れや骨量の低下につながることがあります。見た目の目標を考える前に、普通体重の範囲にいるかを確認し、気になる場合は医師に相談してください。` },
  ],
  body: (h) => {
    const hs = [145, 148, 150, 153, 155, 158, 160, 163, 165, 168, 170, 175];
    const rows = hs.map((c) => { const r = h.ideal('f', c); return [h.cm(c), h.kg(r.standard22), h.wRange(r.min, r.max), h.wRange(r.healthy.min, r.healthy.max), h.kg(h.healthy('whoAsia', c).max)]; });
    return `
<h2>女性の身長別の標準体重</h2>
<p>身長${h.cm(145)}から${h.cm(175)}まで、標準体重（BMI ${h.P.japanStandardBmi.value}）、四つの理想体重の式の幅、日本肥満学会の普通体重の範囲、アジア向けの目安での普通体重の上限を並べました。</p>
${h.table(['身長', '標準体重', '理想体重の式（4式）', '普通体重（日本）', '上限（アジアの目安）'], rows, '女性：BMI 22、Devine・Robinson・Miller・Hamwi', ['l', 'r', 'r', 'r', 'r'])}
<h2>女性用の四つの式のふるまい</h2>
<p>5フィート（約${h.cm(h.P.ideal.baseInches * h.P.ideal.inchCm)}）では、Miller式が${h.kg(h.idealOne('miller', 'f', 60 * h.P.ideal.inchCm))}と最も高く、Devine式とHamwi式は約${h.kg(h.idealOne('devine', 'f', 60 * h.P.ideal.inchCm))}と最も低くなります。身長が高くなるとDevine式とHamwi式が速く増えるので、背の高い女性ではこの二つが最も高い数字になり、Robinson式とMiller式は増え方がゆるやかです。${h.cm(h.P.ideal.baseInches * h.P.ideal.inchCm)}より低い身長は式の想定外で、低すぎる数字が出やすいため、日本人女性の多くにとっては標準体重と普通体重の範囲のほうが信頼できる目安です。</p>
<h2>やせすぎにも注意</h2>
<p>日本の判定では、BMIが${h.dec(h.P.norms.japan.bands[0].upTo as number, 1)}未満は低体重（やせ）です。身長${h.cm(158)}なら${h.kg(h.weightBelow(h.P.norms.japan.bands[0].upTo as number, 158))}以下がそれにあたります。厚生労働省の${h.src('japan-dri-2025', '食事摂取基準（2025年版）')}が若い世代の目標とするBMIの下限を${h.dec(h.japanTarget(30)!.min, 1)}としているのは、この線を下回らないことを大切にしているからです。標準体重より軽いこと自体が「理想」なのではありません。</p>
<h2>妊娠、授乳、更年期</h2>
<p>妊娠中は標準体重も理想体重も意味を持ちません。妊娠前のBMIが、医師や助産師が見込む体重増加の基準になります。出産後に範囲に戻るまでには数か月かかるのがふつうです。更年期の前後には体重が数キログラム増え、おなかまわりに移りやすくなります。式はそれを捉えられませんが、腹囲は捉えます。この時期は一つの数字より、腹囲を身長の半分未満に保つことのほうがよい目標になります。</p>
<h2>アジア向けの目安で見ると</h2>
<p>アジア向けの目安を使うと、普通体重の上限は低くなります。身長${h.cm(155)}では${h.kg(h.healthy('japan', 155).max)}ではなく${h.kg(h.healthy('whoAsia', 155).max)}です。四つの式はもともと民族のデータで作られていないので、ほとんど変わりません。女性のBMIの基準については${h.a('bmi-women', '女性のBMI')}で詳しく説明しています。</p>
<p>ここでの結果が今の体重と大きく離れている場合は、目標を決める前に医師や管理栄養士に相談してください。それぞれの式の由来は${h.a('ideal-weight', '標準体重・理想体重の計算')}にあります。</p>`;
  },
  toolArg: { h: 158 },
};
export default x;
