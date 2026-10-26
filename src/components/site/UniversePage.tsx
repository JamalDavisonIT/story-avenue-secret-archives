import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { getUniverse, getProduct, products, money, effectivePrice, universes, type Universe, type UniverseSlug } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { Reveal } from "@/components/site/Reveal";

export function UniversePage({ slug }: { slug: UniverseSlug }) {
  const u = getUniverse(slug);
  const [accepted, setAccepted] = useState(!u.warning);
  const idx = universes.findIndex((x) => x.slug === slug);
  const next = universes[(idx + 1) % universes.length]!;

  return (
    <article className={u.theme}>
      {slug === "m" && <MEntrance u={u} accepted={accepted} onAccept={() => setAccepted(true)} />}
      {slug === "spit-fighter" && <SpitEntrance u={u} />}
      {slug === "marauders" && <RiftEntrance u={u} />}
      {slug === "story-avenue" && <AnthologyEntrance u={u} />}

      <StoryIntro u={u} />
      {u.stories && <FiveStories stories={u.stories} />}
      <Gallery u={u} locked={!accepted} />
      <Cta u={u} />

      <Link
        to={`/universes/${next.slug}` as "/universes/m"}
        className={`${next.theme} group block border-t-4 border-mood px-4 md:px-8 py-16 bg-void hover:bg-mood hover:text-void transition-colors`}
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em]">Next door on the avenue →</p>
        <p className="font-display uppercase text-6xl md:text-9xl leading-[0.85] mt-2 group-hover:translate-x-4 transition-transform">{next.title}</p>
      </Link>
    </article>
  );
}

/* ---------- shared bits ---------- */
function Back() {
  return <Link to="/universes" className="block w-fit font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-acid">← All universes</Link>;
}
function Meta({ u }: { u: Universe }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-8">
      <span className="bg-mood text-void font-mono text-xs uppercase tracking-widest px-2 py-1">{u.status}</span>
      {u.release && u.release.toUpperCase() !== u.status && <span className="font-mono text-xs uppercase tracking-widest border border-border px-2 py-1">{u.release}</span>}
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-mood">{u.kicker}</span>
    </div>
  );
}
function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`grain relative min-h-[100svh] overflow-hidden pt-28 pb-16 px-4 md:px-8 ${className}`}>{children}</section>;
}

