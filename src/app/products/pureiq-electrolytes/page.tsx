import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Droplets,
  Zap,
  Dumbbell,
  Leaf,
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "PureIQ Electrolytes — Hydration Without Limits",
  description:
    "Premium electrolyte stick packs with zero sugar, zero calories, six essential electrolytes, and five amazing flavors.",
};

const flavors = [
  { name: "Blue Voltage", note: "Bold berry hydration", color: "blue" },
  { name: "Solar Melon", note: "Refreshing watermelon", color: "pink" },
  { name: "Golden Surge", note: "Mango citrus energy", color: "orange" },
  { name: "Galaxy Rush", note: "Berry fusion blast", color: "purple" },
  { name: "Plasma Lime", note: "Clean lime citrus", color: "lime" },
];

const benefits = [
  { icon: Droplets, title: "Hydration", text: "Replenish fluids and essential electrolytes." },
  { icon: Zap, title: "Energy", text: "Support stamina and everyday performance." },
  { icon: Dumbbell, title: "Recovery", text: "Support muscle function and recovery." },
  { icon: Leaf, title: "Clean Formula", text: "Zero sugar, zero calories, no artificial colors." },
];

const electrolytes: [string, string, string][] = [
  ["Na+", "Sodium", "Supports hydration"],
  ["K+", "Potassium", "Supports muscle function"],
  ["Mg", "Magnesium", "Supports energy production"],
  ["Ca", "Calcium", "Supports bone health"],
  ["Cl-", "Chloride", "Maintains fluid balance"],
  ["P", "Phosphorus", "Supports cellular energy"],
];

const faqs: [string, string][] = [
  ["How many sticks are in one bag?", "Each PureIQ variety bag includes 20 stick packs with 5 flavors, 4 sticks per flavor."],
  ["How do I use it?", "Mix one stick with 16–20 oz of cold water, shake or stir, and enjoy."],
  ["Does it have sugar?", "PureIQ Electrolytes are designed as a zero sugar, zero calorie, zero carb hydration mix."],
  ["Where is it sold?", "The launch plan is Amazon first, with Shopify and retail expansion after launch."],
];

export default function PureIQElectrolytesPage() {
  return (
    <div className="pq">
      <Link href="/products" className="pq__back">
        ← All products
      </Link>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="heroText">
          <p className="eyebrow">Zero Sugar • 6 Essential Electrolytes • 5 Flavors</p>
          <h1>Hydration Without Limits™</h1>
          <p className="heroSub">
            Premium electrolyte stick packs made for hydration, energy, recovery,
            travel, workouts, and everyday performance.
          </p>
          <div className="ctaRow">
            <a href="#shop" className="btn primary">
              <ShoppingCart size={18} /> Shop Variety Pack
            </a>
            <a href="#subscribe" className="btn secondary">
              <RotateCcw size={18} /> Subscribe &amp; Save
            </a>
          </div>
          <div className="statRow">
            <span>
              <b>0</b> Sugar
            </span>
            <span>
              <b>0</b> Calories
            </span>
            <span>
              <b>0</b> Carbs
            </span>
          </div>
        </div>
        <div className="heroImage">
          <Image
            src="/images/pureiq-multipack-front.png"
            alt="PureIQ Electrolytes mixed flavor master bag"
            width={900}
            height={675}
            priority
          />
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section id="benefits" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Why PureIQ?</p>
          <h2>Built for better daily hydration.</h2>
          <p>From workouts to workdays, PureIQ helps you hydrate cleaner, faster, and smarter.</p>
        </div>
        <div className="benefitGrid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className="card" key={title}>
              <Icon className="cardIcon" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FLAVORS ===== */}
      <section id="flavors" className="section split">
        <div>
          <p className="eyebrow">Five Amazing Flavors</p>
          <h2>One variety pack. Five bold tastes.</h2>
          <p>
            Blue Voltage, Solar Melon, Golden Surge, Galaxy Rush, and Plasma Lime
            bring PureIQ&apos;s energy drink flavor identity into a convenient
            electrolyte stick.
          </p>
          <div className="flavorList">
            {flavors.map((f) => (
              <div className={`flavor ${f.color}`} key={f.name}>
                <strong>{f.name}</strong>
                <span>{f.note}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="productPanel">
          <Image
            src="/images/pureiq-product-family.png"
            alt="PureIQ Electrolytes product family"
            width={900}
            height={506}
          />
        </div>
      </section>

      {/* ===== ELECTROLYTES ===== */}
      <section id="ingredients" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Electrolyte Blend</p>
          <h2>6 essential electrolytes in every stick.</h2>
        </div>
        <div className="electroGrid">
          {electrolytes.map(([symbol, name, text]) => (
            <div className="electro" key={name}>
              <div className="symbol">{symbol}</div>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section how">
        <div className="sectionHead">
          <p className="eyebrow">How It Works</p>
          <h2>Pour. Shake. Hydrate.</h2>
        </div>
        <div className="stepGrid">
          <div>
            <span>01</span>
            <h3>Pour</h3>
            <p>Add one stick to 16–20 oz of water.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Shake</h3>
            <p>Shake or stir until fully dissolved.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Hydrate</h3>
            <p>Enjoy anytime you need clean hydration.</p>
          </div>
        </div>
      </section>

      {/* ===== BUY ===== */}
      <section id="shop" className="section productBuy">
        <div className="productPhoto">
          <Image
            src="/images/pureiq-all-flavors-front-back.png"
            alt="PureIQ flavor bags front and back"
            width={1400}
            height={933}
          />
        </div>
        <div className="buyBox">
          <p className="eyebrow">Launch Product</p>
          <h2>Mixed Flavor Variety Pack</h2>
          <p className="price">$24.99</p>
          <ul>
            <li>
              <CheckCircle2 /> 20 stick packs per bag
            </li>
            <li>
              <CheckCircle2 /> 5 flavors, 4 sticks each
            </li>
            <li>
              <CheckCircle2 /> Zero sugar, calories, and carbs
            </li>
            <li>
              <CheckCircle2 /> Perfect for workouts, travel, and daily hydration
            </li>
          </ul>
          <a className="btn primary full" href="#">
            Coming Soon on Amazon
          </a>
          <p className="small">Amazon FBA launch page placeholder.</p>
        </div>
      </section>

      {/* ===== SUBSCRIBE ===== */}
      <section id="subscribe" className="section subscribe">
        <div>
          <p className="eyebrow">Subscribe &amp; Save</p>
          <h2>Never run out of hydration.</h2>
          <p>Monthly delivery, subscription discounts, bundle offers, and repeat customer rewards.</p>
        </div>
        <div className="subCards">
          <div>
            <ShieldCheck />
            <b>Premium Quality</b>
            <span>Trusted production partners</span>
          </div>
          <div>
            <Truck />
            <b>Fast Delivery</b>
            <span>Amazon FBA fulfillment</span>
          </div>
          <div>
            <Star />
            <b>Customer Loyalty</b>
            <span>Built for repeat purchase</span>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Questions</p>
          <h2>FAQ</h2>
        </div>
        <div className="faqList">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
