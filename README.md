# Gifts Store — client

Frontend for the gift store (React + Vite). Includes auth, shop, cart, checkout, orders, profile, and admin catalog. Uses Apollo Client to call the Rails GraphQL API (`POST /api/graphql`).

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
