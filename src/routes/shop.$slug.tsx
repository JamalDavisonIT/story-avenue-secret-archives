import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getProduct, getUniverse, money, effectivePrice } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { seo, SITE } from "@/lib/seo";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p, params }) =>
    p
      ? {
          ...seo(`/shop/${params.slug}`, `${p.name} — Story Avenue Comics Shop`, `${p.name} from Story Avenue Comics. ${money(effectivePrice(p))}, excluding sales tax.`, p.image),
          scripts: [{
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org", "@type": "Product", name: p.name, image: p.image,
              brand: { "@type": "Brand", name: "Story Avenue Comics" },
              offers: { "@type": "Offer", price: effectivePrice(p).toFixed(2), priceCurrency: "USD", url: `${SITE}/shop/${p.slug}` },
            }),
          }],
        }
      : { meta: [{ title: "Product not found — Story Avenue Comics" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => (
    <div className="pt-40 pb-24 px-4 md:px-8">
      <h1 className="font-display uppercase text-6xl">Lost in the archive</h1>
      <p className="text-muted-foreground mt-3">That item isn't on the shelves.</p>
      <Button asChild variant="ink" className="mt-6"><Link to="/shop">Back to the shop</Link></Button>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const u = p.universe ? getUniverse(p.universe) : undefined;
  return (
    <section className={`${u?.theme ?? "theme-anthology"} pt-28 pb-20 px-4 md:px-8 grid md:grid-cols-2 gap-12`}>
      <div>
        <Link to="/shop" className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-acid">← The archive</Link>
        <img src={p.image.replace("w_800", "w_1200")} alt={p.name} className="mt-6 ink-border w-full aspect-[3/4] object-cover bg-card" />
      </div>
      <div className="md:pt-16">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-mood">{p.category}{p.label ? ` · ${p.label}` : ""}</p>
        <h1 className="font-display uppercase text-5xl md:text-7xl leading-[0.9] mt-3">{p.name}</h1>
        <p className="font-display text-4xl mt-6">
          {p.salePrice && <s className="text-2xl opacity-50 mr-3">{money(p.price)}</s>}
          {money(effectivePrice(p))}
        </p>
        <p className="text-sm text-muted-foreground mt-1">Excluding sales tax. Shipping calculated at checkout.</p>
        {u && (
          <p className="mt-6 text-muted-foreground">
            From the universe of <Link to={`/universes/${u.slug}` as "/universes/m"} className="text-bone underline underline-offset-4 decoration-mood">{u.title}</Link>.
          </p>
        )}
        <div className="mt-8 flex items-center gap-4">
          <label htmlFor="qty" className="font-mono text-xs uppercase tracking-widest">Qty</label>
          <div className="flex border-2 border-bone">
            <button aria-label="Decrease quantity" className="w-10 h-11 hover:bg-bone hover:text-void" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <input id="qty" type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} className="w-14 text-center bg-transparent font-mono" />
            <button aria-label="Increase quantity" className="w-10 h-11 hover:bg-bone hover:text-void" onClick={() => setQty(qty + 1)}>+</button>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button variant="ink" size="lg" onClick={() => { add(p.slug, qty); setAdded(true); }}>{added ? "Added ✓" : "Add to cart"}</Button>
          {added && <Button asChild variant="outline" size="lg"><Link to="/cart">View cart</Link></Button>}
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">Stock status: to be connected to inventory</p>
      </div>
    </section>
  );
}
