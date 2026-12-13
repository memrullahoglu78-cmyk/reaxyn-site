'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type QuoteItem = { code: string; name: string; size: string; qty: number };
type Ctx = {
  items: QuoteItem[];
  add: (item: Omit<QuoteItem, 'qty'>) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  clear: () => void;
};
const QuoteCtx = createContext<Ctx | null>(null);
const KEY = 'reaxyn-quote';

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
  }, []);
  const save = (next: QuoteItem[]) => { setItems(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const ctx: Ctx = {
    items,
    add: (it) => {
      const i = items.findIndex((x) => x.code === it.code && x.size === it.size);
      if (i >= 0) save(items.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x)));
      else save([...items, { ...it, qty: 1 }]);
    },
    setQty: (i, qty) => save(items.map((x, j) => (j === i ? { ...x, qty: Math.max(1, qty) } : x))),
    remove: (i) => save(items.filter((_, j) => j !== i)),
    clear: () => save([]),
  };
  return <QuoteCtx.Provider value={ctx}>{children}</QuoteCtx.Provider>;
}

export function useQuote() {
  const c = useContext(QuoteCtx);
  if (!c) throw new Error('useQuote outside QuoteProvider');
  return c;
}
