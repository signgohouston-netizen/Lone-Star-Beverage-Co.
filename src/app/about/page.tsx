import type { Metadata } from "next";
import Link from "next/link";
import Bottle from "@/app/components/Bottle";
import { company, fullAddress } from "@/data/brands";

export const metadata: Metadata = {
  title: "About",
  description: `${company.name} is a Houston-area bottler of 9.5+ pH alkaline water and a turnkey private-label beverage manufacturer based in Rosenberg, Texas.`,
};

const values = [
  {
    title: "Clarity over hype",
    body: "We lead with the science — purification, re-mineralization, and a measured 9.5+ pH — not a generic water-droplet pitch.",
  },
  {
    title: "Consistency",
    body: "A pH claim only matters if it's true every time. We test throughout production to keep every bottle on spec.",
  },
  {
    title: "Partnership",
    body: "Whether it's our brands or yours, we treat every run like our name is on the bottle — because sometimes it is.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">About us</span>
          <h1>Bottled in Texas, built on the science.</h1>
          <p className="lead">
            {company.name} is a Houston-area beverage company with a simple
            focus: bottle genuinely high-pH alkaline water, and do it well enough
            that other brands trust us with theirs too.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story">
            <div>
              <span className="eyebrow">Our story</span>
              <h2>One number we won&apos;t compromise on: 9.5+.</h2>
              <p>
                We started with a conviction that &ldquo;alkaline water&rdquo;
                should mean something. So we built our process around it: source
                water is reverse-osmosis purified, then re-mineralized with a
                measured blend that brings it to a smooth, consistent 9.5+ pH.
              </p>
              <p>
                From that single base grew a family of brands — flagship PureIQ,
                value-focused Lonestar Water, zero-sugar PureIQ Electrolytes,
                cold-fill PureIQ Juices, and PureIQ Sparkling Energy. And because
                we&apos;d already engineered the line for precision, turnkey
                private label was a natural next step.
              </p>
              <p>
                Today we bottle from {fullAddress}, serving the Houston area and
                the brands that want the same standard under their own label.
              </p>
              <div className="hero__actions" style={{ marginTop: "1.2rem" }}>
                <Link href="/private-label" className="btn btn--primary">
                  Work with us
                </Link>
                <Link href="/products" className="btn btn--ghost">
                  See our brands
                </Link>
              </div>
            </div>
            <div className="hero__art">
              <Bottle accent="#16b8c9" label="PureIQ" ph="9.5+" float />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we stand for</span>
            <h2>Our values</h2>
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
    </>
  );
}
