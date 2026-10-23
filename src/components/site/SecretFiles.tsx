import { useEffect, useState } from "react";

// All secrets reuse authorized, existing Story Avenue content only.
const secrets = [
  { id: "quote", label: "Torn poster", reveal: "“We are each the writer of our own story. We only need to find the will to direct them accordingly.” — Karté K. Mays-Fowler" },
  { id: "street", label: "Street sign", reveal: "Story Ave & Thieriot Ave — a real Bronx corner, and the name behind the company." },
  { id: "train", label: "Subway token", reveal: "125th Street, the 6 train. Every ride home was another story being written." },
  { id: "motto", label: "Graffiti tag", reveal: "WE LIVE OUT OUR DREAMS! — the Story Avenue motto since 2020." },
];
const KEY = "sac-secrets";

export function SecretFiles() {
  const [found, setFound] = useState<string[]>([]);
  useEffect(() => { try { setFound(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { /* ignore */ } }, []);
  const reveal = (id: string) => {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };
  return (
    <section className="px-4 md:px-8 py-24 theme-marauders" aria-labelledby="secret-h">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6"><span className="bg-portal text-void px-1.5 py-0.5">Scene 06</span> &nbsp; The secret files</p>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10">
        <h2 id="secret-h" className="font-display uppercase text-5xl md:text-8xl leading-[0.85]">Classified.</h2>
        <p className="font-mono text-sm" aria-live="polite"><span className="text-portal font-display text-4xl">{found.length}</span> / {secrets.length} files recovered</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {secrets.map((s, i) => {
          const open = found.includes(s.id);
          return (
            <button
              key={s.id}
              onClick={() => reveal(s.id)}
              aria-expanded={open}
              className={`text-left min-h-56 p-6 border-2 transition ${open ? "border-portal bg-portal/10" : "border-dashed border-border hover:border-portal"} ${i % 2 ? "rotate-1" : "-rotate-1"} hover:rotate-0`}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">File {String(i + 1).padStart(2, "0")} · {s.label}</p>
              {open ? (
                <p className="mt-4 font-hand text-xl">{s.reveal}</p>
              ) : (
                <p className="mt-4 font-display text-3xl uppercase tracking-wider"><span className="bg-bone text-bone select-none">██████</span><br />Tap to declassify</p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
