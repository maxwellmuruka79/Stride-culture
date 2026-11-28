export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/" aria-label="Stride Culture home" className="group inline-flex flex-col leading-none">
      <span className="flex items-start">
        <span className={`font-script text-[2.6rem] leading-[0.8] ${light ? "text-ink-foreground" : "text-foreground"}`}>Stride</span>
        <span className="ml-0.5 -mt-1 text-xl text-terracotta transition-transform duration-500 group-hover:rotate-90">✳</span>
      </span>
      <span className={`mt-1.5 pl-1 text-[0.6rem] font-semibold tracking-[0.45em] ${light ? "text-ink-foreground/70" : "text-muted-foreground"}`}>CULTURE</span>
    </a>
  );
}
