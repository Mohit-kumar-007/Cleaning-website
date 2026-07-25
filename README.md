# Chamkeela — Home Cleaning, Jaipur

A real Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 homepage for a
Jaipur-only home cleaning marketplace. Built as a starting point you can
extend into the full product from the PRD.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the dev server needs internet access once (to
fetch Fraunces / Work Sans / IBM Plex Mono from Google Fonts on first build).

## What's real vs. placeholder

**Real / production-grade:**
- Actual Next.js App Router project — deploys to Vercel as-is (`vercel deploy`
  or connect the repo in the Vercel dashboard).
- `app/layout.tsx` — real SEO metadata (title template, OpenGraph, canonical)
  and a `LocalBusiness` JSON-LD schema block for rich results.
- `app/sitemap.ts` and `app/robots.ts` — auto-generated `sitemap.xml` /
  `robots.txt`, wired for a real domain (currently `chamkeela.in` —
  change `SITE_URL` in both files, plus `app/layout.tsx`, once you own a domain).
- Typed data layer in `lib/data.ts` — services, categories, areas and
  testimonials are structured objects, not hardcoded HTML, so swapping in
  real data from Supabase later is a matter of replacing this file with a
  fetch call, not rewriting components.
- Fully responsive, keyboard-focusable, respects `prefers-reduced-motion`.

**Placeholder — swap before real launch:**
- Service "photos" are icon tiles, not real job photos. Replace the icon
  block in `components/ServiceCard.tsx` with `next/image` once you have
  real photos of completed jobs.
- All prices, ratings, review counts, and testimonials in `lib/data.ts` are
  illustrative — replace with your real pricing and, once you have them,
  real reviews.
- Every button (`Check availability`, `Register as a partner`, service
  cards) is a static link — none of them book anything yet. That's the
  next build phase: wiring the booking flow to Supabase + Razorpay per the
  PRD.
- `+91 90000 00000` and social links in the footer are placeholders.

## Before you deploy for real

- Vercel's free **Hobby** tier disallows commercial use — fine while
  building/showing this to people, but budget for Vercel Pro (~$20/mo) once
  you're live and taking real bookings. See the PRD for the full cost
  breakdown.
- Buy a real domain and update `SITE_URL` in `app/layout.tsx`, `app/sitemap.ts`,
  and `app/robots.ts`.

## Three.js interaction moments (added)

Three "cool moment" animations, built with `three` + `@react-three/fiber`:

1. **Page-load splash** (`components/LoadingIntro.tsx`) — a rotating wireframe
   icosahedron with an orbiting dust cloud, shown once per browser session on
   first visit (uses `sessionStorage`), skipped entirely if the visitor has
   `prefers-reduced-motion` on.
2. **OTP verified** (inside `components/BookingModal.tsx`, via
   `ParticleBurst.tsx`) — a small green particle burst around a checkmark the
   moment a 4-digit code is "verified."
3. **Payment success** (same modal, same `ParticleBurst.tsx` component reused
   with different color/count props) — a bigger orange burst plus the booking
   confirmation screen.

**Try the flow**: click "Book now" on any service card on the homepage — it
opens a demo modal that walks through phone entry → OTP → payment → the
success animation, entirely client-side (no real SMS/payment happens).

### Honest performance note

`three` + `@react-three/fiber` add real weight — in this build, the
Three.js-related code (loading splash + particle bursts) compiles into a
lazy-loaded chunk of roughly **226KB gzipped**. It's code-split with
`next/dynamic(..., { ssr:false })` so it does **not** block the initial
homepage load or hurt your first-load SEO/Core Web Vitals score — it only
downloads when the splash shows or when someone opens the booking modal.
Still, worth knowing before you lean on Three.js further:

- For **simple** effects like a confetti burst, a much lighter library
  (e.g. `canvas-confetti`, ~5KB gzipped) or a CSS/SVG keyframe animation
  gets a very similar visual result for a fraction of the weight.
- Three.js earns its cost when you want genuine 3D (rotating objects, depth,
  camera movement) — which is what the loading splash uses it for here.
- If Lighthouse scores matter a lot for your launch (they do, per the SEO
  section above), consider keeping Three.js only for the loading splash and
  swapping the two particle bursts for `canvas-confetti` before real launch.
