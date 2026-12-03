# Avenquo frontend (React + TypeScript + Tailwind + Framer Motion)

    npm install
    cp .env.example .env     # fill in Formspree IDs, API base URL, official email
    npm run dev              # local
    npm run build            # outputs dist/

## Editable content
All company data, pricing, FAQ, socials and offices: `src/config/site.ts` (later swap for the Laravel admin API).
Empty social URLs render as disabled placeholders. Testimonials and team are placeholders until real, authorized content exists.

## Payments
The frontend only calls your backend: `POST {VITE_API_BASE_URL}/api/checkout/stripe|paypal` with `{plan, interval}` and expects `{url}` (https checkout URL).
`GET /api/checkout/status?ref=` returns `{status:'active'|'pending'}`. Activation must happen only after Stripe/PayPal webhook signature verification in Laravel.
Until `VITE_API_BASE_URL` is set, pricing buttons show a "not enabled" error (no fake success).

## Deploy (Cloudflare)
Cloudflare Pages (build `npm run build`, output `dist`) or any static host; `public/_headers` and `public/_redirects` are included (SPA fallback).
Laravel backend goes on PHP hosting at api.avenquo.net with CORS limited to https://avenquo.net.

## Not included yet
Laravel backend/admin, Lottie/3D (hero uses lightweight SVG), official NVIDIA logos (add only with permission), image assets/OG image.
