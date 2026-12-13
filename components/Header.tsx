'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from './Logo';
import { CatalogMenu, type MenuCategory } from './CatalogMenu';
import { useQuote } from './QuoteProvider';
import type { Dict, Lang } from '@/lib/i18n';

export function Header({ lang, d, menu }: { lang: Lang; d: Dict; menu: MenuCategory[] }) {
  const pathname = usePathname() || `/${lang}/`;
  const { items } = useQuote();
  const [open, setOpen] = useState(false);
  const other: Lang = lang === 'tr' ? 'en' : 'tr';
  const switchHref = pathname.replace(/^\/(tr|en)(?=\/|$)/, `/${other}`);
  const count = items.reduce((n, x) => n + x.qty, 0);
  const nav = [
    ['custom-synthesis', d.nav.synthesis],
    ['consulting', d.nav.consulting],
    ['about', d.nav.about],
    ['contact', d.nav.contact],
  ];
  return (
    <header className="site-header">
      <div className="container header-row">
        <Link href={`/${lang}/`} className="brand"><Logo height={40} dotColor="var(--accent)" /><span>REAXYN</span></Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{d.menu}</button>
        <nav id="main-nav" aria-label={d.menu} className={open ? 'nav open' : 'nav'}>
          <CatalogMenu lang={lang} label={d.nav.catalog} allLabel={d.allCatalog} emptyLabel={d.menuEmpty} categories={menu} onNavigate={() => setOpen(false)} />
          {nav.map(([slug, label]) => (
            <Link key={slug} href={`/${lang}/${slug}/`} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={d.language}>
            <span className="active">{lang.toUpperCase()}</span>
            <Link href={switchHref} hrefLang={other}>{other.toUpperCase()}</Link>
          </div>
          <Link href={`/${lang}/quote/`} className="quote-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 2h12v20l-6-4-6 4z" /></svg>
            {d.quoteList} ({count})
          </Link>
        </div>
      </div>
    </header>
  );
}
