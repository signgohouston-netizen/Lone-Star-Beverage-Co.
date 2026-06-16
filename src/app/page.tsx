import Link from "next/link";
import BrandCard from "@/app/components/BrandCard";
import HeroMedia from "@/app/components/HeroMedia";
import { brands, company } from "@/data/brands";

const steps = [
  {
    title: "Consult & spec",
    body: "Tell us your product, sizes, and target shelf. We map it to a co-pack spec and rough economics.",
  },
  {
    title: "Design & sample",
    body: "We help dial in formulation, label artwork, and cap color, then produce samples for sign-off.",
  },
  {
    title: "Bottle & label",
    body: "Your run is purified, re-mineralized to 9.5+ pH, filled, labeled, and capped in Rosenberg.",
  },
  {
    title: "Pack & ship",
    body: "We case-pack, palletize, and hand off for distribution across the Houston area and beyond.",
  },
];

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="home">
      {/* ===== HERO (full-bleed video background) ===== */}
      <section className="hero hero--video">
        <div className="hero__bg" aria-hidden="true">
          <HeroMedia />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__grid-overlay" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow">Houston-area alkaline water bottler</span>
            <h1>
              We bottle only{" "}
              <span className="text-grad">9.5+ pH</span> alkaline water.
            </h1>
            <p className="lead">
              Reverse-osmosis purified, then re-mineralized to a clean, high-pH
              finish — and we run turnkey private label for brands that want the
              same science under their own name.
            </p>
            <div className="hero__actions">
              <Link href="/quote" className="btn btn--primary btn--glow">
                Build a private-label quote
              </Link>
              <Link href="/products" className="btn btn--ghost">
                Explore our brands
              </Link>
            </div>

            <div className="hero__stats">
              <div className="hero__stat">
                <div className="hero__ph">
                  <strong>9.5</strong>
                  <span>+ pH</span>
                </div>
                <span>Every bottle, every run</span>
              </div>
              <div className="hero__stat">
                <strong>{brands.length}</strong>
                <span>House &amp; private-label brands</span>
              </div>
              <div className="hero__stat">
                <strong>RO + re-min</strong>
                <span>Purified &amp; re-mineralized</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ===== BRAND FAMILY ===== */}
      <section className="section" id="brands">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The family</span>
            <h2>
              One bottler, <span className="text-grad">five brands.</span>
            </h2>
            <p className="lead">
              Each line has its own personality and accent color — but they all
              start with the same purified, re-mineralized water and the same
              attention to detail.
            </p>
          </div>
          <div className="grid grid--brands">
            {brands.map((b) => (
              <BrandCard key={b.slug} brand={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== SCIENCE / WHY ===== */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Laboratory clarity</span>
            <h2>
              The <span className="text-grad">science</span> comes first.
            </h2>
          </div>
          <div className="features">
            <div className="feature">
              <div className="feature__icon">
                <Icon d="M9 3h6M10 3v5l-5 9a3 3 0 0 0 3 4h8a3 3 0 0 0 3-4l-5-9V3" />
              </div>
              <h3>Reverse-osmosis purified</h3>
              <p>
                Source water is driven through reverse-osmosis membranes to strip
                out impurities before anything goes back in.
              </p>
            </div>
            <div className="feature">
              <div className="feature__icon">
                <Icon d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5" />
              </div>
              <h3>Re-mineralized to 9.5+ pH</h3>
              <p>
                We add a measured mineral blend back in, tuned for a smooth taste
                and a consistent 9.5+ pH on every run.
              </p>
            </div>
            <div className="feature">
              <div className="feature__icon">
                <Icon d="M3 12h4l3 8 4-16 3 8h4" />
              </div>
              <h3>Tested for consistency</h3>
              <p>
                pH is checked throughout production so what's on the label is
                what's in the bottle — batch after batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRIVATE LABEL PROCESS ===== */}
      <section className="section" id="how">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Private label</span>
            <h2>How private label works.</h2>
            <p className="lead">
              From first conversation to palletized product, four steps take your
              brand from idea to shelf.
            </p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title}>
                <div className="step__num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-2">
            <Link href="/private-label" className="btn btn--ghost">
              See private-label services
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__glow" aria-hidden="true" />
            <span className="eyebrow" style={{ justifyContent: "center", display: "flex" }}>
              Ready when you are
            </span>
            <h2>
              Let&apos;s put your brand in a{" "}
              <span className="text-grad">9.5+ pH</span> bottle.
            </h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              Build a ballpark quote in under two minutes, or reach out and we&apos;ll
              talk through your program.
            </p>
            <div className="hero__actions" style={{ justifyContent: "center" }}>
              <Link href="/quote" className="btn btn--primary btn--glow">
                Start a quote
              </Link>
              <a href={company.phoneHref} className="btn btn--ghost">
                Call {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
