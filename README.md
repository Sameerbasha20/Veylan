# Veylan Systems website

Marketing site for Veylan Systems (React + Vite), with a Node/Express API for enquiries and an admin dashboard.

## Quick start

Requires Node 22.5 or newer (uses the built-in `node:sqlite`).

```bash
npm install
cp server/.env.example server/.env   # then fill in the values
npm run dev
```

- Website: http://localhost:5173
- Admin dashboard: http://localhost:5173/admin (sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env`)
- API: http://localhost:4000 (Vite proxies `/api` to it in development)

## Production

```bash
npm run build      # builds client/dist
npm start          # Express serves the API and the built site on PORT (default 4000)
```

Set `NODE_ENV=production` so the admin cookie is sent over HTTPS only. Run behind HTTPS (any Node host such as Render, Railway, a VPS with Nginx, or Azure App Service). Persist `server/data/` (the SQLite file) between deploys.

### Moving to the client's account

1. Create the hosting app and point it at this repo (build: `npm install && npm run build`, start: `npm start`).
2. Copy the environment variables from `server/.env.example` and set real values, including a new `SESSION_SECRET` and a strong `ADMIN_PASSWORD`.
3. Configure SMTP so enquiry emails are delivered (until then they are printed to the server log).
4. Copy `server/data/veylan.db` if existing enquiries should move with it.
5. Point the domain's DNS at the new host.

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
| Database | `server/src/db.js` (SQLite file at `server/data/veylan.db`) |

## Placeholders still to replace

Anything in `[square brackets]` in `client/src/content/site.js` and on the pages: phone numbers, address, help desk hours, service area, plan prices, setup fee, support email, client dashboard URL and remote support tool link. The testimonial and team sections are switched off (`SHOW_PROOF` in `Home.jsx`, `SHOW_TEAM` in `About.jsx`) until real content arrives. Privacy policy and terms pages are placeholders for the client's legal text.

## Accessibility and motion

All animations respect the visitor's "reduce motion" setting: smooth scrolling is turned off, and reveals and loops are disabled.
