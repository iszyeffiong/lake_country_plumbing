# Lake Country Plumbing

A static-first React website preview for Lake Country Plumbing.

## Run locally

```sh
corepack pnpm install
corepack pnpm run dev
```

The Vite preview listens on port 3000. Public copy and service data live under `src/data/site`; `usePublicContent()` returns the bundled content directly. The app does not initialize a backend client, query provider, database, or API-backed content request.

## Static build

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm run build:static
```

The build writes the static SPA to `dist/public`. `vercel.json` configures this output directory and rewrites app routes to `/index.html`.

## Contact and preview behavior

The contact form validates fields locally and does not transmit or store submissions. For a real inquiry, email `lakecounrtyplumbing918@gmail.com`. The location link opens the supplied Google Maps listing. Its short link could not be resolved here, so no street address or phone number has been inferred. The existing logo artwork is intentionally unchanged. Reviews and sample article content should be verified before launch.
