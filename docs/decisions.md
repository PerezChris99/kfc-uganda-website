# Architecture and product decisions

| Decision | Rationale | Current status |
|---|---|---|
| Work in `PerezChris99/kfc-uganda-website` | This is the accessible repository connected to the Netlify project. | Confirmed |
| Isolate changes on `perez` | Production `main` must remain stable until the user approves the release. | Existing perez branch reset to main before redesign; current work remains isolated on perez |
| React 18 + JSX + Vite + React Router 6 | Existing project stack and SPA route model. | Implemented |
| Hand-written CSS and semantic design tokens | Avoid framework bloat and keep design decisions auditable. | Implemented; theme and legacy token cleanup still need QA |
| Barlow Condensed + Source Sans 3 | Licensed Kentucky Fried Serif/Sans font files were not supplied; avoid generic Inter-only typography. | Temporary pairing |
| Current official KFC primary logo + separate wordmark from KFC Global Brand Assets | Keep the Colonel portrait, red stripes and wordmark as supplied; do not redraw. | Referenced from official media assets; reversed wordmark treatment uses CSS; written brand approval still required |
| Legacy 1978 KFC logo only in the historical story chapter | Distinguish heritage chapter from the current brand mark. | Implemented |
| System / Light / Dark appearance control | Explicit user override must win over OS preference and survive reload/cross-tab. | Implemented; contrast and accessibility certification remain outstanding |
| Pre-paint theme restoration | Avoid a visible default-theme flash after reload. | Implemented in `index.html`; browser QA outstanding |
| One site taxonomy: Buckets, Streetwise, Chicken Pieces, Box Meals, Burgers, Wings, Snacks, Drinks | Keep home and menu category navigation consistent. | Implemented |
| Keep all catalogue records reachable without misleading photography | Use the matched product image when a distinct source exists; otherwise show a restrained photo-pending state. | 95 records; 68 image URLs and 27 photo-pending fallbacks |
| Keep one product record per SKU/meal | Standalone Colonel Burger (USh20,000) and Colonel Burger Meal (USh27,000) are distinct; Chicken Lunch Box (USh37,000) and Lunchbox 2pc (USh26,000) are distinct. | Implemented |
| Unknown public prices are null, not guessed | Preserve only the user-supplied price references until POS confirmation. | Implemented for unsupported catalogue entries |
| Menu pagination is 12 products per page | Preserve price order, deep links and no-JavaScript access to every item. | Eight generated pages for 95 records; last page contains 11 |
| Interior-page alignment is centred and editorial | Centre page titles and short intros; keep home editorial composition distinct. | Implemented in shared page styles |
| Mobile navigation and filters stay in normal document flow | Do not cover page content with a fixed dock or sticky filter rail on small screens. | Mobile navigation row follows the header; menu toolbar is static on mobile |
| Offers page is an evergreen menu-reference collection, not a fake promo feed | No discount/countdown without an official source, date and terms. | Five sourced menu references; active promo feed not connected |
| Poster-first four-image slideshow | Load the first image with high priority, crossfade other approved assets, provide pause and reduced-motion/data-saving paths. | Implemented; hero video intentionally omitted until approved footage exists |
| AVIF/WebP srcsets for KFC Global Sanity assets | Reduce hero and offer image transfer while retaining original asset source. | Partial; Tictuk/local restaurant images still need responsive modern-format variants |
| Keep story history anchored to sources | First franchise 1952; Uganda first restaurant 10 Dec 2013, Village Mall Bugolobi; do not regress to 1954/2014. | Implemented in story copy; source and rights approval still required |
| Public branch count is not a live official count | Current working directory has 28 public records, 22 mappable and 6 unpinned; 28 reported in public coverage on 6 Nov 2026. | Disclosed with caveat |
| Leaflet + OpenStreetMap + public Nominatim/OSRM | Provide map and route preview without API keys. | Preview-only; use contracted/self-hosted services for production |
| No live delivery fee, minimum, ETA, order, payment, account or rewards claims | No KFC production API or credentials are connected. | Explicitly disclosed; mock/demo only |
| Rewards are visual concepts, not a Uganda programme promise | The 28 July 2026 Rewards campaign source is not proof of Uganda eligibility or terms. | Concept only; no fabricated balances, rates or terms |
| Page-aware `/lg/*` route skeleton | Keep the user's current route when switching to Luganda. | Routing implemented; dictionaries are incomplete and native-speaker review is a hard release gate |
| Draft legal pages | Do not invent franchise operator details, policies or legal claims. | Draft only; legal/franchise approval required |
| Production indexable, PR previews noindex | Make the intended Netlify production hostname crawlable while preventing preview duplicate indexing. | Configured in `netlify.toml`; verify live headers/meta before public launch |
| Netlify Git deploys, not Wrangler | User selected Netlify after Cloudflare Pages deploy was blocked by API token permissions. | Main production deploy remains unchanged while redesign is validated |
| Validation workflow | Run ESLint, Stylelint, Vitest, static catalogue verification, build and Playwright before release. | `.github/workflows/validation.yml` runs on pushes to `perez` and PRs to `main` |
| Do not claim production readiness before complete test evidence | Netlify build success is not equivalent to ESLint, Vitest, Playwright, axe, Lighthouse, WCAG or Core Web Vitals pass. | Release gate held |

| Catalogue toolbar is part of page flow | Sticky translucent search/filter bars let product images scroll underneath and visually collide. | Menu and Offers toolbars are static at every breakpoint with a raised rounded surface. |
| Offers reuses the menu catalogue card system | Independent offer markup caused inconsistent image, price and action treatments. | React and generated static Offers cards use the shared menu-card structure. |
| Product photos use normal image compositing | Multiply blending darkens white-backed food photographs on dark surfaces. | `mix-blend-mode:normal`; neutral image stage; no dark image filter or scrim. |
| Locations uses one centred introduction before the map | Remove redundant fulfilment content and put the location finder first. | Page title, intro, nearest-KFC subheading, map and directory follow in that order. |
| Catalogue separators stay understated | Avoid unnecessary horizontal rules and oversized pill controls. | Soft card corners, subtle shadows and a consistent inset search field. |

## Current release boundary

- `main` remains the production branch. Current redesign work is on the existing `perez` branch.
- The latest branch revision must pass all current GitHub Actions checks and receive a Netlify Deploy Preview review before merging.
- KFC/Yum asset approvals, POS/catalogue validation, full Luganda translation, legal review and production integration remain external dependencies.
