# Locations layout and performance refinement

**Status:** Implemented on `perez`; final validation and deployment are pending.

## Locations page diagnosis

The previous layout spent too much vertical space on a large rewards-style hero, a second standalone location introduction, padded panels, and a directory container. The map column also shared its available height with a selected-branch details card. On shorter screens, the map could be reduced to accommodate the surrounding controls and details.

## Layout changes

- Replaced the large hero and separate “Find your nearest KFC” introduction with one compact, unboxed overview row.
- The left and right overview columns each contain two sentences. The left explains how to search and select a branch; the right states the directory and map coverage.
- Removed the redundant hero actions, progress/stat containers and separate intro section.
- Removed the enclosing card treatment from the map and directory columns. The directory is a simple, searchable list separated by quiet rules.
- Let the map and branch directory consume the available page width. On desktop they remain side by side; at tablet and phone widths they stack.
- Gave the map a dedicated fixed-height frame with a 560 px minimum, scaled against the available viewport height. The map canvas fills that frame.
- Kept selected-branch details after the map frame in normal document flow. Their content can increase the page height, but it cannot shrink the map.
- Kept the branch directory internally scrollable on desktop and fully in document flow on smaller screens.

## Site-wide surface refinement

Added `src/styles/refined-surfaces.css` after the existing stylesheets. Ordinary content panels now use square, restrained corners, neutral borders and no decorative elevation. The change covers menu/offer cards, branch rows, detail and checkout panels, notices, dialogs, pagination/search controls and mobile navigation surfaces.

Decorative glass blur, perpetual route/pin animations, scroll-linked reveal/parallax effects and unnecessary card-lift transitions were removed. Functional focus styles, selected states, the map pins, route display and useful hero slide changes remain.

## Performance changes

- Leaflet marker icons are created once and reused. Selecting another branch updates only the previously selected and newly selected markers instead of regenerating every marker icon.
- Map resize observations are coalesced into one animation-frame callback, and size invalidation does not pan the map.
- Reduced the tile layer's off-screen buffer from two tile rows/columns to one.
- Added cancellation for a previous Nominatim place search and abort pending map requests when the map unmounts.
- Removed animated map auto-pan when fitting a route. Route bounds are now applied without a transition.
- Theme changes now apply directly without a global transition class and timeout.
- Existing image handling already uses responsive image sources, asynchronous decoding, lazy loading for catalogue images, and high fetch priority for the leading hero image; those behaviours are preserved.

## Performance budget

The build now runs `scripts/verify-performance-budget.mjs` after Vite generates `dist`. It measures gzip-compressed assets referenced by the initial HTML and every generated JavaScript chunk. CI enforces these limits:

| Measurement | Maximum |
|---|---:|
| Initial JavaScript | 220 KiB gzip |
| Initial CSS | 100 KiB gzip |
| Largest JavaScript chunk | 300 KiB gzip |

These are guardrails for generated asset size, not a substitute for real-user measurements.

## Regression coverage

The Playwright suite checks:

- The overview is concise, unboxed and separated from the map by minimal spacing.
- Both overview columns contain two sentences.
- The map remains at least 560 px high on desktop and does not change height after selecting a branch.
- Selected branch details appear below the map frame.
- The directory remains beside the map on desktop and stacks below it at narrow widths.
- Search and map controls remain visible without horizontal overflow across 320–1440 px.
- Representative site surfaces use square corners and have no decorative box shadows.

## Measurement boundary

The repository's CI verifies build output size, correctness, layout and browser behaviour. No Lighthouse score, Core Web Vitals result, or real-device performance figure is claimed by this change. Map tile, geocoding and routing latency also depends on the visitor's network and the public OpenStreetMap/OSRM services; this site cannot control those external response times.

## Map coordinate coverage and selection

- The working directory has 28 branch records. 26 have map coordinates; KFC Ntinda and KFC Mbarara remain directory-only until reliable storefront coordinates are confirmed.
- Every selection recentres the Leaflet map on the selected marker's exact stored coordinate using an immediate, non-animated `setView`.
- Zoom is adjusted by source confidence: approximate area/road/host-premises pins use zoom 13, Plus Code pins use zoom 15, and other mapped place/premises references use zoom 16.
- Kira Road, Forest Mall/Lugogo, and Tula Road were added using OpenStreetMap place references or a full decoded Plus Code. Kampala Boulevard uses the mapped mall footprint and is explicitly labelled approximate, not as an exact restaurant entrance.
- A browser test iterates over all 26 mapped branches and compares the map's centre and zoom to each data record after selection.

