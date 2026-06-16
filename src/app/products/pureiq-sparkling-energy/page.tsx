import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  Flame,
  Leaf,
  Dumbbell,
  Package,
  Truck,
  Store,
  ShoppingCart,
  Mail,
  MapPin,
  Phone,
  Star,
  ShieldCheck,
} from "lucide-react";
import { company } from "@/data/brands";

export const metadata: Metadata = {
  title: "PureIQ Sparkling Energy — Fuel Your Potential",
  description:
    "Premium sparkling energy drinks with bold flavors, zero sugar, and clean energy — built for retail and wholesale distribution.",
};

const flavors = [
  { name: "Blue Voltage", note: "Blue Raspberry", color: "#00a8ff", image: "/images/blue-voltage.png" },
  { name: "Solar Melon", note: "Watermelon", color: "#ff2f62", image: "/images/solar-melon.png" },
  { name: "Golden Surge", note: "Mango", color: "#ff9f1c", image: "/images/golden-surge.png" },
  { name: "Galaxy Rush", note: "Berry Acai", color: "#8d45ff", image: "/images/galaxy-rush.png" },
  { name: "Plasma Lime", note: "Lemon Lime", color: "#9cff1a", image: "/images/plasma-lime.png" },
];

const benefits = [
  { icon: Zap, title: "Clean Energy", text: "Built for focus, performance, and everyday momentum." },
  { icon: Flame, title: "Boost Metabolism", text: "A functional formula designed for active lifestyles." },
  { icon: Dumbbell, title: "Active Support", text: "Made for gyms, workdays, road trips, and late nights." },
  { icon: Leaf, title: "No Artificial Colors", text: "Bold flavor with a clean modern ingredient direction." },
  { icon: ShieldCheck, title: "Zero Sugar", text: "Premium taste without sugar-loaded energy drink baggage." },
  { icon: Star, title: "Premium Taste", text: "Five standout flavors with strong shelf impact." },
];

const channels = [
  "Convenience Stores",
  "Gas Stations",
  "Grocery Stores",
  "Gyms & Fitness Centers",
  "Nutrition Stores",
  "Wholesale Distributors",
];

export default function PureIQSparklingEnergyPage() {
  return (
    <div className="eq">
      <Link href="/products" className="eq__back">
        ← All products
      </Link>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow">Premium Functional Beverage</p>
          <h1>
            Fuel Your <span>Potential</span>
          </h1>
          <p>
            PureIQ Sparkling Energy delivers bold flavor, clean energy, zero
            sugar, and premium packaging built to win on shelves.
          </p>
          <div className="actions">
            <a className="btn primary" href="#flavors">
              Explore Flavors
            </a>
            <a className="btn ghost" href="#wholesale">
              Become a Partner
            </a>
          </div>
        </div>

        <div className="heroProduct">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lineup" src="/images/pureiq-lineup.png" alt="PureIQ five flavor lineup" />
          <div className="glowCard">
            <strong>Zero Sugar</strong>
            <strong>Bold Flavors</strong>
            <strong>Retail Ready</strong>
          </div>
        </div>
      </section>

      {/* ===== BENEFIT STRIP ===== */}
      <section className="benefitStrip">
        <span>
          <Zap size={20} /> Clean Energy
        </span>
        <span>
          <Flame size={20} /> Boost Metabolism
        </span>
        <span>
          <Dumbbell size={20} /> Active Lifestyle
        </span>
        <span>
          <Leaf size={20} /> No Artificial Colors
        </span>
        <span>0 Sugar</span>
      </section>

      {/* ===== FLAVORS ===== */}
      <section id="flavors" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Available Flavors</p>
          <h2>Five flavors built for shelf impact.</h2>
        </div>
        <div className="flavorGrid">
          {flavors.map((f) => (
            <article className="flavorCard" key={f.name} style={{ ["--accent" as string]: f.color }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.image} alt={f.name} />
              <h3>{f.name}</h3>
              <p>{f.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section id="benefits" className="section darkSplit">
        <div>
          <p className="eyebrow">Why PureIQ?</p>
          <h2>Clean energy. Maximum impact.</h2>
          <p className="lead">
            PureIQ is designed to look premium, taste bold, and create repeat
            purchases across convenience stores, gyms, gas stations, grocery
            retailers, and online channels.
          </p>
        </div>
        <div className="benefitGrid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className="benefit" key={title}>
              <Icon size={28} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PACKAGING ===== */}
      <section className="section packaging">
        <div className="sectionHead left">
          <p className="eyebrow">Packaging Options</p>
          <h2>Built for retail and distribution.</h2>
          <p className="lead">
            PureIQ is packaged for single-can impulse sales, 4-pack variety
            cartons, and 12-pack variety boxes.
          </p>
        </div>
        <div className="packageGrid">
          <div className="packageCard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/plasma-lime.png" alt="Single 12 oz PureIQ can" />
            <h3>12 oz Slim Can</h3>
          </div>
          <div className="packageCard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pureiq-4pack.png" alt="PureIQ 4-pack variety carton" />
            <h3>4-Pack Variety</h3>
          </div>
          <div className="packageCard">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pureiq-12pack.png" alt="PureIQ 12-pack variety box" />
            <h3>12-Pack Variety</h3>
          </div>
        </div>
      </section>

      {/* ===== WHOLESALE ===== */}
      <section id="wholesale" className="section wholesale">
        <div className="wholesaleBox">
          <p className="eyebrow">Wholesale &amp; Distribution</p>
          <h2>Partner with PureIQ.</h2>
          <p>
            We are actively building relationships with beverage distributors,
            convenience stores, gas stations, gyms, grocery retailers, and
            nutrition stores.
          </p>
          <div className="channelGrid">
            {channels.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <Link className="btn primary" href="/contact">
            Request Wholesale Info
          </Link>
        </div>
      </section>

      {/* ===== RETAILER ===== */}
      <section className="section retailer">
        <div>
          <Store size={42} />
          <h2>Why retailers choose PureIQ</h2>
        </div>
        <div className="retailerGrid">
          <p>
            <Package /> Distributor-friendly packaging
          </p>
          <p>
            <ShoppingCart /> Strong impulse purchase appeal
          </p>
          <p>
            <Truck /> Scalable delivery and wholesale model
          </p>
          <p>
            <Star /> Premium branding and shelf presence
          </p>
        </div>
      </section>

      {/* ===== CLOSING CONTACT BAND ===== */}
      <section id="contact" className="closing">
        <h2>Fuel Your Potential</h2>
        <p>For wholesale, distribution, and retail partnerships:</p>
        <div className="contactCards">
          <a href={company.emailHref}>
            <Mail size={18} /> {company.email}
          </a>
          <a href={company.phoneHref}>
            <Phone size={18} /> {company.phone}
          </a>
          <span>
            <MapPin size={18} /> Houston-area, Texas
          </span>
        </div>
      </section>
    </div>
  );
}
