'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { MenuCategory } from './CatalogMenu';

// Catalog page left list: clicking a category opens its products right under it.
export function CatSidebar({ lang, categories, current, allLabel, seeAllLabel, emptyLabel, label }: {
  lang: string; categories: MenuCategory[]; current?: string;
  allLabel: string; seeAllLabel: string; emptyLabel: string; label: string;
}) {
  const [open, setOpen] = useState<string[]>(current ? [current] : []);
  const toggle = (slug: string) => setOpen((o) => (o.includes(slug) ? o.filter((s) => s !== slug) : [...o, slug]));
  return (
    <aside className="cat-nav" aria-label={label}>
      <Link href={`/${lang}/catalog/`} className={!current ? 'cat-row active' : 'cat-row'}>{allLabel}</Link>
      {categories.map((c) => {
        const isOpen = open.includes(c.slug);
        return (
          <div key={c.slug} className="cat-group">
            <button className={c.slug === current ? 'cat-row current' : 'cat-row'} aria-expanded={isOpen}
              aria-controls={`cat-${c.slug}`} onClick={() => toggle(c.slug)}>
              <span>{c.name}</span>
              <span className="cat-meta">{c.products.length}
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={isOpen ? 'chev up' : 'chev'}><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
              </span>
            </button>
            {isOpen && (
              <ul id={`cat-${c.slug}`} className="cat-products">
                {c.products.length === 0 && <li className="muted small">{emptyLabel}</li>}
                {c.products.map((p) => (
                  <li key={p.code}><Link href={`/${lang}/product/${p.code.toLowerCase()}/`}>{p.name}</Link></li>
                ))}
                {c.products.length > 0 && c.slug !== current && (
                  <li><Link href={`/${lang}/catalog/${c.slug}/`} className="see-all">{seeAllLabel}</Link></li>
                )}
              </ul>
            )}
          </div>
        );
      })}
    </aside>
  );
}
