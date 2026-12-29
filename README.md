# KFC Uganda — Website Rebuild

**Finger Lickin' Good. Since 1952.**

A proprietary franchise-pitch website concept for KFC Uganda. React 18 + JSX, Vite, hand-written CSS, real public KFC food-photo references and a mock ordering adapter.

> Demo only. This is not KFC Uganda's live ordering website. The basket and confirmation are simulations. No order is transmitted and no payment is processed.

## Routes
| Route | Purpose |
|---|---|
| / | Brand home, poster hero, menu rail, story, favourites, branch prompt and app hand-off |
| /menu | Searchable menu with categories and filters |
| /menu/:slug | Item detail, modifiers and nutrition/allergen disclosure |
| /offers | Public menu favourites and reference prices |
| /locations | Branch directory, selection and map-search hand-off |
| /story | Colonel, Original Recipe and the bucket story |
| /checkout | Branch-first delivery/pickup and demo payment steps |
| /account | Mock rewards/account surface |
| /privacy, /terms, /cookies, /accessibility | Legal and accessibility pages |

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
```

## Stack
React 18 + JSX, Vite, React Router 6, hand-written CSS, Zustand, i18next, Vitest, React Testing Library, Playwright, ESLint and Stylelint. No TypeScript, Tailwind, Redux, UI framework, CSS-in-JS or CI workflows.

## Local development
```bash
npm install
npm run dev
npm run check
npm run test:e2e
```

Copy .env.example only for approved media or integrations. Never put secrets in VITE_* variables.

## Branch policy
- main: production branch; final merge is held until audit gates pass.
- perez: development branch; implementation lives here.

## Data, rights and integration status
- Menu prices are public-reference snapshots, not a live POS feed; confirm before launch.
- Public branch listing has 14 named entries despite claiming 13 branches. Incomplete addresses and hours remain flagged.
- Actual KFC Uganda/Tictuk CDN photography references are included; public access is not a commercial licence. Some products show a photo-pending state rather than synthetic food.
- Licensed KFC fonts and approved kitchen footage were not supplied; temporary type placeholders are used and video remains disabled unless an approved URL is configured.
- MTN Mobile Money, Airtel Money, card and pickup cash are modelled only. No payment is processed.
- Delivery fees, minimums, coverage and ETA are not available without the production quote API.
- Account/rewards are mock-only. Luganda is scaffolded for navigation, not a full translation.
- Static security headers and CSP are included; no server-side API or secret is present.

## Documentation
See the docs directory for brand, colour, layout, motion, media, accessibility, performance, SEO, security, decisions, problems and backlog.

## License
Proprietary franchise pitch build. See LICENSE. KFC trademarks and media remain the property of their respective rights holders.