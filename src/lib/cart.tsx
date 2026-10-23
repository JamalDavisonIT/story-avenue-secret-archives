import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct, effectivePrice } from "./catalog";

export interface CartLine { slug: string; qty: number }

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((s, l) => {
    const p = getProduct(l.slug);
    return p ? s + effectivePrice(p) * l.qty : s;
  }, 0);
}

interface Ctx {
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
}
const CartCtx = createContext<Ctx | null>(null);
const KEY = "sac-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setLines(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { /* ignore */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(lines)); }, [lines, ready]);

  const setQty = (slug: string, qty: number) =>
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.slug !== slug) : ls.map((l) => (l.slug === slug ? { ...l, qty } : l))));
  const add = (slug: string, qty = 1) =>
    setLines((ls) => (ls.some((l) => l.slug === slug) ? ls.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...ls, { slug, qty }]));
  const remove = (slug: string) => setLines((ls) => ls.filter((l) => l.slug !== slug));

  return (
    <CartCtx.Provider value={{ lines, count: lines.reduce((s, l) => s + l.qty, 0), add, setQty, remove }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside provider");
  return c;
};
