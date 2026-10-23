import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/Chrome";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seo("/about", "Karté Mays-Fowler — Founder of Story Avenue Comics", "Meet Karté Mays-Fowler, Bronx-born storyteller writing professionally since 1998 and founder of Story Avenue Comics (est. 2020)."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Story Avenue Comics, LLC", foundingDate: "2020", founder: { "@type": "Person", name: "Karté Mays-Fowler" }, email: "storyavenuecomics@gmail.com" }) }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero number="01" eyebrow="Origin chapter" title="Meet the storyteller" />
      <section className="px-4 md:px-8 py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="ink-border aspect-[4/5] bg-card halftone grid place-items-center text-center p-8">
            <div>
              <p className="font-hand text-3xl text-crimson">Karté Mays-Fowler</p>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-2">Photo placeholder — awaiting authorized image</p>
            </div>
          </div>
        </div>
        <div className="md:col-span-7 space-y-8 text-lg leading-relaxed">
          <p className="font-display uppercase text-4xl md:text-5xl leading-[0.95]">Even as a young child, Karté conjured up stories and shared them with family and friends.</p>
          <p className="text-muted-foreground">His storytelling and writing have developed quite a bit since then, but the thrill of creation he first discovered as a child has never gone away. Karté has been writing professionally since 1998 and has no intention of slowing down anytime soon.</p>
          <p className="text-muted-foreground">From short stories to short films and video production, Karté has honed his craft over the years. With the publishing of <em>Marauders of the Multiverse</em> from the Legion of Geek, Karté made his mark — and now, with Story Avenue Comics, he's poised to make an even bigger impact.</p>
          <div className="border-l-4 border-acid pl-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-acid mb-2">The mission</p>
            <p>Our mission here at Story Avenue Comics is to create stories. Through those stories, we increase the appetite for wonder, unlocking the wealth of imagination within ourselves and others, thus building a better world with every story.</p>
          </div>
          <blockquote className="font-hand text-3xl">“We are each the writer of our own story. We only need to find the will to direct them accordingly.”</blockquote>
          <Button asChild variant="ink" size="lg"><Link to="/contact">Get in touch</Link></Button>
        </div>
      </section>
    </>
  );
}
