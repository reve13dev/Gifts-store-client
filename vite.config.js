import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev: proxy /api to the Rails app (includes POST /api/graphql). Start Rails first:
//   cd ../grocery_api && bundle exec rails s -p 3000
// Or from frontend: npm run dev:rails (separate terminal)
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
      },
    },
  },
  // `npm run preview` does not inherit `server.proxy` unless configured here — without it,
  // `/api/*` hits the preview server and never reaches Rails, so Puma shows no requests.
  preview: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
      },
    },
  },
});
