export type Collection = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  tier: string;
  tagline: string;
  description: string;
  material: string;
  details: string[];
  colorways: string[];
  bgClass: string;
  accentColor: string;
  fromPrice: number;
  featured: boolean;
  /** Optional cover photo, served from /public. Falls back to bgClass. */
  image?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: string;
  collectionSlug: string;
  category: string;
  material: string;
  description: string;
  sizes: string[];
  prices: Record<string, number>;
  colorways: string[];
  bgClass: string;
  badge?: string;
  features: string[];
  /** Optional product photography, served from /public. First image is the hero. */
  images?: string[];
};

export const COLLECTIONS: Collection[] = [
  {
    id: "meadow-bloom",
    slug: "meadow-bloom",
    name: "The Meadow Bloom Collection",
    subtitle: "Cottage Floral",
    tier: "Collection One",
    tagline: "A field of tiny blossoms, gently gathered.",
    description:
      "Ditsy florals in latte, blush and soft grey on a warm cream ground, finished with a crisp white ruffle and layered with plush mocha accents. Airy, gentle and endlessly inviting.",
    material: "Ditsy floral print with white ruffle trim and plush accents",
    details: [
      "6-piece bedding ensemble",
      "Filled comforter in ditsy floral print",
      "White ruffle trim on comforter and pillowcases",
      "Plush mocha pillow covers and blanket",
    ],
    colorways: ["Meadow Cream"],
    bgClass: "bg-meadow",
    accentColor: "#E8DCCB",
    fromPrice: 347760,
    featured: true,
    image: "/products/meadow-bloom/meadow-1.jpg",
  },
  {
    id: "rosalie",
    slug: "rosalie",
    name: "The Rosalie Collection",
    subtitle: "Romantic Ruffle",
    tier: "Collection Two",
    tagline: "Soft, romantic and quietly playful.",
    description:
      "A wild berry print in plum and dusk on a warm cream ground, edged with a satin ruffle and layered with plush, dusty-rose accents. A cosy, cottage-garden bed for slow mornings.",
    material: "Wild berry print with satin ruffle trim and plush accents",
    details: [
      "Filled comforter in wild berry print",
      "Satin ruffle trim on comforter and pillowcases",
      "Plush dusty-rose blanket and pillow covers",
      "Warm cream ground with plum berries",
    ],
    colorways: ["Wild Berry"],
    bgClass: "bg-rosalie",
    accentColor: "#D8BFB8",
    fromPrice: 347767,
    featured: true,
    image: "/products/rosalie-ruffle/rosalie-1.jpg",
  },
  {
    id: "harrods",
    slug: "harrods",
    name: "The Harrods Collection",
    subtitle: "Embroidered Cotton",
    tier: "Collection Three",
    tagline: "Understated elegance in soft dove grey.",
    description:
      "Smooth cotton with a gentle sheen, finished with sweeping tonal floral embroidery, a delicate braided-lace hem and wide Oxford borders. Calm, refined and quietly luxurious.",
    material: "Cotton",
    details: [
      "Smooth, soft cotton",
      "Tonal floral embroidery on duvet cover and pillowcases",
      "Braided lace trim along the hems",
      "Wide Oxford-border pillowcases",
    ],
    colorways: ["Dove Grey"],
    bgClass: "bg-harrods",
    accentColor: "#CFC8CC",
    fromPrice: 480960,
    featured: true,
    image: "/products/harrods-cotton/harrods-1.jpg",
  },
  {
    id: "mayfair",
    slug: "mayfair",
    name: "The Mayfair Collection",
    subtitle: "Signature Tencel",
    tier: "Collection Four",
    tagline: "Hotel-calm, from headboard to hem.",
    description:
      "The complete Mayfair bed in eleven pieces. Cool, silky Tencel with a soft pearl sheen, finished with a button-tufted comforter, Oxford-edged pillowcases, an embroidered cushion and a gathered bolster.",
    material: "Tencel Lyocell",
    details: [
      "11-piece complete bedding ensemble",
      "Silky, breathable Tencel fabric",
      "Button-tufted filled comforter with piped edges",
      "Oxford-flange pillowcases",
      "Embroidered signature cushion and gathered bolster",
    ],
    colorways: ["Ice Blue"],
    bgClass: "bg-mayfair",
    accentColor: "#C9D6E3",
    fromPrice: 788000,
    featured: true,
    image: "/products/mayfair-tencel/mayfair-1.jpg",
  },
];

