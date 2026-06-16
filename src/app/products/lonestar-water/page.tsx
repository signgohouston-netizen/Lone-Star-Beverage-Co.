import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/brands";

export const metadata: Metadata = {
  title: "Lonestar Water — Premium Texas Alkaline Water",
  description:
    "Texas-inspired premium alkaline bottled water available by the case and pallet for restaurants, hotels, offices, dealerships, events, and wholesale buyers.",
};

const products = [
  {
    image: "/images/lonestar-bottle.png",
    title: "500 ml Bottle",
    subtitle: "16.9 FL OZ",
    text: "Premium alkaline water in a clean Lonestar branded bottle.",
  },
  {
    image: "/images/lonestar-case-24.png",
    title: "Case of 24",
    subtitle: "24 BOTTLES",
    text: "Perfect for business supply, events, offices, hotels, and restaurants.",
  },
  {
    image: "/images/lonestar-pallet-72.png",
    title: "Pallet",
    subtitle: "72 CASES",
    text: "Wholesale pallet option for stores, distributors, and high-volume buyers.",
  },
];

const features = [
  "Premium Alkaline",
  "Texas Branding",
  "Wholesale Supply",
  "Private Label Ready",
];

export default function LonestarWaterPage() {
  return (
    <div className="ls">
      <Link href="/products" className="ls__back">
        ← All products
      </Link>

      {/* ===== HERO ===== */}
      <section className="ls-hero">
        <div className="ls-hero__grid">
          <div>
            <p className="ls-eyebrow">Premium Alkaline Water</p>
            <h1>
              Lone<span>Star</span>
            </h1>
            <h2>Pure Texas. Pure Water.</h2>
            <p>
              Texas-inspired premium alkaline bottled water for restaurants,
              hotels, offices, dealerships, events, convenience stores, and
              wholesale buyers.
            </p>
            <div className="ls-actions">
              <Link href="/quote" className="ls-btn ls-btn--solid">
                Shop Wholesale
              </Link>
              <Link href="/contact" className="ls-btn ls-btn--outline">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="ls-heroCard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/lonestar-bottle.png" alt="Lonestar Water bottle" />
          </div>
        </div>
      </section>

      {/* ===== SPEC STRIP ===== */}
      <section className="ls-strip">
        <p>16.9 OZ / 500 ML • CASE OF 24 • 72 CASES PER PALLET</p>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section className="ls-section" id="products">
        <div className="ls-inner">
          <div className="ls-head">
            <p className="ls-eyebrow">Wholesale Ready</p>
            <h2>Bottle, Case &amp; Pallet</h2>
          </div>
          <div className="ls-grid-3">
            {products.map((p) => (
              <div className="ls-card" key={p.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} />
                <h3>{p.title}</h3>
                <p className="ls-card__subtitle">{p.subtitle}</p>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="ls-section ls-section--white">
        <div className="ls-grid-4">
          {features.map((x) => (
            <div className="ls-feature" key={x}>
              <div className="ls-feature__icon" aria-hidden="true">
                ★
              </div>
              <h3>{x}</h3>
              <p>Clean, professional, and ready for business customers.</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== BULK CTA ===== */}
      <section className="ls-cta">
        <div className="ls-cta__band">
          <div>
            <p className="ls-eyebrow">Bulk Orders</p>
            <h2>Built for Wholesale &amp; Delivery</h2>
            <p>
              Order Lonestar Premium Alkaline Water by 24-count case or full
              72-case pallet for local delivery and distribution.
            </p>
            <Link href="/quote" className="ls-cta__btn">
              Request Pricing
            </Link>
          </div>
          <div className="ls-cta__art">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/lonestar-pallet-72.png" alt="Lonestar Water pallet" />
          </div>
        </div>
      </section>
    </div>
  );
}
