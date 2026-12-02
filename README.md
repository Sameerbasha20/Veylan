# Veylan Systems website

Marketing site for Veylan Systems (React + Vite), with a Node/Express API for enquiries and an admin dashboard.

## Quick start

Requires Node 22 or newer.

```bash
npm install
cp server/.env.example server/.env   # then fill in the values
npm run dev
```

- Website: http://localhost:5173
- Admin dashboard: http://localhost:5173/admin (sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env`)
- API: http://localhost:4000 (Vite proxies `/api` to it in development)

## Production

The site is split across three services:

| Part | Host | Config |
| --- | --- | --- |
| Website (React build) | Vercel, project root `client/` | `client/vercel.json` |
| API and admin backend | Render (free web service) | `render.yaml` |
| Database | Turso (hosted SQLite) | `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` |

Vercel forwards every `/api/*` request to the Render service, so visitors and the admin only ever use the Vercel domain. That keeps the admin sign-in cookie same-site and avoids any cross-origin setup.

### 1. Database (Turso)

1. Create a database in the Turso dashboard.
2. Copy its URL (`libsql://...`) and create an auth token for it.

The tables and the six starter articles are created automatically on first start. Locally, leave the `TURSO_*` values empty and a SQLite file in `server/data/` is used instead.

### 2. Backend (Render)

1. Render → **New → Blueprint** → choose this repository. Render reads `render.yaml`.
2. Fill in the secret values when prompted: `ADMIN_EMAIL`, `ADMIN_PASSWORD` (choose a strong one), `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, and the email settings once SMTP is ready. `SESSION_SECRET` is generated for you.
3. When it's live, check `https://<service>.onrender.com/api/health` returns `{"ok":true}`.

Free Render services sleep after a period of inactivity, so the first request afterwards can take up to about a minute. A paid instance avoids this.

### 3. Website (Vercel)

1. If the Render service URL isn't `https://veylan-api.onrender.com`, update the `/api` rewrite in `client/vercel.json`.
2. Create a Vercel project from this repository with **Root Directory** set to `client`, or run `vercel --prod` from `client/`.

### Moving to the client's accounts

Repeat the three steps above under the client's Turso, Render and Vercel accounts, point the domain's DNS at Vercel, and rotate `ADMIN_PASSWORD` and `SESSION_SECRET`.

## Where things live

| What | Where |
| --- | --- |
| All website copy (services, FAQ, pricing, contact details) | `client/src/content/site.js` |
| Insights articles | Managed in the admin dashboard: `/admin` → **Insights** (stored in the database; the six starter articles in `server/src/seed-insights.json` load on first run) |
| Pages | `client/src/pages/` |
| Animation building blocks (reveals, split headings, counters, marquee, spotlight) | `client/src/components/motion.jsx` |
| Home page card sections (deck, flip cards, stacking cards, step track, industry panels) | `client/src/components/home/` |
| Hero background (aurora, rings, grid) | `client/src/components/HeroBackdrop.jsx` |
| Styles | `client/src/styles/global.css`, `client/src/styles/home.css` (shared card styles), `client/src/styles/admin.css` |
| Logo files | `client/public/brand/` |
| API, validation, admin routes | `server/src/index.js` |
| Database | `server/src/db.js` (libSQL: Turso in production, SQLite file at `server/data/veylan.db` locally) |

## Placeholders still to replace

Anything in `[square brackets]` in `client/src/content/site.js` and on the pages: phone numbers, address, help desk hours, service area, plan prices, setup fee, support email, client dashboard URL and remote support tool link. The testimonial and team sections are switched off (`SHOW_PROOF` in `Home.jsx`, `SHOW_TEAM` in `About.jsx`) until real content arrives. Privacy policy and terms pages are placeholders for the client's legal text.

## Accessibility and motion

All animations respect the visitor's "reduce motion" setting: smooth scrolling is turned off, and reveals and loops are disabled.
