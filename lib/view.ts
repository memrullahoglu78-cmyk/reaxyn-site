import type { Product } from './catalog';
import { t, type Lang } from './i18n';

export const formatPrice = (n: number | null, lang: Lang, currency = 'EUR') =>
  n == null ? t(lang).onRequest : new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { style: 'currency', currency }).format(n);

export function toCard(p: Product, lang: Lang) {
  const priced = p.sizes.filter((s) => s.price != null);
  const cheapest = priced.sort((a, b) => (a.price as number) - (b.price as number))[0];
  return {
    code: p.code,
    name: p.name[lang],
    cas: p.cas,
    purity: p.purity[lang],
    structure: p.structure,
    sizes: p.sizes.map((s) => s.size),
    fromPrice: cheapest ? `${cheapest.size}: ${formatPrice(cheapest.price, lang, cheapest.currency)}` : t(lang).onRequest,
    searchText: [p.code, p.name.tr, p.name.en, p.cas, p.formula].join(' ').toLowerCase(),
  };
}
