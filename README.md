# घर खर्च – Web app (React + Vite) → deploy on Vercel

## Deploy on Vercel
1. Deploy the server on Render first and note its URL, e.g. `https://expense-tracker-api.onrender.com`.
2. Open `vercel.json` and replace `expense-tracker-api.onrender.com` with **your** Render host name (keep `/api/:path*`).
3. Push this folder to GitHub → Vercel → **Add New → Project** → import it.
   - Framework preset: **Vite** · Build: `npm run build` · Output: `dist`
   - If this folder lives inside a bigger repo, set **Root Directory** to this folder.
4. No environment variables are needed. Deploy.

Why a rewrite? Vercel and Render are different sites, and browsers (especially Safari on iPhone) refuse to keep a
login cookie sent between different sites. With the `/api` rewrite the browser only talks to your Vercel domain,
so the owner login stays saved for 6 months.

## Run locally
Start the server (see the server README) on port 5000, then:
```bash
npm install
npm run dev      # http://localhost:5173 – /api is proxied to http://localhost:5000
```
