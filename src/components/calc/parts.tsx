/** Shared pieces of the calculators: result card, breakdown rows, toggles, share link. */
import { useState } from 'react';
import { encodeState } from '../../lib/url-state';
import type { Lang } from '../../lib/format';

/** Two to four options filling the whole frame (RECETTE §10.3). */
export function Choice<T extends string>({ id, label, value, options, onChange }: { id: string; label: string; value: T; options: Array<{ value: T; label: string }>; onChange: (v: T) => void }) {
  return (
    <div className="grid grid-rows-subgrid row-span-3 content-start gap-y-0">
      <span id={`${id}-l`} className="mb-1 block text-sm font-medium text-navy-700">{label}</span>
      <div role="group" aria-labelledby={`${id}-l`} className="grid min-h-12 grid-flow-col auto-cols-fr overflow-hidden rounded-lg border border-navy-300">
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
            className={`h-full px-2 py-1 text-sm font-medium leading-tight ${value === o.value ? 'bg-accent-700 text-white' : 'bg-white text-navy-700 hover:bg-navy-50'}`}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

const SHARE = {
  en: { copied: 'Link copied', copy: 'Copy share link', print: 'Print', how: 'How this is computed' },
  es: { copied: 'Enlace copiado', copy: 'Copiar el enlace', print: 'Imprimir', how: 'Cómo se calcula' },
  ar: { copied: 'نُسخ الرابط', copy: 'نسخ رابط المشاركة', print: 'طباعة', how: 'طريقة الحساب' },
  ja: { copied: 'リンクをコピーしました', copy: '共有リンクをコピー', print: '印刷', how: '計算方法' },
};
export function ShareRow({ methodHref, note, values, lang = 'en' }: { values: Record<string, string | number>; methodHref?: string; note?: string; lang?: Lang }) {
  const [copied, setCopied] = useState(false);
  const s = SHARE[lang];
  const copy = () => { try { navigator.clipboard?.writeText(`${window.location.origin}${window.location.pathname}?${encodeState(values)}`); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* no clipboard */ } };
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-navy-600">
      <button type="button" onClick={copy} className="underline hover:text-navy-900">{copied ? s.copied : s.copy}</button>
      <button type="button" onClick={() => window.print()} className="underline hover:text-navy-900">{s.print}</button>
      {methodHref && <a href={methodHref} className="underline hover:text-navy-900">{s.how}</a>}
      {note && <span>{note}</span>}
    </div>
  );
}