/* ---------- M: blackout + crimson slash ---------- */
function MEntrance({ u, accepted, onAccept }: { u: Universe; accepted: boolean; onAccept: () => void }) {
  return (
    <Shell className="bg-void flex flex-col justify-end">
      {accepted && (
        <>
          <div aria-hidden className="absolute inset-0 animate-slash-open">
            <img src={u.gallery[1]?.src ?? u.image} alt="" className="h-full w-full object-cover object-top opacity-50 grayscale contrast-125" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,transparent_0,var(--void)_70%)]" />
            <div className="absolute inset-0 halftone" />
          </div>
          <div aria-hidden className="absolute left-0 right-0 top-1/2 h-1 bg-crimson animate-slash-line -rotate-3" />
        </>
      )}
      <div className="relative z-10 grid md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-7">
          <Back />
          <Meta u={u} />
          <h1 className="font-display uppercase text-[42vw] md:text-[22rem] leading-none mt-6 text-bone animate-rise" style={{ animationDelay: "1s" }}>
            M<span className="text-crimson">.</span>
          </h1>
          <p className="w-fit font-hand text-2xl text-crimson -rotate-2 mt-6">Resurrected. Fearless. Relentless.</p>
        </div>
        <div className="md:col-span-5">
          {accepted ? (
            <img src={u.image} alt={`${u.title} cover art`} className="ink-border w-full max-w-sm ml-auto -rotate-2 animate-rise" style={{ animationDelay: "1.2s" }} />
          ) : (
            <div role="alertdialog" aria-labelledby="cw-h" aria-describedby="cw-b" className="ink-border bg-void p-6 max-w-md ml-auto">
              <p id="cw-h" className="font-display uppercase text-3xl text-crimson">Trigger warning</p>
              <p id="cw-b" className="mt-3 text-sm text-muted-foreground">{u.warning}</p>
              <a href="https://www.rainn.org/resources" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm underline underline-offset-4 decoration-crimson hover:text-acid">RAINN support resources ↗</a>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button variant="ink" onClick={onAccept} autoFocus>I understand — enter</Button>
                <Button asChild variant="ghost"><Link to="/universes">Go back</Link></Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Spit-Fighter: beat + vinyl ---------- */
function SpitEntrance({ u }: { u: Universe }) {
  const letters = "SPIT-FIGHTER".split("");
  return (
    <Shell className="bg-void">
      <div aria-hidden className="absolute bottom-0 inset-x-0 h-2/5 flex items-end gap-[3px] px-2 opacity-40">
        {Array.from({ length: 72 }).map((_, i) => (
          <span key={i} className="flex-1 bg-acid animate-wave" style={{ height: `${15 + ((i * 53) % 85)}%`, animationDelay: `${(i % 12) * 0.08}s` }} />
        ))}
      </div>
      <div className="relative z-10 grid md:grid-cols-12 gap-10 items-center min-h-[70svh]">
        <div className="md:col-span-7">
          <Back />
          <Meta u={u} />
          <h1 className="font-display uppercase text-[13vw] md:text-[7.5rem] lg:text-[8.5rem] whitespace-nowrap leading-[0.85] mt-4" aria-label="Spit-Fighter">
            {letters.map((l, i) => (
              <span key={i} aria-hidden className={`inline-block animate-beat ${i % 3 === 0 ? "text-acid" : ""}`} style={{ animationDelay: `${0.2 + i * 0.07}s` }}>{l}</span>
            ))}
          </h1>
          <p className="mt-4 inline-block bg-acid text-void font-display uppercase text-xl px-4 py-1 -rotate-1">Golden-era hip-hop × sci-fi</p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">No sound plays — the beat is all visual.</p>
        </div>
        <div className="md:col-span-5 relative grid place-items-center">
          <div aria-hidden className="absolute w-[90%] aspect-square vinyl animate-spin-slow opacity-80">
            <div className="absolute inset-[38%] rounded-full bg-acid" />
          </div>
          <img src={u.image} alt="Page from Spit-Fighter comic" className="relative ink-border w-3/4 rotate-3 animate-rise" style={{ animationDelay: "0.6s" }} />
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Marauders: dimensional rift ---------- */
function RiftEntrance({ u }: { u: Universe }) {
  return (
    <Shell className="bg-void">
      <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_70px,var(--portal)_70px_71px)] opacity-25" />
      <div aria-hidden className="absolute -right-20 top-10 w-[60vw] h-[80vh] bg-portal/25 blur-3xl animate-drift" />
      <div className="relative z-10 grid md:grid-cols-12 gap-10 items-end min-h-[75svh]">
        <div className="md:col-span-6">
          <Back />
          <Meta u={u} />
          <h1 className="glitch font-display uppercase text-6xl md:text-[7.5rem] leading-[0.82] mt-4 animate-rise" data-text="Marauders of the Multiverse">
            Marauders of the Multiverse
          </h1>
          <p className="font-hand text-2xl text-portal mt-4 rotate-1">Complete strangers. One world to save.</p>
        </div>
        <div className="md:col-span-6 relative h-[60svh]" aria-label="Volume 1 and Volume 2 covers" role="img">
          {[0, 1].map((i) => (
            <img
              key={i}
              src={u.gallery[i]!.src}
              alt=""
              className={`absolute w-[55%] ink-border ${i === 0 ? "left-0 top-0 -rotate-6 animate-slice-l" : "right-0 bottom-0 rotate-6 animate-slice-r"} ${i === 0 ? "panel-cut" : "panel-cut-alt"}`}
              style={{ animationDelay: `${0.3 + i * 0.25}s` }}
            />
          ))}
          <span aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 burst bg-portal text-void font-display text-2xl w-32 h-28 grid place-items-center animate-pop" style={{ animationDelay: "1s" }}>VOL. 1 & 2</span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Anthology: five panels dealt ---------- */
const tones = ["bg-crimson", "bg-acid", "bg-portal", "bg-bone", "bg-crimson"];
function AnthologyEntrance({ u }: { u: Universe }) {
  return (
    <Shell className="bg-void">
      <div className="relative z-10 grid md:grid-cols-12 gap-10 items-end min-h-[75svh]">
        <div className="md:col-span-6">
          <Back />
          <Meta u={u} />
          <p className="font-mono text-xs uppercase tracking-[0.4em] mt-8">Story Avenue Comics presents</p>
          <h1 className="font-display uppercase text-7xl md:text-[9rem] leading-[0.8] mt-2 animate-rise">
            Story<br /><span className="text-stroke">Avenue</span>
          </h1>
          <p className="font-hand text-2xl mt-4 -rotate-1">Five stories. One young Bronx native.</p>
        </div>
        <div className="md:col-span-6 relative h-[60svh]">
          {tones.map((t, i) => (
            <div
              key={i}
              aria-hidden
              className={`absolute ${t} gutter w-[34%] aspect-[2/3] grid place-items-center font-display text-6xl text-void animate-deal`}
              style={{ left: `${i * 16}%`, top: `${[12, 0, 18, 4, 22][i]}%`, ["--r" as string]: `${(i - 2) * 5}deg`, animationDelay: `${0.2 + i * 0.12}s` }}
            >
              {["I", "II", "III", "IV", "V"][i]}
            </div>
          ))}
          <img src={u.image} alt="SAC Presents: Story Avenue cover" className="absolute right-0 bottom-0 w-[46%] ink-border rotate-3 animate-deal" style={{ animationDelay: "0.9s" }} />
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Story introduction with progressive reveal ---------- */
function StoryIntro({ u }: { u: Universe }) {
  const [open, setOpen] = useState(false);
  const chapters = u.chapters ?? [];
  return (
    <section className="px-4 md:px-8 py-24 border-t border-border grid md:grid-cols-12 gap-10" aria-labelledby="story-h">
      <div className="md:col-span-3">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-mood">Chapter 00</p>
        <h2 id="story-h" className="font-display uppercase text-5xl leading-[0.9] mt-2">The story</h2>
      </div>
      <div className="md:col-span-7">
        <Reveal>
          <p className="text-xl md:text-2xl leading-relaxed first-letter:font-display first-letter:text-8xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.8] first-letter:text-mood">{u.synopsis}</p>
        </Reveal>
        {chapters.length > 0 && (
          <>
            <div id="more-story" hidden={!open} className="mt-8 space-y-6">
              {chapters.map((c, i) => (
                <div key={i} className="grid grid-cols-[auto_1fr] gap-4 animate-rise" style={{ animationDelay: `${i * 0.12}s` }}>
                  <span className="font-display text-3xl text-mood">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-lg text-muted-foreground leading-relaxed">{c}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-8" aria-expanded={open} aria-controls="more-story" onClick={() => setOpen(!open)}>
              {open ? "Close the file" : u.slug === "spit-fighter" ? "Behind the scenes" : "Read deeper"}
            </Button>
          </>
        )}
        {u.warning && <p className="mt-10 border-l-4 border-crimson pl-4 text-sm text-muted-foreground">{u.warning}</p>}
      </div>
    </section>
  );
}

/* ---------- Anthology five stories: flip doors ---------- */
function FiveStories({ stories }: { stories: { title: string; logline: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="px-4 md:px-8 pb-24" aria-labelledby="five-h">
      <h2 id="five-h" className="font-display uppercase text-5xl md:text-7xl mb-10">Five doors</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stories.map((s, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={s.title} kind="drop" delay={i * 0.08}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className={`w-full min-h-72 text-left p-6 gutter flex flex-col justify-between transition-colors ${isOpen ? `${tones[i]} text-void` : "bg-card hover:bg-muted"}`}
              >
                <span className="font-display text-6xl">{["I", "II", "III", "IV", "V"][i]}</span>
                <span>
                  <span className="block font-display uppercase text-3xl">{s.title}</span>
                  <span className={`block mt-2 ${isOpen ? "font-hand text-lg" : "font-mono text-[10px] uppercase tracking-widest text-muted-foreground"}`}>
                    {isOpen ? s.logline : "Open this door"}
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Artwork gallery + lightbox ---------- */
function Gallery({ u, locked }: { u: Universe; locked: boolean }) {
  const [view, setView] = useState<number | null>(null);
  useEffect(() => {
    if (view === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setView(null);
      if (e.key === "ArrowRight") setView((v) => ((v ?? 0) + 1) % u.gallery.length);
      if (e.key === "ArrowLeft") setView((v) => ((v ?? 0) - 1 + u.gallery.length) % u.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, u.gallery.length]);

  const spans = ["md:col-span-5 md:row-span-2", "md:col-span-4", "md:col-span-3", "md:col-span-3", "md:col-span-4 md:row-span-2", "md:col-span-5"];
  return (
    <section className="px-4 md:px-8 py-24 border-t border-border" aria-labelledby="gal-h">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <h2 id="gal-h" className="font-display uppercase text-5xl md:text-7xl">The art</h2>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{u.gallery.length} authorized {u.gallery.length === 1 ? "piece" : "pieces"} · more artwork to be supplied</p>
      </div>
      {locked ? (
        <p className="border-2 border-dashed border-crimson p-8 text-muted-foreground">Artwork is hidden until you accept the trigger warning above.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-12 md:auto-rows-[220px] gap-3">
          {u.gallery.map((g, i) => (
            <Reveal key={g.src} delay={(i % 6) * 0.06} className={`${spans[i % spans.length]} ${u.gallery.length === 1 ? "md:col-span-6 md:row-span-2" : ""}`}>
              <button onClick={() => setView(i)} className="group relative block h-full w-full min-h-48 overflow-hidden gutter bg-card" aria-label={`View larger: ${g.alt}`}>
                <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover grayscale-[60%] group-hover:grayscale-0 group-hover:scale-105 transition duration-500" />
                <span className="absolute bottom-2 left-2 bg-void/80 font-mono text-[10px] uppercase px-2 py-1">Panel {String(i + 1).padStart(2, "0")}</span>
              </button>
            </Reveal>
          ))}
        </div>
      )}
      {view !== null && (
        <div role="dialog" aria-modal="true" aria-label={u.gallery[view]!.alt} className="fixed inset-0 z-[70] bg-void/95 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <img src={u.gallery[view]!.src} alt={u.gallery[view]!.alt} className="max-h-[85vh] max-w-full ink-border animate-rise" onClick={(e) => e.stopPropagation()} />
          <div className="absolute top-4 right-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
            {u.gallery.length > 1 && (
              <>
                <Button variant="outline" size="sm" onClick={() => setView((view - 1 + u.gallery.length) % u.gallery.length)} aria-label="Previous">←</Button>
                <Button variant="outline" size="sm" onClick={() => setView((view + 1) % u.gallery.length)} aria-label="Next">→</Button>
              </>
            )}
            <Button variant="ink" size="sm" onClick={() => setView(null)} autoFocus>Close</Button>
          </div>
          <p className="absolute bottom-4 font-mono text-xs uppercase tracking-widest">{view + 1} / {u.gallery.length}</p>
        </div>
      )}
    </section>
  );
}

/* ---------- Purchase / release CTA ---------- */
function Cta({ u }: { u: Universe }) {
  const { add } = useCart();
  const [added, setAdded] = useState<string | null>(null);
  const own = products.filter((p) => p.universe === u.slug && p.category !== "Apparel");
  const merch = products.filter((p) => p.universe === u.slug && p.category === "Apparel");
  const main = u.productSlug ? getProduct(u.productSlug) : undefined;
  const comics = own.length ? own : main ? [main] : [];

  return (
    <section className="px-4 md:px-8 py-24 bg-mood text-void grain" aria-labelledby="cta-h">
      {comics.length ? (
        <>
          <h2 id="cta-h" className="font-display uppercase text-6xl md:text-9xl leading-[0.82]">Take it home.</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-4xl">
            {comics.map((p) => (
              <div key={p.slug} className="bg-void text-bone p-5 flex gap-5 items-center shadow-[8px_8px_0_0_var(--void)]">
                <img src={p.image} alt="" className="w-24 aspect-[3/4] object-cover" />
                <div className="flex-1">
                  <p className="font-display uppercase text-xl leading-tight">{p.name}</p>
                  <p className="font-display text-3xl mt-1">
                    {p.salePrice && <s className="text-lg opacity-50 mr-2">{money(p.price)}</s>}
                    {money(effectivePrice(p))}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 items-center">
                    <Button variant="ink" size="sm" onClick={() => { add(p.slug); setAdded(p.slug); }}>{added === p.slug ? "Added ✓" : "Add to cart"}</Button>
                    <Link to="/shop/$slug" params={{ slug: p.slug }} className="text-sm underline underline-offset-4 hover:text-acid">Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {added && <Link to="/cart" className="mt-6 inline-block font-display uppercase underline underline-offset-4">View cart →</Link>}
          <p className="mt-6 font-mono text-xs uppercase tracking-widest">Prices exclude sales tax · Digital editions coming soon to this store</p>
        </>
      ) : (
        <>
          <h2 id="cta-h" className="font-display uppercase text-6xl md:text-9xl leading-[0.82]">Not out yet.<br />Be first.</h2>
          <p className="mt-6 max-w-lg text-lg">{u.title} is {u.status.toLowerCase()}. Join the avenue to hear the moment it drops.</p>
          <Button asChild size="lg" className="mt-8 bg-void text-bone hover:bg-bone hover:text-void"><Link to="/" hash="join-h">Get release updates</Link></Button>
        </>
      )}
      {merch.length > 0 && (
        <div className="mt-16">
          <p className="font-display uppercase text-3xl mb-6">Wear the universe</p>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {merch.map((p) => (
              <Link key={p.slug} to="/shop/$slug" params={{ slug: p.slug }} className="shrink-0 w-44 group">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover gutter group-hover:-rotate-2 transition" />
                <p className="mt-2 font-display uppercase text-sm leading-tight">{p.name}</p>
                <p className="font-mono text-xs">{money(effectivePrice(p))}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
