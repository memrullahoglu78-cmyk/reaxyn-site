import type { Metadata } from 'next';
import { ServiceForm } from '@/components/ServicePage';
import { company, t, type Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const d = t((await params).lang);
  return { title: d.nav.synthesis };
}
export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const d = t((await params).lang);
  return (
    <div className="container section two-col">
      <div><p className="kicker">{d.synthesisKicker}</p><h1 className="page-title">{d.synthesisTitle}</h1><p className="lead-dark">{d.synthesisText}</p></div>
      <div className="panel"><h2 className="small-head">{d.synthesisFormTitle}</h2><ServiceForm kind="synthesis" d={d} email={company.email} /></div>
    </div>
  );
}
