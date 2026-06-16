import Link from "next/link";
import Image from "next/image";
import type { Brand } from "@/data/brands";

export default function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={`/products/${brand.slug}`}
      className="brand-card"
      style={{ ["--accent" as string]: brand.accent }}
    >
      {brand.ph ? <span className="brand-card__badge">{brand.ph}</span> : null}
      <div
        className="brand-card__media"
        style={{ ["--media-bg" as string]: brand.imageBg }}
      >
        <Image
          src={brand.image}
          alt={`${brand.name} product`}
          width={640}
          height={640}
        />
      </div>
      <span className="brand-card__cat">{brand.category}</span>
      <span className="brand-card__name">{brand.name}</span>
      <p className="brand-card__tag">{brand.tagline}</p>
      <span className="brand-card__link">View details</span>
    </Link>
  );
}
