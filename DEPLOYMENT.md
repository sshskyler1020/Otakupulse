# Deployment Guide

Covers: building the frontend, GitHub Pages hosting, custom domains, and
configuring the API URL.

---

## 1. Prerequisites

- A GitHub repository containing this project.
- [Node.js 20+](https://nodejs.org) and npm installed locally.

## 2. Frontend API URL

The frontend defaults to `http://localhost:8787`. To use another compatible
API for app data during development, create `.env.local` in the repository root:

```env
VITE_API_URL=https://your-api.example.com
```

Persistent tracking and other app-data APIs are not included in this repository
and require an external compatible service.

## 3. Firebase Authentication

Email/password authentication uses the Firebase web app configuration in
`src/lib/firebase.ts`. In Firebase Console, enable **Authentication →
Sign-in method → Email/Password** and add your production domain under
**Authentication → Settings → Authorized domains**. The Firebase web API key
is public client configuration; protect data with Firebase security rules and
restrict the key to your domains where appropriate.

## 4. GitHub Pages hosting

### Option A — custom domain (recommended, e.g. `otakupulse.com`)

1. In your repo: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**. The included workflow builds and publishes `dist/` on
   each push to `main`.
2. At your domain registrar / DNS provider, point the domain at GitHub
   Pages:
   - `A` records for the apex domain to GitHub's Pages IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
     `185.199.111.153`
   - or a `CNAME` record for a `www` subdomain to `<your-user>.github.io`
3. In **Settings → Pages**, enter your domain and
   enable **Enforce HTTPS** once it's verified.
4. Leave `BASE_PATH` unset — a custom domain serves
   from the root, so the default `base: "/"` in `vite.config.ts` is
   correct.

### Option B — `github.io/<repo>` (no custom domain yet)

1. Use **Settings → Pages → Source: GitHub Actions**.
2. Set the `BASE_PATH` environment variable to `/<your-repo-name>/` in the
   build step of `.github/workflows/deploy-pages.yml`.
3. Your site will be live at
   `https://<your-user>.github.io/<your-repo-name>/`.

---

## 5. Verify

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
