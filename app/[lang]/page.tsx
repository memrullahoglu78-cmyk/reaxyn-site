import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/catalog';
import { t, type Lang } from '@/lib/i18n';
import { toCard } from '@/lib/view';
import { ProductCard } from '@/components/ProductCard';
import { Logo } from '@/components/Logo';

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
          <div className="hero-art"><Logo height={260} color="#94A3B8" dotColor="var(--accent)" title="REAXYN" /></div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head"><h2>{d.categories}</h2><Link href={`/${lang}/catalog/`} className="accent-link">{d.allCatalog}</Link></div>
        <div className="grid cats">
          {cats.map((c) => (
            <Link key={c.slug} href={`/${lang}/catalog/${c.slug}/`} className={c.image ? 'card cat-card has-img' : 'card cat-card'}>
              {c.image && <img src={c.image[lang]} alt="" className="cat-img" />}
              <div className="title">{c.name[lang]}</div><div className="muted">{c.desc[lang]}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="fluo-band">
        <img src="/illustrations/fluorescent-cells-home.svg" alt="" className="fluo-bg" />
        <div className="container fluo-content">
          <p className="kicker light">{d.fluoKicker}</p>
          <h2>{d.fluoTitle}</h2>
          <p className="fluo-text">{d.fluoText}</p>
          <ul className="apps">{(cats.find((c) => c.slug === 'fluorescent-dyes')?.apps[lang] ?? []).map((a) => <li key={a}>{a}</li>)}</ul>
          <Link href={`/${lang}/catalog/fluorescent-dyes/`} className="btn accent">{d.fluoCta}</Link>
          <p className="fluo-note">{d.illustrationNote}</p>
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
