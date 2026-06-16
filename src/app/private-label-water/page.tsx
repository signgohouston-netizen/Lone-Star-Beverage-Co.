import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/brands";

export const metadata: Metadata = {
  title: "Private Label Bottled Water",
  description:
    "Custom 16.9 oz / 500 mL bullet-bottle private-label alkaline water by the case or pallet — for restaurants, hotels, dealerships, offices, and events.",
};

const bottleSamples = [
  { title: "La Tavola — Italian Kitchen", src: "/images/pl-latavola.png" },
  { title: "Grandview Hotel", src: "/images/pl-grandview.png" },
  { title: "Mercedes-Benz of West Houston", src: "/images/pl-mercedes.png" },
];

const details = [
  { label: "Size", value: "16.9 FL OZ / 500 mL" },
  { label: "Bottle Style", value: "Bullet shape PET bottle only" },
  { label: "Water Type", value: "Alkaline water with minerals" },
  { label: "Label", value: "Custom private label design" },
];

const audiences = [
  "Restaurants",
  "Hotels",
  "Car Dealerships",
  "Event Venues",
  "C-Stores",
  "Gas Stations",
  "Gyms",
  "Offices",
  "Real Estate",
  "Corporate Events",
];

const steps = [
  "Send us your logo and business information.",
  "We create your custom bottle label design.",
  "You approve the artwork.",
  "We produce 16.9 oz bullet shape bottled water.",
  "Your cases or pallets are ready for pickup or delivery.",
];

export default function PrivateLabelWaterPage() {
  return (
    <div className="plw">
      <Link href="/private-label" className="plw__back">
        ← All private-label services
      </Link>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="heroText">
          <p className="eyebrow">{company.name}</p>
          <h1>Private Label Water Bottles for Your Business</h1>
          <p className="lead">
            Premium 16.9 oz / 500 mL bullet-shape bottled water with your custom
            label. Perfect for restaurants, hotels, dealerships, offices, events,
            c-stores, gyms, and corporate branding.
          </p>
          <div className="actions">
            <a href={company.phoneHref} className="btn primary">
              Call {company.phone}
            </a>
            <Link href="/quote" className="btn">
              Request Pricing
            </Link>
          </div>
        </div>

        <div className="heroCard">
          <Image
            src="/images/pl-lineup.png"
            alt="Private-label alkaline water bottles branded for local businesses"
            width={1536}
            height={1024}
            className="heroLineup"
            priority
          />
          <p>Real branded bottles for hotels, restaurants, dealerships &amp; more</p>
        </div>
      </section>

      {/* ===== PRODUCT DETAILS ===== */}
      <section className="section">
        <div className="sectionHead">
          <p className="eyebrow">Product Details</p>
          <h2>Custom 500 mL Bullet Bottles</h2>
          <p>Every bottle is filled with our premium 9.5+ pH alkaline water, re-mineralized for a clean taste.</p>
        </div>

        <div className="grid four">
          {details.map((d) => (
            <div className="infoBox" key={d.label}>
              <strong>{d.label}</strong>
              <span>{d.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ORDERING ===== */}
      <section className="section dark">
        <div className="sectionHead">
          <p className="eyebrow">Ordering Options</p>
          <h2>Sold by Case or Pallet</h2>
        </div>

        <div className="grid two">
          <div className="priceCard">
            <h3>By Case</h3>
            <div className="big">24</div>
            <p>bottles per case</p>
            <span>Great for restaurants, offices, small events, and samples.</span>
          </div>

          <div className="priceCard featured">
            <h3>By Pallet</h3>
            <div className="big">72</div>
            <p>cases per pallet</p>
            <span>1,728 bottles per pallet. Best for wholesale, hotels, dealerships, and large events.</span>
          </div>
        </div>
      </section>

      {/* ===== SAMPLES ===== */}
      <section className="section samples">
        <div className="sectionHead">
          <p className="eyebrow">Bottle Samples</p>
          <h2>Private Label Bullet Bottle Examples</h2>
          <p>A few examples of branded bullet bottles in the wild.</p>
        </div>

        <div className="sampleGrid">
          {bottleSamples.map((item) => (
            <div className="sampleCard" key={item.title}>
              <div className="sampleImage">
                <Image src={item.src} alt={item.title} width={1536} height={1024} />
              </div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ===== WHO WE SERVE ===== */}
      <section className="section">
        <div className="sectionHead">
          <p className="eyebrow">Who We Serve</p>
          <h2>Made for Every Business</h2>
        </div>

        <div className="chips">
          {audiences.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="process">
        <div>
          <p className="eyebrow">Simple Process</p>
          <h2>From Logo to Finished Bottle</h2>
        </div>
        <ol>
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta">
        <h2>Ready to Create Your Own Branded Water?</h2>
        <p>Call {company.name} today for private-label bottled water pricing.</p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <a href={company.phoneHref} className="btn primary">
            Call {company.phone}
          </a>
          <Link href="/quote" className="btn">
            Build a quote
          </Link>
        </div>
      </section>
    </div>
  );
}
