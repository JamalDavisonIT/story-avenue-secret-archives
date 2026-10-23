import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <section className="bg-crimson text-void px-4 md:px-8 py-24 grain" aria-labelledby="join-h">
      <p className="font-mono text-xs uppercase tracking-[0.3em] mb-6"><span className="bg-void text-crimson px-1.5 py-0.5">Scene 07</span> &nbsp; Join the avenue</p>
      <h2 id="join-h" className="font-display uppercase text-6xl md:text-[9vw] leading-[0.82] max-w-6xl">The stories are just getting started.</h2>
      <form
        className="mt-12 max-w-2xl"
        onSubmit={(e) => {
          e.preventDefault();
          if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg("Enter a valid email address.");
          if (!consent) return setMsg("Please confirm you agree to receive emails.");
          setMsg("Sign-ups aren't connected to an email service yet — nothing was sent or saved. Please check back soon.");
        }}
      >
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@avenue.com" className="flex-1 h-14 bg-void text-bone px-4 font-mono placeholder:text-bone/40 border-2 border-void" />
          <Button type="submit" variant="ink" size="lg">Join</Button>
        </div>
        <label className="mt-4 flex gap-3 items-start text-sm font-medium">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 size-4 accent-void" />
          I agree to receive emails from Story Avenue Comics about comic releases, creator updates and exclusive content. Unsubscribe anytime.
        </label>
        {msg && <p role="status" className="mt-4 font-mono text-sm bg-void text-acid px-3 py-2">{msg}</p>}
      </form>
    </section>
  );
}
