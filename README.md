# Camp Freaks

A unified camping platform for Malaysia — campsite discovery & booking with a live map, a
peer-to-peer gear rental marketplace, live weather-driven trip planning, a wilderness survival
guide with quizzes, a Camping News section, and a Uniqlo-style shop for branded gear. Built as a
website adaptation of an Independent Project proposal originally scoped as a mobile app.

## Getting started

```bash
npm install
npx prisma migrate dev   # creates prisma/dev.db and applies the schema
npx prisma db seed       # seeds demo accounts, campsites, gear, guide content, quizzes
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo accounts

Shown directly on the `/login` page for convenience. Shared password: `password123`.

| Role   | Email                       |
|--------|-----------------------------|
| Admin  | admin@campfreaks.demo       |
| Camper | camper@campfreaks.demo      |
| Host   | host@campfreaks.demo        |
| Lender | lender@campfreaks.demo      |

## Inspecting the database

Two ways, both showing the same live data:

- **In-app admin dashboard** — log in as the admin account and visit `/admin`.
- **Prisma Studio** — `npx prisma studio` opens a full database GUI at `localhost:5555`.
- A raw SQLite file also lives at `prisma/dev.db` if you'd like to open it in a tool like
  DB Browser for SQLite.

## Tech stack

- **Next.js 15** (App Router, TypeScript) — full-stack: pages, Route Handlers, and Server Actions.
- **Prisma 6 + SQLite** for local dev — `prisma/schema.prisma` is the source of truth.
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
  simulated checkout when `STRIPE_SECRET_KEY` isn't set in `.env` (the default). Add real Stripe
  test-mode keys to switch to actual Stripe Checkout with no other code changes.
- **Vitest** for unit tests on the two riskiest algorithms: the checklist generator
  (`src/lib/checklist/generate.test.ts`) and the booking/rental overlap check
  (`src/lib/booking/availability.test.ts`). Run with `npm test`.

## Known limitations (by design)

- **Payments are simulated by default.** No Stripe account exists for this project; the checkout
  flow is real end-to-end but the "payment" itself is a mock. See `/about` for the in-app disclosure.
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

## Project structure

See `src/app` for routes (grouped by access level: public, auth, account, host, lender, admin),
`src/lib` for business logic (auth, payments, weather, checklist algorithm, booking overlap
logic, validation schemas), `src/components` for UI, and `content/survival/*.mdx` for the
long-form survival guide text (paired with `SurvivalGuideEntry` rows in the database for
metadata, filtering, and quiz linkage).
