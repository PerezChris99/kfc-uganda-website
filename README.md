# KFC Uganda — Independent Website Concept

**The Colonel’s recipe. Uganda’s table.**

An independent franchise-pitch concept built with React 18, JSX, Vite and hand-written CSS. It is not an official KFC Uganda website and is not connected to KFC ordering, account, delivery, rewards or payment systems.

> **Concept only.** No order is transmitted, no payment is processed, and the menu prices are public references rather than live branch quotations. KFC trademarks, logos and photography remain the property of their respective rights holders. Franchise and asset approval is required before commercial use.

## Routes

| Route | Purpose |
|---|---|
| `/` | Dark editorial home, responsive poster-first food slideshow, menu references and story discovery |
| `/menu` | Compact menu grid using only products with a matching photo in the current asset manifest |
| `/menu/:slug` | Product detail for photo-backed items; unsupported image entries are withheld |
| `/offers` | Three evergreen menu-reference highlights; no unsourced or expiring discounts |
| `/locations` | 28-record public working directory, 22 mapped pins, opt-in nearest-branch comparison and directions |
| `/story` | Sourced Colonel Sanders, franchise and KFC Uganda story |
| `/checkout` | Branch-first demonstration flow; no live order or payment submission |
| `/account` | Non-live rewards concept with illustrative tiers and FAQs; no live Uganda programme assumptions |
| `/legal`, `/privacy`, `/terms`, `/cookies` | Draft legal/customer-policy pages |
| `/delivery`, `/refunds`, `/allergens` | Draft delivery, refund, nutrition and allergen notices |
| `/accessibility`, `/legal-notice` | Accessibility and trademark/media-rights notice |
| `/lg/*` | Luganda route scaffold; professional full-page translation and native review are not complete |
| `/rewards` | Legacy path redirects to `/account` |

## Brand and design

The header/footer use the exact primary KFC Colonel-and-stripes asset and separate KFC wordmark from KFC Global's official Brand Assets page. The dark theme makes the official wordmark white while keeping the red-striped Colonel mark on a light field for contrast. The standard wordmark remains red on light surfaces. The legacy 1978 logo appears only in the historical story chapter.

The main palette is KFC Red `#E4002B`, off-black `#0A0A0A`, charcoal `#111111` and off-white `#FAFAFA`. Barlow Condensed + Source Sans 3 are temporary substitutes because licensed Kentucky Fried Serif/Sans files were not supplied. The site includes System / Light / Dark theme choices; the visual result still requires full browser QA in both themes.

## Home, menu and imagery

The home hero uses four distinct images from KFC Global's current media library, with responsive AVIF/WebP source sets, a high-priority first image, timed crossfade, pause control, visibility pause and reduced-motion / Save-Data / low-memory fallback. No unapproved video is requested.

The data catalogue currently contains 23 records. Four currently have a matching image in the local manifest and appear in the photo-led menu: Colonel Burger (USh 20,000), Colonel Burger Meal (USh 27,000), Chicken Lunch Box (USh 37,000) and Bucket for Everyone (USh 89,000). Lunchbox 2pc (USh 26,000) remains a distinct record. Products without a matching image are withheld from the visual grid, not replaced with unrelated food or placeholder cards. Other supplied price references are recorded separately; unknown prices are null rather than guessed.

The offers page contains three evergreen menu highlights, not live promotions. No false discount, countdown, scarcity or active campaign is shown. Six to eight promotional cards will require current KFC Uganda/official-app/approved delivery partner sources, dates and terms.

The story retains the verified historical dates: Colonel Sanders was born in 1890; KFC's first franchise opened in 1952 near Salt Lake City; Uganda's first restaurant opened on 10 December 2013 at Village Mall, Bugolobi, through Kuku Foods East Africa. The 28-branch figure is attributed to reporting on 6 November 2026, not presented as a live official count. The current global scale figure in the page is dated to Yum! Brands' Q3 2026 report.

## Locations

The working public directory contains 28 records; 22 have coordinates suitable for map display and six do not yet have pins. Some mapped points are approximate host-premises/area locations, not verified storefront entrances. Nearest-branch routing compares the 22 mapped pins only. The exact franchise master directory, current branch count and all entrance coordinates require KFC Uganda confirmation.

Map interaction is built with Leaflet and OpenStreetMap; place search uses public Nominatim and route estimates use public OSRM. These endpoints are preview integrations, not a production SLA. The branch directory remains available if the map service is unavailable.

