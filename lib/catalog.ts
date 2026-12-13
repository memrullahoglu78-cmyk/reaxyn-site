import fs from 'node:fs';
import path from 'node:path';
import { parseCsv } from './csv';
import type { Lang } from './i18n';

export type Category = { slug: string; name: Record<Lang, string>; desc: Record<Lang, string>; image: Record<Lang, string> | null; theme: 'light' | 'dark'; apps: Record<Lang, string[]> };
export type PackSize = { size: string; price: number | null; currency: string };
export type Product = {
  code: string;
  category: string;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  cas: string;
  smiles: string;
  structure: string | null;
  formula: string;
  mw: string;
  purity: Record<Lang, string>;
  sizes: PackSize[];
  restricted: boolean;
};

const dataDir = path.join(process.cwd(), 'data');
const read = (f: string) => parseCsv(fs.readFileSync(path.join(dataDir, f), 'utf8'));

export function getCategories(): Category[] {
  return read('categories.csv').map((r) => ({
    slug: r.slug,
    name: { tr: r.name_tr, en: r.name_en },
    desc: { tr: r.desc_tr, en: r.desc_en },
    image: r.image ? { tr: r.image.replace('{lang}', 'tr'), en: r.image.replace('{lang}', 'en') } : null,
    theme: r.theme === 'light' ? 'light' : 'dark',
    apps: { tr: (r.apps_tr || '').split('|').filter(Boolean), en: (r.apps_en || '').split('|').filter(Boolean) },
  }));
}

export function getProducts(): Product[] {
  return read('products.csv').map((r) => {
    const sizes = r.sizes.split('|').map((s) => s.trim()).filter(Boolean);
    const prices = (r.prices || '').split('|').map((p) => p.trim());
    const currency = (r.currency || 'EUR').toUpperCase();
    return {
      code: r.code,
      category: r.category,
      name: { tr: r.name_tr, en: r.name_en || r.name_tr },
      description: { tr: r.description_tr, en: r.description_en || r.description_tr },
      cas: r.cas,
      smiles: r.smiles || '',
      structure: r.smiles ? `/structures/${r.code.toLowerCase()}.svg` : null,
      formula: r.formula,
      mw: r.mw,
      purity: { tr: r.purity, en: r.purity_en || r.purity },
      sizes: sizes.map((size, i) => ({ size, price: prices[i] ? Number(prices[i].replace(',', '.')) : null, currency })),
      restricted: /^(1|true|evet|yes)$/i.test(r.restricted || ''),
    };
  });
}

export function getProduct(code: string) {
  return getProducts().find((p) => p.code.toLowerCase() === code.toLowerCase());
}
