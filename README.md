# CoinMath.me

Free crypto calculators. Next.js, static, no backend.

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Deploy (Vercel, free)
1. Push this folder to a new GitHub repo.
2. vercel.com → Add New Project → import the repo → Deploy (no settings needed).
3. Project → Settings → Domains → add `coinmath.me` and `www.coinmath.me`, then set the DNS records Vercel shows at your registrar.
4. Google Search Console → add `coinmath.me` → submit `https://coinmath.me/sitemap.xml`.

## Live tools
- `/profit-calculator` + 15 per-coin pages (`/profit-calculator/bitcoin`, ...)

Add coins in `lib/coins.ts`; new tools in `lib/tools.ts` (set `live: true`).
