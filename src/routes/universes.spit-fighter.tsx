import { createFileRoute } from "@tanstack/react-router";
import { UniversePage } from "@/components/site/UniversePage";
import { getUniverse } from "@/lib/catalog";
import { seo } from "@/lib/seo";

const u = getUniverse("spit-fighter");

export const Route = createFileRoute("/universes/spit-fighter")({
  head: () => seo("/universes/spit-fighter", `${u.title} — Story Avenue Comics`, u.synopsis.slice(0, 155), u.image),
  component: () => <UniversePage slug="spit-fighter" />,
});
