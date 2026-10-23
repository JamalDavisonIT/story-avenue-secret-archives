import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Chrome";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("/terms", "Terms of Service — Story Avenue Comics", "Terms of service for the Story Avenue Comics website and shop."),
  component: () => (
    <>
      <PageHero number="§" eyebrow="Legal" title="Terms of service" />
      <section className="px-4 md:px-8 py-16 max-w-3xl space-y-4 text-muted-foreground">
        <p className="border-2 border-dashed border-acid text-acid p-4 font-mono text-sm">Placeholder — the final terms must be supplied or approved by Story Avenue Comics, LLC.</p>
        <p>All characters, stories and artwork © Story Avenue Comics, LLC. Prices are listed in USD and exclude sales tax.</p>
      </section>
    </>
  ),
});
