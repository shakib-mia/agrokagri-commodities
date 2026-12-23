export type Category = { id: string; name: string; short: string; text: string; tint: string };

export const categories: readonly Category[] = [
  { id: "fresh-produce", name: "Fresh Agricultural Products", short: "Fresh produce", text: "Vegetables, fruit and root crops from Bangladesh’s farmland.", tint: "#e6f1dc" },
  { id: "fish-seafood", name: "Fish & Seafood", short: "Seafood", text: "Frozen fish for international buyers.", tint: "#dfeaec" },
  { id: "nuts-commodities", name: "Nuts & Agricultural Commodities", short: "Nuts and maize", text: "Nuts and maize for trade buyers.", tint: "#f3e7d3" },
  { id: "spices-dried", name: "Spices & Dried Products", short: "Spices", text: "Dried spices and roots.", tint: "#f4e0d6" },
  { id: "seeds", name: "Seeds", short: "Seeds", text: "Culinary and oil seeds.", tint: "#f6efcf" },
  { id: "jute", name: "Jute Products", short: "Jute", text: "Bangladesh’s golden fibre, raw and processed.", tint: "#ebe3d0" },
  { id: "other", name: "Other Commodities", short: "Other", text: "Further goods handled for trade buyers.", tint: "#e6e7e3" },
];

/** Add only client-verified facts here. A product with an `overview` becomes indexable and joins the sitemap. */
export type VerifiedDetails = { overview: string; applications?: string[]; specifications?: [string, string][]; packaging?: string };
export type Product = { name: string; slug: string; categoryId: string; details?: VerifiedDetails };

const names: Record<string, string[]> = {
  "fresh-produce": ["Fresh Potato", "Fresh Vegetables", "Fresh Fruits", "Fresh Coconuts", "Fresh Onion", "Fresh Garlic", "Fresh Ginger"],
  "fish-seafood": ["Frozen Fishes"],
  "nuts-commodities": ["Betel Nuts", "Peanuts", "Raw Cashew Nuts", "Yellow Maize"],
  "spices-dried": ["Dried Red Chilli", "Dried Turmeric", "Zedoary Roots"],
  seeds: ["Coriander Seeds", "Sesame Seeds", "Black Seeds", "Flax Seeds"],
  jute: ["Raw Jute", "Jute Bags", "Jute Yarn"],
  other: ["Crushed Cow Bone", "Omasum", "Food Containers"],
};

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const products: readonly Product[] = categories.flatMap((c) =>
  names[c.id].map((name) => ({ name, slug: slugify(name), categoryId: c.id })),
);

export const productsIn = (categoryId: string) => products.filter((p) => p.categoryId === categoryId);
export const categoryOf = (p: Product) => categories.find((c) => c.id === p.categoryId) as Category;
