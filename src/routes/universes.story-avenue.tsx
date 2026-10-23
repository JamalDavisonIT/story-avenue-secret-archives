import { createFileRoute } from "@tanstack/react-router";
import { UniversePage } from "@/components/site/UniversePage";
import { getUniverse } from "@/lib/catalog";
import { seo } from "@/lib/seo";

const u = getUniverse("story-avenue");

export const Route = createFileRoute("/universes/story-avenue")({
  head: () => seo("/universes/story-avenue", `${u.title} — Story Avenue Comics`, u.synopsis.slice(0, 155), u.image),
  component: () => <UniversePage slug="story-avenue" />,
});
