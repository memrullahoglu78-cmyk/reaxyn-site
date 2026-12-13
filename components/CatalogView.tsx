import { getCategories, getProducts } from '@/lib/catalog';
import { t, type Lang } from '@/lib/i18n';
import { toCard } from '@/lib/view';
import { CatalogBrowser } from './CatalogBrowser';
import { CatSidebar } from './CatSidebar';

export function CatalogView({ lang, category }: { lang: Lang; category?: string }) {
  const d = t(lang);
  const cats = getCategories();
  const current = cats.find((c) => c.slug === category);
  const products = getProducts();
  const items = products.filter((p) => !category || p.category === category).map((p) => toCard(p, lang));
  return (
    <div className="container section catalog">
      <CatSidebar lang={lang} label={d.categories} current={category} allLabel={d.all}
        seeAllLabel={d.seeAll} emptyLabel={d.menuEmpty}
        categories={cats.map((c) => ({
          slug: c.slug, name: c.name[lang],
          products: products.filter((p) => p.category === c.slug).map((p) => ({ code: p.code, cas: p.cas, structure: p.structure, name: p.name[lang].split(' (')[0] })),
        }))} />
      <div className="catalog-main">
        {current?.image ? (
          <figure className={current.theme === 'light' ? 'cat-banner light' : 'cat-banner'}>
            <img src={current.image[lang]} alt="" />
            <div className="cat-banner-text">
              <h1 className="page-title">{current.name[lang]}</h1>
              <p>{current.desc[lang]}</p>
              {current.apps[lang].length > 0 && (
                <ul className="apps" aria-label={d.applications}>{current.apps[lang].map((a) => <li key={a}>{a}</li>)}</ul>
              )}
            </div>
            {current.slug === 'fluorescent-dyes' && <figcaption>{d.illustrationNote}</figcaption>}
          </figure>
        ) : (
          <>
            <h1 className="page-title">{current ? current.name[lang] : d.nav.catalog}</h1>
            {current && <p className="muted">{current.desc[lang]}</p>}
          </>
        )}
        <CatalogBrowser items={items} lang={lang} labels={d} />
      </div>
    </div>
  );
}
