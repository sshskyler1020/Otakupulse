# Otaku Pulse

An all-in-one hub for anime, manga, music, and games — track what you watch,
read, and play, and connect with a community of fans.

The app includes a shared design system and navigation, authentication screens,
a dashboard, and dedicated anime, manga, and music pages. Several other routes
remain placeholders.

The music page streams openly licensed files from Wikimedia Commons directly
in the browser and displays track attribution and license information. It
does not provide commercial anime soundtracks.

## Stack

| Layer          | Technology                                  |
| -------------- | -------------------------------------------- |
| Frontend       | React + TypeScript + Vite + Tailwind CSS     |
| Hosting        | GitHub Pages (custom domain supported)       |
| Authentication | Firebase Authentication (email/password)     |
| API            | External service configured through `VITE_API_URL` |

## Project structure

```
otaku-pulse/
├── src/                    React + TypeScript application
│   ├── components/         Layout, tracker, and UI components
│   ├── lib/                API client and auth context
│   ├── pages/              Route pages
│   ├── App.tsx             Route definitions
│   └── main.tsx            Entry point
├── public/                 Static assets and Pages fallback
├── index.html
├── package.json
└── vite.config.ts
```

## Design system

- **Palette:** void black (`#05040C`), surface purple-black, violet
  (`#8B5CF6`), cyan (`#2DD4EE`), paper white (`#F4F2FF`).
- **Type:** Chakra Petch (display/headings), Inter (body), JetBrains Mono
  (stats, XP, timestamps — anything HUD-like).
- **Signature element:** the "Pulse" — a five-bar animated waveform used as
  the brand mark and section divider, echoing the product name.
- **Components:** `.glass-card` (translucent, blurred, violet glow on
  hover), `.btn-primary` (gradient), `.btn-secondary` (outlined).

## Local development

See [DEPLOYMENT.md](./DEPLOYMENT.md) for frontend build and GitHub Pages
configuration. Pushes to `main` deploy the built site through GitHub Actions.

Quick start:

```bash
# Install and run the app from the repository root
npm install
npm run dev                        # http://localhost:5173
```

Email/password accounts use Firebase Authentication. Enable that provider
and add the deployed domain to Firebase's authorized domains. The API client
defaults to `http://localhost:8787`; set `VITE_API_URL` in a root `.env.local`
file to point at a running API for persistent catalogs, tracking, and other
account data. Backend source is not currently included in this repository.

## What's implemented in Phase 1

- Full routing shell for all 17 pages with desktop sidebar + mobile bottom
  navigation.
- Email/password registration and login through Firebase Authentication with
  protected routes.
- Dashboard with XP/level display, recent activity, and recommendations
  (sample data — wires up to real tracking APIs in Phase 2).
- Anime discovery, manga discovery, and music-listening interfaces.

## What's coming later

- **Phase 2:** Backend APIs and persistence for anime, manga, and games;
  Trophy Hub, Unified Library, Calendar, News, Marketplace, Friends, Profile,
  Settings, Stripe billing, and Google/Discord/Steam/Xbox login.
- **Phase 3:** Full community system — dedicated Gaming/Anime/Manga/
  Achievement/Creator communities, real-time chat via Durable Objects +
  WebSockets, reputation/rank system, moderation tools.

## License / attribution note

Otaku Pulse indexes metadata and links to legal viewing/reading sources —
it does not host copyrighted anime or manga content, and the marketplace
uses affiliate links rather than selling copyrighted media directly.
