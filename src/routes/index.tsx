import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/avenue-night.jpg";
import { Button } from "@/components/ui/button";
import { universes, products, money, effectivePrice } from "@/lib/catalog";
import { seo } from "@/lib/seo";
import { UniverseSelector } from "@/components/site/UniverseSelector";
import { SecretFiles } from "@/components/site/SecretFiles";
import { Newsletter } from "@/components/site/Newsletter";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "/",
      "Story Avenue Comics — Every Street Has a Story",
      "Enter Story Avenue: independent comics from the Bronx. Discover M, Spit-Fighter, Marauders of the Multiverse and the Story Avenue anthology.",
    ),
  component: Home,
});

function Home() {
  return (
    <>
      <Arrival />
      <LivingAvenue />
      <section id="choose" className="px-4 md:px-8 py-24 border-t border-border" aria-labelledby="choose-h">
        <SceneLabel n="03" t="Choose your universe" />
        <h2 id="choose-h" className="font-display uppercase text-5xl md:text-8xl leading-[0.85] mb-12">Pick a door.<br /><span className="text-stroke">Walk through.</span></h2>
        <UniverseSelector />
      </section>
      <UndergroundShop />
      <Storyteller />
      <SecretFiles />
      <Newsletter />
    </>
  );
}

export function SceneLabel({ n, t }: { n: string; t: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6 flex items-center gap-3">
      <span className="bg-bone text-void px-1.5 py-0.5">Scene {n}</span>
      <span className="h-px w-12 bg-border" />
      {t}
    </p>
  );
}

function Arrival() {
  const bg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      if (bg.current) bg.current.style.transform = `translate3d(${-x}px, ${-y}px, 0) scale(1.08)`;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="grain relative min-h-[100svh] overflow-hidden flex items-end" aria-labelledby="arrival-h">
      <div ref={bg} className="absolute inset-0 transition-transform duration-700 ease-out" style={{ transform: "scale(1.08)" }}>
        <img src={heroImg} alt="" width={1920} height={1088} className="h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 halftone" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-void/20" />
      <div aria-hidden className="absolute inset-x-0 top-1/3 h-40 bg-portal/20 blur-3xl animate-drift" />

      <p aria-hidden className="hidden md:block absolute right-6 top-28 vertical font-mono text-xs uppercase tracking-[0.4em] text-bone/70">
        Bronx, NY · Est. 2020 · We Live Out Our Dreams!
      </p>

      <div className="relative z-10 w-full px-4 md:px-8 pb-14 md:pb-20 pt-32">
        <p className="font-hand text-acid text-xl md:text-2xl -rotate-2 animate-rise">Look closer. Nothing here is ordinary.</p>
        <h1 id="arrival-h" className="font-display uppercase leading-[0.82] mt-4">
          <span className="block text-[17vw] md:text-[11vw] animate-rise" style={{ animationDelay: "0.1s" }}>Every street</span>
          <span className="block text-[17vw] md:text-[11vw] animate-rise" style={{ animationDelay: "0.2s" }}>has a <span className="text-crimson">story.</span></span>
        </h1>
        <p
          className="glitch font-display uppercase text-4xl md:text-6xl text-portal mt-2 animate-rise"
          data-text="This one has universes."
          style={{ animationDelay: "0.5s" }}
        >
          This one has universes.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 animate-rise" style={{ animationDelay: "0.7s" }}>
          <Button asChild variant="ink" size="lg"><a href="#avenue">Enter the Avenue →</a></Button>
          <Button asChild variant="outline" size="lg"><Link to="/shop">Shop the Comics</Link></Button>
        </div>
      </div>
    </section>
  );
}

const destinations = [
  { u: universes[0]!, sign: "Alley 01", cls: "md:col-span-5 md:row-span-2 panel-cut", tilt: "-rotate-1" },
  { u: universes[1]!, sign: "Block Party", cls: "md:col-span-4 panel-cut-alt md:mt-24", tilt: "rotate-1" },
  { u: universes[2]!, sign: "Rift Station", cls: "md:col-span-3 panel-cut md:-mt-6", tilt: "rotate-2" },
  { u: universes[3]!, sign: "The Corner", cls: "md:col-span-7 panel-cut-alt", tilt: "-rotate-1" },
];

