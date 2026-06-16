import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ paddingBlock: "6rem" }}>
      <div className="container center">
        <span className="eyebrow" style={{ justifyContent: "center", display: "flex" }}>
          404
        </span>
        <h1>This bottle rolled off the line.</h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you
          back to something hydrating.
        </p>
        <div className="hero__actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn--primary">
            Back home
          </Link>
          <Link href="/products" className="btn btn--ghost">
            Browse products
          </Link>
        </div>
      </div>
    </section>
  );
}
