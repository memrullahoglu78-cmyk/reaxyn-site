import Link from 'next/link';

export type CardProduct = { code: string; name: string; cas: string; purity: string; sizes: string[]; fromPrice: string; structure?: string | null };

export function ProductCard({ p, lang, labels }: { p: CardProduct; lang: string; labels: { cas: string; purity: string } }) {
  return (
    <Link href={`/${lang}/product/${p.code.toLowerCase()}/`} className="card product-card">
      {p.structure && <img className="structure" src={p.structure} alt="" loading="lazy" />}
      <div className="code">{p.code}</div>
      <div className="title">{p.name}</div>
      <div className="meta">{labels.cas}: {p.cas}<br />{labels.purity}: {p.purity}</div>
      <div className="chips">{p.sizes.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      <div className="from-price">{p.fromPrice}</div>
    </Link>
  );
}
