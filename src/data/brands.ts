/**
 * ─────────────────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────────────────
 * Every page (home, products, product detail, private-label, quote, about,
 * contact, nav, footer) reads from this file. Edit here and the whole site
 * updates.
 *
 * Sections:
 *   1. COMPANY      — name, address, contact info
 *   2. BRANDS       — the 5 product lines (used for the brand grid + detail pages)
 *   3. QUOTE PRICING — bottle sizes, volume tiers, label/cap options
 *
 * ⚠️  All dollar figures in the QUOTE PRICING section are PLACEHOLDER values
 *     for demonstration. Replace them with your real co-pack pricing before
 *     going live. Search for "PLACEHOLDER" to find every number to swap.
 * ─────────────────────────────────────────────────────────────────────────
 */

/* ========================================================================
 * 1. COMPANY
 * ===================================================================== */

export const company = {
  name: "Lone Star Beverage Co.",
  shortName: "Lone Star Bev",
  tagline: "We bottle only 9.5+ pH alkaline water.",
  address: {
    street: "429 Walsh Rd",
    city: "Rosenberg",
    state: "TX",
    zip: "77471",
  },
  phone: "832-450-9200",
  phoneHref: "tel:+18324509200",
  email: "info@signgotx.com",
  emailHref: "mailto:info@signgotx.com",
  hours: "Mon–Fri · 8:00 AM – 5:00 PM CT",
} as const;

export const fullAddress = `${company.address.street}, ${company.address.city}, ${company.address.state} ${company.address.zip}`;

/* ========================================================================
 * 2. BRANDS
 * ===================================================================== */

export interface Brand {
  /** URL slug — used by /products/[slug] */
  slug: string;
  name: string;
  /** Per-brand accent color (hex). Drives the bottle illustration + UI accents. */
  accent: string;
  /** One-line positioning shown in cards. */
  tagline: string;
  /** Short category label, e.g. "Alkaline Water". */
  category: string;
  /** Longer description for the detail page. */
  description: string;
  /** pH figure if applicable (alkaline lines). */
  ph?: string;
  /** Bullet highlights shown on the detail page. */
  highlights: string[];
  /** Available retail sizes (display only). */
  sizes: string[];
  /** Real product photo shown on the home brand-family grid. */
  image: string;
  /** Background color for that photo's media tile (matches the photo edges for a seamless look). */
  imageBg: string;
}

export const brands: Brand[] = [
  {
    slug: "pureiq",
    name: "PureIQ",
    accent: "#16b8c9",
    category: "Alkaline Water",
    tagline: "Our flagship 9.5+ pH alkaline water.",
    description:
      "PureIQ is reverse-osmosis purified, then re-mineralized to a crisp, smooth 9.5+ pH. It's the cleanest expression of what we do: nothing but high-pH alkaline water, bottled with laboratory precision right here in Rosenberg, Texas.",
    ph: "9.5+ pH",
    highlights: [
      "Reverse-osmosis purified, then re-mineralized",
      "Consistently tested at 9.5+ pH",
      "Smooth, crisp finish with added electrolytes for taste",
      "Available in retail and private-label formats",
    ],
    sizes: ["8 oz", "12 oz", "16.9 oz", "1 L"],
    image: "/images/pureiq-bottle.png",
    imageBg: "#04070d",
  },
  {
    slug: "lonestar-water",
    name: "Lonestar Water",
    accent: "#d9a441",
    category: "Alkaline Water",
    tagline: "Texas-value 9.5+ pH alkaline water.",
    description:
      "Lonestar Water brings genuine 9.5+ pH alkaline water to an everyday price. Same reverse-osmosis purification and re-mineralization as our flagship, packaged for value-focused shelves and high-volume programs.",
    ph: "9.5+ pH",
    highlights: [
      "True 9.5+ pH alkaline water at a value price",
      "Reverse-osmosis purified and re-mineralized",
      "Built for high-volume retail and food-service",
      "Proudly bottled in Texas",
    ],
    sizes: ["8 oz", "16.9 oz", "1 L"],
    image: "/images/lonestar-bottle.png",
    imageBg: "#9cc3ea",
  },
  {
    slug: "pureiq-electrolytes",
    name: "PureIQ Electrolytes",
    accent: "#4f7cff",
    category: "Electrolyte Water",
    tagline: "Zero-sugar electrolyte water.",
    description:
      "PureIQ Electrolytes layers a balanced electrolyte blend onto our 9.5+ pH alkaline base — with zero sugar and zero calories. Clean hydration for training days, recovery, and everything in between.",
    ph: "9.5+ pH",
    highlights: [
      "Zero sugar, zero calories",
      "Balanced sodium, potassium & magnesium blend",
      "Built on our 9.5+ pH alkaline base",
      "Clean, light mouthfeel — no artificial heaviness",
    ],
    sizes: ["12 oz", "16.9 oz", "1 L"],
    image: "/images/pureiq-multipack-front.png",
    imageBg: "#050608",
  },
  {
    slug: "furitas",
    name: "Furitas Juice",
    accent: "#24c16b",
    category: "Cold-Press Juice",
    tagline: "Fresh-fruit cold-press juice.",
    description:
      "Furitas Juice is a colorful, premium cold-press juice line made for coolers, cafés, restaurants, and wholesale accounts. Six bright real-fruit blends that look as good as they taste.",
    highlights: [
      "Real-fruit, cold-press style blends",
      "Six signature flavors with strong shelf appeal",
      "Single bottles, mixed cases, and pallet programs",
      "Built for retail, food-service, and delivery accounts",
    ],
    sizes: ["12 oz"],
    image: "/images/furitas-hero.png",
    imageBg: "#ffffff",
  },
  {
    slug: "pureiq-sparkling-energy",
    name: "PureIQ Sparkling Energy",
    accent: "#8b5cf6",
    category: "Sparkling Energy",
    tagline: "Natural-caffeine sparkling energy.",
    description:
      "PureIQ Sparkling Energy pairs lively carbonation with naturally-sourced caffeine for a lift that doesn't taste synthetic. A modern energy drink with a clean label and a crisp, sparkling finish.",
    highlights: [
      "Naturally-sourced caffeine",
      "Lightly sparkling, crisp finish",
      "Clean-label energy formulation",
      "Custom flavor & caffeine levels for private label",
    ],
    sizes: ["12 oz", "16.9 oz"],
    image: "/images/pureiq-lineup.png",
    imageBg: "#000000",
  },
];

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

