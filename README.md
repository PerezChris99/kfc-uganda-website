# KFC Uganda — Website Rebuild

**Finger Lickin' Good. Since 1952.**

A franchise-pitch rebuild concept for KFC Uganda. React 18 + JSX, Vite, hand-written CSS, public KFC-sourced photography references, and a mock ordering adapter with a clear integration boundary.

> This is a demonstration build, not KFC Uganda's live ordering service. Menu prices and branch records are public-reference seed data and must be confirmed by the franchise. Checkout never charges a payment method.

## Routes
| Route | Purpose |
|---|---|
| `/` | Brand home, menu preview, story, offers and branch prompt |
| `/menu` | Searchable menu with categories and filters |
| `/menu/:slug` | Item detail, options and nutrition/allergen disclosure |
| `/offers` | Public-menu offer concepts |
| `/locations` | Branch directory and map-search hand-off |
| `/story` | Colonel, Original Recipe and 11 herbs and spices |
| `/checkout` | Branch-first demo checkout and payment selection |
| `/account` | Mock rewards and order history |
| `/privacy`, `/terms`, `/cookies`, `/accessibility` | Legal and accessibility information |

## Architecture
```mermaid
flowchart LR
 ROUTER[React Router 6] --> PAGES[Pages]
 PAGES --> COMPONENTS[Reusable components]
 COMPONENTS --> CSS[Hand-written CSS and tokens]
 PAGES --> STORE[Zustand: cart, branch, locale]
 PAGES --> I18N[i18next: English and Luganda]
 PAGES --> ADAPTER[Ordering adapter]
 ADAPTER --> MOCK[Mock API for demo]
 ADAPTER -. future .-> KFC[Approved KFC ordering API]
```

## Stack
React 18 + JSX, Vite, React Router 6, hand-written CSS, Zustand, i18next, Vitest, React Testing Library, Playwright, ESLint and Stylelint. No TypeScript, Tailwind, Redux, UI component framework, CSS-in-JS or CI workflows.

## Local development
```bash
npm install
npm run dev
npm run check
npm run test:e2e
```

## Branch policy
- `main`: production; receives the completed build only after the final acceptance audit.
- `perez`: development; all implementation happens here.

## Trust and data status
Prices are transcribed from public menu listings and subject to change. Branch names are transcribed from public listings; exact addresses/hours are shown as unverified where not sourced. The app advertises card/mobile-money options; this demo only models payment selection and does not process payments. KFC public CDN media is used as a pitch reference only; commercial reuse requires written rights approval. Licensed KFC fonts, approved hero footage, live ordering, live rewards and production payments were not supplied.

## Documentation
See `docs/` for brand, colour, layout, motion, media, accessibility, performance, SEO, security, decisions, problems and backlog.

## License
Proprietary franchise pitch build. See `LICENSE`. KFC trademarks/media remain their owners' property.