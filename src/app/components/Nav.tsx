"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { company } from "@/data/brands";

const links = [
  { href: "/products", label: "Products" },
  { href: "/private-label", label: "Private Label" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Compact brand mark (Lone Star logo star) used in the nav. */
function Mark() {
  return (
    <Image
      className="nav__mark"
      src="/images/lone-star-mark.png"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
    />
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="nav" aria-label="Primary">
      <div className="container nav__inner">
        <Link
          href="/"
          className="nav__brand"
          onClick={() => setOpen(false)}
          aria-label={`${company.name} home`}
        >
          <Mark />
          {company.name}
        </Link>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul
          id="primary-menu"
          className={`nav__links${open ? " nav__links--open" : ""}`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`nav__link${isActive(l.href) ? " nav__link--active" : ""}`}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/quote"
              className="btn btn--primary nav__cta"
              onClick={() => setOpen(false)}
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
