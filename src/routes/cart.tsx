import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DemoNotice, PageHero } from "@/components/site/Chrome";
import { cartSubtotal, useCart } from "@/lib/cart";
import { getProduct, money, effectivePrice } from "@/lib/catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cart")({
  head: () => seo("/cart", "Your Cart — Story Avenue Comics", "Review the comics and merch in your Story Avenue Comics cart."),
  component: Cart,
});

function Cart() {
  const { lines, setQty, remove } = useCart();
  const subtotal = cartSubtotal(lines);
  return (
    <>
      <PageHero number="◎" eyebrow="Your haul" title="Cart" />
      <section className="px-4 md:px-8 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          {lines.length === 0 ? (
            <div className="border-2 border-dashed border-border p-10 text-center">
              <p className="font-display uppercase text-4xl">Nothing here yet</p>
              <p className="text-muted-foreground mt-2">The avenue is full of stories. Grab one.</p>
              <Button asChild variant="ink" className="mt-6"><Link to="/shop">Shop the comics</Link></Button>
            </div>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {lines.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                return (
                  <li key={l.slug} className="py-5 flex gap-4 items-center">
                    <img loading="lazy" decoding="async" src={p.image} alt="" className="w-20 h-24 object-cover border border-border" />
                    <div className="flex-1 min-w-0">
                      <Link to="/shop/$slug" params={{ slug: p.slug }} className="font-display uppercase text-lg hover:text-acid">{p.name}</Link>
                      <p className="font-mono text-sm text-muted-foreground">{money(effectivePrice(p))} each</p>
                      <button onClick={() => remove(p.slug)} className="mt-1 text-xs underline text-muted-foreground hover:text-crimson">Remove</button>
                    </div>
                    <div className="flex border-2 border-bone">
                      <button aria-label={`Decrease ${p.name}`} className="w-11 h-11 focus-visible:outline-2 focus-visible:outline-mood" onClick={() => setQty(p.slug, l.qty - 1)}>−</button>
                      <span className="w-10 grid place-items-center font-mono" aria-live="polite" aria-label={`Quantity ${l.qty}`}>{l.qty}</span>
                      <button aria-label={`Increase ${p.name}`} className="w-11 h-11 focus-visible:outline-2 focus-visible:outline-mood" onClick={() => setQty(p.slug, l.qty + 1)}>+</button>
                    </div>
                    <p className="w-20 text-right font-display text-xl">{money(effectivePrice(p) * l.qty)}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <aside className="lg:col-span-4 border-2 border-bone p-6 h-fit space-y-4">
          <div className="flex justify-between font-mono text-sm"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="flex justify-between font-mono text-sm text-muted-foreground"><span>Shipping</span><span>At checkout</span></div>
          <div className="flex justify-between font-mono text-sm text-muted-foreground"><span>Sales tax</span><span>At checkout</span></div>
          <div aria-live="polite" className="flex justify-between font-display text-3xl border-t border-border pt-4"><span>Total</span><span>{money(subtotal)}+</span></div>
          <Button variant="ink" size="lg" className="w-full" disabled aria-describedby="checkout-note">Checkout — coming soon</Button>
          <DemoNotice><span id="checkout-note">Secure checkout isn't connected yet. No orders or payments are taken.</span></DemoNotice>
        </aside>
      </section>
    </>
  );
}