/* ========================================================================
 * 3. QUOTE PRICING  (used by /quote)
 * ========================================================================
 * ⚠️  PLACEHOLDER ECONOMICS — NOT REAL PRICING.
 *     basePrice is per-bottle in USD at the lowest volume tier. The quote
 *     builder multiplies basePrice by the selected volume-tier discount and
 *     adds label/cap upcharges. Replace every number below with your real
 *     co-pack cost model before quoting customers.
 * ===================================================================== */

export interface BottleOption {
  id: string;
  label: string;
  /** PLACEHOLDER per-bottle base price (USD) at the smallest volume tier. */
  basePrice: number;
}

export const bottleOptions: BottleOption[] = [
  { id: "8oz", label: "8 oz", basePrice: 0.32 }, // PLACEHOLDER
  { id: "12oz", label: "12 oz", basePrice: 0.38 }, // PLACEHOLDER
  { id: "16.9oz", label: "16.9 oz", basePrice: 0.44 }, // PLACEHOLDER
  { id: "1L", label: "1 L", basePrice: 0.61 }, // PLACEHOLDER
];

export interface VolumeTier {
  id: string;
  label: string;
  /** Representative unit count used to compute the estimated order total. */
  units: number;
  /**
   * PLACEHOLDER discount multiplier applied to the per-bottle base price.
   * 1.0 = no discount, 0.85 = 15% off, etc.
   */
  discount: number;
  /** Human-readable discount note for the UI. */
  discountNote: string;
}

export const volumeTiers: VolumeTier[] = [
  { id: "5-10k", label: "5,000 – 10,000", units: 10000, discount: 1.0, discountNote: "Base pricing" }, // PLACEHOLDER
  { id: "10-25k", label: "10,000 – 25,000", units: 25000, discount: 0.92, discountNote: "Save 8%" }, // PLACEHOLDER
  { id: "25-50k", label: "25,000 – 50,000", units: 50000, discount: 0.85, discountNote: "Save 15%" }, // PLACEHOLDER
  { id: "50k+", label: "50,000+", units: 75000, discount: 0.78, discountNote: "Save 22%" }, // PLACEHOLDER
];

export interface LabelOption {
  id: string;
  label: string;
  description: string;
  /** PLACEHOLDER per-bottle upcharge (USD). */
  upcharge: number;
}

export const labelOptions: LabelOption[] = [
  {
    id: "bopp",
    label: "Standard BOPP",
    description: "Durable, water-resistant film label. The workhorse choice.",
    upcharge: 0.0, // PLACEHOLDER
  },
  {
    id: "metallic",
    label: "Premium Metallic",
    description: "Metallized film for a high-shine, premium shelf presence.",
    upcharge: 0.06, // PLACEHOLDER
  },
  {
    id: "shrink",
    label: "Shrink Sleeve",
    description: "Full 360° wrap that hugs the bottle contour — maximum graphic area.",
    upcharge: 0.11, // PLACEHOLDER
  },
];

export interface CapColor {
  id: string;
  label: string;
  /** Swatch color (hex) for the UI. */
  hex: string;
}

export const capColors: CapColor[] = [
  { id: "white", label: "White", hex: "#f6f8f9" },
  { id: "black", label: "Black", hex: "#1a1a1a" },
  { id: "cyan", label: "Cyan", hex: "#16b8c9" },
  { id: "blue", label: "Blue", hex: "#4f7cff" },
  { id: "gold", label: "Gold", hex: "#d9a441" },
  { id: "clear", label: "Clear", hex: "#cfe8ec" },
];

/**
 * Pure pricing helper shared by the quote builder. Kept here (not in the
 * component) so the math lives next to the numbers it depends on.
 */
export function computeQuote(opts: {
  bottleId: string;
  tierId: string;
  labelId: string;
}): {
  perBottle: number;
  units: number;
  total: number;
} | null {
  const bottle = bottleOptions.find((b) => b.id === opts.bottleId);
  const tier = volumeTiers.find((t) => t.id === opts.tierId);
  const label = labelOptions.find((l) => l.id === opts.labelId);
  if (!bottle || !tier || !label) return null;

  // perBottle = (base + label upcharge) * volume discount   ← PLACEHOLDER model
  const perBottle = (bottle.basePrice + label.upcharge) * tier.discount;
  const total = perBottle * tier.units;
  return { perBottle, units: tier.units, total };
}
