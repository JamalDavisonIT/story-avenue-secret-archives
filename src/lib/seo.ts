export const SITE = "https://storyavenuecomics.com";

export function seo(path: string, title: string, description: string, image?: string) {
  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: SITE + path },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (image) meta.push({ property: "og:image", content: image }, { name: "twitter:image", content: image });
  return { meta, links: [{ rel: "canonical", href: SITE + path }] };
}
