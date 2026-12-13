import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CatalogView } from '@/components/CatalogView';
import { getCategories } from '@/lib/catalog';
import { langs, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => getCategories().map((c) => ({ lang, category: c.slug })));
}
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; category: string }> }): Promise<Metadata> {
  const { lang, category } = await params;
  return { title: getCategories().find((c) => c.slug === category)?.name[lang] };
}
export default async function CategoryPage({ params }: { params: Promise<{ lang: Lang; category: string }> }) {
  const { lang, category } = await params;
  if (!getCategories().some((c) => c.slug === category)) notFound();
  return <CatalogView lang={lang} category={category} />;
}
