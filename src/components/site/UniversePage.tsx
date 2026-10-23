import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getUniverse, getProduct, products, money, effectivePrice, type UniverseSlug } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export function UniversePage({ slug }: { slug: UniverseSlug }) {
  const u = getUniverse(slug);
  const product = u.productSlug ? getProduct(u.productSlug) : undefined;
  const related = products.filter((p) => p.universe === slug && p.slug !== u.productSlug);
  const [accepted, setAccepted] = useState(!u.warning);
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <article className={`${u.theme}`}>
      <section className="grain relative min-h-[90svh] pt-28 px-4 md:px-8 pb-16 grid md:grid-cols-12 gap-10 items-end overflow-hidden">
        <span aria-hidden className="absolute right-0 top-20 font-display text-[40vw] md:text-[26vw] leading-none text-stroke opacity-10 select-none">{u.number}</span>
        {slug === "marauders" && <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_60px,var(--portal)_60px_61px)] opacity-20" />}
        {slug === "spit-fighter" && (
          <div aria-hidden className="absolute bottom-0 inset-x-0 h-32 flex items-end gap-1 px-4 opacity-30">
            {Array.from({ length: 64 }).map((_, i) => (
              <span key={i} className="flex-1 bg-acid animate-wave" style={{ height: `${20 + ((i * 37) % 80)}%`, animationDelay: `${(i % 9) * 0.1}s` }} />
            ))}
          </div>
        )}
        <div className="relative md:col-span-7">
          <Link to="/universes" className="block w-fit font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-acid">← All universes</Link>
          <p className="mt-8 inline-block bg-mood text-void font-mono text-xs uppercase tracking-widest px-2 py-1">{u.status}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-mood">{u.kicker}</p>
          <h1
            className={`font-display uppercase leading-[0.82] mt-3 animate-rise ${u.title.length > 12 ? "text-6xl md:text-8xl" : "text-[30vw] md:text-[16rem]"} ${slug === "marauders" ? "glitch" : ""}`}
            data-text={u.title}
          >
            {u.title}
          </h1>
        </div>
        <div className="relative md:col-span-5">
          {accepted ? (
            <img src={u.image} alt={`${u.title} cover art`} className="ink-border w-full max-w-md ml-auto -rotate-2 animate-rise" />
          ) : (
            <div role="alertdialog" aria-labelledby="cw-h" className="ink-border bg-void p-6 max-w-md ml-auto">
              <p id="cw-h" className="font-display uppercase text-3xl text-crimson">Content warning</p>
              <p className="mt-3 text-sm text-muted-foreground">{u.warning}</p>
              <Button variant="ink" className="mt-5" onClick={() => setAccepted(true)}>I understand — show the cover</Button>
            </div>
          )}
        </div>
      </section>

      <section className="px-4 md:px-8 py-20 border-t border-border grid md:grid-cols-12 gap-10">
        <h2 className="md:col-span-3 font-mono text-xs uppercase tracking-[0.3em] text-mood">The story</h2>
        <div className="md:col-span-6">
          <p className="text-xl md:text-2xl leading-relaxed first-letter:font-display first-letter:text-8xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.8] first-letter:text-mood">{u.synopsis}</p>
          {u.warning && <p className="mt-8 border-l-4 border-crimson pl-4 text-sm text-muted-foreground">{u.warning}</p>}
          {slug === "story-avenue" && (
            <div className="mt-10 grid grid-cols-5 gap-2" aria-label="Five stories">
              {["I", "II", "III", "IV", "V"].map((n, i) => (
                <div key={n} className={`aspect-[2/3] border-2 flex items-center justify-center font-display text-3xl ${["border-crimson", "border-acid", "border-portal", "border-bone", "border-crimson"][i]}`}>{n}</div>
              ))}
              <p className="col-span-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">Five stories — individual titles to be supplied</p>
            </div>
          )}
        </div>
        <aside className="md:col-span-3">
          {product ? (
            <div className="border-2 border-mood p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Get the comic</p>
              <p className="font-display text-4xl mt-2">
                {product.salePrice && <s className="text-xl opacity-50 mr-2">{money(product.price)}</s>}
                {money(effectivePrice(product))}
              </p>
              <Button variant="ink" className="mt-4 w-full" onClick={() => { add(product.slug); setAdded(true); }}>{added ? "Added ✓" : "Add to cart"}</Button>
              <Link to="/shop/$slug" params={{ slug: product.slug }} className="mt-3 block text-sm underline underline-offset-4 hover:text-acid">Product details</Link>
            </div>
          ) : (
            <div className="border-2 border-dashed border-mood p-5">
              <p className="font-display uppercase text-2xl">In development</p>
              <p className="text-sm text-muted-foreground mt-2">Not yet for sale. Join the newsletter for release news.</p>
              <Button asChild variant="outline" size="sm" className="mt-4"><Link to="/" hash="join-h">Get notified</Link></Button>
            </div>
          )}
        </aside>
      </section>

      {related.length > 0 && (
        <section className="px-4 md:px-8 py-16 border-t border-border">
          <h2 className="font-display uppercase text-4xl mb-8">Wear the universe</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p) => (
              <Link key={p.slug} to="/shop/$slug" params={{ slug: p.slug }} className="group">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover border-2 border-border group-hover:border-mood" />
                <p className="mt-2 font-display uppercase">{p.name}</p>
                <p className="font-mono text-sm text-muted-foreground">{money(effectivePrice(p))}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
