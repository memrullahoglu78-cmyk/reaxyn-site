import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddToQuote } from '@/components/AddToQuote';
import { getCategories, getProduct, getProducts } from '@/lib/catalog';
import { company, langs, t, type Lang } from '@/lib/i18n';
import { formatPrice } from '@/lib/view';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => getProducts().map((p) => ({ lang, code: p.code.toLowerCase() })));
}
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; code: string }> }): Promise<Metadata> {
  const { lang, code } = await params;
  const p = getProduct(code);
  return p ? { title: `${p.name[lang]} (${p.cas})`, description: p.description[lang] } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ lang: Lang; code: string }> }) {
  const { lang, code } = await params;
  const p = getProduct(code);
  if (!p) notFound();
  const d = t(lang);
  const cat = getCategories().find((c) => c.slug === p.category);
  const specs: [string, string][] = [[d.catNo, p.code], [d.cas, p.cas], [d.formula, p.formula], [d.mw, p.mw ? `${p.mw} g/mol` : ''], [d.purity, p.purity[lang]]];
  return (
    <div className="container section">
      <nav className="crumbs" aria-label="breadcrumb">
        <Link href={`/${lang}/catalog/`}>{d.nav.catalog}</Link>
        {cat && <> / <Link href={`/${lang}/catalog/${cat.slug}/`}>{cat.name[lang]}</Link></>}
      </nav>
      <div className="two-col">
        <div>
          <h1 className="page-title">{p.name[lang]}</h1>
          {p.structure && <img className="structure-lg" src={p.structure} alt={`${p.name[lang]}: ${d.structure}`} />}
          <p className="lead-dark">{p.description[lang]}</p>
          <dl className="specs">
            {specs.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {p.restricted && <p className="notice warn">{d.restricted}</p>}
          <h2 className="small-head">{d.documents}</h2>
          <ul className="docs">
            <li>{d.sds}: <a href={`mailto:${company.email}?subject=SDS ${p.code}`}>{d.docsOnRequest}</a></li>
            <li>{d.coa}: <a href={`mailto:${company.email}?subject=CoA ${p.code}`}>{d.docsOnRequest}</a></li>
          </ul>
        </div>
        <div className="panel">
          <AddToQuote code={p.code} name={p.name[lang]}
            sizes={p.sizes.map((s) => ({ size: s.size, price: formatPrice(s.price, lang, s.currency) }))}
            labels={{ add: d.addToQuote, added: d.added, packSize: d.packSize }} />
        </div>
      </div>
    </div>
  );
}
