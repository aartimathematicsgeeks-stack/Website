# Architecture — Mathematics Geek

## Overview

```
Browser ──▶ Vercel ──▶ Next.js app (frontend/)
                         ├── Pages (React Server + Client Components)
                         └── API routes (src/app/api/**/route.ts)
                                   │
                                   ▼
                         src/lib/db  ──▶ PostgreSQL (Vercel Postgres / Neon / Supabase)
                                    └─▶ in-memory store when no DATABASE_URL is set
```

There is no separate backend. All server logic runs as Next.js route handlers on Vercel.

## Main parts

| Area | Location | Notes |
|------|----------|-------|
| Pages | `src/app/` | Home, blog, games, profile, admin, SAT Genius, SEO pages (`vedic-math`, `math-tricks`, `topics`) |
| SEO | `src/app/sitemap.ts`, `src/app/robots.ts`, `layout.tsx` metadata | |
| API routes | `src/app/api/` | See [API.md](API.md) |
| Database layer | `src/lib/db/index.ts` | PostgreSQL through `pg`; creates tables and seeds on first run; falls back to memory |
| Seed data | `src/lib/db/seed-data.ts` | Blog posts, testimonials, game templates |
| Auth | `src/lib/auth.ts` | JWT bearer tokens, roles `admin` and `student` |
| Question generator | `src/lib/question-generator.ts` | Algorithmic questions by topic and level |
| Gamification | `src/lib/gamification.ts` | XP, levels, streaks |
| Analytics | `src/lib/analytics.ts` | Google Analytics 4 events |

## Data

Tables: users, leads, testimonials, blog posts, game templates, game sessions, user progress. They are created by `initDatabase()` in `src/lib/db/index.ts`, or ahead of time with `npm run db:init`.

## Environment variables

See the table in the [README](../README.md#environment-variables).