function LivingAvenue() {
  return (
    <section id="avenue" className="relative px-4 md:px-8 py-24" aria-labelledby="avenue-h">
      <SceneLabel n="02" t="The living avenue" />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <h2 id="avenue-h" className="font-display uppercase text-5xl md:text-8xl leading-[0.85]">Four doors<br />on one block.</h2>
        <p className="max-w-sm text-muted-foreground">Walk the street. Every poster, alley and doorway opens onto a different world from the mind of a Bronx native.</p>
      </div>
      <div className="grid md:grid-cols-12 gap-6 md:gap-8">
        {destinations.map(({ u, sign, cls, tilt }) => (
          <Link
            key={u.slug}
            to={`/universes/${u.slug}` as "/universes/m"}
            className={`${u.theme} group relative block overflow-hidden bg-card min-h-[420px] ${cls}`}
          >
            <img src={u.image} alt={`${u.title} cover art`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 group-focus-visible:grayscale-0 transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
            <span className={`absolute top-5 left-5 bg-mood text-void font-hand text-lg px-3 py-1 ${tilt}`}>{sign}</span>
            <span className="absolute top-5 right-5 font-mono text-[10px] uppercase tracking-widest border border-bone/60 px-2 py-1">{u.status}</span>
            <div className="absolute bottom-0 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-mood">{u.number} · {u.kicker}</p>
              <h3 className="font-display uppercase text-4xl md:text-6xl leading-[0.9] mt-2">{u.title}</h3>
              <p className="mt-3 font-display uppercase tracking-wider text-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-y-2 group-hover:translate-y-0 transition">Step inside →</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function UndergroundShop() {
  const [cat, setCat] = useState<"Comics" | "Apparel">("Comics");
  const items = products.filter((p) => (cat === "Comics" ? p.category !== "Apparel" : p.category === "Apparel")).slice(0, 5);
  return (
    <section className="bg-bone text-void px-4 md:px-8 py-24 grain" aria-labelledby="shop-h">
      <p className="font-mono text-xs uppercase tracking-[0.3em] mb-6"><span className="bg-void text-bone px-1.5 py-0.5">Scene 04</span> &nbsp; The underground shop</p>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12">
        <h2 id="shop-h" className="font-display uppercase text-5xl md:text-8xl leading-[0.85]">The Archive</h2>
        <div role="tablist" aria-label="Shop category" className="flex gap-2">
          {(["Comics", "Apparel"] as const).map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`font-display uppercase px-5 py-2 border-2 border-void ${cat === c ? "bg-void text-bone" : "hover:bg-void/10"}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto snap-x pb-6 -mx-4 px-4">
        {items.map((p, i) => (
          <Link key={p.slug} to="/shop/$slug" params={{ slug: p.slug }} className="snap-start shrink-0 w-64 group">
            <div className={`relative bg-void p-3 ${i % 2 ? "rotate-1" : "-rotate-1"} group-hover:rotate-0 transition shadow-[8px_8px_0_0_var(--crimson)]`}>
              <span className="absolute -top-3 -left-3 z-10 bg-acid font-mono text-[10px] uppercase px-2 py-1 border border-void">File #{String(i + 1).padStart(3, "0")}</span>
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </div>
            <h3 className="mt-5 font-display uppercase text-xl leading-tight">{p.name}</h3>
            <p className="font-mono text-sm">
              {p.salePrice ? <><s className="opacity-50">{money(p.price)}</s> {money(p.salePrice)}</> : money(effectivePrice(p))}
            </p>
          </Link>
        ))}
      </div>
      <Button asChild variant="default" size="lg" className="mt-8 bg-void text-bone hover:bg-crimson hover:text-void">
        <Link to="/shop">Open the full archive →</Link>
      </Button>
    </section>
  );
}

function Storyteller() {
  return (
    <section className="px-4 md:px-8 py-24 border-b border-border" aria-labelledby="creator-h">
      <SceneLabel n="05" t="Meet the storyteller" />
      <div className="grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 relative">
          <div className="ink-border aspect-[4/5] bg-card halftone flex items-center justify-center p-8 text-center">
            <div>
              <p className="font-hand text-3xl text-crimson">Founder photo</p>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-2">Placeholder — awaiting authorized photograph</p>
            </div>
          </div>
          <span className="absolute -bottom-6 -right-2 md:-right-8 bg-acid text-void font-display text-2xl px-4 py-2 rotate-3">Chapter 01: Origin</span>
        </div>
        <div className="md:col-span-7 md:pl-8">
          <h2 id="creator-h" className="font-display uppercase text-5xl md:text-8xl leading-[0.85]">Karté<br />Mays-Fowler</h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Even as a young child, Karté Mays-Fowler conjured up stories from his imagination and shared them with family and friends. The thrill of creation he first discovered as a child has never gone away.
          </p>
          <ol className="mt-10 grid sm:grid-cols-3 gap-4">
            {[["1998", "Begins writing professionally"], ["2020", "Founds Story Avenue Comics"], ["2024", "Marauders of the Multiverse re-release"]].map(([y, t]) => (
              <li key={y} className="border-t-4 border-crimson pt-3">
                <p className="font-display text-5xl">{y}</p>
                <p className="text-sm text-muted-foreground mt-1">{t}</p>
              </li>
            ))}
          </ol>
          <blockquote className="mt-10 font-hand text-2xl md:text-3xl text-bone max-w-xl">
            Stories increase the appetite for wonder — unlocking imagination, building a better world with every story.
          </blockquote>
          <Button asChild variant="ink" size="lg" className="mt-10"><Link to="/about">Meet the Creator →</Link></Button>
        </div>
      </div>
    </section>
  );
}
