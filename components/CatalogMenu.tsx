'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export type MenuCategory = {
  slug: string;
  name: string;
  products: { code: string; name: string; cas: string; structure: string | null }[];
};

// "Katalog" button that opens a panel: categories on the left,
// the selected category's products (with structures) on the right.
export function CatalogMenu({ lang, label, allLabel, emptyLabel, categories, onNavigate }: {
  lang: string; label: string; allLabel: string; emptyLabel: string;
  categories: MenuCategory[]; onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(categories[0]?.slug);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const close = () => { setOpen(false); onNavigate?.(); };
  const cat = categories.find((c) => c.slug === active);

  return (
    <div className="catmenu" ref={ref}>
      <button className={open ? 'catmenu-btn open' : 'catmenu-btn'} aria-expanded={open} aria-controls="catmenu-panel" onClick={() => setOpen(!open)}>
        {label}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {open && (
        <div id="catmenu-panel" className="catmenu-panel">
          <ul className="catmenu-cats">
            {categories.map((c) => (
              <li key={c.slug}>
                <button className={c.slug === active ? 'active' : ''} aria-expanded={c.slug === active}
                  onClick={() => setActive(c.slug)} onMouseEnter={() => setActive(c.slug)}>
                  <span>{c.name}</span><span className="count">{c.products.length}</span>
                </button>
              </li>
            ))}
            <li><Link href={`/${lang}/catalog/`} className="catmenu-all" onClick={close}>{allLabel}</Link></li>
          </ul>
          <div className="catmenu-products">
            {cat && (
              <>
                <Link href={`/${lang}/catalog/${cat.slug}/`} className="catmenu-head" onClick={close}>{cat.name} →</Link>
                {cat.products.length === 0 ? <p className="muted">{emptyLabel}</p> : (
                  <div className="catmenu-grid">
                    {cat.products.map((p) => (
                      <Link key={p.code} href={`/${lang}/product/${p.code.toLowerCase()}/`} className="catmenu-item" onClick={close}>
                        {p.structure ? <img src={p.structure} alt="" loading="lazy" /> : <span className="noimg" />}
                        <span className="txt"><span className="nm">{p.name}</span><span className="cas">CAS {p.cas}</span></span>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
