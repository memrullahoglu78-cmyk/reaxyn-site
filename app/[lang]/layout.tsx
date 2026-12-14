import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Logo } from '@/components/Logo';
import { QuoteProvider } from '@/components/QuoteProvider';
import { company, isLang, langs, SITE_VERSION, t } from '@/lib/i18n';
import { getCategories, getProducts } from '@/lib/catalog';
import '../globals.css';

export const dynamicParams = false;
export function generateStaticParams() { return langs.map((lang) => ({ lang })); }

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const d = t(isLang(lang) ? lang : 'tr');
  return {
    title: { default: `REAXYN | ${d.tagline}`, template: '%s | REAXYN' },
    description: d.heroText,
    icons: { icon: '/favicon.svg' },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  const products = getProducts();
  const menu = getCategories().map((c) => ({
    slug: c.slug,
    name: c.name[lang],
    products: products.filter((p) => p.category === c.slug).map((p) => ({
      code: p.code, cas: p.cas, structure: p.structure,
      name: p.name[lang].split(' (')[0],
    })),
  }));
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <QuoteProvider>
          <Header lang={lang} d={d} menu={menu} />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-row">
              <div><div className="footer-brand"><Logo height={30} color="#FFFFFF" dotColor="#FDBA74" /><span>REAXYN</span></div><div>Fine chemicals, custom synthesis &amp; consulting</div><div className="site-version">{d.version} {SITE_VERSION}</div></div>
              <div><div className="footer-head">{d.contactTitle}</div><div><a href={`mailto:${company.email}`}>{company.email}</a> · {company.phone}</div><div>{company.address}</div></div>
              <div>
                <div className="footer-head">{d.legal}</div>
                {Object.entries(d.legalDocs).map(([slug, label]) => (
                  <div key={slug}><Link href={`/${lang}/legal/${slug}/`}>{label}</Link></div>
                ))}
              </div>
            </div>
          </footer>
        </QuoteProvider>
      </body>
    </html>
  );
}
