import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Chrome";
import { UniverseSelector } from "@/components/site/UniverseSelector";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/universes/")({
  head: () => seo("/universes", "Comic Universes — Story Avenue Comics", "Explore every Story Avenue universe: M, Spit-Fighter, Marauders of the Multiverse and the SAC Presents: Story Avenue anthology."),
  component: () => (
    <>
      <PageHero number="04" eyebrow="Universe explorer" title="Choose your universe">
        Four worlds. One avenue. Hover, tap or tab through to pick your door.
      </PageHero>
      <section className="px-4 md:px-8 py-16"><UniverseSelector /></section>
    </>
  ),
});
