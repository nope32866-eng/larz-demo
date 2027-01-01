import { Category } from "@/types/store";

export const CATEGORIES: Category[] = [
  {
    slug: "kurtis",
    name: "Kurtis",
    tagline: "Everyday Grace",
    description:
      "Breathable cottons, block-printed silhouettes, and hand-embroidered kurtis tailored for effortless modest elegance.",
    image: "/images/cat-kurtis.jpg",
  },
  {
    slug: "lehengas",
    name: "Lehengas",
    tagline: "Bridal & Festive",
    description:
      "Regal zari-woven lehengas with modest blouses and flowing organza dupattas for weddings and celebrations.",
    image: "/images/cat-lehengas.jpg",
  },
  {
    slug: "sarees",
    name: "Sarees",
    tagline: "Timeless Six Yards",
    description:
      "Heirloom Banarasi, Kanjeevaram-inspired, and lightweight Chanderi sarees paired with modest blouse pieces.",
    image: "/images/cat-sarees.jpg",
  },
  {
    slug: "salwar-suits",
    name: "Salwar Suits",
    tagline: "Classic Ensemble",
    description:
      "Three-piece stitched and semi-stitched salwar suits featuring delicate threadwork and airy dupattas.",
    image: "/images/placeholders/cat-salwar-suits.svg",
    isPlaceholder: true,
  },
  {
    slug: "gowns",
    name: "Gowns",
    tagline: "Evening Majesty",
    description:
      "Floor-length modest Anarkali and flared ethnic gowns crafted in silk blends and embroidered georgette.",
    image: "/images/cat-gowns.jpg",
  },
  {
    slug: "t-shirts",
    name: "T-Shirts",
    tagline: "Modest Casuals",
    description:
      "Relaxed-fit, longline organic cotton tees designed for comfortable layering and everyday modesty.",
    image: "/images/cat-tshirts.jpg",
  },
  {
    slug: "tops-tunics",
    name: "Tops & Tunics",
    tagline: "Modern Minimal",
    description:
      "Pleated linen tunics, cuffed modest shirts, and Indo-western tops for work and weekend outings.",
    image: "/images/cat-tops-tunics.jpg",
  },
  {
    slug: "palazzos-bottoms",
    name: "Palazzos & Bottoms",
    tagline: "Fluid Comfort",
    description:
      "Wide-leg ivory palazzos, pleated culottes, and embroidered cigarette pants in breathable natural weaves.",
    image: "/images/placeholders/cat-palazzos-bottoms.svg",
    isPlaceholder: true,
  },
  {
    slug: "dupattas-accessories",
    name: "Dupattas & Accessories",
    tagline: "Finishing Touches",
    description:
      "Woven silk dupattas, embroidered stoles, and handcrafted potlis and jhumkas to complete every drape.",
    image: "/images/placeholders/cat-dupattas-accessories.svg",
    isPlaceholder: true,
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
) as Record<string, Category>;
