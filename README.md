# Camp Freaks

A unified camping platform for Malaysia — campsite discovery & booking with a live map, a
peer-to-peer gear rental marketplace, live weather-driven trip planning, a wilderness survival
guide with quizzes, a Camping News section, and a branded-gear shop. Built as a full-stack
Next.js website, adapted from an Independent Project proposal originally scoped as a native
mobile app (see [`/about`](https://camp-freaks.vercel.app/about) for the disclosed scope change).

**Live site:** [https://camp-freaks.vercel.app](https://camp-freaks.vercel.app)

## Live demo accounts

Shown directly on the `/login` page for convenience. Shared password: `password123`.

| Role   | Email                       |
|--------|-----------------------------|
| Admin  | admin@campfreaks.demo       |
| Camper | camper@campfreaks.demo      |
| Host   | host@campfreaks.demo        |
| Lender | lender@campfreaks.demo      |

## Running it locally

The project now runs on a hosted Postgres database (Prisma Postgres) rather than a local SQLite
file, so local development connects to the same kind of database as production.

```bash
npm install
npx prisma generate      # regenerates the Prisma client for the postgresql provider
npx prisma db push       # syncs prisma/schema.prisma to your DATABASE_URL
npm run db:seed          # seeds demo accounts, 57 campsites, gear, guide content, quizzes
npm run dev
```

Copy `.env.example` to `.env` first and fill in:

- `DATABASE_URL` — a Postgres connection string (Prisma Postgres, Neon, or Supabase all work; each has a free tier)
- `AUTH_SECRET` — any random 32-byte base64 string
- `NEXTAUTH_URL` — `http://localhost:3000` for local dev

Open [http://localhost:3000](http://localhost:3000).

## Inspecting the database

- **In-app admin dashboard** — log in as the admin account and visit `/admin`.
- **Prisma Studio** — `npx prisma studio` opens a full database GUI at `localhost:5555`, pointed
  at whatever `DATABASE_URL` is set in `.env`.

## Tech stack

- **Next.js 15** (App Router, TypeScript) — full-stack: pages, Route Handlers, and Server Actions.
- **Prisma 6 + Postgres** — `prisma/schema.prisma` is the source of truth; hosted on Prisma Postgres in production.
- **Auth.js v5** (Credentials provider) for authentication; roles are `CAMPER`, `HOST`, `LENDER`, `ADMIN`.
- **Tailwind CSS v4 + shadcn/ui** (Radix primitives) for the UI.
- **Open-Meteo** for real, no-API-key live weather (campsite pages, Smart Checklist Generator).
- **TensorFlow.js + MobileNet**, running entirely client-side, for the survival guide's image
  identification helper (`/survival/identify`).
- **react-leaflet + OpenStreetMap** (free, no API key) for the campsite map (`/campsites/map`),
  showing every campsite as a labeled pin.
- **next-mdx-remote/rsc** renders both the survival guides (from `content/survival/*.mdx` files)
  and Camping News articles (from a DB text column) — same renderer, two content sources.
- **Client-side cart** (React Context + localStorage) for the shop, persisted server-side as an
  `Order`/`OrderItem` snapshot only at checkout — no cart table needed.
- **Stripe-shaped payment abstraction** (`src/lib/payments`) — falls back to a clearly-labeled
  simulated checkout when `STRIPE_SECRET_KEY` isn't set (the default). Add real Stripe test-mode
  keys to switch to actual Stripe Checkout with no other code changes.
- **Vitest** for unit tests on the two riskiest algorithms: the checklist generator
  (`src/lib/checklist/generate.test.ts`) and the booking/rental overlap check
  (`src/lib/booking/availability.test.ts`). Run with `npm test`.
- **Deployed on Vercel**, connected to GitHub for automatic deploys on push to `main`.

## Feature summary

| Area | Delivered capability |
|---|---|
| Campsite discovery & booking | Filterable list + interactive map; overlap-safe booking; simulated/real checkout; difficulty-tier gating |
| Gear rental | Peer-to-peer listings; six-state rental lifecycle; in-app chat |
| Trip planning | Live-forecast packing checklist with start-date selection and saved/viewable history |
| Survival & safety | 5 MDX guides; DB-backed quizzes; on-device image identification with a mandatory safety banner |
| Skill progression | 20-question onboarding quiz; Lv1–Lv3 campsite tiers; level-up quiz + showcase requirement; admin-reviewed approval |
| Community | Public showcase feed; public camper profiles; per-campsite showcase listings; photo upload |
| Shop & payments | Catalogue, cart, checkout, order history; provider-agnostic payment interface |
| Admin | Full oversight of users, campsites, gear, bookings, rentals, orders, products, news, survival content, quizzes, and level-up requests |

## Known limitations (by design)

- **Payments are simulated by default.** No live Stripe account exists for this project; the
  checkout flow is real end-to-end but the "payment" itself is a mock. See `/about` for the
  in-app disclosure.
- **No true offline mode.** The original proposal was a mobile app with offline map/GPS caching;
  this website substitutes readable/printable survival guide content instead.
- **The image identification tool is general-purpose**, not trained on plants or fungi — it's a
  demonstration of the technology, with a mandatory safety banner, not a foraging safety check.
- **Campsite/gear listings use real Malaysian place names** with fictional pricing and booking
  data for a more convincing demo — this is not a real booking service (disclosed on `/about`).
- **Camping News articles are fictional demo content**, not real news, even where they reference
  real gear brands.
- **The shop lists real gear brand names** (Snow Peak, The North Face, Coleman, MSR, Osprey,
  Black Diamond, Nemo) for realism only — Camp Freaks has no affiliation with any of them.
- **Photo uploads write to local disk** (`/api/upload`) in the current codebase, which does not
  persist on Vercel's serverless filesystem — a known follow-up item for production use.

## Project structure

`src/app/` — routes, grouped by access level: public, `(auth)`, `(account)`, `host`, `lender`,
`admin`. `src/app/api/` — Route Handlers for auth callbacks, chat messages, checklist generation,
the weather proxy, and file upload. `src/lib/actions/` — Server Actions, one file per feature
area. `src/lib/booking/`, `src/lib/checklist/`, `src/lib/skill-quiz/`, `src/lib/payments/`,
`src/lib/weather/` — pure business logic and unit tests. `src/lib/validation/` — Zod schemas.
`src/components/` — UI, grouped to mirror `src/app/`. `prisma/schema.prisma` — 25 models, 11
enums. `prisma/seed.ts` — demo accounts, 57 campsites, gear, survival guides, quiz banks.
`content/survival/` — MDX guide text. `public/uploads/` — locally stored showcase photos.

## Deployment ok

Deployed on [Vercel](https://vercel.com), connected to this GitHub repository — every push to
`main` triggers a new production deployment. Environment variables (`DATABASE_URL`, `AUTH_SECRET`,
`NEXTAUTH_URL`, and optionally `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET`) are configured in
the Vercel project settings rather than committed to the repo. The build command runs
`prisma generate && prisma migrate deploy && next build` so the Prisma client and database schema
stay in sync on every deploy.
