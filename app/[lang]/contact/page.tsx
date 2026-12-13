import type { Metadata } from 'next';
import { ServiceForm } from '@/components/ServicePage';
import { company, t, type Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const d = t((await params).lang);
  return { title: d.contactTitle };
}
export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const d = t((await params).lang);
  return (
    <div className="container section two-col">
      <div><h1 className="page-title">{d.contactTitle}</h1><p className="lead-dark"><a href={`mailto:${company.email}`}>{company.email}</a><br />{company.phone}<br />{company.address}</p></div>
      <div className="panel"><h2 className="small-head">{d.contactTitle}</h2><ServiceForm kind="contact" d={d} email={company.email} /></div>
    </div>
  );
}
