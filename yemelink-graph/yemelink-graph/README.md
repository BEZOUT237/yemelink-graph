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
