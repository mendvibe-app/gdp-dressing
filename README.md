# GDP DRESSING

Static catalog for GDP DRESSING, the hand-tied flies and framed fiber art of Giovanni De Pace. Visitors browse the printed sheets, build an order list in the browser, and send Giovanni an order **request** by email or by copying the text for an Instagram DM.

There is no checkout, payment, account, database, or analytics.

## Run

```bash
npm ci
npm run dev
```

Other commands:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/`. Routes are hash URLs (`/#/catalog/sw-generic`) so a static host can serve `index.html` with no rewrite rules.

## Placeholders

Unknown copy is set in [`src/config/site.ts`](src/config/site.ts) and shown on the page with a Placeholder label:

| Field | Value today |
| --- | --- |
| `orderEmail` | `giannidepace@gmail.com` |
| `instagramHandle` | `[Instagram handle — TBD]` |
| `instagramUrl` | `https://www.instagram.com/` until a handle exists |
| `shippingTerms` | `[Shipping terms — TBD]` |
| `orderingTerms` | `[Ordering terms — TBD]` |
| `aboutText` | `[About text — TBD]` |

Weak photos are listed as `needsBetterPhoto` in that same file. The pictures are used as printed.

## Catalog data

Product text comes from `src/shared/data/catalog.json`. Names, colors, hook sizes, and `sizes[].printed` prices are shown exactly as stored, including typos (`fucsia`, `All. White`), ditto marks, and EUR/USD pairs that are not 1:1. Do not “correct” them. See [CONVENTIONS.md](CONVENTIONS.md).

`catalog.json` has no species field. The species filter matches species words that already appear in the printed product name. The silhouette sheets in `public/species/` are reference art.

The cropped wordmark `public/brand/gdp-dressing-wordmark.png` is kept in the repo and not used in the layout. A sliver of the fish outline crosses the type, so the site uses the full lockups.

How to move through the site, and the `data-testid` hooks, are in [FEATURES.md](FEATURES.md).
