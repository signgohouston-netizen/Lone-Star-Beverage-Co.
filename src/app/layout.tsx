import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import { company, fullAddress } from "@/data/brands";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} — 9.5+ pH Alkaline Water & Private Label Bottling`,
    template: `%s — ${company.name}`,
  },
  description:
    "Houston-area bottler of 9.5+ pH alkaline water (reverse-osmosis purified, re-mineralized) and turnkey private-label beverage manufacturing.",
  metadataBase: new URL("https://lonestarbev.example"),
  openGraph: {
    title: company.name,
    description: company.tagline,
    type: "website",
  },
  other: {
    "business:contact_data:street_address": fullAddress,
    "business:contact_data:phone_number": company.phone,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