## Theme, accessibility and localisation

The appearance control has System / Light / Dark modes, localStorage persistence, cross-tab sync and a pre-paint preference script. Main surfaces use semantic theme variables and map tiles adapt for dark appearance. This is an implementation, not a WCAG certification: contrast measurement, keyboard/focus review, mobile screen-reader testing and modal/map testing remain outstanding.

The English/Luganda route structure is page-aware and persists the selected locale. Only a small navigation dictionary is present. Body copy, forms, metadata, accessibility strings and product descriptions are not fully translated. **Do not treat the Luganda routes as launch-ready** until a professional translator and native speaker review the complete string table in context.

## Netlify deployment

Netlify project: [kfc-uganda-web](https://app.netlify.com/projects/kfc-uganda-web)

- Production site: [https://kfc-uganda-web.netlify.app](https://kfc-uganda-web.netlify.app)
- Development branch: `perez`
- Production branch: `main`
- Current concept changes: [PR #10](https://github.com/PerezChris99/kfc-uganda-website/pull/10) (draft; not merged)
- Deploy Preview: [https://deploy-preview-10--kfc-uganda-web.netlify.app](https://deploy-preview-10--kfc-uganda-web.netlify.app)

The current PR preview build completed successfully on commit `a63b6df8a6f1bd2611ad2eeebd8cfb57be0b5604`. Later story/footer documentation edits may trigger a newer preview; check the PR's latest Netlify status before reviewing. The production `main` branch remains on the earlier deploy and has not been changed by PR #10.

The committed `netlify.toml` sets Node.js `22.23.4`, `npm run build`, publish directory `dist`, production indexing, preview noindex and SPA routing. The `/rewards` redirect is configured to `/account`. Production indexing is enabled for the concept hostname; review the non-official-site disclaimer and brand rights before promoting or sharing the site as a KFC property.

## Local development and checks

```bash
npm install
npm run dev
npm run check:all
```

Scripts:
- `npm run lint` — ESLint
- `npm run lint:css` — Stylelint
- `npm run test` — Vitest
- `npm run build` — Vite production build and sitemap/robots metadata
- `npm run test:e2e` — Playwright
- `npm run check:all` — combined checks

The Netlify preview confirms the production Vite build and static deploy complete. ESLint, Stylelint, Vitest, Playwright, axe, Lighthouse, manual device QA and Core Web Vitals have **not** been run in this execution. No passing result is implied for those checks. The repo still needs a committed package-manager lockfile before a reproducible clean install.

## Data, rights and integration status

- The KFC Global Brand Assets page supplies the current official primary logo and wordmark. The photo library states a limited-term licence for approved KFC brand purposes through 26 April 2029. That notice is not blanket permission for an independent third-party concept site. Obtain written KFC/Yum approval before publishing the marks or photos commercially.
- Tictuk product imagery and TortoisePath Uganda restaurant photos also need rights confirmation. No generated or duplicate food photography has been introduced.
- The four visible menu images are a curated subset, not the full 23-record catalogue. Obtain matching, high-resolution, branch-approved image files for every product before expanding the grid.
- Menu prices and descriptions are public references and may not match current POS records. Confirm SKUs, meal contents, modifiers, prices, stock and branch availability with KFC Uganda.
- No verified Uganda Rewards eligibility, earn/redemption terms, tiers or expiry rules have been supplied. Rewards remain a visual concept; no balances or points are fabricated.
- Branch opening hours, phone numbers, exact entrance coordinates, live store count and delivery coverage need franchise verification.
- No ordering, payment, customer account, rewards, delivery quote or analytics API is connected.
- Draft legal pages require franchise operator details and legal counsel approval.
- Use a contracted/self-hosted mapping and routing provider before commercial traffic.

## Branch policy

- `main`: production branch; do not merge until code review, full browser/runtime/accessibility checks, data validation, asset licences, native-speaker review and legal/franchise approval pass.
- `perez`: development branch; all PR #10 work is isolated here.

## Licence

Proprietary concept build. KFC trademarks, logos and media remain the property of their respective owners.


## Menu catalogue provenance

The menu route uses the structured reference catalogue in `src/data/menu.json`. Product records include price source, retrieval date, alternative prices where references disagree, and image availability. This is a composite public reference, not an official nationally complete KFC point-of-sale feed.

See [the menu catalogue provenance and media audit](docs/menu-catalogue-provenance.md) for source links, category counts, unresolved price differences, image coverage, and the process for refreshing the catalogue.
