import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BottleWine,
  Droplets,
  Leaf,
  PackageCheck,
  Phone,
  Sparkles,
  Truck,
  Warehouse,
} from "lucide-react";
import { company } from "@/data/brands";

export const metadata: Metadata = {
  title: "Furitas Juice — Cold-Press Juice",
  description:
    "Fresh, colorful cold-press juice bottles, mixed cases, and wholesale pallets from Furitas Juice.",
};

const flavors = [
  { name: "Mango Sunrise", image: "/images/mango-sunrise.png", note: "Mango, orange, pineapple, apple", badge: "Tropical" },
  { name: "Strawberry Twist", image: "/images/strawberry-twist.png", note: "Strawberry, apple, lemon, beet", badge: "Sweet & bright" },
  { name: "Green Garden", image: "/images/green-garden.png", note: "Apple, cucumber, celery, kale, lime", badge: "Clean green" },
  { name: "Pineapple Mint", image: "/images/pineapple-mint.png", note: "Pineapple, mint, apple, lemon", badge: "Fresh mint" },
  { name: "Berry Boost", image: "/images/berry-boost.png", note: "Blueberry, blackberry, strawberry, raspberry", badge: "Antioxidant style" },
  { name: "Watermelon Lime", image: "/images/watermelon-lime.png", note: "Watermelon, lime, mint", badge: "Summer fresh" },
];

const benefits = [
  { icon: Leaf, title: "Real Fruit Taste", text: "Bright, refreshing blends designed to look premium on shelves and taste clean from the first sip." },
  { icon: Droplets, title: "Cold Press Style", text: "A simple, modern juice story focused on freshness, quality, and daily wellness." },
  { icon: PackageCheck, title: "Retail Ready", text: "Single bottles, mixed flavor packs, 24-bottle cases, and pallet programs for wholesale." },
  { icon: Truck, title: "Delivery Friendly", text: "Built for restaurants, markets, gyms, cafés, hotels, c-stores, and office accounts." },
];

const wholesale = [
  { title: "12 oz Bottles", text: "Premium cold press juice bottles for grab-and-go coolers.", icon: BottleWine },
  { title: "6-Pack Carrier", text: "Great for retail bundles, family packs, and sampler packs.", icon: PackageCheck },
  { title: "24-Bottle Case", text: "Mixed flavors or single-flavor case options for business accounts.", icon: Warehouse },
  { title: "Pallet Orders", text: "Wholesale-ready supply for distributors and high-volume stores.", icon: Truck },
];

