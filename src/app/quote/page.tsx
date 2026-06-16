import type { Metadata } from "next";
import QuoteBuilder from "./QuoteBuilder";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Build a private-label beverage quote — choose bottle size, volume, label, and cap color and see a live estimated price from Lone Star Beverage Co.",
};

export default function QuotePage() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Private-label quote builder</span>
          <h1>Spec your run, see the price.</h1>
          <p className="lead">
            Configure your bottle, volume, and finishing options. The estimate on
            the right updates as you go. Submit it and we&apos;ll follow up with a
            firm co-pack quote.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <QuoteBuilder />
        </div>
      </section>
    </>
  );
}
