# YEMELINK Graph — Architecture

## What this repo is right now

A production-shaped **foundation**, not the finished platform. Building the
entire spec (economic graph, live monitor, admin CRUD across 40+ entities,
REST + GraphQL public API, AI pipeline, full verification workflow) is a
multi-quarter effort. This repo gives that effort solid rails to build on:

- **Data model** — `prisma/schema.prisma` models the full entity graph from
  the spec: geography, classification, businesses, people, products,
  documents, verification, funding, partnerships (as graph edges, not just
  foreign keys), trade, jobs/tenders, users/orgs, and platform/admin tables.
- **Design system** — `tailwind.config.ts` + `src/styles/globals.css` define
  the token system (color, type, radius, motion) everything else draws from.
- **App shell** — Next.js 15 App Router, with route groups for marketing
  `(marketing)`, the authenticated product `(app)`, and auth `(auth)`.
- **First working surfaces** — landing page, business profile page, and a
  search page wired to real Prisma queries (not mocked), plus one REST
  endpoint (`GET /api/businesses`) as the pattern for the rest of the API.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 15 (App Router, RSC, Server Actions) |
| Language | TypeScript, strict mode |
| Database | Postgres via Supabase |
| ORM | Prisma |
| Styling | Tailwind CSS, custom token system |
| Animation | Framer Motion (installed, used selectively) |
| Map | Mapbox GL via react-map-gl |
| Server state | TanStack Query |
| Client state | Zustand |
| Media | Cloudflare Images |
| Hosting | Vercel |

## Folder structure

```
src/
  app/
    (marketing)/         # public landing, no auth
    (app)/                # authenticated product surfaces
      search/
      business/[slug]/
      map/
      monitor/
    (auth)/sign-in/
    api/                  # REST route handlers (public API)
  components/
    marketing/            # landing-page-only components
    business/              # business profile building blocks
    search/
    map/
    layout/                # header, footer, shell
    ui/                     # generic primitives (button, input, badge...)
  lib/
    prisma.ts               # Prisma client singleton
    queries/                 # data-access layer, reused by pages + API routes
    utils.ts
  hooks/
  store/                     # Zustand stores
  styles/globals.css
prisma/schema.prisma
docs/
```

**Rule of thumb:** pages stay thin (fetch + compose); data access lives in
`lib/queries/*` so both Server Components and API routes call the same
functions instead of duplicating Prisma queries.

## Design tokens

Defined in `tailwind.config.ts`:

- `ink` — warm near-black backgrounds (base / raised / overlay)
- `paper` — warm off-white text, at three opacities
- `gold` — primary accent: verification, trust, trade (also used as the
  hero's signature color)
- `azure` — brand accent from the YEMELINK mark, used sparingly for links,
  focus states, and "pending" states
- Type: Fraunces (display, restrained use), Inter (UI/body), IBM Plex Mono
  (data, stats, tickers — numbers should look like data, not prose)

## The signature element

The landing page hero (`EcosystemGraph.tsx`) renders the African continent
as a literal node-and-edge graph — hub cities as nodes, business
relationships as edges — merging the two reference images supplied in the
brief (a network-graph diagram and a dark Africa route map) into one object,
because that fusion **is** the product thesis: this isn't a directory, it's
a graph.

## Public API (planned shape)

- `GET /api/businesses` — implemented, filterable by country/industry/verified
- `GET /api/businesses/[slug]` — next
- `GET /api/search` — full-text + filters
- `POST /api/businesses/[id]/claim` — starts claim workflow
- Auth: hashed API keys in `ApiKey` model (already in schema), rate limiting
  via a token-bucket in Redis/Upstash (not yet wired), GraphQL layer via
  Pothos or similar once REST surface stabilizes.

## Verification & trust score (planned logic)

`Verification` and `VerificationEvent` are modeled. Trust score is intended
as a weighted function of: document verification, identity verification,
community confirmations, review volume/rating, and account age — computed
server-side on any verification event, not client-editable. Not yet
implemented as a scoring function; that's the next piece to build once
there's real document-upload + review flow.

## Roadmap (suggested build order)

1. ✅ Schema, design system, landing page, business profile, search, one API route
2. Auth (Supabase Auth: email/OTP, Google, GitHub, LinkedIn) + `sign-in` flow
3. Business claiming + document upload (Cloudflare Images/R2) + admin
   verification queue
4. Interactive map (`react-map-gl` + Mapbox, clustering, heatmap layers)
5. Full search (Postgres full-text or Algolia/Meilisearch, faceted filters)
6. Trust score computation + verification event pipeline
7. Live economic monitor (real-time feed via Supabase Realtime)
8. Admin panel (role-gated CRUD, bulk import, moderation queue)
9. AI layer (summaries, dedup detection, auto-categorization) via Claude API
10. Public API hardening (rate limits, API key issuance, docs site, GraphQL)

## What's deliberately not here yet

GraphQL schema, admin panel UI, AI service integration, Mapbox map
component, auth provider wiring, seed data / ingestion pipelines from public
registries. All are modeled for (schema, folder slots exist) but not built,
to keep this handoff honest rather than shipping stub code that looks done
but isn't.
