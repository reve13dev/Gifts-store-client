# Gifts Store — client

React (Vite) SPA for the grocery store app: auth, shop, cart, checkout, orders, profile, and admin catalog. Talks to the Rails GraphQL API via Apollo Client (`POST /api/graphql`).

## Setup

```bash
npm install
```

## Run (development)

Point the Vite dev server at a running API (see `vite.config.js` proxy), or set `VITE_API_URL` to the API origin.

```bash
npm run dev
```

## Production build

Set `VITE_API_URL` to your deployed API base (no trailing slash), e.g. `https://your-api.onrender.com`.

```bash
npm run build
npm run preview
```

## Env

See `.env.example` for `VITE_API_URL`.