## Homepage content after the hero

The post-hero sequence now has a clear editorial hierarchy: a concise trust strip; one large food-photography feature with two supporting product features; the category discovery rail; a short brand-story panel; and a compact searchable nearby-branch section. The redundant app-store placeholder handoff was removed from the homepage.

## Image quality and delivery

- The hero and signature food cards use existing high-resolution Sanity originals with responsive AVIF/WebP width candidates and lazy loading for non-leading imagery.
- Glovo product image URLs now generate responsive 320/640/960/1280 width candidates from their provider transform parameters. React cards and statically generated catalogue/detail pages both request those variants and provide intrinsic dimensions, `sizes`, and asynchronous decoding.
- Only one hero image is preloaded at high priority. The next slide is deferred to the slideshow's existing idle preloader so initial navigation does not request an unnecessary 1920px image.
- This is a resolution/delivery improvement, not a claim that every underlying source is HD. 27 of 95 menu records still lack an exact product-matched photograph, and external image permissions remain an approval requirement. Responsive transformations cannot create detail absent from the source image.

## Security policy verification

The Netlify header policy now authorises only the exact SHA-256 hash of the theme/locale bootstrap and the JSON-LD data block, and forbids inline event-handler scripts. The new `scripts/verify-security-headers.mjs` build check validates the generated CSP hashes, safe embedding directives, map/geocoder/routing endpoints and immutable asset caching. No `unsafe-inline` or `unsafe-eval` allowance exists in `script-src`.

## Development workflow

All changes are made on the existing `perez` branch, validated there, and merged into `main` through a pull request. No new feature branches are needed.


## Selected-branch focus and homepage refinement — 30 December 2026

- Selecting a mapped branch now calls Leaflet `setView` with the marker's stored latitude/longitude as the map centre. It no longer uses `setZoomAround`, which could zoom while leaving the selected location off-centre.
- Selection zoom reflects coordinate provenance: approximate area/road pins use a wider view (zoom 13), Plus Code pins use zoom 15, and other mapped place/premises pins use zoom 16. This avoids presenting approximate source coordinates as exact storefront positions.
- Browser regression coverage checks repeated selection across all 26 mapped branch entries, asserting that each selection centres the map on its stored coordinate and applies the zoom appropriate to its coordinate provenance.
- The homepage now moves from a concise trust strip into an image-led signature menu, category discovery, brand story and branch discovery. The three featured images use the existing high-resolution Sanity originals and responsive AVIF/WebP variants.
- The reusable image component now emits responsive 320/640/960/1280 width candidates for the 61 Glovo catalogue image URLs, instead of forcing the original 320px thumbnail transform at every viewport. Other image providers retain their existing source URLs and formats.
- The catalogue still has 27 of 95 records without a matching photograph. Those remain explicit photo-pending states; no unrelated or unlicensed image is substituted. Written brand/photography permission and exact product-matched originals remain release requirements.

## Footer and route navigation

- The shared footer now has a stable three-column desktop layout: brand lockup and concept disclosure, Explore navigation, and Legal/customer care links. Tablet and phone breakpoints reflow it without horizontal overflow, and the copyright/legal/credit row has separate layout rules.
- A shared `RouteScrollManager` resets PUSH/REPLACE route navigation to the new page top, navigates hash links to their target, and leaves browser POP/back-forward history restoration untouched.
- Playwright checks footer geometry at 320, 390, 768, 1024 and 1440 CSS pixels and verifies footer-link navigation from the Story page to Locations on desktop and mobile.

## Responsive footer and route navigation

- The shared footer uses a stable brand/navigation/legal grid on desktop and a compact stacked layout on mobile, with a separate responsive copyright/legal/credit row.
- `RouteScrollManager` resets PUSH and REPLACE route transitions to the top, preserves hash-anchor navigation, and leaves POP history restoration to the browser.
- The footer is browser-tested at 320, 390, 768, 1024 and 1440 CSS pixels. Footer-link navigation from Story to Locations is checked at desktop and mobile sizes.
