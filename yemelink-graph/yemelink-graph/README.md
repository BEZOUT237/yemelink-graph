# YEMELINK Graph

The economic graph of African businesses — identity, discovery, and
intelligence, built as a graph, not a directory.

> **Status:** early foundation. See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
> for what's built, what's scaffolded, and the suggested build order for
> everything else.

## Quick start

```bash
npm install
cp .env.example .env       # fill in Supabase + Mapbox + Anthropic keys
npm run db:push            # push prisma/schema.prisma to your database
npm run dev                # http://localhost:3000
```

## Deploy to Vercel

1. Push this repo to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo — it's
   auto-detected as Next.js, no config needed beyond env vars.
3. Add these environment variables in the Vercel project settings
   (same keys as `.env.example`): `DATABASE_URL`, `DIRECT_URL`,
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_MAPBOX_TOKEN`, `ANTHROPIC_API_KEY`.
   Without a real `DATABASE_URL`, the site still builds and the marketing
   page renders fine — `/search` and `/business/[slug]` will error at
   request time since they query Postgres directly.
4. Deploy. `postinstall` runs `prisma generate` automatically as part of
   Vercel's build, no extra step needed.

### Push to GitHub

```bash
cd yemelink-graph
gh repo create yemelink-graph --public --source=. --remote=origin --push
# or: create an empty repo on GitHub, then
#   git remote add origin <your-repo-url> && git push -u origin main
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` / `npm run start` | Production build + serve |
| `npm run db:push` | Push schema to DB (fast iteration) |
| `npm run db:migrate` | Generate + run a real migration |
| `npm run db:studio` | Visual DB browser |
| `npm run typecheck` | TypeScript check with no emit |

## Stack

Next.js 15 · TypeScript · Supabase/Postgres · Prisma · Tailwind CSS ·
Framer Motion · Mapbox GL · TanStack Query · Zustand

## Contact

- yemelink@gmail.com
- +90 505 740 43 14
- [linktr.ee/yemelink](https://linktr.ee/yemelink)
- [yemelink.vercel.app](https://yemelink.vercel.app)
