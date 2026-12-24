# Planora — Reminder + Planner 🌙

Premium reminder + planner app. Two separate sections, every subcategory with its
own prominent icon and colour.

## Reminder
Birthday · Anniversary · Favourite Person · Important Date · Bills & EMI ·
Insurance · Documents Expiry · Medicine/Health · Vehicle · Subscription · Work · Custom

- Advance remind: same day / 1 / 3 / 7 / 30 days before
- Repeat: weekly / monthly / yearly (marking done rolls to the next date)
- Priority, amount (bills/insurance), person, notes
- Countdown ("in 5 days"), Overdue / Today / Upcoming grouping, snooze +1 day
- Search + category filter

## Planner
Trip with Friends · Places to Go · Buy This Month · Weight Loss · Savings ·
Home/Family · Work/Project · Learning · Route/Stops · Event · Food Routine · Custom

- Checklist steps with auto progress %, target date, budget
- Current → goal value (e.g. 82 kg → 75 kg), status, notes
- Home dashboard: today, next 7 days, active plans, stats, quick add

## Privacy & security
- **Your data stays on your device** (browser `localStorage`). The server only
  serves the app files; no reminder/plan data is sent to or stored on a server,
  so it does not sync between phones. Clearing browser data deletes it.
- Optional PIN lock (only a SHA-256 hash is stored, never the PIN).
- All user input is HTML-escaped before rendering (XSS-safe).
- Server sends CSP, `X-Content-Type-Options`, `Referrer-Policy`,
  frame protection and other security headers; path-traversal protected.
- `core/` holds the strict-TypeScript clean-architecture domain core
  (domain / application / infrastructure, AES-256-GCM + scrypt helpers, tests).
  See [SECURITY.md](SECURITY.md) for the honest security picture.

## Run locally
```bash
node server.js          # http://localhost:3000  (PORT env to change)
npm test                # core TypeScript tests (Node 22+)
```
No dependencies, no build step.

## Deploy on Render (free)
1. Push this repo to GitHub.
2. Render → **New → Web Service** → connect the repo
   (or **New → Blueprint** to use `render.yaml`).
3. Settings: Runtime **Node**, Region **Singapore**, Plan **Free**,
   Build Command: *(leave empty)*, Start Command: `node server.js`,
   Health Check Path: `/health`. `PORT` is provided by Render automatically.
4. Deploy → open the `https://…onrender.com` URL. Free tier sleeps when idle,
   so the first open after a while can take ~30–60s.

## Android APK
Wrap the deployed URL in a WebView/TWA shell with `public/icon-512.png` as the
launcher icon (debug-signed sideload build for testing; Play Store needs a
signed release + store listing).

## Structure
```
server.js               dependency-free Node server (security headers, /health)
public/index.html       premium single-file PWA (Home / Reminder / Planner)
public/manifest.webmanifest, icon-192.png, icon-512.png
core/src/               TypeScript clean architecture (domain/application/infrastructure)
core/tests/             node:test suites
render.yaml             Render Blueprint (free, Singapore, /health)
```
