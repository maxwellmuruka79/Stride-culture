import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatKES } from "@/lib/products";

export function BagDrawer() {
  const { open, setOpen, lines, total, remove } = useCart();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside role="dialog" aria-label="Your bag" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }} className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background">
            <div className="flex items-center justify-between border-b border-border p-6">
              <h2 className="text-2xl font-medium">Your <span className="font-serif italic">bag</span></h2>
              <button onClick={() => setOpen(false)} aria-label="Close bag"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
                  <ShoppingBag className="h-8 w-8" /><p className="text-sm">Your bag is empty. Go find something iconic.</p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {lines.map(({ product: p, qty }) => (
                    <li key={p.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4">
                      <img src={p.image} alt={p.name} className="h-16 w-16 bg-tile object-cover" />
                      <div className="min-w-0"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-xs text-muted-foreground">Qty {qty} · {formatKES(p.price)}</p></div>
                      <button onClick={() => remove(p.id)} className="text-xs text-muted-foreground underline hover:text-foreground">Remove</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-border p-6">
              <div className="flex justify-between text-sm font-semibold"><span>Total</span><span>{formatKES(total)}</span></div>
              <button disabled className="mt-4 w-full rounded-sm bg-primary py-3 text-sm font-semibold text-primary-foreground opacity-60">Checkout via WhatsApp — coming soon</button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
