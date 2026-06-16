import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Droplets, Zap, Leaf, Package, Truck, Store, MapPin, Mail, Phone } from "lucide-react";
import { company } from "@/data/brands";
import WholesaleForm from "./WholesaleForm";

export const metadata: Metadata = {
  title: "PureIQ — Premium Alkaline Water",
  description:
    "PureIQ premium alkaline water enhanced with electrolytes and essential minerals for clean, refreshing hydration.",
};

const products = [
  {
    title: "16.9 FL OZ Bottle",
    subtitle: "500 mL Premium Alkaline Water",
    image: "/images/pureiq-bottle.png",
    bullets: ["Fiji-style square bottle", "pH 9.5+", "Electrolyte enhanced"],
  },
  {
    title: "24-Pack Case",
    subtitle: "Retail & wholesale ready",
    image: "/images/pureiq-packaging.png",
    bullets: ["24 bottles per case", "Shelf-ready case graphics", "Ideal for c-stores and grocery"],
  },
  {
    title: "Pallet Orders",
    subtitle: "Bulk distribution",
    image: "/images/pureiq-packaging.png",
    bullets: ["72 cases per pallet", "Perfect for distributors", "Fast local delivery options"],
  },
];

const benefits = [
  { icon: Droplets, title: "Alkaline pH 9.5+", text: "Premium alkaline water designed for clean everyday hydration." },
  { icon: Zap, title: "Electrolyte Enhanced", text: "Enhanced with essential electrolytes for balance and performance." },
  { icon: Leaf, title: "Zero Sugar", text: "Clean crisp taste with zero calories and zero sugar." },
];

const wholesale = [
  "Convenience Stores",
  "Gas Stations",
  "Grocery Stores",
  "Hotels",
  "Gyms",
  "Restaurants",
  "Corporate Offices",
  "Events",
];

export default function PureIQWaterPage() {
  return (
    <div className="iq">
      <Link href="/products" className="iq__back">
        ← All products
      </Link>

      {/* ===== HERO ===== */}
      <section className="iq-hero bg-water">
        <div className="iq-hero__inner">
          <div>
            <p className="iq-eyebrow">Premium Alkaline Water</p>
            <h1>
              Pure Water.
              <br />
              <span className="iq-gradient">Pure Mind.</span>
            </h1>
            <p className="iq-hero__sub">
              PureIQ is premium alkaline water enhanced with electrolytes and
              essential minerals for clean, refreshing hydration.
            </p>
            <div className="iq-actions">
              <a href="#products" className="iq-btn iq-btn--primary">
                View Products
              </a>
              <a href="#wholesale" className="iq-btn iq-btn--ghost">
                Wholesale Orders
              </a>
            </div>
            <div className="iq-stats">
              <div className="iq-stat">
                <b>9.5+</b>
                <br />
                <span>pH Alkaline</span>
              </div>
              <div className="iq-stat">
                <b>0</b>
                <br />
                <span>Calories</span>
              </div>
              <div className="iq-stat">
                <b>500mL</b>
                <br />
                <span>Bottle</span>
              </div>
            </div>
          </div>

          <div className="iq-hero__art">
            <div className="iq-hero__glow" aria-hidden="true" />
            <Image
              src="/images/pureiq-bottle.png"
              alt="PureIQ premium alkaline water bottle"
              width={1024}
              height={1536}
              priority
            />
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section id="products" className="iq-section">
        <div className="iq-head">
          <p className="iq-eyebrow">Products</p>
          <h2>PureIQ for retail, wholesale, and pallet orders.</h2>
        </div>
        <div className="iq-grid-3">
          {products.map((p) => (
            <article className="iq-card glass" key={p.title}>
              <div className="iq-card__media">
                <Image src={p.image} alt={p.title} fill />
              </div>
              <h3>{p.title}</h3>
              <p className="iq-card__subtitle">{p.subtitle}</p>
              <ul>
                {p.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section id="benefits" className="iq-section--tint">
        <div className="iq-section">
          <div className="iq-head iq-head--center">
            <p className="iq-eyebrow">Benefits</p>
            <h2>Advanced hydration for a better you.</h2>
          </div>
          <div className="iq-grid-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <div className="iq-benefit glass" key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHOLESALE ===== */}
      <section id="wholesale" className="iq-section iq-split">
        <div className="iq-split__copy">
          <p className="iq-eyebrow">Wholesale</p>
          <h2>Stock PureIQ in your store.</h2>
          <p>
            PureIQ is built for coolers, shelves, case stacks, and pallet
            programs. We support retailers and distributors with product images,
            case graphics, window posters, and cooler-door marketing.
          </p>
          <div className="iq-channels">
            {wholesale.map((item) => (
              <div className="iq-channel" key={item}>
                <Store />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="iq-split__art glass">
          <Image
            src="/images/pureiq-cooler-sticker.png"
            alt="PureIQ cooler door marketing"
            width={850}
            height={1200}
          />
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="iq-about bg-water">
        <div className="iq-section iq-about__inner">
          <p className="iq-eyebrow">About PureIQ</p>
          <h2>Designed for premium hydration.</h2>
          <p>
            PureIQ combines a luxury bottle presentation with clean alkaline
            hydration, essential minerals, and a crisp taste profile. It is made
            for modern retailers, fitness consumers, hotels, restaurants, and
            everyday premium hydration.
          </p>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="iq-section">
        <div className="iq-contact">
          <div>
            <p className="iq-eyebrow">Contact</p>
            <h2>Request wholesale pricing.</h2>
            <div className="iq-contact__info">
              <a href={company.phoneHref}>
                <Phone /> {company.phone}
              </a>
              <a href={company.emailHref}>
                <Mail /> {company.email}
              </a>
              <p>
                <MapPin /> Houston-area, Texas USA
              </p>
              <p>
                <Truck /> 24-pack case and pallet programs available
              </p>
              <p>
                <Package /> 72 cases per pallet
              </p>
            </div>
          </div>
          <WholesaleForm />
        </div>
      </section>
    </div>
  );
}
