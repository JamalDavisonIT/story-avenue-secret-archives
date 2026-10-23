import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import heroImg from "@/assets/avenue-night.jpg";
import { Button } from "@/components/ui/button";
import { universes, products, money, effectivePrice, type Universe } from "@/lib/catalog";
import { seo } from "@/lib/seo";
import { UniverseSelector } from "@/components/site/UniverseSelector";
import { SecretFiles } from "@/components/site/SecretFiles";
import { Newsletter } from "@/components/site/Newsletter";
import { Reveal, SceneCut } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "/",
      "Story Avenue Comics — Every Street Has a Story",
      "Enter Story Avenue: independent comics from the Bronx. Discover M, Spit-Fighter, Marauders of the Multiverse and the Story Avenue anthology.",
    ),
  component: Home,
});

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Home() {
  return (
    <>
      <Arrival />
      <SceneCut n="02" title="The living avenue" tone="crimson" />
      <LivingAvenue />
      <SceneCut n="03" title="Choose your universe" tone="portal" />
      <section id="choose" className="relative px-4 md:px-8 py-24" aria-labelledby="choose-h">
        <div className="grid md:grid-cols-12 gap-6 mb-12 items-end">
          <Reveal className="md:col-span-8">
            <h2 id="choose-h" className="font-display uppercase text-6xl md:text-[9rem] leading-[0.8]">Pick a door.<br /><span className="text-stroke">Walk through.</span></h2>
          </Reveal>
          <Reveal kind="drop" delay={0.3} className="md:col-span-4 md:-rotate-3">
            <p className="bubble px-6 py-4 font-hand text-xl">Hover, tap or tab — the whole street changes color.</p>
          </Reveal>
        </div>
        <UniverseSelector />
      </section>
      <SceneCut n="04" title="The underground shop" tone="acid" />
      <EvidenceBoard />
      <SceneCut n="05" title="Origin chapter" />
      <Storyteller />
      <SecretFiles />
      <Newsletter />
    </>
  );
}

/* ---------------- SCENE 01 ---------------- */
function Arrival() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const el = root.current!;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      el.style.setProperty("--px", `${(e.clientX / window.innerWidth - 0.5).toFixed(3)}`);
      el.style.setProperty("--py", `${(e.clientY / window.innerHeight - 0.5).toFixed(3)}`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const depth = (d: number): CSSProperties => ({ transform: `translate3d(calc(var(--px,0) * ${d}px), calc(var(--py,0) * ${d}px), 0)` });
  const covers = [universes[0]!, universes[2]!, universes[3]!];

  return (
    <section ref={root} className="grain relative min-h-[100svh] overflow-hidden" aria-labelledby="arrival-h">
      {/* Layer 0: the street */}
      <div className="absolute -inset-8 transition-transform duration-500 ease-out" style={depth(-24)}>
        <img src={heroImg} alt="" width={1920} height={1088} className="h-full w-full object-cover" fetchPriority="high" />
      </div>
      {/* Layer 1: the other world, revealed by the pointer */}
      <div aria-hidden className="absolute -inset-8 spotlight hidden md:block scanline" style={depth(-24)}>
        <img decoding="async" src={heroImg} alt="" className="h-full w-full object-cover hue-rotate-[220deg] saturate-200 contrast-125 invert-[0.08]" />
        <div className="absolute inset-0 halftone" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-void via-void/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/40" />

      {/* Layer 2: floating covers */}
      <div aria-hidden className="hidden lg:block absolute right-[4%] top-[16%] w-[38%] h-[70%]">
        {covers.map((u, i) => (
          <div
            key={u.slug}
            className="absolute transition-transform duration-500 ease-out"
            style={{ ...depth(30 + i * 30), left: `${[48, 6, 34][i]}%`, top: `${[0, 18, 46][i]}%`, width: `${[46, 40, 42][i]}%` }}
          >
            <img loading="lazy" decoding="async" src={u.image} alt="" className={`gutter w-full shadow-[14px_14px_0_0_var(--void)] ${["rotate-6", "-rotate-6", "rotate-2"][i]}`} />
          </div>
        ))}
      </div>

      {/* Layer 3: the comic page */}
      <div className="relative z-10 min-h-[100svh] px-4 md:px-8 pt-28 pb-12 flex flex-col justify-end max-w-5xl">
        <p className="self-start bg-acid text-void font-mono text-[11px] uppercase tracking-[0.25em] px-3 py-1.5 -rotate-2 animate-rise">
          Caption · Look closer. Nothing here is ordinary.
        </p>
        <h1 id="arrival-h" className="mt-5 font-display uppercase leading-[0.8] grid gap-2">
          <span className="block w-fit bg-bone text-void px-4 pt-3 pb-1 text-[15vw] md:text-[8.5rem] panel-cut animate-rise" style={{ animationDelay: "0.1s" }}>Every street</span>
          <span className="block w-fit ml-[6vw] bg-crimson text-void px-4 pt-3 pb-1 text-[15vw] md:text-[8.5rem] panel-cut-alt animate-rise" style={{ animationDelay: "0.3s" }}>has a story.</span>
        </h1>
        <p
          className="glitch mt-4 ml-[2vw] font-display uppercase text-4xl md:text-7xl text-portal animate-rise"
          data-text="This one has universes."
          style={{ animationDelay: "0.6s" }}
        >
          This one has universes.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5 animate-rise" style={{ animationDelay: "0.8s" }}>
          <BurstButton href="#avenue" label="Enter the Avenue" sfx="KRAK!" />
          <Button asChild variant="outline" size="lg"><Link to="/shop">Shop the Comics</Link></Button>
        </div>
        <p className="hidden md:block mt-8 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Move your cursor — the avenue is hiding another world.</p>
      </div>

      <p aria-hidden className="hidden md:block absolute right-5 bottom-10 vertical font-mono text-xs uppercase tracking-[0.4em] text-bone/70 z-10">
        Bronx, NY · Est. 2020 · We Live Out Our Dreams!
      </p>
    </section>
  );
}

