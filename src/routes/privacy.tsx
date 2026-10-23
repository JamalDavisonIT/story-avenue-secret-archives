import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Chrome";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("/privacy", "Privacy Policy — Story Avenue Comics", "How Story Avenue Comics handles your information."),
  component: () => (
    <>
      <PageHero number="§" eyebrow="Legal" title="Privacy policy" />
      <section className="px-4 md:px-8 py-16 max-w-3xl space-y-4 text-muted-foreground">
        <p className="border-2 border-dashed border-acid text-acid p-4 font-mono text-sm">Placeholder — the final privacy policy must be supplied or approved by Story Avenue Comics, LLC.</p>
        <p>This site currently stores your cart and discovered secret files only in your own browser. No account, payment, or newsletter data is collected yet.</p>
      </section>
    </>
  ),
});
