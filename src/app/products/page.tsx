import type { Metadata } from "next";
import BrandCard from "@/app/components/BrandCard";
import { brands } from "@/data/brands";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the Lone Star Beverage Co. family: PureIQ alkaline water, Lonestar Water, PureIQ Electrolytes, PureIQ Juices, and PureIQ Sparkling Energy.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Our brands</span>
          <h1>The product family.</h1>
          <p className="lead">
            Five distinct brands, one bottler. From flagship alkaline water to
            sparkling energy, every line is built on the same purified,
            re-mineralized foundation.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="grid grid--brands">
            {brands.map((b) => (
              <BrandCard key={b.slug} brand={b} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
