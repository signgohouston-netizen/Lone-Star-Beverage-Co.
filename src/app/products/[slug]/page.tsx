import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Bottle from "@/app/components/Bottle";
import { brands, getBrand } from "@/data/brands";

interface Params {
  params: { slug: string };
}

/**
 * Pre-render a static page for every brand at build time.
 * Brands with a bespoke landing page (their own route segment under
 * src/app/products/<slug>/) are excluded here so the static route takes
 * precedence over this dynamic one.
 */
const CUSTOM_PAGES = [
  "pureiq",
  "pureiq-electrolytes",
  "pureiq-sparkling-energy",
  "lonestar-water",
  "furitas",
];

export function generateStaticParams() {
  return brands
    .filter((b) => !CUSTOM_PAGES.includes(b.slug))
    .map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const brand = getBrand(params.slug);
  if (!brand) return { title: "Product not found" };
  return {
    title: brand.name,
    description: brand.tagline,
  };
}

export default function ProductDetailPage({ params }: Params) {
  const brand = getBrand(params.slug);
  if (!brand) notFound();

  return (
    <>
      <section
        className="page-head"
        style={{ ["--accent" as string]: brand.accent }}
      >
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container">
          <Link
            href="/products"
            className="brand-card__link"
            style={{ marginBottom: "1rem", display: "inline-block" }}
          >
            ← All products
          </Link>
        </div>
      </section>

      <section
        className="section"
        style={{ ["--accent" as string]: brand.accent, paddingTop: 0 }}
      >
        <div className="container">
          <div className="detail">
            <div className="detail__art">
              <Bottle accent={brand.accent} label={brand.name} ph={brand.ph} float />
            </div>

            <div>
              <span className="eyebrow">{brand.category}</span>
              <h1>{brand.name}</h1>
              {brand.ph ? <span className="detail__ph">{brand.ph} alkaline</span> : null}
              <p className="lead">{brand.description}</p>

              <ul className="detail__highlights">
                {brand.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <h3 style={{ fontSize: "1rem" }}>Available sizes</h3>
              <div className="detail__sizes">
                {brand.sizes.map((s) => (
                  <span className="size-chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>

              <div className="hero__actions" style={{ marginTop: 0 }}>
                <Link href="/quote" className="btn btn--primary">
                  Quote this as private label
                </Link>
                <Link href="/contact" className="btn btn--ghost">
                  Ask about {brand.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* other brands */}
      <section className="section section--light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Keep exploring</span>
            <h2>More from the family</h2>
          </div>
          <div className="grid grid--brands">
            {brands
              .filter((b) => b.slug !== brand.slug)
              .map((b) => (
                <Link
                  key={b.slug}
                  href={`/products/${b.slug}`}
                  className="brand-card"
                  style={{ ["--accent" as string]: b.accent }}
                >
                  <span className="brand-card__cat">{b.category}</span>
                  <span className="brand-card__name">{b.name}</span>
                  <p className="brand-card__tag">{b.tagline}</p>
                  <span className="brand-card__link">View details</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
