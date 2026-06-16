"use client";

import { useState } from "react";

export default function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // TODO: Wire this up to a real backend.
    // Create a Next.js Route Handler at src/app/api/wholesale/route.ts that
    // emails the request to info@signgotx.com via Resend, then POST to it here:
    //
    //   const data = Object.fromEntries(new FormData(e.currentTarget));
    //   await fetch("/api/wholesale", {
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
      <div className="iq-form__success">
        <div className="iq-form__check" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3>Request received</h3>
        <p style={{ color: "rgba(255,255,255,.7)", maxWidth: "34ch" }}>
          Thanks — we&apos;ll follow up with wholesale pricing. (Demo
          confirmation; nothing was sent yet.)
        </p>
        <button
          type="button"
          className="iq-btn iq-btn--ghost"
          onClick={() => setSubmitted(false)}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="iq-form" onSubmit={handleSubmit} noValidate>
      <input name="name" placeholder="Name" autoComplete="name" required />
      <input name="company" placeholder="Company" autoComplete="organization" />
      <input name="contact" placeholder="Email / Phone" required />
      <select name="interest" defaultValue="">
        <option value="" disabled>
          Interested In
        </option>
        <option>24-Pack Cases</option>
        <option>Pallet Orders</option>
        <option>Distributor Program</option>
      </select>
      <textarea name="message" placeholder="Message" />
      <button type="submit">Submit Request</button>
    </form>
  );
}
