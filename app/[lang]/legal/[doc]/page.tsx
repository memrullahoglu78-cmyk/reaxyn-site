import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dict, langs, t, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => Object.keys(dict[lang].legalDocs).map((doc) => ({ lang, doc })));
}
type Doc = keyof (typeof dict)['tr']['legalDocs'];
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; doc: string }> }): Promise<Metadata> {
  const { lang, doc } = await params;
  return { title: t(lang).legalDocs[doc as Doc] };
}
export default async function Legal({ params }: { params: Promise<{ lang: Lang; doc: string }> }) {
  const { lang, doc } = await params;
  const d = t(lang);
  const title = d.legalDocs[doc as Doc];
  if (!title) notFound();
  return (
    <div className="container section narrow">
      <h1 className="page-title">{title}</h1>
      <p className="muted">{d.legalPlaceholder}</p>
    </div>
  );
}
