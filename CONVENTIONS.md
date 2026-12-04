# Conventions

## Where code goes

- `src/features/<name>/` — one user-facing feature: `home`, `catalog`, `product`, `order-list`, `frames`. Export the page from `index.ts`.
- `src/shared/` — catalog data, order helpers, and UI used by more than one feature.
- `src/config/site.ts` — placeholders, the order email, and `needsBetterPhoto`. Do not copy those strings into features.
- `src/app/` — the router and the entry file. This is the only place that mounts features.
- `public/` — photos, thumbs, brand lockups, species sheets. Paths in `catalog.json` are relative to `public/`.

A new feature is a new folder, an `index.ts`, and a route in `src/app/App.tsx`.

## Imports

Enforced by `eslint-plugin-boundaries` (`boundaries/dependencies`, default disallow) and `boundaries/no-unknown-files`. `npm run lint` fails the build when a rule breaks.

- A feature may import `src/shared` and `src/config`.
- A feature may import its own files.
- A feature may not import another feature. Link to it with a route instead.
- `src/shared` may import `src/config`. It may not import `src/features` or `src/app`.
- `src/config` may not import features, shared, or app.
- `src/app` may import features, shared, and config.

## Catalog values

Do not edit names, colors, hook sizes, notes, or `printed` prices to fix spelling, ditto marks, or EUR/USD mismatches. The price on screen and in the order request is `sizes[].printed`. On a ditto row (`same_as_previous`), the request keeps that printed string and appends the stored size note after it. A missing color list stays missing (`Ask Giovanni` on a fly, nothing on a frame).
