import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DemoNotice, PageHero } from "@/components/site/Chrome";
import { contact } from "@/lib/catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("/contact", "Contact Story Avenue Comics", "Reach Story Avenue Comics, LLC in Albany, NY by email, phone or message."),
  component: Contact,
});

function Contact() {
  const [msg, setMsg] = useState<string | null>(null);
  const field = "w-full bg-transparent border-2 border-border focus:border-acid px-4 h-12";
  return (
    <>
      <PageHero number="@" eyebrow="Get in touch" title="Let's chat" />
      <section className="px-4 md:px-8 py-16 grid md:grid-cols-2 gap-12">
        <div className="space-y-4 text-lg">
          <p className="font-display uppercase text-3xl">{contact.company}</p>
          <address className="not-italic text-muted-foreground">{contact.address.map((a) => <p key={a}>{a}</p>)}</address>
          <p><a href={`mailto:${contact.email}`} className="underline decoration-crimson underline-offset-4 hover:text-acid">{contact.email}</a></p>
          <p><a href="tel:+16463979249" className="hover:text-acid">{contact.phone}</a></p>
        </div>
        <form
          className="space-y-4"
          onSubmit={(e) => { e.preventDefault(); setMsg(`This form isn't connected yet, so nothing was sent. Please email ${contact.email} directly.`); }}
        >
          <DemoNotice>Form not connected — messages are not sent.</DemoNotice>
          <label className="block"><span className="font-mono text-xs uppercase tracking-widest">Name</span><input required className={field} /></label>
          <label className="block"><span className="font-mono text-xs uppercase tracking-widest">Email</span><input required type="email" className={field} /></label>
          <label className="block"><span className="font-mono text-xs uppercase tracking-widest">Message</span><textarea required rows={5} className={`${field} h-auto py-3`} /></label>
          <Button type="submit" variant="ink" size="lg">Send</Button>
          {msg && <p role="status" className="font-mono text-sm text-acid">{msg}</p>}
        </form>
      </section>
    </>
  );
}
