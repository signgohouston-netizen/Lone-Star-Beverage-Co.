"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // TODO: Wire this up to a real backend.
    // Create a Next.js Route Handler at src/app/api/contact/route.ts that
    // accepts this payload and sends an email via Resend to info@signgotx.com:
    //
    //   const data = Object.fromEntries(new FormData(e.currentTarget));
    //   await fetch("/api/contact", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(data),
    //   });
    //
    // For now we just show the success state.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form-card">
        <div className="form-success">
          <div className="form-success__check" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>Thanks — message received.</h3>
          <p style={{ color: "var(--text-on-dark-dim)" }}>
            We&apos;ll get back to you shortly. (This is a demo confirmation — no
            message was actually sent yet.)
          </p>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setSubmitted(false)}
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-name">Name</label>
          <input id="c-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="c-company">Company</label>
          <input id="c-company" name="company" type="text" autoComplete="organization" />
        </div>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="c-phone">Phone</label>
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-message">How can we help?</label>
        <textarea id="c-message" name="message" required />
      </div>
      <button type="submit" className="btn btn--primary" style={{ width: "100%" }}>
        Send message
      </button>
    </form>
  );
}
