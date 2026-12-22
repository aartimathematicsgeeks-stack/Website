# Mathematics Geek — Vercel & PostgreSQL Deployment Guide

The entire Mathematics Geek platform has been reworked into a **single, unified Next.js full-stack application**:
- **Hosting**: 100% on **Vercel** (Frontend + Serverless API Routes)
- **Database**: **PostgreSQL** (Vercel Postgres, Neon, or Supabase)
- **Authentication**: JWT & Bcrypt with role-based access for Admin and Students
- **Zero Separate Backend Required**: Python/FastAPI and MongoDB have been completely replaced with Next.js App Router API Route Handlers.

---

## 1. Database Setup (Choose One)

### Option A: Vercel Postgres (Recommended - Easiest)
1. In your [Vercel Dashboard](https://vercel.com/dashboard), navigate to **Storage**.
2. Click **Create Database** → Select **Postgres**.
3. Choose your region and click **Create**.
4. Once created, connect it to your Mathematics Geek project. Vercel automatically populates `POSTGRES_URL` and `DATABASE_URL`!
5. The application will automatically create all tables, indexes, and initial seed data on its very first launch.

### Option B: Neon (Serverless Postgres)
1. Sign up at [neon.tech](https://neon.tech) and create a project.
2. Copy your connection string (`postgresql://...`).
3. Set `DATABASE_URL` in your Vercel project environment variables.

### Option C: Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings** → **Database** → **Connection string** (URI).
3. Set `DATABASE_URL` in your Vercel project environment variables.

---

## 2. Deploy to Vercel

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: Rework backend to unified Next.js + PostgreSQL on Vercel"
   git push origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository.
4. Set the project configuration:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
5. Under **Environment Variables**, add:
   - `DATABASE_URL`: Your PostgreSQL connection URI
   - `JWT_SECRET_KEY`: A random secure string (`openssl rand -hex 32`)
   - `ADMIN_USERNAME`: `admin`
   - `ADMIN_PASSWORD`: Your chosen admin password
   - `ADMIN_EMAIL`: `admin@mathematicsgeek.com`
6. Click **Deploy**.

---

## 3. Local Development

To run the application locally on localhost:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- **With PostgreSQL**: Provide `DATABASE_URL` in `frontend/.env.local` to connect to a local or remote PostgreSQL database.
- **Without PostgreSQL**: The app features an automatic in-memory fallback store pre-seeded with default admin credentials, blog posts, testimonials, and game templates so you can test everything immediately offline without needing a database server running.

---

## 4. Default Admin Credentials

- **Username / Email**: `admin` or `admin@mathematicsgeek.com`
- **Password**: the value of `ADMIN_PASSWORD`. Locally, if it is not set, the password is `admin123`. In production there is no default: set `ADMIN_PASSWORD` and `JWT_SECRET_KEY` before the first deploy, or no admin account is created and logins are refused.
- **Admin Dashboard**: [http://localhost:3000/admin](http://localhost:3000/admin)
