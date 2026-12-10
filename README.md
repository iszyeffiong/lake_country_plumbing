# PlumbSmith

A static-first React website preview for Plumb Smith in Sand Springs, Oklahoma.

## Run locally

```sh
corepack pnpm install
corepack pnpm run dev
```

The Vite preview listens on port 3000. All public copy and service data live under `src/data/site`; `usePublicContent()` returns that bundled data directly. The app does not initialize a backend client, query provider, database, admin login, or API-backed content request.

## Static build

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm run build:static
```

The build writes the static SPA to `dist/public`. `vercel.json` sets this output directory, uses `pnpm run build:static`, and rewrites app routes to `/index.html`.

## Preview behavior

The request forms use native required-field validation and a local confirmation message only. They do not send data, make a fetch/XHR request, or store submissions. Reviews, article copy, hours, area coverage, and business contact details are demo or draft content; replace them with owner-approved information before launch. Generated service imagery is sample imagery and should be replaced by owner-supplied job photos.
