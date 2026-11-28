import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { HERO_MOODS, formatKES } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function Hero() {
  const [i, setI] = useState(0);
  const mood = HERO_MOODS[i] ?? HERO_MOODS[0]!;
  const { add } = useCart();
  const go = (d: number) => setI((v) => (v + d + HERO_MOODS.length) % HERO_MOODS.length);

  return (
    <motion.section
      animate={{ background: `linear-gradient(160deg, ${mood.from} 0%, ${mood.to} 100%)` }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-8">
        <div className="flex justify-between text-[0.62rem] font-semibold tracking-[0.2em] text-foreground/60">
          <span>FOR THE WAY YOU MOVE.</span>
          <span className="hidden sm:inline">THE NEW EVERYDAY — VOL. 01</span>
        </div>

        <div className="relative grid items-center gap-6 py-10 lg:grid-cols-[1fr_340px] lg:py-14">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Walk bold.{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em]">Stay iconic.</span>
            <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 18, ease: "linear" }} className="ml-3 inline-block align-top text-[0.45em] text-terracotta">✳</motion.span>
          </motion.h1>

          <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="relative mx-auto w-full max-w-[320px]">
            <div className="rounded-2xl border border-card/60 bg-card/50 p-3 shadow-[0_30px_60px_-25px_rgba(60,40,20,0.35)] backdrop-blur-md">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-tile">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mood.product.id}
                    src={mood.product.image}
                    alt={mood.product.name}
                    initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.05, rotate: 6 }}
                    transition={{ duration: 0.5 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <span className="absolute left-3 top-3 rounded-sm bg-card/90 px-2 py-1 text-[0.6rem] font-semibold tracking-[0.15em]">SIGNATURE</span>
              </div>
              <div className="flex items-center justify-between px-1 pt-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{mood.product.name}</p>
                  <p className="text-xs text-muted-foreground">{formatKES(mood.product.price)}</p>
                </div>
                <button onClick={() => add(mood.product)} aria-label={`Add ${mood.product.name} to bag`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid gap-6 border-t border-foreground/10 py-6 sm:grid-cols-[1fr_auto_auto] sm:items-end">
          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-foreground/60">THE EVERYDAY ICON</p>
            <AnimatePresence mode="wait">
              <motion.div key={mood.product.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <p className="mt-2 text-lg font-semibold">{mood.product.name} <span className="ml-3 font-medium">{formatKES(mood.product.price)}</span></p>
                <p className="text-xs text-foreground/60">{mood.product.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-foreground/60">YOUR MOOD. YOUR COLOR.</p>
            <div className="mt-3 flex items-center gap-3">
              {HERO_MOODS.map((m, idx) => (
                <button key={m.name} onClick={() => setI(idx)} aria-label={m.name} className={`h-6 w-6 rounded-full ring-offset-2 ring-offset-transparent transition-all ${idx === i ? "ring-2 ring-foreground/70 scale-110" : "hover:scale-110"}`} style={{ backgroundColor: m.swatch }} />
              ))}
              <span className="ml-2 w-20 text-xs text-foreground/70">{mood.name}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous mood" className="grid h-10 w-10 place-items-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground/10"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={() => go(1)} aria-label="Next mood" className="grid h-10 w-10 place-items-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground/10"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function Marquee() {
  const items = ["EVERYDAY ESSENTIALS. EXTRAORDINARY ENERGY.", "YOUR STYLE. YOUR RULES.", "GOOD THINGS ARE AFOOT."];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border bg-band py-4">
      <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }} className="flex w-max gap-16 text-[0.65rem] font-semibold tracking-[0.2em]">
        {[...row, ...row].map((t, k) => (
          <span key={k} className="flex items-center gap-16">{t}<span className="text-terracotta">✳</span></span>
        ))}
      </motion.div>
    </div>
  );
}
