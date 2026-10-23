// Content sourced from storyavenuecomics.com (audited Oct 2026). Do not invent lore, prices, or reviews.
export const wix = (id: string, w = 800) =>
  `https://static.wixstatic.com/media/${id}/v1/fit/w_${w},h_${Math.round(w * 1.5)},q_85,enc_auto/${id.split("~")[0]}.jpg`;

export type UniverseSlug = "m" | "spit-fighter" | "marauders" | "story-avenue";

export interface Universe {
  slug: UniverseSlug;
  number: string;
  title: string;
  kicker: string;
  status: "AVAILABLE" | "IN DEVELOPMENT" | "RE-RELEASE 2024";
  synopsis: string;
  image: string;
  theme: "theme-m" | "theme-spit" | "theme-marauders" | "theme-anthology";
  warning?: string;
  productSlug?: string;
}

export const universes: Universe[] = [
  {
    slug: "m",
    number: "01",
    title: "M",
    kicker: "Noir · Supernatural · Revenge",
    status: "AVAILABLE",
    synopsis:
      "M meets her tragic end in a city plagued by violence and corruption while she and her partner fight off home invaders. Miraculously resurrected, M, now fearless and enigmatic, discovers a newfound power hidden within, granting her extraordinary abilities that she channels into a relentless quest for justice. Fuelled by an unyielding desire for vengeance, M sets out to mercilessly confront and neutralize her killers.",
    image: wix("5a1365_3fa6656ac47b4566beb4d3037375021c~mv2.png"),
    theme: "theme-m",
    warning:
      "M contains depictions of violence and references to sexual assault. Viewer discretion is advised. If you or someone you know needs support, please contact a helpline such as the National Sexual Assault Hotline at 1-800-656-HOPE (1-800-656-4673).",
    productSlug: "m-standard-edition",
  },
  {
    slug: "spit-fighter",
    number: "02",
    title: "Spit-Fighter",
    kicker: "Sci-Fi · Golden-Era Hip-Hop",
    status: "IN DEVELOPMENT",
    synopsis:
      "A Modern-day sci-fi fantastic Adventure. Quan Quinones, is a fan of lyrical Hip-Hop from the golden era of hip hop. He soon discovers he is from Alkapulan, a place where hip-hop, in all its varied diaspora is the prevalent way of life. He and DeeJay Streamline a.k.a. Mark Madden must recover Quan's father's microphone, help Streamline find the Arms of Lighting, unite the warring tribes, and defeat Lord Ganiffen, all to free the people of Alkapulan.",
    image: wix("5a1365_1e2b0288257a47bd99917b23db2a61df~mv2.jpg"),
    theme: "theme-spit",
  },
  {
    slug: "marauders",
    number: "03",
    title: "Marauders of the Multiverse",
    kicker: "Dimensional Rupture · Vol. 1 & 2",
    status: "RE-RELEASE 2024",
    synopsis:
      "Marauders of the Multiverse is an introduction to new heroes, and a new earth. Complete strangers are challenged with the task of saving their world and are forced to work together to save their very existence.",
    image: wix("5a1365_2455890538fc432bab8261cad45ff36b~mv2.jpg"),
    theme: "theme-marauders",
    productSlug: "marauders-vol-1",
  },
  {
    slug: "story-avenue",
    number: "04",
    title: "SAC Presents: Story Avenue",
    kicker: "Anthology · Five Stories",
    status: "AVAILABLE",
    synopsis:
      "Story Avenue Comics Presents: Story Avenue - an anthology of five stories from the mind of a young Bronx native, shaping the world around him.",
    image: wix("5a1365_354cc8219e0d4ae2a03b1b16e5329b5c~mv2.jpg"),
    theme: "theme-anthology",
    productSlug: "sac-presents-story-avenue",
  },
];

export const getUniverse = (slug: UniverseSlug) => universes.find((u) => u.slug === slug)!;

