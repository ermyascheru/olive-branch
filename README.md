# Olive Branch

React, Vite and TypeScript frontend with a Node.js inquiry API. Open the repository root in VS Code. Both deployments use the root package.json and main branch. Use Node 24 locally. Run npm ci and npm run dev for local development. Vite handles local submissions through the same handler as Render.

## 1. Deploy the backend on Render

1. In the [Render dashboard](https://dashboard.render.com/) select New → Web Service. Connect GitHub and grant access to ermyascheru/olive-branch. Choose main and leave Root Directory blank.
2. Choose Node, a unique service name, build command `npm ci --omit=dev`, start command `npm start`, and health check path `/health`. Render supplies PORT.
3. Choose a paid instance and attach a [persistent disk](https://render.com/docs/disks) at `/var/data`. Review costs before confirming. Free local storage loses submissions on restart or redeploy. For free compute, replace file storage with an external database first.
4. Set INQUIRY_FILE to `/var/data/olive-inquiries.ndjson`. Set FRONTEND_URL temporarily to `https://example.invalid` until the Vercel production URL is known. Deploy.
5. Copy the resulting HTTPS origin, for example `https://your-service.onrender.com`. Open its /health path and confirm it says ok. The root URL returns 404 by design.

## 2. Deploy the frontend on Vercel

1. At [New Project](https://vercel.com/new), import the same private repository. Allow GitHub access if prompted. Keep Root Directory at `./`, choose Vite, and use main for production.
2. The root vercel.json sets build command `npm run build`, output directory `frontend/dist` and the fallback for React Router. Use `npm ci` for installation.
3. Add production variable VITE_API_URL with the Render HTTPS origin only, without /health or /api. This value is public. Deploy. Redeploy after changing this variable.
4. Copy the stable production origin such as `https://your-project.vercel.app`. In Render → Environment replace FRONTEND_URL with that exact origin, save and redeploy. Use the canonical domain if adding a custom domain. Only one browser origin is allowed.

## 3. Verify before sharing

Refresh /services and /work directly. Submit a dummy inquiry on the production site. Check for HTTP 201 on POST /api/inquiries and the confirmation message. In the private Render shell check `wc -l /var/data/olive-inquiries.ndjson` before and after submission. Each line is a JSON record. No email is sent. Keep records private and plan backups and retention. Verify contact details, legal copy and portfolio examples before launch. Add abuse protection before advertising the form.

For changes, use VS Code Source Control to review, commit and sync main. Check both dashboards for successful deployments.

[Render web service guide](https://render.com/docs/web-services) · [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
