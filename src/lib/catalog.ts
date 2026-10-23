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
  release?: string;
  /** Extended verified story text, one paragraph per entry. */
  chapters?: string[];
  /** Anthology stories (verified titles + loglines). */
  stories?: { title: string; logline: string }[];
  gallery: { src: string; alt: string }[];
  ctaNote?: string;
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
    release: "Released August 17th 2023",
    chapters: [
      "As M unleashes her fury on the criminal underbelly, her brutal tactics create chaos and fear throughout the city. Police are determined to maintain order, and a special police task force is assembled. Led by the unwavering Detectives Rebecca Baxter and James Evans, they are tasked with apprehending M and putting an end to her violent acts.",
      "M's relentless pursuit of her killers and the Detectives' determined efforts to bring her to justice intertwine in a high-stakes game of cat and mouse. As the conflict escalates, M and the special unit hunting her are forced to confront their moral boundaries and the consequences of their actions. The line between hero and antihero blurs, leaving them questioning the true nature of justice and all the forms it takes.",
      "M delves into the complexities of revenge, morality, and power dynamics within a society deeply entrenched in patriarchal structures. As M targets those who perpetuate violence against women, the story challenges societal norms and raises questions about the inherent power imbalances between genders.",
      "Amidst the escalating tension, the city teeters on the brink of collapse. M becomes a symbol of resistance and a catalyst for societal transformation, challenging the oppressive systems that have allowed violence and corruption to thrive.",
    ],
    gallery: [
      { src: wix("5a1365_3fa6656ac47b4566beb4d3037375021c~mv2.png", 1200), alt: "M — standard edition cover" },
      { src: wix("5a1365_7c43692de6874f7c8831f79eb5f34336~mv2.jpg", 1200), alt: "M comic artwork" },
    ],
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
    release: "Coming Soon",
    chapters: ["Come and get a behind-the-scenes peek at some of the story and artwork behind this grand adventure!"],
    gallery: [
      { src: wix("5a1365_1e2b0288257a47bd99917b23db2a61df~mv2.jpg", 1200), alt: "Page from Spit-Fighter comic" },
      { src: wix("5a1365_c341b2168acf4cb99adf7381ae5027dc~mv2.jpg", 1200), alt: "Spit-Fighter behind-the-scenes artwork" },
    ],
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
    release: "Re-Release 2024",
    chapters: [
      "Marauders of The Multiverse is an introduction to a new world of new predominately black superheroes. Many born from the Ferguson Riots, exposed to an experimental gas used in conjunction with the tear gas sprayed on the protesters to calm civil unrest.",
      "The super-humans created by this tragic event must now battle a horde of villains both normal and super-powered, to save their world from falling into darkness.",
    ],
    gallery: [
      "5a1365_4469fee900a04c20a919e7a3b66fdec5", "5a1365_7879ba340fa540c791a9df1e4752bbe7",
      "5a1365_ec61965cf0bb4311a187032892eb4e7d", "5a1365_09cb55b2e8e9421eb6c0a657af917d90", "5a1365_7c082218e2b642b396cbf0330ce05cb7",
      "5a1365_8d3f8e313a0440d28db7780766a2711a", "5a1365_3d2289fcfce7421b81832e1336e35b0b", "5a1365_d4408cec7c1f40aa84c587f6a2d1529e",
      "5a1365_91e6e8c54226409e9b1425aba7262892", "5a1365_8f0dcc6c12854bd08127092ef0747efb", "5a1365_24de16af3f574165b10480fabcf87b5f",
      "5a1365_b1fa3cb011b249b0b8d7b7214f49827f", "5a1365_8d71c49f66034cafa9fb485504e36f67", "5a1365_8f7b8c5cbe8949ebaef7cfadeaa9b0fd",
    ].map((id, i) => ({ src: wix(`${id}~mv2.jpg`, 1200), alt: i < 2 ? `Marauders of the Multiverse Vol. ${i + 1} cover` : `Marauders of the Multiverse artwork ${i - 1}` })),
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
    release: "Now Available",
    stories: [
      { title: "Rebirth", logline: "The end of one story is the beginning of another." },
      { title: "Time", logline: "A young woman awakes on the street, not remembering how she got there." },
      { title: "The Light", logline: "A young girl is frustrated upon learning the fact she and her family are different from everyone else." },
      { title: "Touch", logline: "A young girl is threatened with a choice and discovers her answer with a walk in the park." },
      { title: "Passion", logline: "A Hunter in an enchanted forest hunts his prey relentlessly." },
    ],
    gallery: [{ src: wix("5a1365_354cc8219e0d4ae2a03b1b16e5329b5c~mv2.jpg", 1200), alt: "SAC Presents: Story Avenue cover" }],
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
