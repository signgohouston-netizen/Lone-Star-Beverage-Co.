"use client";

import { useMemo, useState } from "react";
import {
  bottleOptions,
  volumeTiers,
  labelOptions,
  capColors,
  computeQuote,
  company,
} from "@/data/brands";

const STEPS = ["Bottle size", "Volume", "Finishing", "Your details"];

const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const usd3 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});
const num = new Intl.NumberFormat("en-US");

interface Contact {
  name: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
}

export default function QuoteBuilder() {
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);

  // selections (sensible defaults so the live price shows immediately)
  const [bottleId, setBottleId] = useState(bottleOptions[1].id);
  const [tierId, setTierId] = useState(volumeTiers[0].id);
  const [labelId, setLabelId] = useState(labelOptions[0].id);
  const [capId, setCapId] = useState(capColors[0].id);
  const [artworkName, setArtworkName] = useState<string | null>(null);

  const [contact, setContact] = useState<Contact>({
    name: "",
    company: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const quote = useMemo(
    () => computeQuote({ bottleId, tierId, labelId }),
    [bottleId, tierId, labelId]
  );

  const bottle = bottleOptions.find((b) => b.id === bottleId)!;
  const tier = volumeTiers.find((t) => t.id === tierId)!;
  const label = labelOptions.find((l) => l.id === labelId)!;
  const cap = capColors.find((c) => c.id === capId)!;

  function goTo(next: number) {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, next));
    setStep(clamped);
    setMaxReached((m) => Math.max(m, clamped));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // TODO: Wire this up to a real backend.
    // Create a Next.js Route Handler at src/app/api/quote/route.ts that emails
    // the full spec to info@signgotx.com via Resend, e.g.:
    //
    //   await fetch("/api/quote", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ bottleId, tierId, labelId, capId, artworkName, contact, quote }),
    //   });
    //
    // Note: file uploads (the label artwork) need multipart/form-data or a
    // direct-to-storage upload (e.g. S3/UploadThing) — only the filename is
    // captured client-side here.
    setSubmitted(true);
  }

  /* ---------------- Confirmation screen ---------------- */
  if (submitted) {
    return (
      <div className="confirm">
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
          <h2>Quote request received</h2>
          <p style={{ color: "var(--text-on-dark-dim)", marginInline: "auto", maxWidth: "46ch" }}>
            Thanks, {contact.name || "there"}. Here&apos;s the spec we&apos;ll
            quote. A firm co-pack price will follow by email — this on-screen
            total is a placeholder estimate.
          </p>
        </div>

        <dl className="confirm__spec">
          <div className="confirm__row">
            <dt>Bottle size</dt>
            <strong>{bottle.label}</strong>
          </div>
          <div className="confirm__row">
            <dt>Volume tier</dt>
            <strong>
              {tier.label} bottles ({tier.discountNote})
            </strong>
          </div>
          <div className="confirm__row">
            <dt>Label type</dt>
            <strong>{label.label}</strong>
          </div>
          <div className="confirm__row">
            <dt>Cap color</dt>
            <strong>{cap.label}</strong>
          </div>
          <div className="confirm__row">
            <dt>Label artwork</dt>
            <strong>{artworkName ?? "Not provided"}</strong>
          </div>
          <div className="confirm__row">
            <dt>Contact</dt>
            <strong>
              {contact.name}
              {contact.company ? ` · ${contact.company}` : ""}
            </strong>
          </div>
          <div className="confirm__row">
            <dt>Email / phone</dt>
            <strong>
              {contact.email}
              {contact.phone ? ` · ${contact.phone}` : ""}
            </strong>
          </div>
          {contact.notes ? (
            <div className="confirm__row">
              <dt>Notes</dt>
              <strong style={{ fontWeight: 400 }}>{contact.notes}</strong>
            </div>
          ) : null}
          {quote ? (
            <div className="confirm__row">
              <dt>Estimated total</dt>
              <strong>
                {usd0.format(quote.total)} ({usd3.format(quote.perBottle)}/bottle)
              </strong>
            </div>
          ) : null}
        </dl>

        <p className="summary__note">
          Estimate based on placeholder pricing for {num.format(tier.units)}{" "}
          bottles. Replace with real co-pack pricing in{" "}
          <code>src/data/brands.ts</code>.
        </p>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            setSubmitted(false);
            goTo(0);
          }}
        >
          Start a new quote
        </button>
      </div>
    );
  }

  /* ---------------- Builder ---------------- */
  return (
    <div className="quote">
      {/* main column */}
      <div>
        {/* stepper */}
        <div className="stepper" role="tablist" aria-label="Quote steps">
          {STEPS.map((s, i) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={i === step}
              className={`stepper__item${
                i === step ? " stepper__item--active" : ""
              }${i < step ? " stepper__item--done" : ""}`}
              disabled={i > maxReached}
              onClick={() => goTo(i)}
            >
              <span className="stepper__dot" aria-hidden="true">
                {i < step ? "✓" : i + 1}
              </span>
              {s}
            </button>
          ))}
        </div>

        {/* STEP 1 — bottle size */}
        {step === 0 && (
          <div className="step-block">
            <h3>Choose a bottle size</h3>
            <p className="step-block__hint">
              Per-bottle base price shown is a placeholder for planning.
            </p>
            <div className="options options--cols" role="radiogroup" aria-label="Bottle size">
              {bottleOptions.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  role="radio"
                  aria-checked={bottleId === b.id}
                  className={`option${bottleId === b.id ? " option--selected" : ""}`}
                  onClick={() => setBottleId(b.id)}
                >
                  <span className="option__check" aria-hidden="true">
                    {bottleId === b.id ? "✓" : ""}
                  </span>
                  <span className="option__title">{b.label}</span>
                  <span className="option__price">
                    from {usd3.format(b.basePrice)}/bottle
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 — volume tier */}
        {step === 1 && (
          <div className="step-block">
            <h3>Select your volume</h3>
            <p className="step-block__hint">
              Larger runs unlock placeholder volume discounts.
            </p>
            <div className="options" role="radiogroup" aria-label="Volume tier">
              {volumeTiers.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={tierId === t.id}
                  className={`option${tierId === t.id ? " option--selected" : ""}`}
                  onClick={() => setTierId(t.id)}
                >
                  <span className="option__check" aria-hidden="true">
                    {tierId === t.id ? "✓" : ""}
                  </span>
                  <span className="option__title">{t.label} bottles</span>
                  <span className="option__meta">{t.discountNote}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3 — finishing */}
        {step === 2 && (
          <div className="step-block">
            <h3>Finishing</h3>
            <p className="step-block__hint">Label type, cap color, and artwork.</p>

            <h4 style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-on-dark-dim)", margin: "0.5rem 0 0.8rem" }}>
              Label type
            </h4>
            <div className="options" role="radiogroup" aria-label="Label type">
              {labelOptions.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="radio"
                  aria-checked={labelId === l.id}
                  className={`option${labelId === l.id ? " option--selected" : ""}`}
                  onClick={() => setLabelId(l.id)}
                >
                  <span className="option__check" aria-hidden="true">
                    {labelId === l.id ? "✓" : ""}
                  </span>
                  <span className="option__title">{l.label}</span>
                  <span className="option__meta">{l.description}</span>
                  <span className="option__price">
                    {l.upcharge === 0
                      ? "No upcharge"
                      : `+${usd3.format(l.upcharge)}/bottle`}
                  </span>
                </button>
              ))}
            </div>

            <h4 style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-on-dark-dim)", margin: "1.5rem 0 0.8rem" }}>
              Cap color
            </h4>
            <div className="cap-swatches" role="radiogroup" aria-label="Cap color">
              {capColors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={capId === c.id}
                  aria-label={c.label}
                  className={`cap-swatch${capId === c.id ? " cap-swatch--selected" : ""}`}
                  onClick={() => setCapId(c.id)}
                >
                  <span
                    className="cap-swatch__dot"
                    style={{ background: c.hex }}
                  />
                  {c.label}
                </button>
              ))}
            </div>

            <h4 style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-on-dark-dim)", margin: "1.5rem 0 0.8rem" }}>
              Label artwork (optional)
            </h4>
            <div className="field field--file">
              <label htmlFor="artwork">Upload print-ready artwork (PDF, AI, PNG)</label>
              <input
                id="artwork"
                name="artwork"
                type="file"
                accept=".pdf,.ai,.eps,.png,.jpg,.jpeg,.svg"
                onChange={(e) =>
                  setArtworkName(e.target.files?.[0]?.name ?? null)
                }
              />
              {artworkName ? (
                <span className="option__price">Selected: {artworkName}</span>
              ) : null}
            </div>
          </div>
        )}

        {/* STEP 4 — contact */}
        {step === 3 && (
          <form id="quote-form" className="step-block" onSubmit={handleSubmit} noValidate>
            <h3>Your details</h3>
            <p className="step-block__hint">
              Where should we send your firm co-pack quote?
            </p>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="q-name">Name</label>
                <input
                  id="q-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="q-company">Company</label>
                <input
                  id="q-company"
                  type="text"
                  autoComplete="organization"
                  value={contact.company}
                  onChange={(e) =>
                    setContact({ ...contact, company: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="q-email">Email</label>
                <input
                  id="q-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="q-phone">Phone</label>
                <input
                  id="q-phone"
                  type="tel"
                  autoComplete="tel"
                  value={contact.phone}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="q-notes">Notes</label>
              <textarea
                id="q-notes"
                value={contact.notes}
                placeholder="Target launch date, flavor ideas, special requirements…"
                onChange={(e) => setContact({ ...contact, notes: e.target.value })}
              />
            </div>
          </form>
        )}

        {/* nav buttons */}
        <div className="quote__nav">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
            style={step === 0 ? { visibility: "hidden" } : undefined}
          >
            ← Back
          </button>

          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn--primary" onClick={() => goTo(step + 1)}>
              Continue →
            </button>
          ) : (
            <button
              type="submit"
              form="quote-form"
              className="btn btn--primary"
              disabled={!contact.name || !contact.email}
            >
              Submit quote request
            </button>
          )}
        </div>
      </div>

      {/* sticky live summary */}
      <aside className="summary" aria-label="Estimated quote">
        <h3>Your estimate</h3>
        <div className="summary__row">
          <span>Bottle size</span>
          <span>{bottle.label}</span>
        </div>
        <div className="summary__row">
          <span>Volume</span>
          <span>{tier.label}</span>
        </div>
        <div className="summary__row">
          <span>Label</span>
          <span>{label.label}</span>
        </div>
        <div className="summary__row">
          <span>Cap color</span>
          <span>{cap.label}</span>
        </div>
        <div className="summary__row">
          <span>Volume discount</span>
          <span>{tier.discountNote}</span>
        </div>

        {quote ? (
          <div className="summary__total">
            <div className="summary__perunit">
              Est. {usd3.format(quote.perBottle)} per bottle ·{" "}
              {num.format(quote.units)} bottles
            </div>
            <div className="big">{usd0.format(quote.total)}</div>
          </div>
        ) : null}

        <p className="summary__note">
          ⚠️ Estimate uses placeholder pricing for demonstration only. Final
          co-pack pricing is provided after you submit. Edit numbers in{" "}
          <code>src/data/brands.ts</code>.
        </p>

        <a
          href={company.phoneHref}
          className="btn btn--ghost"
          style={{ width: "100%", marginTop: "0.5rem" }}
        >
          Or call {company.phone}
        </a>
      </aside>
    </div>
  );
}
