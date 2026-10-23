import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Chrome";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/journal")({
  head: () => seo("/journal", "Journal — News from Story Avenue Comics", "Release news, creator updates and dispatches from Story Avenue Comics."),
  component: () => (
    <>
      <PageHero number="✎" eyebrow="Dispatches" title="Journal">News, releases and creator updates.</PageHero>
      <section className="px-4 md:px-8 py-20 grid md:grid-cols-2 gap-6">
        <Link to="/universes/marauders" className="border-2 border-border hover:border-portal p-8 block">
          <p className="font-mono text-xs uppercase tracking-widest text-portal">Release · 2024</p>
          <h2 className="font-display uppercase text-4xl mt-3">Marauders of the Multiverse Vol. 1 — Re-Release</h2>
        </Link>
        <Link to="/universes/spit-fighter" className="border-2 border-border hover:border-acid p-8 block">
          <p className="font-mono text-xs uppercase tracking-widest text-acid">In development</p>
          <h2 className="font-display uppercase text-4xl mt-3">Spit-Fighter is on the way</h2>
        </Link>
        <div className="md:col-span-2 border-2 border-dashed border-border p-8 text-muted-foreground">
          No full journal posts yet. New entries will appear here once Story Avenue Comics publishes them.
        </div>
      </section>
    </>
  ),
});
