# Deployment Guide

Covers: building the frontend, GitHub Pages hosting, custom domains, and
configuring the API URL.

---

## 1. Prerequisites

- A GitHub repository containing this project.
- [Node.js 20+](https://nodejs.org) and npm installed locally.

## 2. Frontend API URL

The frontend defaults to `http://localhost:8787`. To use another compatible
API during development, create `.env.local` in the repository root:

```env
VITE_API_URL=https://your-api.example.com
```

The API service is not included in this repository. API-dependent features
require an external compatible service.

## 3. GitHub Pages hosting

### Option A — custom domain (recommended, e.g. `otakupulse.com`)

1. In your repo: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
2. Build from the repository root with `npm run build`, then configure a
   Pages workflow to publish the generated `dist/` directory.
3. Add a `public/CNAME` file containing just your domain:
   ```
   otakupulse.com
   ```
4. At your domain registrar / DNS provider, point the domain at GitHub
   Pages:
   - `A` records for the apex domain to GitHub's Pages IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
     `185.199.111.153`
   - or a `CNAME` record for a `www` subdomain to `<your-user>.github.io`
5. In **Settings → Pages**, enter `otakupulse.com` as the custom domain and
   enable **Enforce HTTPS** once it's verified.
6. Leave `BASE_PATH` unset in the build workflow — a custom domain serves
   from the root, so the default `base: "/"` in `vite.config.ts` is
   correct.

### Option B — `github.io/<repo>` (no custom domain yet)

1. Use **Settings → Pages → Source: GitHub Actions**.
2. Set `BASE_PATH=/your-repo-name/` when running `npm run build` in your
   Pages workflow, then publish the generated `dist/` directory. Your site
   will be live at `https://<your-user>.github.io/<your-repo-name>/`.

---

## 4. Verify

1. Run `npm run build` and confirm `dist/` is generated.
2. Visit the Pages URL and verify direct routes load after refresh.
   Authentication and other API-dependent features require a compatible API
   service.

---

## Troubleshooting

- **CORS errors in the browser console:** allow the deployed frontend origin
  in your API service's CORS configuration.
- **404s on page refresh on GitHub Pages:** already handled —
  `public/404.html` redirects back through `index.html`, which
  restores the real URL before React Router mounts (the
  "spa-github-pages" pattern). No action needed.
