/**
 * Renders one declarative calculator (src/lib/tool-specs.ts): fields on the left, the result card on the
 * right (data-resultat), folded advanced options, a share link built only when the reader copies it: health values are
 * never written to the page address, where an audience tool could read them.
 * First render = build defaults; after mount, `now` inputs take the visitor's current month and a
 * shared link is read (RECETTE §17.5).
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { EtapeSuivante, Head, Rows, Shell } from './kit';
import { Choice, ShareRow } from './parts';
import { readParams } from '../../lib/url-state';
import { getTool } from '../../lib/tool-specs';
import type { Input, V } from '../../lib/tool-types';
import type { Lang } from '../../lib/format';
import P from '../../data/params-2026.json';

const MORE: Record<Lang, string> = { en: 'More options', es: 'Más opciones', ar: 'خيارات أخرى', ja: 'その他の設定' };
const EXAMPLE: Record<Lang, string> = { en: 'Example figures: type your own.', es: 'Cifras de ejemplo: escriba las suyas.', ar: 'أرقام مثال: اكتب أرقامك.', ja: '例の数値です。ご自身の数値を入れてください。' };
const PRIVATE: Record<Lang, string> = { en: 'Nothing you type leaves your phone or computer.', es: 'Nada de lo que escribe sale de su móvil u ordenador.', ar: 'لا يخرج شيء مما تكتبه من هاتفك أو حاسوبك.', ja: '入力した内容が端末の外に送られることはありません。' };
interface Props { kind: string; arg?: string; methodHref?: string; /** Page linked from the next step. */ nextHref?: string; idPrefix?: string; lang?: Lang }

export default function SpecTool({ kind, arg, methodHref, nextHref, idPrefix = 't', lang = 'en' }: Props) {
  const spec = useMemo(() => getTool(kind, arg ? JSON.parse(arg) : undefined, lang), [kind, arg, lang]);
  const defaults = useMemo(() => Object.fromEntries(spec.inputs.map((i) => [i.id, i.def])) as V, [spec]);
  const [v, setV] = useState<V>(defaults);
  /** Fields the reader changed (or brought in a shared link): until then the result is marked as an example (RECETTE §15.8). */
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const u = readParams(window.location.search);
    const today = new Date();
    const next: V = { ...defaults };
    const fixed: Record<string, unknown> = arg ? JSON.parse(arg) : {};
    for (const i of spec.inputs) if (i.now && fixed[i.id] === undefined) next[i.id] = i.now === 'd' ? today.getDate() : String(i.now === 'm' ? today.getMonth() + 1 : today.getFullYear());
    for (const i of spec.inputs) {
      const x = u.get(i.id);
      if (x === null) continue;
      setTouched((o) => ({ ...o, [i.id]: true }));
      if (i.kind === 'choice' || i.kind === 'select') { if (i.options.some((o) => o.value === x)) next[i.id] = x; }
      else { const f = parseFloat(x); if (!isNaN(f)) next[i.id] = Math.min(f, i.max ?? Infinity); }
    }
    setV(next);
  }, []);
  const out = useMemo(() => spec.run(v), [v, spec]);
  const set = (id: string) => (x: number | string) => { setTouched((o) => ({ ...o, [id]: true })); setV((o) => ({ ...o, [id]: x })); };
  const field = (i: Input) => {
    if (i.showIf && String(v[i.showIf.id]) !== i.showIf.is) return null;
    const id = `${idPrefix}-${i.id}`;
    const cls = i.wide ? 'sm:col-span-2' : '';
    if (i.kind === 'choice') return <div key={i.id} className={`grid grid-rows-subgrid row-span-3 ${cls}`}><Choice id={id} label={i.label} value={String(v[i.id])} options={i.options} onChange={set(i.id)} /></div>;
    if (i.kind === 'select') return <SelectField key={i.id} id={id} label={i.label} value={String(v[i.id])} onChange={set(i.id)} options={i.options} help={i.help} className={cls} />;
    return <NumberField key={i.id} id={id} label={i.label} value={Number(v[i.id])} onChange={set(i.id)} unit={i.unit} max={i.max} decimals={i.decimals} help={i.help} className={cls} lang={lang} />;
  };
  const main = spec.inputs.filter((i) => !i.adv), adv = spec.inputs.filter((i) => i.adv);
  return (
    <Shell id={kind} lang={lang} exemple={{ touched, suppose: kind === 'bmi' && !arg ? P.exemple.description[lang] : undefined, champs: spec.inputs.map((i) => ({ options: i.kind === 'choice' || i.kind === 'select' ? i.options : undefined })) }}
      form={(<>
        {!Object.values(touched).some(Boolean) && <p data-exemple-champs className="text-sm font-semibold text-navy-900">{EXAMPLE[lang]}</p>}
        <div className="grid content-start grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
          {main.map(field)}
          {adv.length > 0 && (
            <details className="sm:col-span-2 rounded-lg border border-navy-200 px-3 py-2">
              <summary className="cursor-pointer text-sm font-medium text-navy-700">{MORE[lang]}</summary>
              <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">{adv.map(field)}</div>
            </details>
          )}
        </div>
        <p className="text-sm text-navy-700">{PRIVATE[lang]}</p>
      </>)}
      result={(<>
        <Head label={out.label} value={out.value} sub={out.sub} />
        {out.alert && <p data-alerte role="note" className="mt-3 border-s-4 border-amber-500 ps-2 text-sm font-semibold text-navy-900">{out.alert}</p>}
        {!(out.rowsInTable && out.table) && <Rows rows={out.rows.map(([l, x]) => [l, x])} />}
        {out.next && <EtapeSuivante texte={out.next} lien={nextHref ? ['', nextHref] : undefined} />}
        {out.note && <p className="mt-3 text-sm text-navy-700" dangerouslySetInnerHTML={{ __html: out.note }} />}
        <ShareRow methodHref={methodHref} lang={lang} values={v as Record<string, string | number>} />
      </>)}
      after={out.table && (
        <div className="mt-5 overflow-x-auto">
          <table className="empile w-full text-sm">
            {out.table.caption && <caption className="mb-2 text-start text-sm text-navy-700">{out.table.caption}</caption>}
            <thead><tr>{out.table.headers.map((h, i) => <th key={h} scope="col" className={`border-b border-navy-200 px-2 py-1.5 font-semibold text-navy-900 ${out.table!.align?.[i] === 'r' ? 'text-end' : 'text-start'}`}>{h}</th>)}</tr></thead>
            <tbody>{out.table.rows.map((r, k) => <tr key={k}>{r.map((c, i) => <td key={i} data-label={out.table!.headers[i]} className={`tabular-nums border-b border-navy-100 px-2 py-1.5 text-navy-800 ${out.table!.align?.[i] === 'r' ? 'text-end' : 'text-start'}`}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )} />
  );
}
