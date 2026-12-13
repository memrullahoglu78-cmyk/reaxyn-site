import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/catalog';
import { t, type Lang } from '@/lib/i18n';
import { toCard } from '@/lib/view';
import { CatalogBrowser } from './CatalogBrowser';

export function CatalogView({ lang, category }: { lang: Lang; category?: string }) {
  const d = t(lang);
  const cats = getCategories();
  const current = cats.find((c) => c.slug === category);
  const items = getProducts().filter((p) => !category || p.category === category).map((p) => toCard(p, lang));
  return (
    <div className="container section catalog">
      <aside className="cat-nav" aria-label={d.categories}>
        <Link href={`/${lang}/catalog/`} className={!category ? 'active' : ''}>{d.all}</Link>
        {cats.map((c) => (
          <Link key={c.slug} href={`/${lang}/catalog/${c.slug}/`} className={c.slug === category ? 'active' : ''}>{c.name[lang]}</Link>
        ))}
      </aside>
      <div className="catalog-main">
        <h1 className="page-title">{current ? current.name[lang] : d.nav.catalog}</h1>
        {current && <p className="muted">{current.desc[lang]}</p>}
        <CatalogBrowser items={items} lang={lang} labels={d} />
      </div>
    </div>
  );
}