export default function FuritasJuicePage() {
  return (
    <div className="fz">
      <Link href="/products" className="fz__back">
        ← All products
      </Link>

      {/* ===== HERO ===== */}
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={18} /> Cold press juice bottles
          </p>
          <h1>Fresh fruit flavor that looks as good as it tastes.</h1>
          <p className="hero-text">
            Furitas Juice is a colorful, premium juice brand made for coolers,
            cafés, restaurants, c-stores, gyms, events, hotels, and wholesale
            delivery accounts.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">
              Request wholesale pricing <ArrowRight size={18} />
            </a>
            <a className="button ghost" href="#flavors">
              View flavors
            </a>
          </div>
          <div className="trust-row">
            <span><BadgeCheck size={18} /> Retail ready</span>
            <span><BadgeCheck size={18} /> Mixed cases</span>
            <span><BadgeCheck size={18} /> Pallet orders</span>
          </div>
        </div>
        <div className="hero-art">
          <Image src="/images/furitas-hero.png" alt="Furitas Juice bottle lineup" width={1448} height={1086} priority />
        </div>
      </section>

      {/* ===== STRIP ===== */}
      <section className="strip">
        <span>Restaurants</span>
        <span>C-Stores</span>
        <span>Gyms</span>
        <span>Hotels</span>
        <span>Cafés</span>
        <span>Distributors</span>
      </section>

      {/* ===== INTRO / BENEFITS ===== */}
      <section className="section intro-section">
        <div className="section-heading center">
          <p className="eyebrow">Made for shelves, coolers, and delivery routes</p>
          <h2>A premium juice line with strong shelf appeal.</h2>
          <p>
            Furitas Juice is a clean, fresh, modern beverage brand — bright
            bottle designs, real-fruit flavor cards, case sales, and wholesale
            programs built to move.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article className="benefit-card" key={title}>
              <div className="icon-bubble"><Icon size={25} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== FLAVORS ===== */}
      <section className="section flavors" id="flavors">
        <div className="section-heading">
          <p className="eyebrow">Signature flavors</p>
          <h2>Colorful bottles for every cooler.</h2>
          <p>Six strong flavors to start, with room for seasonal blends as the brand grows.</p>
        </div>
        <div className="flavor-grid">
          {flavors.map((flavor) => (
            <article className="flavor-card" key={flavor.name}>
              <span className="flavor-badge">{flavor.badge}</span>
              <Image src={flavor.image} alt={`${flavor.name} Furitas Juice bottle`} width={360} height={460} />
              <h3>{flavor.name}</h3>
              <p>{flavor.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== WHOLESALE ===== */}
      <section className="section wholesale" id="wholesale">
        <div className="wholesale-copy">
          <p className="eyebrow">Wholesale program</p>
          <h2>Sell by bottle, case, or pallet.</h2>
          <p>
            Furitas Juice is a retail-ready cold-press juice line for stores and
            business buyers — single bottles, mixed cases, 24-bottle cases,
            delivery, and pallet orders.
          </p>
          <div className="wholesale-list">
            {wholesale.map(({ icon: Icon, title, text }) => (
              <div className="wholesale-item" key={title}>
                <Icon size={23} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="wholesale-art">
          <Image src="/images/furitas-case.png" alt="Furitas Juice 24 bottle variety case" width={1448} height={1086} />
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="section split-gallery" id="gallery">
        <article className="gallery-card large">
          <Image src="/images/furitas-pallet.png" alt="Furitas Juice wholesale pallet" width={1448} height={1086} />
          <div>
            <p className="eyebrow">For high-volume accounts</p>
            <h2>Pallet-ready supply.</h2>
            <p>For distributors, grocery accounts, and high-volume buyers.</p>
          </div>
        </article>
        <article className="gallery-card large reverse">
          <Image src="/images/furitas-truck.png" alt="Furitas Juice branded delivery truck" width={1448} height={1086} />
          <div>
            <p className="eyebrow">Route sales</p>
            <h2>Built for local delivery.</h2>
            <p>Ready for restaurants, offices, gyms, markets, and events.</p>
          </div>
        </article>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="section process">
        <div className="section-heading center">
          <p className="eyebrow">Simple buyer journey</p>
          <h2>From sample to shelf.</h2>
        </div>
        <div className="process-grid">
          <div><span>01</span><h3>Choose flavors</h3><p>Select a mixed case or build a custom case by flavor.</p></div>
          <div><span>02</span><h3>Approve order</h3><p>Confirm case count, delivery location, and cooler display needs.</p></div>
          <div><span>03</span><h3>Deliver fresh</h3><p>Receive cases or pallets ready for cooler placement and retail sales.</p></div>
        </div>
      </section>

      {/* ===== CTA / CONTACT ===== */}
      <section className="cta" id="contact">
        <div>
          <p className="eyebrow">Ready to sell Furitas Juice?</p>
          <h2>Request wholesale pricing and samples.</h2>
          <p>
            Get in touch for wholesale pricing, order minimums, and samples for
            your store, café, or route.
          </p>
        </div>
        <div className="contact-card">
          <a className="contact-line" href={company.phoneHref}>
            <Phone size={20} /> {company.phone}
          </a>
          <a className="contact-line" href={company.emailHref}>
            {company.email}
          </a>
          <a
            className="button primary wide"
            href={`${company.emailHref}?subject=Furitas%20Juice%20Wholesale%20Pricing`}
          >
            Email for pricing
          </a>
        </div>
      </section>
    </div>
  );
}