function BurstButton({ href, label, sfx }: { href: string; label: string; sfx: string }) {
  const [boom, setBoom] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setBoom(true)}
      onFocus={() => setBoom(true)}
      onMouseLeave={() => setBoom(false)}
      onBlur={() => setBoom(false)}
      className="relative inline-flex"
    >
      {boom && (
        <span aria-hidden className="burst animate-pop absolute -top-12 -right-14 w-28 h-24 bg-acid text-void font-display text-2xl grid place-items-center pointer-events-none">{sfx}</span>
      )}
      <span className="inline-flex items-center gap-2 h-14 px-8 font-display uppercase tracking-wider text-lg bg-bone text-void border-2 border-bone shadow-[6px_6px_0_0_var(--crimson)] hover:shadow-[2px_2px_0_0_var(--crimson)] hover:translate-x-1 hover:translate-y-1 transition-all">
        {label} →
      </span>
    </a>
  );
}

/* ---------------- SCENE 02 — pinned horizontal street ---------------- */
const stops: { sign: string; layout: string; sfx: string }[] = [
  { sign: "Alley 01", layout: "noir", sfx: "Viewer discretion advised" },
  { sign: "Block Party", layout: "wave", sfx: "Drop the needle" },
  { sign: "Rift Station", layout: "rift", sfx: "Mind the gap between worlds" },
  { sign: "The Corner", layout: "anthology", sfx: "Five stories, one block" },
];

