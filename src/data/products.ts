import type { Product } from "@/types";

const img = (id: string, sig = "q=80&w=1200") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&${sig}`;

export const products: Product[] = [
  {
    id: "1",
    slug: "midnight-linen-suit",
    name: "Midnight Linen Suit",
    description:
      "Hand-finished two-piece in breathable linen blend. Perfect for warm evenings and elevated casual events.",
    price: 420,
    compareAtPrice: 520,
    category: "suits",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1594938298603-ba3cd4e5d278"),
      img("1507679799986-cb795be95ccc"),
      img("1552374196-c4e7ffc6e126"),
    ],
    featured: true,
    limitedSlots: true,
  },
  {
    id: "2",
    slug: "heritage-kaftan-gold",
    name: "Heritage Kaftan — Gold Trim",
    description:
      "Premium cotton with embroidered gold accents. Tailored drape for ceremonies and celebrations.",
    price: 285,
    category: "traditional",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      img("1558171813-49c8d68d8a37"),
      img("1515886657613-9f3515b0c78f"),
    ],
    featured: true,
  },
  {
    id: "3",
    slug: "ivory-blazer-casual",
    name: "Ivory Casual Blazer",
    description:
      "Unstructured blazer with soft shoulder. Dress up denim or pair with tailored trousers.",
    price: 198,
    category: "casual",
    sizes: ["S", "M", "L", "XL"],
    images: [
      img("1617127365659-b46fa2d3c82a"),
      img("1469334031218-e382a71b716b"),
    ],
    featured: true,
  },
  {
    id: "4",
    slug: "charcoal-double-breasted",
    name: "Charcoal Double-Breasted",
    description:
      "Full canvas construction, peak lapels, and horn buttons. Boardroom to gala.",
    price: 680,
    compareAtPrice: 780,
    category: "suits",
    sizes: ["M", "L", "XL", "XXL"],
    images: [
      img("1593030761757-1fae9e8e84b0"),
      img("1507003211169-0a1dd7228f2d"),
    ],
    limitedSlots: true,
  },
  {
    id: "5",
    slug: "ankara-shift-dress",
    name: "Ankara Shift Dress",
    description:
      "Vibrant wax print with clean lines. Lined bodice and hidden pockets.",
    price: 165,
    category: "traditional",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1490481650021-abee6aaf0c62"),
      img("1521572163474-6864f8cf17db"),
    ],
  },
  {
    id: "6",
    slug: "linen-shirt-cream",
    name: "Linen Shirt — Cream",
    description:
      "Relaxed fit, mother-of-pearl buttons. Breathable everyday luxury.",
    price: 98,
    category: "casual",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      img("1620799140408-edc6dcb6d633"),
      img("1586790170084-617b6a38e3e0"),
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
