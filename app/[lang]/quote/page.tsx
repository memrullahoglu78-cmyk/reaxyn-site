import type { Metadata } from 'next';
import { QuotePage } from '@/components/QuotePage';
import { company, t, type Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  return { title: t((await params).lang).quoteTitle, robots: { index: false } };
}
export default async function Quote({ params }: { params: Promise<{ lang: Lang }> }) {
  const d = t((await params).lang);
  return (
    <div className="container section">
      <h1 className="page-title">{d.quoteTitle}</h1>
      <QuotePage d={d} email={company.email} />
    </div>
  );
}
