import type { Metadata } from 'next';
import { CatalogView } from '@/components/CatalogView';
import { t, type Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  return { title: t((await params).lang).nav.catalog };
}
export default async function Catalog({ params }: { params: Promise<{ lang: Lang }> }) {
  return <CatalogView lang={(await params).lang} />;
}
