import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from "react";

/** Reveals children with a comic panel wipe/drop when scrolled into view. */
export function Reveal({
  as: Tag = "div",
  kind = "wipe",
  delay = 0,
  className = "",
  children,
}: { as?: ElementType; kind?: "wipe" | "drop"; delay?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(true);
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      data-shown={shown}
      style={{ "--d": `${delay}s` } as CSSProperties}
      className={`${kind === "wipe" ? "reveal" : "reveal-drop"} ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Full-bleed cinematic title card between scenes. */
export function SceneCut({ n, title, tone = "bone", compact = false }: { n: string; title: string; tone?: "bone" | "crimson" | "portal" | "acid"; compact?: boolean }) {
  const bg = { bone: "bg-bone text-void", crimson: "bg-crimson text-void", portal: "bg-portal text-void", acid: "bg-acid text-void" }[tone];
  return (
    <div className={`${bg} relative overflow-hidden py-6 md:py-10 -skew-y-2 my-[-1px]`} aria-hidden>
      <div className={`skew-y-2 flex items-center gap-6 px-4 md:px-8 ${compact ? "flex-wrap md:flex-nowrap" : "whitespace-nowrap"}`}>
        <span className={`font-mono uppercase tracking-[0.4em] ${compact ? "text-sm" : "text-xs"}`}>Cut to —</span>
        <Reveal as="span" className={`font-display uppercase leading-none ${compact ? "min-w-0 text-4xl md:text-7xl" : "text-5xl md:text-8xl"}`}>Scene {n}: {title}</Reveal>
      </div>
    </div>
  );
}
