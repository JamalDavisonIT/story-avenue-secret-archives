import { createFileRoute } from "@tanstack/react-router";
import { UniversePage } from "@/components/site/UniversePage";
import { getUniverse } from "@/lib/catalog";
import { seo } from "@/lib/seo";

const u = getUniverse("m");

export const Route = createFileRoute("/universes/m")({
  head: () => seo("/universes/m", `${u.title} — Story Avenue Comics`, u.synopsis.slice(0, 155), u.image),
  component: () => <UniversePage slug="m" />,
});
