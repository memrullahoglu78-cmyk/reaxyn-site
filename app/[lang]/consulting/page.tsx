import type { Metadata } from 'next';
import { ServiceForm } from '@/components/ServicePage';
import { company, t, type Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const d = t((await params).lang);
  return { title: d.nav.consulting };
}
export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const d = t((await params).lang);
  return (
    <div className="container section two-col">
      <div><p className="kicker">{d.consultingKicker}</p><h1 className="page-title">{d.consultingTitle}</h1><p className="lead-dark">{d.consultingText}</p></div>
      <div className="panel"><h2 className="small-head">{d.consultingFormTitle}</h2><ServiceForm kind="consulting" d={d} email={company.email} /></div>
    </div>
  );
}
