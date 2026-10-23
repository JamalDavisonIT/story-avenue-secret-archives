import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { contact } from "@/lib/catalog";

const nav = [
  { to: "/", label: "Explore" },
  { to: "/universes", label: "Comics" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "Creator" },
  { to: "/journal", label: "Journal" },
] as const;

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-end gap-1 leading-none ${className}`} aria-label="Story Avenue Comics">
      <span className="font-display text-2xl tracking-tight">STORY</span>
      <span className="font-hand text-crimson text-xl -rotate-6 -mb-0.5">Avenue</span>
      <span className="font-display text-xs bg-bone text-void px-1 py-0.5 mb-1">COMICS</span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <header className="fixed top-0 inset-x-0 z-50 mix-blend-normal">
      <div className="mx-auto flex items-center justify-between px-4 md:px-8 py-4 bg-void/80 backdrop-blur-sm border-b border-border">
        <Link to="/" className="text-bone" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-bone/80 hover:text-acid data-[status=active]:text-acid"
            >
              {n.label}
            </Link>
          ))}
          <CartLink count={count} />
        </nav>
        <div className="flex md:hidden items-center gap-3">
          <CartLink count={count} />
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 text-bone">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="md:hidden bg-crimson text-void min-h-[calc(100vh-72px)] p-6 flex flex-col gap-2 animate-in slide-in-from-top">
          {nav.map((n, i) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display text-6xl uppercase flex items-baseline gap-3">
              <span className="font-mono text-sm">0{i + 1}</span>{n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function CartLink({ count }: { count: number }) {
  return (
    <Link to="/cart" className="relative inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-bone hover:text-acid" aria-label={`Cart, ${count} items`}>
      <ShoppingBag className="size-5" />
      <span className="hidden md:inline">Cart</span>
      <span className="bg-acid text-void font-display px-1.5 min-w-5 text-center">{count}</span>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="border-t-4 border-bone bg-void text-bone">
      <div className="overflow-hidden border-b border-border py-3" aria-hidden>
        <div className="flex w-max animate-marquee font-display text-3xl uppercase gap-12 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-12">
              <span>We Live Out Our Dreams!</span><span className="text-crimson">✶</span>
              <span>Established 2020</span><span className="text-portal">✶</span>
              <span>Bronx Born Stories</span><span className="text-acid">✶</span>
              <span>We Live Out Our Dreams!</span><span className="text-crimson">✶</span>
            </span>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-4 gap-10 px-4 md:px-8 py-14">
        <div className="md:col-span-2">
          <Wordmark className="text-bone scale-125 origin-left" />
          <p className="mt-6 max-w-md text-muted-foreground font-hand text-xl">
            “We are each the writer of our own story. We only need to find the will to direct them accordingly.”
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest">— Karté K. Mays-Fowler</p>
        </div>
        <address className="not-italic text-sm space-y-1 text-muted-foreground">
          <p className="font-mono text-xs uppercase tracking-widest text-bone mb-2">HQ</p>
          <p>{contact.company}</p>
          {contact.address.map((a) => <p key={a}>{a}</p>)}
          <p><a className="hover:text-acid" href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <p><a className="hover:text-acid" href="tel:+16463979249">{contact.phone}</a></p>
        </address>
        <div className="text-sm space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest mb-2">Avenue</p>
          <Link to="/contact" className="block hover:text-acid">Contact</Link>
          <Link to="/privacy" className="block hover:text-acid">Privacy</Link>
          <Link to="/terms" className="block hover:text-acid">Terms</Link>
          <a href={contact.instagram} target="_blank" rel="noreferrer" className="block hover:text-acid">Instagram ↗</a>
          <a href={contact.twitter} target="_blank" rel="noreferrer" className="block hover:text-acid">Twitter ↗</a>
        </div>
      </div>
      <p className="px-4 md:px-8 pb-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">© {new Date().getFullYear()} Story Avenue Comics, LLC</p>
    </footer>
  );
}

export function PageHero({ number, eyebrow, title, children }: { number: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="grain relative pt-36 pb-16 px-4 md:px-8 border-b border-border overflow-hidden">
      <span aria-hidden className="absolute -right-6 -top-4 font-display text-[16rem] md:text-[24rem] leading-none text-stroke opacity-20 select-none">{number}</span>
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-mood">{eyebrow}</p>
      <h1 className="mt-4 font-display uppercase text-6xl md:text-9xl leading-[0.85] max-w-5xl animate-rise">{title}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
    </section>
  );
}

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <p role="note" className="border-2 border-dashed border-acid text-acid font-mono text-xs uppercase tracking-widest px-3 py-2">
      Demo · {children}
    </p>
  );
}
