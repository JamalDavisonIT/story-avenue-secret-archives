import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/Chrome";
import { products, money, type Product } from "@/lib/catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/shop/")({
  head: () => seo("/shop", "Shop Comics & Merch — Story Avenue Comics", "Buy M, Marauders of the Multiverse, SAC Presents: Story Avenue, bundles and M apparel from Story Avenue Comics."),
  component: Shop,
});

const cats = ["All", "Comics", "Bundles", "Apparel"] as const;

function Shop() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = products.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      <PageHero number="$" eyebrow="The underground shop" title="The Archive">
        Comics first. Then the threads. Prices exclude sales tax.
      </PageHero>
      <section className="px-4 md:px-8 py-12">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Shop categories">
            {cats
              .filter((c) => c !== "Apparel")
              .map((c) => (
                <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`font-display uppercase px-5 py-2 border-2 ${cat === c ? "bg-bone text-void border-bone" : "border-border hover:border-bone"}`}>{c}</button>
              ))}
          </div>
          <Link
            to="/shop/apparel-preview"
            aria-label="Apparel — open the campaign preview"
            className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-2 border-border bg-card px-4 py-3 hover:border-acid sm:inline-flex sm:w-auto sm:items-center sm:gap-2 sm:bg-transparent sm:px-5 sm:py-2 sm:hover:border-bone"
          >
            <span className="min-w-0">
              <span className="block font-mono text-[10px] uppercase text-acid sm:hidden">Campaign preview</span>
              <span className="block font-display uppercase text-lg sm:text-base">Apparel</span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-acid">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {list.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
        </div>
      </section>
      <section className="px-4 md:px-8 pb-20">
        <div className="border-2 border-dashed border-border p-6 max-w-xl">
          <p className="font-display uppercase text-2xl">Gift cards</p>
          <p className="text-sm text-muted-foreground mt-1">Coming after we migrate existing gift cards from the current store.</p>
        </div>
      </section>
    </>
  );
}

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <Link to="/shop/$slug" params={{ slug: p.slug }} className="group block">
      <div className="relative">
        <span className="absolute top-2 left-2 z-10 font-mono text-[10px] uppercase bg-void/80 px-2 py-1">#{String(i + 1).padStart(3, "0")} · {p.category}</span>
        {p.label && <span className="absolute bottom-2 right-2 z-10 font-hand bg-crimson text-void px-2 -rotate-3">{p.label}</span>}
        <img src={p.image} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover bg-card border-2 border-border group-hover:border-acid transition" />
      </div>
      <h2 className="mt-3 font-display uppercase text-lg leading-tight group-hover:text-acid">{p.name}</h2>
      <p className="font-mono text-sm text-muted-foreground">
        {p.salePrice ? <><s>{money(p.price)}</s> <span className="text-bone">{money(p.salePrice)}</span></> : money(p.price)}
      </p>
    </Link>
  );
}
