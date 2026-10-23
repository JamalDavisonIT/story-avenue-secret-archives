import { createFileRoute, Link } from "@tanstack/react-router";
import { products, getProduct, money, type Product } from "@/lib/catalog";
import { seo } from "@/lib/seo";
import hero from "@/assets/apparel/hero.jpg";
import rooftop from "@/assets/apparel/rooftop.jpg";
import hallway from "@/assets/apparel/hallway.jpg";
import studio from "@/assets/apparel/studio.jpg";

// Preview of the apparel campaign treatment. Campaign photos are AI concept imagery with
// plain garments; every product card uses the real product photo from the catalog.
export const Route = createFileRoute("/shop/apparel-preview")({
  head: () => ({
    ...seo("/shop/apparel-preview", "Apparel Campaign Preview — Story Avenue Comics", "Story Avenue Comics streetwear: M hoodies, tees, leggings and more, shot on the streets of New York."),
    meta: [
      ...seo("/shop/apparel-preview", "Apparel Campaign Preview — Story Avenue Comics", "Story Avenue Comics streetwear: M hoodies, tees, leggings and more, shot on the streets of New York.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ApparelPreview,
});

const Concept = () => (
  <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest bg-void/80 text-bone px-2 py-1">
    Concept image · not the actual product
  </span>
);

function ApparelPreview() {
  const apparel = products.filter((p) => p.category === "Apparel");
  const first = apparel.slice(0, 3);
  const second = apparel.slice(3);
  return (
    <div className="bg-void text-bone">
      <div className="pt-20 px-4 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid border-2 border-dashed border-acid/60 px-3 py-2 inline-block">
          Preview · compare with the <Link to="/shop" className="underline underline-offset-4">current shop</Link>
        </p>
      </div>

      {/* Hero */}
      <section className="relative mt-4 h-[88vh] min-h-[560px] overflow-hidden">
        <img src={hero} alt="Two models in plain black hoodie and white tee on a Bronx street at night" width={1920} height={1088} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
        <Concept />
        <div className="relative h-full flex flex-col justify-end px-4 md:px-8 pb-14 max-w-5xl">
          <p className="font-hand text-crimson text-2xl -rotate-2">Uptown issue</p>
          <h1 className="font-display uppercase leading-[0.85] text-[16vw] md:text-[9rem]">Wear the<br />Avenue.</h1>
          <p className="mt-4 max-w-md text-bone/80">Streetwear from the Story Avenue Comics universe. Bronx-born. Built for the block.</p>
          <a href="#drop" className="mt-6 self-start font-display uppercase text-lg bg-crimson text-void px-6 py-3 hover:bg-acid transition">Shop the drop ↓</a>
        </div>
      </section>

      {/* Drop 1 */}
      <section id="drop" className="px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="relative">
            <img src={rooftop} alt="Model in plain black cropped hoodie and leggings on a New York rooftop" width={1024} height={1536} loading="lazy" className="w-full aspect-[2/3] object-cover border-2 border-bone" />
            <Concept />
            <p className="absolute -top-4 -right-2 font-display uppercase bg-acid text-void px-3 py-1 rotate-3">Look 01</p>
          </div>
          <ShopLook products={[getProduct("m-the-comic-unisex-hoodie"), getProduct("m-the-comic-yoga-leggings")]} />
        </div>
        <div className="lg:col-span-7 lg:pt-24">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">Drop 01 · M The Comic</p>
          <h2 className="font-display uppercase text-5xl md:text-7xl leading-[0.9] mt-2">Fearless.<br />After dark.</h2>
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {first.map((p) => <Card key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* Studio banner */}
      <section className="relative">
        <img src={studio} alt="Two models back to back in plain black and bone hoodies under red light" width={1536} height={1024} loading="lazy" className="w-full h-[70vh] object-cover" />
        <Concept />
        <p className="absolute top-8 right-4 md:right-8 font-display uppercase text-6xl md:text-9xl leading-none text-bone/90 text-right">Built<br />for the<br />block.</p>
      </section>

      {/* Drop 2 */}
      <section className="px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-crimson">Drop 02 · Everyday heavyweights</p>
          <h2 className="font-display uppercase text-5xl md:text-7xl leading-[0.9] mt-2">Zip up.<br />Stay cool.</h2>
          <div className="mt-10 grid grid-cols-2 gap-6">
            {second.map((p) => <Card key={p.slug} p={p} />)}
          </div>
        </div>
        <div className="lg:col-span-5 relative order-1 lg:order-2">
          <div className="relative">
            <img src={hallway} alt="Model in plain charcoal zip hoodie in an industrial hallway" width={1024} height={1536} loading="lazy" className="w-full aspect-[2/3] object-cover border-2 border-bone" />
            <Concept />
            <p className="absolute -top-4 -left-2 font-display uppercase bg-crimson text-void px-3 py-1 -rotate-3">Look 02</p>
          </div>
          <ShopLook products={[getProduct("unisex-zip-hoodie")]} />
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <p className="text-sm text-muted-foreground max-w-xl">Campaign photos are concept images with plain clothing, shown for mood only. Each item's real photo appears on its card and product page. Prices exclude sales tax.</p>
      </section>
    </div>
  );
}

function ShopLook({ products: lookItems }: { products: (Product | undefined)[] }) {
  const items = lookItems.filter((p): p is Product => Boolean(p));
  if (items.length === 0) return null;
  return (
    <div className="mt-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-acid mb-2">Shop this look</p>
      <div className="flex flex-col gap-2">
        {items.map((p) => (
          <Link
            key={p.slug}
            to="/shop/$slug"
            params={{ slug: p.slug }}
            className="group flex items-center gap-3 border-2 border-border bg-card p-2 hover:border-acid transition"
            aria-label={`${p.name} — ${money(p.salePrice ?? p.price)} — open product page`}
          >
            <img src={p.image} alt={p.name} loading="lazy" className="h-14 w-14 object-cover shrink-0" />
            <span className="flex-1 min-w-0">
              <span className="block font-display uppercase text-sm leading-tight truncate group-hover:text-acid">{p.name}</span>
              <span className="font-mono text-xs text-bone/80">
                {p.salePrice ? <><s>{money(p.price)}</s> {money(p.salePrice)}</> : money(p.price)}
              </span>
            </span>
            <span aria-hidden="true" className="font-display text-acid text-xl group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Card({ p }: { p: Product }) {
  return (
    <Link to="/shop/$slug" params={{ slug: p.slug }} className="group block">
      <div className="relative overflow-hidden bg-card border-2 border-border group-hover:border-acid transition">
        <img src={p.image} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover group-hover:scale-105 transition duration-500" />
        {p.label && <span className="absolute bottom-2 right-2 font-hand bg-crimson text-void px-2 -rotate-3">{p.label}</span>}
      </div>
      <h3 className="mt-3 font-display uppercase text-lg leading-tight group-hover:text-acid">{p.name}</h3>
      <p className="font-mono text-sm text-bone/80">{p.salePrice ? <><s>{money(p.price)}</s> {money(p.salePrice)}</> : money(p.price)}</p>
    </Link>
  );
}
