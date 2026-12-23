# Olive Branch

React and Vite website with a separate Node 24 TypeScript inquiry API. The main journey is to browse the five portfolio concepts, choose a service and send one inquiry. Existing artwork, routes, Psalm 52:8 and reduced motion support are preserved.

## Local setup

Use Node 24.18 or later in the 24 series, npm and Chrome. Run commands from the repository root. Install with `npm ci`. Open two terminals and run `npm start` and `npm run dev`. Visit http://localhost:5173. The local Vite proxy forwards /api to 127.0.0.1:10000. Default local storage is embedded PostgreSQL under .data/local. Only one process may open it. Stop the local API before browser tests. To preview the production bundle locally, run npm run build and npm run preview with FRONTEND_URL=http://localhost:4173 on the backend.

Environment templates are in frontend/.env.example and backend/.env.example. Copy to .env in each folder for overrides. Only public settings belong in frontend. Do not use production credentials for tests. For optional full PostgreSQL development set LOCAL_DB_PASSWORD in your shell, run `docker compose up -d db`, and set DATABASE_URL in backend/.env to postgresql://olive:YOUR_URL_ENCODED_PASSWORD@127.0.0.1:5432/olive_dev. Run npm run migrate before npm start. Docker is optional.

## Organization

- frontend/src contains pages, navigation, shared components, artwork, styles, data and a typed form client. Static assets are under frontend/public.
- shared/services.ts holds the service names accepted by the browser and server.
- backend/src separates startup, HTTP handling, validation, database access, SQL migration and the legacy importer.
- tests covers responsive pages, keyboard navigation, motion, accessibility, API, recovery and submission retries. ops contains monitoring and backup tooling.
- [API contract](docs/api.md) and [operations, import and recovery](docs/operations.md).

## Verification

Run `npm run verify` for formatting, lint, both type checks, production build and tests. Use `npm audit --audit-level=high` for dependency checks. Tests need ports 4389 and 10000 free. Run without frontend/.env overrides. TEST_DATABASE_URL optionally targets a **disposable** PostgreSQL database and writes synthetic rows. Without it tests use isolated PGlite instances. CI also runs PostgreSQL and an isolated restore. Do not share real inquiry data in tickets, logs or test fixtures.

Acceptance requires one saved record on success and identical retries, rejection of invalid requests, preserved input after connection loss, accessible navigation on narrow screens, a working health check and tested recovery. Confirm the actual contact details, portfolio, retention policy and privacy copy with the owner before launch.

## Staging and production

1. Follow the [cutover checklist](docs/operations.md) before replacing a file-based deployment. Protect old inquiries before restarting Render. Provision a private PostgreSQL database with backups. Apply npm run migrate against the target with DATABASE_URL in a protected environment. No migration runs automatically against external databases.
2. Render Node web service, repository root, Node 24, build `npm ci --omit=dev`, start `npm start`, health path /health. Set NODE_ENV=production, DATABASE_URL to the private connection URL and FRONTEND_URL to the intended HTTPS site origin. Render supplies PORT. The legacy INQUIRY_FILE setting is obsolete. A missing database URL fails startup in production.
3. Vercel Vite project, repository root, Node 24, install npm ci including development dependencies. vercel.json sets npm run build, frontend/dist, security headers and SPA rewrites. Set VITE_API_URL to the Render HTTPS origin before building. Update FRONTEND_URL to the exact stable Vercel origin. Keep staging and production separate.
4. Run the release and recovery checklist. No deployment is performed by the included workflows. Availability requires explicit SITE_URL and API_URL repository variables. Form submissions are stored privately and do not trigger email.
