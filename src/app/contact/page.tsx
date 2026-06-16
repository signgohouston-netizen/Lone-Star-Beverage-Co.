import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { company, fullAddress } from "@/data/brands";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${company.name} in Rosenberg, TX — ${company.phone} · ${company.email}.`,
};

export default function ContactPage() {
  const mapHref = `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`;

  return (
    <>
      <section className="page-head">
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let&apos;s talk.</h1>
          <p className="lead">
            Questions about our brands, private label, or a custom run? Send a
            note and we&apos;ll get back to you.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-grid">
            <ContactForm />

            <div className="contact-info">
              <div className="contact-info__item">
                <h4>Visit</h4>
                <a href={mapHref} target="_blank" rel="noopener noreferrer">
                  {company.address.street}
                  <br />
                  {company.address.city}, {company.address.state}{" "}
                  {company.address.zip}
                </a>
              </div>
              <div className="contact-info__item">
                <h4>Call</h4>
                <a href={company.phoneHref}>{company.phone}</a>
              </div>
              <div className="contact-info__item">
                <h4>Email</h4>
                <a href={company.emailHref}>{company.email}</a>
              </div>
              <div className="contact-info__item">
                <h4>Hours</h4>
                <p>{company.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
