# Features

Routes use the hash, so the address looks like `/#/order`. Selectors are `data-testid` values.

## Home

- Open `/#/`.
- Saltwater lockup, the about placeholder, saltwater and freshwater splits, category tiles, and a frames tile.
- `home`
- `about-placeholder`
- `saltwater-split`, `freshwater-split`, `frames-section`
- `species-index-saltwater`, `species-index-freshwater`
- `category-tile-<categoryId>` — `sw-generic`, `sw-flats`, `sw-flies`, `sw-specific`, `fw-flies`, `frames`

## Catalog

- From a saltwater or freshwater tile, or `/#/catalog/<categoryId>`.
- Species chips filter by words in the printed name. The active chip is in the query: `/#/catalog/sw-specific?species=tarpon`.
- `catalog`
- `species-filter`
- `species-option-all` and `species-option-<id>` (`bonefish`, `tarpon`, `gt`, `tuna`, `shark`, `marlin`, `mahi`, `wahoo`, `bass`, `arapaima`, `sailfish` — only chips that match a name in that category are shown)
- `catalog-count`
- `product-grid`
- `product-card-<productId>`
- `card-price-<productId>` — first printed price line

## Product

- Open a card, or `/#/product/<slug>` (the slug is the catalog `id`).
- Large photo, colors, size/price table, add-to-order form.
- `product`
- `color-list` when colors were printed
- `colors-missing` on a fly with no color list (Lamborghini). Text: `Ask Giovanni`
- `size-price-table`
- `printed-notes` when the sheet has notes
- `photo-flag` when the id is in `needsBetterPhoto`
- `size-select` on flies
- `qty-input`
- `add-to-order`
- `add-status`

## Frames

- Home frames tile, the Frames link in the header, or `/#/frames`.
- Same card, filter, and product pattern as the catalog. Ten fiber-art pieces.
- `frames`
- The catalog selectors above also apply (`species-filter`, `product-card-<id>`, …).

## Order list

- Header “Order list”, or `/#/order`. The list is stored in `localStorage` under `gdp-dressing-order-v1`.
- Change quantity, remove a line, then email a request or copy it.
- `order-list`
- `order-count` in the header (sum of quantities)
- `order-nav`
- `request-note`
- `order-empty` when nothing is added
- `order-line`, `line-qty`, `remove-line`
- `customer-name`, `ship-country`
- `ordering-placeholder-order`, `shipping-placeholder-order`
- `email-order` — `mailto:giannidepace@gmail.com` with subject and body
- `mailto-length-notice` — shown when that mailto URL is longer than 1800 characters; the link stays
- `copy-instagram` — copies the same text
- `instagram-link` — the placeholder handle
- `copy-status`
- `order-text` — the request text, read-only

The footer on every page also shows `instagram-placeholder`, `shipping-placeholder`, `ordering-placeholder`, and `instagram-footer-link`.

## Not found

- Any other hash path.
- `not-found`
