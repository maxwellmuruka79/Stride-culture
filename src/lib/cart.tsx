import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./products";

type Line = { product: Product; qty: number };
type Cart = {
  lines: Line[];
  count: number;
  total: number;
  add: (p: Product) => void;
  remove: (id: string) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};
const Ctx = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const value = useMemo<Cart>(() => ({
    lines,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.qty * l.product.price, 0),
    add: (p) => setLines((ls) => {
      const f = ls.find((l) => l.product.id === p.id);
      return f ? ls.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { product: p, qty: 1 }];
    }),
    remove: (id) => setLines((ls) => ls.filter((l) => l.product.id !== id)),
    open,
    setOpen,
  }), [lines, open]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
