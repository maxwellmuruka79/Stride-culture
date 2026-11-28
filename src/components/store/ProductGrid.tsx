import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Plus, Check, ArrowRight } from "lucide-react";
import { formatKES, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

function Card({ p, index }: { p: Product; index: number }) {
  const { add } = useCart();
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-tile">
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {p.tag && <span className="absolute left-3 top-3 bg-card/90 px-2 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.15em]">{p.tag}</span>}
        <button onClick={() => setLiked((v) => !v)} aria-label="Save" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-card/70 backdrop-blur">
          <Heart className={`h-4 w-4 ${liked ? "fill-terracotta text-terracotta" : ""}`} />
        </button>
        <span className="absolute bottom-3 left-3 text-[0.65rem] text-foreground/60">{p.category}</span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold">{p.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{p.description}</p>
        </div>
        <p className="shrink-0 text-sm font-semibold">{formatKES(p.price)}</p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <div className="flex gap-1.5">
          {p.colors.map((c) => <span key={c} className="h-3 w-3 rounded-full border border-border" style={{ backgroundColor: c }} />)}
        </div>
        <button
          onClick={() => { add(p); setAdded(true); setTimeout(() => setAdded(false), 1200); }}
          className="flex items-center gap-2 text-xs font-semibold transition-colors hover:text-terracotta"
        >
          Add to Bag {added ? <Check className="h-3.5 w-3.5 text-terracotta" /> : <Plus className="h-3.5 w-3.5" />}
        </button>
      </div>
    </motion.article>
  );
}

const TABS = ["The favorites", "Shoes", "Clothes", "Accessories"] as const;

export function ProductGrid({ products, onShowAll }: { products: Product[]; onShowAll: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("The favorites");
  const shown = products.filter((p) =>
    tab === "The favorites" ? true : tab === "Accessories" ? !["Shoes", "Clothes"].includes(p.category) : p.category === tab,
  );
  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-20 sm:px-8">
      <p className="flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.2em] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-terracotta" /> CURATED FOR YOUR EVERYDAY</p>
      <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-medium tracking-tight sm:text-5xl">
          Meet your <span className="font-serif italic">new rotation.</span>
        </motion.h2>
        <button onClick={onShowAll} className="flex items-center gap-6 border-b border-foreground pb-2 text-sm">Shop the whole edit <ArrowRight className="h-4 w-4" /></button>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-sm border px-4 py-2 text-xs transition-colors ${tab === t ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`}>{t}</button>
          ))}
        </div>
        <span className="text-[0.62rem] font-semibold tracking-[0.2em] text-muted-foreground">{shown.length} GOOD FINDS</span>
      </div>
      <motion.div layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => <Card key={p.id} p={p} index={i} />)}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="py-16 text-center text-sm text-muted-foreground">Nothing here yet — try another search or category.</p>}
    </section>
  );
}
