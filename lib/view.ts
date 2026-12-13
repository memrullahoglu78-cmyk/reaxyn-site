import type { Product } from './catalog';
import { t, type Lang } from './i18n';

export const formatPrice = (n: number | null, lang: Lang) =>
  n == null ? t(lang).onRequest : new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { style: 'currency', currency: 'TRY' }).format(n);

export function toCard(p: Product, lang: Lang) {
  const priced = p.sizes.filter((s) => s.priceTry != null);
  const min = priced.length ? Math.min(...priced.map((s) => s.priceTry as number)) : null;
  return {
    code: p.code,
    name: p.name[lang],
    cas: p.cas,
    purity: p.purity,
    sizes: p.sizes.map((s) => s.size),
    fromPrice: min == null ? t(lang).onRequest : formatPrice(min, lang),
    searchText: [p.code, p.name.tr, p.name.en, p.cas, p.formula].join(' ').toLowerCase(),
  };
}
