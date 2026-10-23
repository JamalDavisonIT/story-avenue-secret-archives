import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { universes } from "@/lib/catalog";

const layout = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-12 md:h-56"];

export function UniverseSelector() {
  const [active, setActive] = useState(0);
  const a = universes[active]!;
  return (
    <div className={`${a.theme} relative`}>
      <div aria-hidden className="absolute -inset-6 bg-mood/10 blur-3xl transition-colors duration-700" />
      <div className="relative grid md:grid-cols-12 gap-4 md:auto-rows-[260px]">
        {universes.map((u, i) => (
          <Link
            key={u.slug}
            to={`/universes/${u.slug}` as "/universes/m"}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={`${u.theme} group relative overflow-hidden border-2 min-h-56 ${layout[i]} ${active === i ? "border-mood" : "border-border"} transition-colors`}
          >
            <img src={u.image} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${active === i ? "opacity-70 scale-105" : "opacity-25 grayscale"}`} />
            <div className="absolute inset-0 bg-gradient-to-r from-void/90 to-transparent" />
            <div className="relative h-full p-6 flex flex-col justify-between">
              <span className="font-display text-7xl text-stroke leading-none">{u.number}</span>
              <div>
                <span className="inline-block bg-mood text-void font-mono text-[10px] uppercase tracking-widest px-2 py-1">{u.status}</span>
                <h3 className="font-display uppercase text-3xl md:text-5xl leading-[0.9] mt-2">{u.title}</h3>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-1">{u.kicker}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
