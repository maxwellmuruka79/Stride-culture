import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { SOCIALS } from "./Icons";
import { CATEGORIES, type Category } from "@/lib/products";
import { useCart } from "@/lib/cart";

type Props = {
  query: string;
  onQuery: (q: string) => void;
  category: Category | "All";
  onCategory: (c: Category | "All") => void;
};

export function Navbar({ query, onQuery, category, onCategory }: Props) {
  const { count, setOpen } = useCart();
  const cats: (Category | "All")[] = ["All", ...CATEGORIES];
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[0.65rem] font-semibold tracking-[0.2em] sm:px-8">
          <span className="hidden sm:inline"><span className="text-terracotta">GOOD STYLE.</span> NO RULES.</span>
          <span className="flex items-center gap-2 tracking-[0.1em]">Free delivery in Nairobi on orders over KES 10,000 <ArrowRight className="h-3 w-3" /></span>
          <span className="hidden sm:inline">MADE FOR <span className="text-terracotta">YOUR EVERYDAY.</span></span>
        </div>
      </div>
      <div className="border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-8 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center gap-5">
            <Logo />
            <p className="hidden border-l border-border pl-4 text-xs leading-snug text-muted-foreground xl:block">A stride different.<br />Entirely you.</p>
          </div>
          <label className="order-3 col-span-2 flex items-center gap-2 rounded-md border border-border bg-card/60 px-3 py-2 lg:order-none lg:col-span-1 lg:mx-auto lg:w-full lg:max-w-md">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Find your next favorite..."
              aria-label="Search products"
              className="w-full min-w-0 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
            />
          </label>
          <div className="flex items-center gap-4">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hidden text-foreground/80 transition-colors hover:text-terracotta sm:block">
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <button onClick={() => setOpen(true)} aria-label="Open bag" className="ml-2 flex items-center gap-2 text-sm font-medium">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="relative grid h-6 min-w-6 place-items-center overflow-hidden rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={count} data-testid="bag-count" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>
                    {count}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </div>
        </div>
        <nav className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-8">
          <ul className="flex min-w-max justify-between gap-6 border-t border-border">
            {cats.map((c) => (
              <li key={c}>
                <button onClick={() => onCategory(c)} className={`relative flex items-center gap-1.5 py-3 text-xs font-medium transition-colors ${category === c ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {c === "All" ? "The whole edit" : c}
                  {c === "All" && <span className="text-terracotta">✳</span>}
                  {category === c && <motion.span layoutId="cat-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
