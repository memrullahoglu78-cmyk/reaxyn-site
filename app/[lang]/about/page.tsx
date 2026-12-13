import type { Metadata } from 'next';
import { t, type Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  return { title: t((await params).lang).aboutTitle };
}
export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const d = t((await params).lang);
  return (
    <div className="container section narrow">
      <h1 className="page-title">{d.aboutTitle}</h1>
      <p className="lead-dark">{d.aboutText}</p>
    </div>
  );
}
