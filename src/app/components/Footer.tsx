import Link from "next/link";
import Image from "next/image";
import { company, fullAddress, brands } from "@/data/brands";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brandcol">
            <Link href="/" className="footer__brand">
              <Image
                src="/images/lone-star-mark.png"
                alt=""
                aria-hidden="true"
                width={64}
                height={64}
                className="footer__mark"
              />
              {company.name}
            </Link>
            <p className="footer__motto">Bottling Quality. Building Brands.</p>
            <p>
              {company.tagline} Reverse-osmosis purified, re-mineralized, and
              bottled in Rosenberg, Texas.
            </p>
            <Link href="/quote" className="btn btn--primary btn--glow footer__cta">
              Get a quote
            </Link>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <h4>Explore</h4>
              <Link href="/products">Products</Link>
              <Link href="/private-label">Private Label</Link>
              <Link href="/quote">Get a Quote</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className="footer__col">
              <h4>Visit / Contact</h4>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </a>
              <a href={company.phoneHref}>{company.phone}</a>
              <a href={company.emailHref}>{company.email}</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {2026} {company.name}. All rights reserved.
          </span>
          <span>{brands.length} brands · Turnkey private-label bottling</span>
        </div>
      </div>
    </footer>
  );
}