function LivingAvenue() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const ok = mq.matches && !reduced();
    setPinned(ok);
    if (!ok) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = wrap.current, t = track.current;
        if (!w || !t) return;
        const r = w.getBoundingClientRect();
        const max = w.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / max));
        t.style.transform = `translate3d(${-p * (t.scrollWidth - window.innerWidth)}px,0,0)`;
        w.style.setProperty("--p", p.toFixed(3));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // Keep keyboard users in sync: focusing a door scrolls the street to it.
  const focusStop = (i: number) => {
    if (!pinned || !wrap.current) return;
    const max = wrap.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: wrap.current.offsetTop + (max * i) / (universes.length - 1) });
  };

  return (
    <section id="avenue" ref={wrap} aria-labelledby="avenue-h" className={pinned ? "relative h-[400vh]" : "relative"}>
      <div className={pinned ? "sticky top-0 h-screen overflow-hidden" : ""}>
        {pinned && (
          <div aria-hidden className="absolute bottom-0 inset-x-0 h-1 bg-border z-20">
            <div className="h-full bg-crimson origin-left" style={{ transform: "scaleX(var(--p,0))" }} />
          </div>
        )}
        <div ref={track} className={pinned ? "flex h-full w-max will-change-transform" : "flex flex-col"}>
          <div className={`${pinned ? "w-[42vw] h-full" : ""} shrink-0 flex flex-col justify-center px-4 md:px-12 py-20`}>
            <h2 id="avenue-h" className="font-display uppercase text-6xl md:text-[8rem] leading-[0.8]">Four doors<br />on one<br /><span className="text-crimson">block.</span></h2>
            <p className="mt-6 max-w-sm text-muted-foreground">Walk the street. Every poster, alley and doorway opens onto a different world from the mind of a Bronx native.</p>
            {pinned && <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em]">Keep scrolling →</p>}
          </div>
          {universes.map((u, i) => (
            <Stop key={u.slug} u={u} i={i} pinned={pinned} onFocus={() => focusStop(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Stop({ u, i, pinned, onFocus }: { u: Universe; i: number; pinned: boolean; onFocus: () => void }) {
  const s = stops[i]!;
  return (
    <Link
      to={`/universes/${u.slug}` as "/universes/m"}
      onFocus={onFocus}
      className={`${u.theme} group relative shrink-0 overflow-hidden border-l-4 border-void ${pinned ? "w-[78vw] lg:w-[62vw] h-full" : "min-h-[80vh]"} bg-card`}
    >
      {/* distinct personality per world */}
      {s.layout === "noir" && <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,transparent_0,var(--void)_60%)] z-[1]" />}
      {s.layout === "rift" && <div aria-hidden className="absolute inset-0 z-[1] bg-[repeating-linear-gradient(115deg,transparent_0_70px,var(--portal)_70px_72px)] opacity-40 group-hover:opacity-80 transition" />}
      {s.layout === "wave" && (
        <div aria-hidden className="absolute bottom-0 inset-x-0 h-1/3 z-[1] flex items-end gap-1 px-6 opacity-50">
          {Array.from({ length: 48 }).map((_, k) => <span key={k} className="flex-1 bg-acid animate-wave" style={{ height: `${20 + ((k * 41) % 80)}%`, animationDelay: `${(k % 8) * 0.12}s` }} />)}
        </div>
      )}
      <img
        src={u.image}
        alt={`${u.title} cover art`}
        loading="lazy"
        className={`absolute h-full object-cover transition duration-700 grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 ${
          s.layout === "anthology" ? "inset-0 w-full opacity-50" : "right-0 top-0 w-[62%] opacity-80 group-hover:scale-105"
        } ${s.layout === "rift" ? "panel-cut" : ""}`}
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-void via-void/70 to-transparent" />

      <span aria-hidden className="absolute z-[3] -left-4 top-0 font-display text-[22rem] leading-none text-stroke opacity-20">{u.number}</span>
      <span className={`absolute z-[3] top-24 left-8 bg-mood text-void font-hand text-xl px-4 py-1 ${i % 2 ? "rotate-2" : "-rotate-3"}`}>{s.sign}</span>

      <div className="relative z-[3] h-full flex flex-col justify-end p-8 md:p-12 max-w-xl">
        <span className="w-fit border border-bone/60 font-mono text-[10px] uppercase tracking-widest px-2 py-1">{u.status}</span>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-mood">{u.kicker}</p>
        <h3 className={`font-display uppercase leading-[0.85] mt-2 ${u.title.length > 6 ? "text-5xl md:text-7xl" : "text-[10rem]"}`}>{u.title}</h3>
        <p className="mt-4 text-muted-foreground line-clamp-3">{u.synopsis}</p>
        <div className="mt-6 flex items-center gap-4">
          <span className="font-display uppercase tracking-wider bg-bone text-void px-5 py-2 group-hover:bg-mood transition">Step inside →</span>
          <span className="hidden md:inline font-hand text-mood opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">{s.sfx}</span>
        </div>
      </div>
    </Link>
  );
}

/* ---------------- SCENE 04 — evidence board ---------------- */
const pins = [
  "md:col-span-4 md:row-span-2 -rotate-2",
  "md:col-span-3 rotate-3 md:mt-16",
  "md:col-span-3 -rotate-1",
  "md:col-span-2 rotate-6 md:mt-24",
  "md:col-span-3 rotate-1 md:-mt-10",
];

function EvidenceBoard() {
  const [cat, setCat] = useState<"Comics" | "Apparel">("Comics");
  const items = products.filter((p) => (cat === "Comics" ? p.category !== "Apparel" : p.category === "Apparel")).slice(0, 5);
  return (
    <section className="bg-bone text-void px-4 md:px-8 py-24 grain overflow-hidden" aria-labelledby="shop-h">
      <div className="grid md:grid-cols-12 gap-6 items-end mb-16">
        <Reveal className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.3em] mb-4">Case file · Story Avenue archive</p>
          <h2 id="shop-h" className="font-display uppercase text-7xl md:text-[10rem] leading-[0.8]">The<br />Archive</h2>
        </Reveal>
        <div className="md:col-span-5 md:justify-self-end">
          <div role="tablist" aria-label="Shop category" className="flex gap-2">
            {(["Comics", "Apparel"] as const).map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`font-display uppercase text-xl px-6 py-3 border-2 border-void transition ${cat === c ? "bg-void text-bone -rotate-2" : "hover:bg-void/10"}`}>{c}</button>
            ))}
          </div>
        </div>
      </div>
      <div key={cat} className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-14">
        {items.map((p, i) => (
          <Reveal key={p.slug} kind="drop" delay={i * 0.08} className={`col-span-1 ${pins[i]}`}>
            <Link to="/shop/$slug" params={{ slug: p.slug }} className="group block hover:rotate-0 transition-transform">
              <div className="relative bg-void p-2 shadow-[10px_10px_0_0_var(--crimson)] group-hover:shadow-[4px_4px_0_0_var(--portal)] group-hover:-translate-y-1 transition-all">
                <span aria-hidden className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-acid/80 rotate-[-4deg] z-10" />
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover" />
                <span className="absolute bottom-3 left-3 bg-bone font-mono text-[10px] uppercase px-2 py-1">Exhibit {String.fromCharCode(65 + i)}</span>
              </div>
              <h3 className="mt-4 font-display uppercase text-xl leading-tight group-hover:text-crimson">{p.name}</h3>
              <p className="font-mono text-sm">
                {p.salePrice ? <><s className="opacity-50">{money(p.price)}</s> {money(p.salePrice)}</> : money(effectivePrice(p))}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 flex justify-end">
        <Button asChild size="lg" className="bg-void text-bone hover:bg-crimson hover:text-void -rotate-1">
          <Link to="/shop">Open the full archive →</Link>
        </Button>
      </div>
    </section>
  );
}

/* ---------------- SCENE 05 — origin as a comic page ---------------- */
function Storyteller() {
  return (
    <section className="px-4 md:px-8 py-24" aria-labelledby="creator-h">
      <div className="grid md:grid-cols-12 md:auto-rows-[minmax(120px,auto)] gap-3 md:gap-4">
        <Reveal className="md:col-span-5 md:row-span-3 gutter bg-card halftone grid place-items-center text-center p-8 min-h-80">
          <div>
            <p className="font-hand text-3xl text-crimson">Founder photo</p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-2">Placeholder — awaiting authorized photograph</p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-7 md:row-span-2 gutter bg-crimson text-void p-6 md:p-10 flex flex-col justify-end">
          <p className="font-mono text-xs uppercase tracking-[0.3em]">Chapter 01 · Origin</p>
          <h2 id="creator-h" className="font-display uppercase text-6xl md:text-9xl leading-[0.8] mt-2">Karté<br />Mays-Fowler</h2>
        </Reveal>
        {[["1998", "Begins writing professionally"], ["2020", "Founds Story Avenue Comics"], ["2024", "Marauders re-release"]].map(([y, t], i) => (
          <Reveal key={y} delay={0.3 + i * 0.1} className={`${i === 2 ? "md:col-span-3" : "md:col-span-2"} gutter bg-void p-5`}>
            <p className="font-display text-5xl text-acid">{y}</p>
            <p className="text-sm text-muted-foreground mt-1">{t}</p>
          </Reveal>
        ))}
        <Reveal delay={0.2} className="md:col-span-7 gutter bg-bone text-void p-6 md:p-8">
          <p className="text-lg">Even as a young child, Karté Mays-Fowler conjured up stories from his imagination and shared them with family and friends. The thrill of creation he first discovered as a child has never gone away.</p>
        </Reveal>
        <Reveal delay={0.3} className="md:col-span-5 gutter bg-portal text-void p-6 md:p-8 flex flex-col justify-between gap-6">
          <blockquote className="font-hand text-2xl">Stories increase the appetite for wonder — unlocking imagination, building a better world with every story.</blockquote>
          <Button asChild variant="ink" className="w-fit"><Link to="/about">Meet the Creator →</Link></Button>
        </Reveal>
      </div>
    </section>
  );
}