export interface Product {
  slug: string;
  name: string;
  category: "Comics" | "Bundles" | "Apparel";
  price: number;
  salePrice?: number;
  image: string;
  label?: string;
  universe?: UniverseSlug;
}

export const products: Product[] = [
  { slug: "m-standard-edition", name: "M - Standard Edition", category: "Comics", price: 19.99, image: wix("5a1365_3fa6656ac47b4566beb4d3037375021c~mv2.png"), universe: "m", label: "M Promo Sale" },
  { slug: "sac-presents-story-avenue", name: "S.A.C. Presents: Story Avenue", category: "Comics", price: 19.99, image: wix("5a1365_354cc8219e0d4ae2a03b1b16e5329b5c~mv2.jpg"), universe: "story-avenue" },
  { slug: "marauders-vol-1", name: "Marauder Of The Multiverse Vol. 1", category: "Comics", price: 19.99, salePrice: 16.99, image: wix("5a1365_4469fee900a04c20a919e7a3b66fdec5~mv2.jpg"), universe: "marauders", label: "On Sale Re-Release!!" },
  { slug: "marauders-vol-2", name: "Marauder Of The Multiverse Vol. 2", category: "Comics", price: 19.99, salePrice: 16.99, image: wix("5a1365_7879ba340fa540c791a9df1e4752bbe7~mv2.jpg"), universe: "marauders", label: "On Sale Re-Release!!" },
  { slug: "bundle-sale", name: "Story Avenue Comics Bundle Sale", category: "Bundles", price: 39.99, image: wix("5a1365_59715527faef42088a74279a8e3f6bd7~mv2.jpg") },
  { slug: "m-the-comic-yoga-leggings", name: "M the Comic Yoga Leggings", category: "Apparel", price: 45.0, image: wix("5a1365_822701b1e25947978eeb27f2b3f87099~mv2.jpg"), universe: "m", label: "M Promo Sale" },
  { slug: "m-neck-gaiter", name: "M - Neck Gaiter", category: "Apparel", price: 23.99, image: wix("5a1365_36606064b79347c18fc7b4e8b3278b8b~mv2.jpg"), universe: "m", label: "M Promo Sale" },
  { slug: "m-the-comic-unisex-hoodie", name: "M The Comic Unisex Hoodie", category: "Apparel", price: 45.99, image: wix("5a1365_ae6b15ae793b42708deaeff22e479920~mv2.jpg"), universe: "m", label: "M Promo Sale" },
  { slug: "m-the-comic-short-sleeve-t-shirt", name: "M The Comic Short sleeve t-shirt", category: "Apparel", price: 24.99, image: wix("5a1365_e8022fd190864b0c9f6f701f160f915f~mv2.jpg"), universe: "m", label: "M Promo Sale" },
  { slug: "unisex-zip-hoodie", name: "Unisex zip hoodie", category: "Apparel", price: 42.99, image: wix("5a1365_9ae7305bbfd340ec9beeaf48ad505bb1~mv2.jpg") },
  { slug: "unisex-eco-raglan-hoodie", name: "Unisex eco raglan hoodie", category: "Apparel", price: 42.99, image: wix("5a1365_f97b948739d54aed9a782fe57f0e830b~mv2.jpg") },
  { slug: "youth-heavy-blend-hoodie", name: "Youth heavy blend hoodie", category: "Apparel", price: 29.99, image: wix("5a1365_2fb9011d524e4b858ae4f0353e1f5849~mv2.jpg") },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const effectivePrice = (p: Product) => p.salePrice ?? p.price;
export const money = (n: number) => `$${n.toFixed(2)}`;

export const contact = {
  company: "Story Avenue Comics, LLC",
  address: ["90 State Street", "STE 700 Office 40", "Albany, NY, 12207, USA"],
  email: "storyavenuecomics@gmail.com",
  phone: "646 397-9249",
  twitter: "https://twitter.com/storyavecomics",
  instagram: "https://www.instagram.com/storyavenuecomics/",
};
