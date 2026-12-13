'use client';
import { Logo } from './Logo';
import { useEffect, useMemo, useState } from 'react';
import { ProductCard, type CardProduct } from './ProductCard';

type Item = CardProduct & { searchText: string };

export function CatalogBrowser({ items, lang, labels }: {
  items: Item[]; lang: string;
  labels: { searchPlaceholder: string; results: string; noResults: string; cas: string; purity: string; search: string };
}) {
  const [q, setQ] = useState('');
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('q');
    if (v) setQ(v);
  }, []);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle ? items.filter((p) => p.searchText.includes(needle)) : items;
  }, [q, items]);
  return (
    <div>
      <label htmlFor="catalog-search" className="sr-only">{labels.search}</label>
      <input id="catalog-search" className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.searchPlaceholder} />
      <p className="muted small">{shown.length} {labels.results}</p>
      {shown.length === 0 ? <div className="empty"><span className="empty-mark"><Logo height={56} /></span>{labels.noResults}</div> : (
        <div className="grid products">
          {shown.map((p) => <ProductCard key={p.code} p={p} lang={lang} labels={labels} />)}
        </div>
      )}
    </div>
  );
}
