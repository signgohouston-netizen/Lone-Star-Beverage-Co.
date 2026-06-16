import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/brands";

export const metadata: Metadata = {
  title: "Private Label",
  description:
    "Turnkey private-label beverage manufacturing from Lone Star Beverage Co. — 9.5+ pH alkaline water, electrolytes, juices, and sparkling energy under your brand.",
};

const services = [
  {
    title: "Formulation",
    body: "Start from our 9.5+ pH alkaline base or develop a custom electrolyte, juice, or sparkling-energy recipe with our team.",
  },
  {
    title: "Bottling & filling",
    body: "Reverse-osmosis purification, re-mineralization, and filling across 8 oz, 12 oz, 16.9 oz, and 1 L formats.",
  },
  {
    title: "Labeling",
    body: "Standard BOPP, premium metallic, or full shrink-sleeve labels — plus a range of cap colors to match your brand.",
  },
  {
    title: "Packaging & logistics",
    body: "Case-packing, palletizing, and hand-off for distribution across the Houston area and beyond.",
  },
];

const values = [
  {
    title: "Real 9.5+ pH",
    body: "Not a marketing number. We test pH throughout production so your label claim holds up.",
  },
  {
    title: "Turnkey, not piecemeal",
    body: "One partner from formulation to pallet — fewer vendors, fewer handoffs, fewer surprises.",
  },
  {
    title: "Made in Texas",
    body: "Bottled in Rosenberg, close to Houston distribution — shorter lead times for regional brands.",
  },
  {
    title: "Flexible runs",
    body: "Volume tiers from 5,000 bottles up past 50,000, with pricing that improves as you scale.",
  },
];

const faqs = [
  {
    q: "What's your minimum order quantity?",
    a: "Our quote builder starts at the 5,000–10,000 bottle tier. For smaller pilot runs, reach out and we'll see what we can do.",
  },
  {
    q: "Can you match a specific pH or mineral profile?",
    a: "Our standard alkaline lines are tuned to a consistent 9.5+ pH. Custom mineral profiles can be discussed during the formulation stage.",
  },
  {
    q: "Do you handle label design?",
    a: "We bottle, fill, and apply your labels in BOPP, metallic, or shrink-sleeve. We can guide artwork specs and connect you with design help, but you supply final print-ready files.",
  },
  {
    q: "What sizes and label types are available?",
    a: "Sizes: 8 oz, 12 oz, 16.9 oz, and 1 L. Label types: standard BOPP, premium metallic, and full shrink sleeve. You can preview pricing for any combination in the quote builder.",
  },
  {
    q: "How long does a typical run take?",
    a: "Lead times depend on volume, formulation, and label complexity. After you submit a quote we'll follow up with a production timeline for your specific spec.",
  },
  {
    q: "How do I get real pricing?",
    a: `The quote builder shows estimated placeholder pricing to help you plan. For a firm co-pack quote, submit the builder or contact us directly at ${company.email}.`,
  },
];

export default function PrivateLabelPage() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Private label</span>
          <h1>Your brand. Our bottling line.</h1>
          <p className="lead">
            Turnkey private-label manufacturing for alkaline water, electrolytes,
            cold-fill juice, and sparkling energy — built on the same 9.5+ pH
            science behind our own brands.
          </p>
          <div className="hero__actions">
            <Link href="/quote" className="btn btn--primary">
              Build a quote
            </Link>
            <Link href="/contact" className="btn btn--ghost">
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      {/* services */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>End-to-end services</h2>
          </div>
          <div className="features">
            {services.map((s) => (
              <div className="feature" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* value props */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why partner with us</span>
            <h2>Built for brands that care about the details.</h2>
          </div>
          <div className="values">
            {values.map((v) => (
              <div className="feature" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* dedicated bottled-water program */}
      <section className="section section--light">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__glow" aria-hidden="true" />
            <span className="eyebrow" style={{ justifyContent: "center", display: "flex" }}>
              Bottled water
            </span>
            <h2>Need branded bottled water specifically?</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              We run a dedicated 16.9 oz / 500 mL bullet-bottle private-label
              program — sold by the case or pallet for restaurants, hotels,
              dealerships, offices, and events.
            </p>
            <div className="hero__actions">
              <Link href="/private-label-water" className="btn btn--primary">
                Private-label water program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Common questions</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <div>{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__glow" aria-hidden="true" />
            <h2>Ready to spec your run?</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              Use the quote builder to estimate cost, or reach out for a firm
              co-pack quote.
            </p>
            <div className="hero__actions">
              <Link href="/quote" className="btn btn--primary">
                Start a quote
              </Link>
              <a href={company.emailHref} className="btn btn--ghost">
                Email {company.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
