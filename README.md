# Lone Star Beverage Co. — Marketing Site

A modern, multi-page marketing website for a Houston-area alkaline-water
bottling company, built with **Next.js 14 (App Router)** + **TypeScript** and
**plain CSS** (no Tailwind, no UI libraries).

Brand positioning: we bottle **only 9.5+ pH alkaline water** (reverse-osmosis
purified, re-mineralized) and run **turnkey private label** for other brands.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build (also runs generateStaticParams)
npm run start    # serve the production build
npm run lint     # next lint
```

Requires Node 18.17+ (Next.js 14 requirement).

---

## Tech & design

- **Framework:** Next.js 14 App Router, TypeScript, React 18.
- **Styling:** one global stylesheet at `src/app/globals.css` driven by CSS
  variables. No CSS frameworks.
- **Fonts:** Fraunces (display) + Inter (body), loaded via `next/font/google`
  in `src/app/layout.tsx`.
- **Design language — "laboratory clarity":** deep ink-blue background
  (`--ink: #0a1628`), electric-cyan accent (`--cyan: #16b8c9`), warm off-white
  (`--offwhite: #f6f8f9`) for light sections. The hero leads with the 9.5+ pH
  science. Each brand renders in its own accent color so the five lines read as
  a family.
- **Illustrations:** a reusable inline-SVG bottle (`src/app/components/Bottle.tsx`)
  that accepts an `accent` color prop — used everywhere instead of photos.
- **Accessibility:** skip link, visible keyboard focus, semantic landmarks,
  ARIA on the nav menu and quote stepper, and `prefers-reduced-motion` support.
  Responsive down to mobile with a hamburger menu.

---

## Pages

| Route                | File                                          | Notes |
| -------------------- | --------------------------------------------- | ----- |
| `/`                  | `src/app/page.tsx`                            | Hero, brand grid, science, 4-step process, CTA |
| `/products`          | `src/app/products/page.tsx`                   | Lists all 5 brands |
| `/products/[slug]`   | `src/app/products/[slug]/page.tsx`            | Per-brand detail; uses `generateStaticParams` |
| `/private-label`     | `src/app/private-label/page.tsx`              | Services, value props, FAQ (`<details>` accordions) |
| `/quote`             | `src/app/quote/page.tsx` + `QuoteBuilder.tsx` | Interactive multi-step quote builder (client) |
| `/about`             | `src/app/about/page.tsx`                      | Company story + values |
| `/contact`           | `src/app/contact/page.tsx` + `ContactForm.tsx` | Contact form + company details |
| `404`                | `src/app/not-found.tsx`                       | Custom not-found |

Shared layout (sticky nav + footer) lives in `src/app/layout.tsx`, pulling in
`components/Nav.tsx` and `components/Footer.tsx`.

---

## Where to edit things

### ➡️ One file controls almost everything: `src/data/brands.ts`

This is the **single source of truth**. Editing it updates every page.

- **`company`** — name, address, phone, email, hours. Used by nav, footer,
  contact, CTAs, and metadata.
- **`brands`** — the 5 product lines (slug, name, accent color, category,
  tagline, description, pH, highlights, sizes). Drives the brand grid, the
  product detail pages, and `generateStaticParams`. **Add a brand** by adding an
  object here — a new `/products/<slug>` page is generated automatically.
- **Quote pricing** (`bottleOptions`, `volumeTiers`, `labelOptions`,
  `capColors`) and the `computeQuote()` helper. ⚠️ All dollar amounts are
  **PLACEHOLDER** values — search the file for `PLACEHOLDER` to find every
  number to replace with real co-pack pricing.

### Styling

All visual styling is in `src/app/globals.css`. Theme colors, spacing, radii,
and motion are CSS variables at the top (`:root`). Brand accent colors are
applied per-component via an inline `--accent` custom property.

### The bottle illustration

`src/app/components/Bottle.tsx` — accepts `accent`, `label`, `ph`, and `float`
props. Swap this for real product photography later without touching pages.

---

## Forms (currently demo-only)

Both forms show a success/confirmation state but **do not send anything yet**.
Search the codebase for `TODO` to find the two wiring points:

- `src/app/contact/ContactForm.tsx`
- `src/app/quote/QuoteBuilder.tsx`

### Recommended wiring — Next.js Route Handler + Resend

1. Install Resend: `npm install resend`
2. Add an env var in `.env.local`:
   ```
   RESEND_API_KEY=your_key_here
   ```
3. Create `src/app/api/quote/route.ts` (and similarly `api/contact/route.ts`):

   ```ts
   import { Resend } from "resend";
   const resend = new Resend(process.env.RESEND_API_KEY);

   export async function POST(req: Request) {
     const data = await req.json();
     await resend.emails.send({
       from: "quotes@yourdomain.com",
       to: "info@signgotx.com",
       subject: "New private-label quote request",
       text: JSON.stringify(data, null, 2),
     });
     return Response.json({ ok: true });
   }
   ```

4. In the form's `handleSubmit`, replace the TODO with a `fetch("/api/quote", …)`
   call (the exact snippet is in the TODO comment) before setting the success
   state.

**File uploads:** the quote builder captures the artwork *filename* only.
For real uploads, post `multipart/form-data` to the route handler, or upload
directly to object storage (S3, UploadThing, etc.) and send the resulting URL.

---

## Next steps

- [ ] **Real pricing** — replace every `PLACEHOLDER` number in
      `src/data/brands.ts` with actual co-pack economics.
- [ ] **Wire up forms** — add the Resend route handlers so quotes/messages
      reach `info@signgotx.com` (see above).
- [ ] **Artwork uploads** — implement real file upload to storage.
- [ ] **Optional Stripe checkout** — if you want to take deposits on quotes,
      add a Stripe Checkout session from the quote confirmation step.
- [ ] **Product photography** — swap the SVG `Bottle` component for real photos.
- [ ] **Analytics & SEO** — add analytics, a sitemap, and per-brand Open Graph
      images.
```
