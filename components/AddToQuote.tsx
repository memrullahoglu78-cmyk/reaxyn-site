'use client';
import { useState } from 'react';
import { useQuote } from './QuoteProvider';

export function AddToQuote({ code, name, sizes, labels }: {
  code: string; name: string;
  sizes: { size: string; price: string }[];
  labels: { add: string; added: string; packSize: string };
}) {
  const { add } = useQuote();
  const [size, setSize] = useState(sizes[0]?.size ?? '');
  const [done, setDone] = useState(false);
  return (
    <div className="add-quote">
      <fieldset className="sizes">
        <legend className="sr-only">{labels.packSize}</legend>
        {sizes.map((s) => (
          <label key={s.size} className={s.size === size ? 'size selected' : 'size'}>
            <input type="radio" name={`size-${code}`} value={s.size} checked={s.size === size} onChange={() => setSize(s.size)} />
            <span>{s.size}</span><span className="price">{s.price}</span>
          </label>
        ))}
      </fieldset>
      <button className="btn dark" onClick={() => { add({ code, name, size }); setDone(true); setTimeout(() => setDone(false), 1500); }}>
        {done ? labels.added : labels.add}
      </button>
    </div>
  );
}
