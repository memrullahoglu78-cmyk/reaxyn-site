'use client';
import { Logo } from './Logo';
import { useQuote } from './QuoteProvider';
import { RequestForm, Field } from './RequestForm';
import type { Dict } from '@/lib/i18n';

export function QuotePage({ d, email }: { d: Dict; email: string }) {
  const { items, setQty, remove, clear } = useQuote();
  return (
    <div className="two-col">
      <div>
        {items.length === 0 ? <div className="empty"><span className="empty-mark"><Logo height={56} /></span>{d.quoteEmpty}</div> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>{d.catNo}</th><th>{d.product}</th><th>{d.packSize}</th><th>{d.quantity}</th><th><span className="sr-only">{d.remove}</span></th></tr></thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={`${it.code}-${it.size}`}>
                    <td>{it.code}</td><td>{it.name}</td><td>{it.size}</td>
                    <td><input aria-label={d.quantity} className="qty" type="number" min={1} value={it.qty} onChange={(e) => setQty(i, Number(e.target.value))} /></td>
                    <td><button className="link-btn" onClick={() => remove(i)}>{d.remove}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div className="panel">
        <RequestForm kind="quote" email={email} labels={d} extra={() => ({ items })} onSent={clear}>
          <Field id="name" label={d.name} required />
          <Field id="institution" label={d.institution} required />
          <Field id="email" label={d.email} type="email" required />
          <Field id="phone" label={d.phone} type="tel" />
          <Field id="notes" label={d.notes} textarea />
        </RequestForm>
      </div>
    </div>
  );
}
