# Mathematics Geek — Merit Score Expert Platform

> Expert math coaching platform for Classes 6–12 (CBSE, ICSE, IB, GCSE, Oxford) by **Aarti Agarwal**. Features Vedic Math, speed-math games, algorithmic question generation, a student profile area, the SAT Genius landing page and an admin dashboard.

The whole site is a single **Next.js** app in `frontend/`: pages and API routes live together and deploy to **Vercel**, with data in **PostgreSQL**.

## Quick start

Prerequisites: **Node.js 20+** and npm. PostgreSQL is optional for local work.

```bash
cd frontend
npm install
cp .env.example .env.local   # then fill in your values
npm run dev                  # http://localhost:3000
```

Without `DATABASE_URL`, the app runs on an in-memory store pre-seeded with blog posts, testimonials and game templates (data resets on restart).

To create the tables and seed data in a real database:

```bash
cd frontend
npm run db:init
```

## Scripts (run in `frontend/`)

| Command | What it does |
|---------|--------------|
| `npm run dev` | Local dev server |
| `npm run build` | Lints, then builds for production. Fails on any ESLint or TypeScript error |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint over the whole app |
| `npm run typecheck` | TypeScript check without building |
| `npm run db:init` | Creates tables and seed data in PostgreSQL |

## Project structure

```
Website/
├── frontend/
│   ├── src/app/          # Pages (App Router) and API routes (src/app/api)
│   ├── src/components/   # UI components (home, layout, games, profile, sat)
│   ├── src/lib/          # DB access, auth, question generator, gamification
│   ├── public/           # Images, robots.txt
│   └── scripts/init-db.mjs
└── docs/                 # Architecture, API, deployment, design reports, notes
```

## Environment variables

Set these in `frontend/.env.local` locally and in Vercel's project settings in production. See `frontend/.env.example`.

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string (`POSTGRES_URL` also works) |
| `JWT_SECRET_KEY` | Secret used to sign login tokens. **Required in production**: without it, logins are refused |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_EMAIL` | The default admin account. In production it is created only when `ADMIN_PASSWORD` is set; locally it falls back to `admin123` |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID (optional) |

## Tech stack

- **Next.js 16** (App Router), **React 19**, **Tailwind CSS 4**, Lucide icons
- **PostgreSQL** via `pg`
- **Auth**: JWT (`jsonwebtoken`) with `bcryptjs` password hashing
- **Hosting**: Vercel, root directory `frontend`

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API reference](docs/API.md)
- [Deployment guide](docs/DEPLOYMENT.md)

## History

The site started as a Next.js frontend with a separate Python FastAPI backend and MongoDB. That backend was replaced by Next.js API routes and PostgreSQL in November 2026 and removed from the repository in December 2026. The old code, including the WhatsApp bot (`backend/app/services/whatsapp_bot.py`), is still in git history at commit `195177c`.

## Contact

**Aarti Agarwal** — Mathematics Geek
🌐 [mathematicsgeek.com](https://mathematicsgeek.com)
