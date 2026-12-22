# API reference — Mathematics Geek

All endpoints are Next.js route handlers under `frontend/src/app/api/`, served from the same domain as the site (for example `https://mathematicsgeek.com/api/...`).

**Auth:** protected endpoints expect `Authorization: Bearer <token>`. Get a token from one of the login endpoints. "Admin" means the token's role must be `admin`; "Signed in" means any valid token.

## Auth

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| POST | `/api/auth/login` | Public | Admin login, returns a token |
| POST | `/api/auth/student/login` | Public | Student login, returns a token |

## Users

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| GET | `/api/users` | Admin | List users |
| POST | `/api/users` | Admin | Create a user |
| PUT | `/api/users/[id]` | Admin | Update a user |
| GET | `/api/users/me` | Signed in | Current user's profile |

## Leads and inquiries

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| POST | `/api/demo-inquiry` | Public | Submit a demo class inquiry |
| GET | `/api/demo-inquiries` | Admin | List inquiries |
| GET | `/api/demo-inquiries/stats` | Admin | Inquiry counts |
| PUT | `/api/admin/inquiry/[id]/status` | Admin | Change an inquiry's status |
| DELETE | `/api/admin/inquiry/[id]` | Admin | Delete an inquiry |

## Testimonials

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| POST | `/api/testimonial` | Public | Submit a testimonial |
| GET | `/api/testimonials` | Public (approved only); admins also see unapproved | List testimonials |
| GET | `/api/testimonials/stats` | Admin | Testimonial counts |
| PUT | `/api/admin/testimonial/[id]/approve` | Admin | Approve a testimonial |
| DELETE | `/api/admin/testimonial/[id]` | Admin | Delete a testimonial |

## Blog

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| GET | `/api/blog/posts` | Public | Published posts |
| GET | `/api/blog/posts/[slug]` | Public | One post |
| GET | `/api/blog/related/[slug]` | Public | Related posts |
| GET | `/api/blog/categories` | Public | Categories |
| GET | `/api/admin/blog/posts/all` | Admin | All posts, including drafts |
| POST | `/api/admin/blog/posts` | Admin | Create a post |
| PUT | `/api/admin/blog/posts/[id]` | Admin | Update a post |
| DELETE | `/api/admin/blog/posts/[id]` | Admin | Delete a post |

## Games and questions

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| GET | `/api/games/templates` | Public | Game templates |
| GET | `/api/games/topics` | Public | Game topics |
| POST | `/api/games/start` | Public | Start a game session |
| GET | `/api/games/session/[sessionId]` | Public | Session state |
| POST | `/api/games/answer` | Public | Submit an answer |
| POST | `/api/games/complete/[sessionId]` | Public | Finish a session |
| GET | `/api/games/leaderboard` | Public | Leaderboard |
| POST | `/api/games/seed-templates` | Admin | Re-seed game templates |
| GET | `/api/questions/generate` | Public | Generate practice questions |
| GET | `/api/questions/topics` | Public | Question topics |

## Admin

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| GET | `/api/admin/dashboard-stats` | Admin | Dashboard counts |

## Health

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| GET | `/api` | Public | Health check |