export const PRODUCTS: Product[] = [
  // Meadow Bloom Set
  {
    id: "meadow-bloom-6-piece-set",
    slug: "meadow-bloom-6-piece-set",
    name: "The Meadow Bloom 6-Piece Set",
    collection: "The Meadow Bloom Collection",
    collectionSlug: "meadow-bloom",
    category: "Bed Set",
    material: "Ditsy floral print with white ruffle trim and plush accents",
    description:
      "A field of tiny blossoms in latte, blush and soft grey on a warm cream ground, finished with a crisp white ruffle. Layered with plush, mocha-toned accents for a bed that feels gentle, airy and endlessly inviting.",
    sizes: ["6-Piece Set"],
    prices: { "6-Piece Set": 347760 },
    colorways: ["Meadow Cream"],
    bgClass: "bg-meadow",
    badge: "New",
    features: [
      "6-piece bedding ensemble",
      "Filled comforter in ditsy floral print",
      "White ruffle trim on comforter and pillowcases",
      "Plush mocha pillow covers and blanket",
    ],
    images: [
      "/products/meadow-bloom/meadow-1.jpg",
      "/products/meadow-bloom/meadow-2.jpg",
      "/products/meadow-bloom/meadow-3.jpg",
      "/products/meadow-bloom/meadow-4.jpg",
      "/products/meadow-bloom/meadow-5.jpg",
      "/products/meadow-bloom/meadow-6.jpg",
      "/products/meadow-bloom/meadow-7.jpg",
    ],
  },
  // Rosalie Set
  {
    id: "rosalie-ruffle-wild-berry",
    slug: "rosalie-ruffle-wild-berry",
    name: "Rosalie Ruffle Wild Berry",
    collection: "The Rosalie Collection",
    collectionSlug: "rosalie",
    category: "Bed Set",
    material: "Wild berry print with satin ruffle trim and plush accents",
    description:
      "Soft, romantic and quietly playful. A wild berry print in plum and dusk on a warm cream ground, edged with a satin ruffle and layered with plush, dusty-rose accents. A cosy, cottage-garden bed for slow mornings.",
    sizes: ["Set"],
    prices: { Set: 347767 },
    colorways: ["Wild Berry"],
    bgClass: "bg-rosalie",
    badge: "New",
    features: [
      "Filled comforter in wild berry print",
      "Satin ruffle trim on comforter and pillowcases",
      "Plush dusty-rose blanket and pillow covers",
      "Warm cream ground with plum berries",
    ],
    images: [
      "/products/rosalie-ruffle/rosalie-1.jpg",
      "/products/rosalie-ruffle/rosalie-2.jpg",
      "/products/rosalie-ruffle/rosalie-3.jpg",
      "/products/rosalie-ruffle/rosalie-4.jpg",
      "/products/rosalie-ruffle/rosalie-5.jpg",
      "/products/rosalie-ruffle/rosalie-6.jpg",
    ],
  },
  // Harrods Collection
  {
    id: "harrods-collection-cotton",
    slug: "harrods-collection-cotton",
    name: "Harrods Collection Cotton",
    collection: "The Harrods Collection",
    collectionSlug: "harrods",
    category: "Bed Set",
    material: "Cotton",
    description:
      "Understated elegance in soft dove grey. Smooth cotton with a gentle sheen, finished with sweeping tonal floral embroidery, a delicate braided-lace hem and wide Oxford borders. Calm, refined and quietly luxurious.",
    sizes: ["Set"],
    prices: { Set: 480960 },
    colorways: ["Dove Grey"],
    bgClass: "bg-harrods",
    badge: "New",
    features: [
      "Smooth, soft cotton",
      "Tonal floral embroidery on duvet cover and pillowcases",
      "Braided lace trim along the hems",
      "Wide Oxford-border pillowcases",
    ],
    images: [
      "/products/harrods-cotton/harrods-1.jpg",
      "/products/harrods-cotton/harrods-2.jpg",
      "/products/harrods-cotton/harrods-3.jpg",
      "/products/harrods-cotton/harrods-4.jpg",
    ],
  },
  // Mayfair Set
  {
    id: "mayfair-tencel-set",
    slug: "mayfair-tencel-11-piece-set",
    name: "Mayfair Tencel 11-Piece Set",
    collection: "The Mayfair Collection",
    collectionSlug: "mayfair",
    category: "Bed Set",
    material: "Tencel Lyocell",
    description:
      "The complete Mayfair bed in eleven pieces. Cool, silky Tencel with a soft pearl sheen, finished with a button-tufted comforter, Oxford-edged pillowcases, an embroidered cushion and a gathered bolster. Hotel-calm, from headboard to hem.",
    sizes: ["11-Piece Set"],
    prices: { "11-Piece Set": 788000 },
    colorways: ["Ice Blue"],
    bgClass: "bg-mayfair",
    badge: "New",
    features: [
      "11-piece complete bedding ensemble",
      "Silky, breathable Tencel fabric",
      "Button-tufted filled comforter with piped edges",
      "Oxford-flange pillowcases",
      "Embroidered signature cushion and gathered bolster",
    ],
    images: [
      "/products/mayfair-tencel/mayfair-1.jpg",
      "/products/mayfair-tencel/mayfair-2.jpg",
      "/products/mayfair-tencel/mayfair-3.jpg",
      "/products/mayfair-tencel/mayfair-4.jpg",
      "/products/mayfair-tencel/mayfair-5.jpg",
      "/products/mayfair-tencel/mayfair-6.jpg",
    ],
  },
];

/** WhatsApp number orders are sent to, in international format without "+" (0708 888 4999). */
export const WHATSAPP_ORDER_NUMBER = "2347088884999";

export const formatPrice = (price: number, currency: string = "NGN"): string => {
  if (currency === "NGN") {
    return `₦${price.toLocaleString()}`;
  } else if (currency === "GBP") {
    const gbp = Math.round(price / 2000);
    return `£${gbp.toLocaleString()}`;
  } else {
    const usd = Math.round(price / 1600);
    return `$${usd.toLocaleString()}`;
  }
};

export const CURRENCIES = ["NGN", "GBP", "USD"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  NGN: "₦",
  GBP: "£",
  USD: "$",
};
