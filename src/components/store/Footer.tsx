import { ArrowRight, Truck, RotateCcw, Sparkles } from "lucide-react";
import { Logo } from "./Logo";
import { SOCIALS } from "./Icons";

export function Perks() {
  const perks = [
    { Icon: Truck, t: "Good things, delivered.", d: "Free Nairobi delivery over KES 10,000." },
    { Icon: RotateCcw, t: "No second thoughts.", d: "Easy exchanges within 7 days." },
    { Icon: Sparkles, t: "A little more you.", d: "Considered pieces. Everyday prices." },
  ];
  return (
    <section className="bg-band">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-8">
        {perks.map(({ Icon, t, d }) => (
          <div key={t} className="flex items-start gap-4 sm:justify-center">
            <Icon className="mt-0.5 h-5 w-5 shrink-0" />
            <div><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-ink-foreground/70">WELCOME TO <span className="text-terracotta">THE CULTURE</span></p>
          <h2 className="mt-6 text-5xl font-medium leading-tight tracking-tight">Good taste.<br /><span className="font-serif italic">Better company.</span></h2>
          <p className="mt-4 text-xs text-ink-foreground/70">For the everyday. For the unexpected. For you.</p>
        </div>
        <div className="lg:pt-6">
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-ink-foreground/70">YOUR NEXT CHAPTER STARTS HERE</p>
          <a href="#shop" className="mt-6 flex items-center justify-between border-b border-ink-foreground/30 pb-4 text-2xl transition-colors hover:text-terracotta">Find your everyday icons. <ArrowRight className="h-5 w-5" /></a>
          <div className="mt-6 flex gap-5">
            {SOCIALS.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-terracotta"><Icon className="h-5 w-5" /></a>)}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-ink-foreground/15 px-4 py-6 text-[0.65rem] sm:px-8">
        <Logo light />
        <span className="text-ink-foreground/60">© 2026 Stride Culture</span>
        <a href="#top" className="font-semibold tracking-[0.2em] text-terracotta">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
