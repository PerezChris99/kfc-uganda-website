# KFC Uganda — Website Rebuild

**Original Recipe. Uganda’s table.**

A proprietary franchise-pitch website concept for KFC Uganda. React 18 + JSX, Vite, hand-written CSS, official KFC brand-library logo assets, archival and contemporary photo references, and a mock ordering adapter.

> Demo only. This is not KFC Uganda’s live ordering website. The basket and confirmation are simulations. No order is transmitted and no payment is processed.

## Routes

| Route | Purpose |
|---|---|
| / | Dark editorial home, poster-first hero, featured meals, menu discovery, story and branch prompt |
| /menu | Searchable menu with categories, filters and product cards |
| /menu/:slug | Product presentation, branch-menu availability notice and nutrition/allergen disclosure |
| /offers | Featured meal choices and public reference prices |
| /locations | Public working branch directory, OpenStreetMap map, opt-in location and nearest-mapped-branch route |
| /story | Sourced editorial story: Colonel Sanders, the 11 herbs and spices, the first franchise and KFC in Uganda |
| /checkout | Branch-first delivery/pickup and demo payment steps |
| /account | Transparent rewards concept; no live Uganda programme or points are assumed |
| /legal | Complete legal and customer-policy hub |
| /privacy, /terms, /cookies | Core site policies |
| /delivery, /refunds, /allergens | Delivery, cancellation/refund, ingredient and nutrition notices |
| /accessibility, /legal-notice | Accessibility and brand/legal notice |

## Mobile-first experience

On small screens, a fixed, safe-area-aware iPhone-inspired KFC dock exposes Home, Menu, Offers, Find us and More. More opens an accessible native bottom sheet for account/rewards, the brand story and the legal hub. The basket action is lifted above the dock to avoid overlap. Desktop navigation remains in the header.

The visual system uses KFC red `#E4002B`, off-black `#0A0A0A`, charcoal `#111111` and off-white `#FAFAFA`. The official KFC portrait and wordmark lockup anchors the header and footer. Barlow Condensed and Source Sans 3 are temporary display/body faces because licensed Kentucky Fried Serif and Sans files were not supplied. The hero is poster-first; an approved muted MP4 can be enabled later, but no unapproved video is fetched. The menu is a compact responsive grid with 18 curated reference items, UGX figures and no invented modifiers.

## Architecture

```mermaid
flowchart LR
  ROUTER[React Router 6] --> PAGES[Lazy-loaded pages]
  PAGES --> COMPONENTS[Reusable components]
  COMPONENTS --> CSS[Hand-written CSS and tokens]
  PAGES --> STORE[Zustand: cart, branch, locale]
  PAGES --> I18N[i18next: English/Luganda scaffold]
  PAGES --> ADAPTER[Ordering adapter]
  ADAPTER --> MOCK[Mock API]
  ADAPTER -. future approved integration .-> KFC[Live KFC service]
  LOCATIONS[Branch finder] --> OSM[OpenStreetMap]
  LOCATIONS --> OSRM[OSRM routing preview]
```

## Stack

React 18 + JSX, Vite, React Router 6, Leaflet/OpenStreetMap, hand-written CSS, Zustand, i18next, Vitest, React Testing Library, Playwright, ESLint and Stylelint. No TypeScript, Tailwind, Redux, UI framework, CSS-in-JS or CI workflows.

## Netlify deployment

The Netlify project [kfc-uganda-web](https://app.netlify.com/projects/kfc-uganda-web) has been created. Connect it to this repository using Netlify Git continuous deployment. Use `main` as the production branch and enable `perez` as a branch deploy for previews. The committed [`netlify.toml`](netlify.toml) defines Node.js `22.23.4`, `npm run build`, the `dist` publish directory, preview noindex settings, and the React Router single-page-app fallback. The existing `public/_headers` file carries the static security headers and CSP.

The first Netlify deployment is pending until the repository is connected in the Netlify dashboard. Keep indexing disabled and use the `netlify.app` hostname until an authorised production domain and franchise approvals are available. Follow [Netlify deployment](docs/netlify-deployment.md) for the one-time Git connection and branch setup.

## Local development

```bash
npm install
npm run dev
npm run check:all
```

Copy .env.example only for approved media or integrations. Never put secrets in VITE_* variables.

## Branch policy

- main: production branch; final merge is held until visual, runtime, accessibility, data-rights and franchise-approval gates pass.
- perez: development branch; implementation lives here.

## Data, rights and integration status

- Branch directory: a working compilation from an older KFC Uganda locator snapshot, later KFC Uganda branch announcements and public business/host-premises records. It contains 28 publicly identified records; 22 have mappable coordinates and six remain unpinned. KFC Uganda announced Jinja as its 28th store in October 2026, Monitor reported 28 branches on November 6, and KFC Uganda then announced Mbarara at Shell Buffalo in December. The present total and complete franchise directory need confirmation. Approximate pins are not exact storefront entrances.
- The menu has 18 curated sample items, not the complete KFC Uganda catalogue. KFC's public menu taxonomy includes additional collections such as For Me, For Us, For Everyone, Twisters and KFC Voucher. Sample prices/descriptions are not a live POS feed; confirm before launch.
- Selected KFC Uganda/Tictuk food-photo references are used. Public CDN access is not a commercial reuse licence; written brand/franchise permission is still required. Products without a verified matching approved image show a designed photo-pending state rather than an unrelated meal.
- Licensed KFC fonts and approved kitchen footage were not supplied. Barlow Condensed + Source Sans 3 are deliberate temporary substitutes. The video component is ready but remains inactive until an approved MP4 URL is configured.
- Mobile Money, Airtel Money, card and pickup cash are modelled only. No payment is processed.
- Delivery fees, minimums, coverage and ETA are not available without the production quote API.
- Rewards are a concept only: the 2026 KFC Africa launch source is South African and does not establish Uganda eligibility, tiers or terms. There is no live account, balance or sign-up. Luganda is scaffolded for navigation, not a full translation.
- Legal pages are draft templates requiring franchise and legal approval; they are not official KFC Uganda policies.
- OpenStreetMap tiles, public Nominatim geocoding and public OSRM routing are pitch-preview integrations. Use contracted or self-hosted providers before commercial production.
- Static security headers and CSP are included; no server-side API or secret is present.

## Documentation

See docs for brand, colour, layout, motion, media, accessibility, performance, SEO, security, sourced brand facts, decisions, problems and backlog. See [mobile and product thinking](docs/mobile-and-product-thinking.md) for navigation and product UX decisions, and [Netlify deployment](docs/netlify-deployment.md) for hosting setup. The fact-check sources and asset caveats are in [brand-fact-check.md](docs/brand-fact-check.md).

## License

Proprietary franchise pitch build. See LICENSE. KFC trademarks and media remain the property of their respective rights holders.