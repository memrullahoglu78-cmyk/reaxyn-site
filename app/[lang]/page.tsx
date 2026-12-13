import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/catalog';
import { t, type Lang } from '@/lib/i18n';
import { toCard } from '@/lib/view';
import { ProductCard } from '@/components/ProductCard';

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = t(lang);
  const cats = getCategories();
  const featured = getProducts().slice(0, 4).map((p) => toCard(p, lang));
  return (
    <>
      <section className="hero">
        <div className="container hero-row">
          <div className="hero-text">
            <p className="kicker light" lang="en">{d.tagline}</p>
            <h1>{d.heroTitle}</h1>
            <p className="lead">{d.heroText}</p>
            <form className="hero-search" action={`/${lang}/catalog/`}>
              <label htmlFor="hero-q" className="sr-only">{d.search}</label>
              <input id="hero-q" name="q" placeholder={d.searchPlaceholder} />
              <button className="btn accent">{d.search}</button>
            </form>
            <div className="hero-links">
              <Link href={`/${lang}/custom-synthesis/`}>{d.ctaSynthesis}</Link>
              <Link href={`/${lang}/consulting/`} className="muted-link">{d.ctaConsulting}</Link>
            </div>
          </div>
          <svg className="hero-art" viewBox="0 0 360 320" role="img" aria-label="Molecule">
            <g fill="none" stroke="#475569" strokeWidth="2.5">
              <polygon points="120,60 172,90 172,150 120,180 68,150 68,90" />
              <polygon points="172,150 224,120 276,150 276,210 224,240 172,210" />
              <line x1="120" y1="60" x2="120" y2="14" /><line x1="276" y1="210" x2="322" y2="236" />
              <line x1="224" y1="240" x2="224" y2="290" /><line x1="80" y1="96" x2="80" y2="144" />
              <line x1="186" y1="208" x2="186" y2="156" />
            </g>
            <g fill="none" stroke="var(--accent)" strokeWidth="3">
              <line x1="236" y1="128" x2="270" y2="148" /><line x1="236" y1="232" x2="270" y2="212" />
            </g>
            <circle cx="120" cy="14" r="9" fill="var(--accent)" />
            <circle cx="322" cy="236" r="9" fill="#FDBA74" />
            <circle cx="224" cy="290" r="9" fill="#94A3B8" />
          </svg>
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><h2>{d.categories}</h2><Link href={`/${lang}/catalog/`} className="accent-link">{d.allCatalog}</Link></div>
        <div className="grid cats">
          {cats.map((c) => (
            <Link key={c.slug} href={`/${lang}/catalog/${c.slug}/`} className="card cat-card">
              <div className="title">{c.name[lang]}</div><div className="muted">{c.desc[lang]}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2>{d.featured}</h2>
        <div className="grid products">{featured.map((p) => <ProductCard key={p.code} p={p} lang={lang} labels={d} />)}</div>
      </section>

      <section className="band">
        <div className="container grid services">
          <div className="service">
            <p className="kicker">{d.synthesisKicker}</p><h3>{d.synthesisTitle}</h3><p className="muted">{d.synthesisText}</p>
            <Link href={`/${lang}/custom-synthesis/`} className="btn accent">{d.synthesisCta}</Link>
          </div>
          <div className="service">
            <p className="kicker">{d.consultingKicker}</p><h3>{d.consultingTitle}</h3><p className="muted">{d.consultingText}</p>
            <Link href={`/${lang}/consulting/`} className="btn dark">{d.consultingCta}</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>{d.howTitle}</h2>
        <div className="grid steps">
          {d.steps.map(([title, text], i) => (
            <div key={title}><div className="step-num">0{i + 1}</div><div className="step-title">{title}</div><div className="muted">{text}</div></div>
          ))}
        </div>
      </section>
    </>
  );
}
