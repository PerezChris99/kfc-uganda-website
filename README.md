# KFC Uganda — Proposed Digital Experience Concept

**The Colonel’s recipe. Uganda’s table.**

> [!IMPORTANT]
> **This repository presents an independent, proposed concept design for a possible KFC Uganda digital experience.** It is a visual and functional proposal for discussion, not an official KFC Uganda website, an approved franchise product, or a live customer service. It is not represented as commissioned, endorsed, sponsored, or operated by KFC, Yum! Brands, or a KFC franchise operator.
>
> KFC names, trademarks, logos, product imagery, restaurant photography, and other third-party materials remain the property of their respective rights holders. Their appearance here does not grant permission to reuse them. Written brand and asset approval is required before any authorised public or commercial release.

This project explores how a modern, mobile-first KFC Uganda web experience could bring together menu discovery, branch discovery, brand storytelling, and a clearly labelled demonstration checkout. It deliberately separates the proposed customer journey from services that would require franchise approval, verified operational data, and production integrations.

---

## Project at a glance

| Area | Current concept scope |
|---|---|
| Product type | Responsive customer-facing website concept |
| Application | React 18 single-page application with route-aware static HTML fallbacks |
| Interface | Hand-authored CSS, responsive layouts, System / Light / Dark appearance |
| Application state | Zustand stores for session-level basket, branch and fulfilment state |
| Content | Local structured JSON for menu, offers and branch reference data |
| Mapping | Leaflet with OpenStreetMap tiles, Nominatim place search and OSRM route estimates |
| Ordering | Local mock adapter only; no order or payment is transmitted |
| Catalogue | 95 reference records; 68 have a product-matched image URL; 27 use an explicit photo-pending treatment; 12 products per page across 8 pages |
| Hero media | Seven distinct high-resolution slides; the ten-image target remains three images short |
| Branch reference data | 28 records; 22 have map coordinates; seven mapped pins are marked approximate |
| Localisation | English experience with a partial Luganda route and navigation scaffold |
| Accessibility | WCAG 2.2 AA is the design target, not a certification or verified conformance claim |

The figures above describe the current repository snapshot. They are not official KFC Uganda operating figures.

## What the concept demonstrates

- A brand-led home experience with a responsive, image-led hero, pause control, and reduced-motion considerations.
- A structured menu reference with category grouping, product detail pages, variant price presentation, and source-aware price ranges where public references disagree.
- A small set of editorial menu highlights. These are not live promotions, redeemable offers, or time-limited campaigns.
- A branch directory with mapped locations, manual place search, opt-in device location, nearest-mapped-branch comparison, and road-route visualisation.
- A staged checkout journey that ends in an explicitly labelled local demonstration receipt.
- An illustrative account and rewards experience that does not assume a verified Uganda rewards programme.
- Draft customer policy pages intended for franchise and legal review.
- A partial Luganda route structure and a theme control for System, Light, and Dark appearance.
- Static menu, pagination, offers, and product-detail documents so important catalogue links remain navigable when JavaScript is unavailable.

## System architecture

The concept is intentionally browser-led. The application reads its reference data from repository files, keeps interactive state in the visitor’s browser, and uses a local mock service for the demonstration checkout. The map is the only major feature that sends visitor-provided location or search information to external service providers.

~~~mermaid
flowchart TB
    V[Visitor] --> B[Browser]
    B --> S[Static HTML catalogue pages]
    B --> A[React application]
    A --> R[Route and page components]
    R --> D[Local JSON reference data]
    R --> Z[Zustand session state]
    R --> M[Local mock API]
    M --> C[Demo confirmation only]
    R --> G[Browser Geolocation API]
    R --> Q[Manual place search]
    R --> T[Map tiles]
    G --> O[Public OSRM routing service]
    Q --> N[OpenStreetMap Nominatim]
    T --> OSM[OpenStreetMap tile service]
    R --> I[External image hosts]
    A -. no live connection .-> KFC[KFC POS / ordering / payments / accounts]
~~~

**Important boundary:** there is no KFC point-of-sale, inventory, ordering, delivery, payment, identity, rewards, CRM, or customer database integration in this concept. The dashed connection represents a future integration boundary only; it is not implemented.

### Demonstration checkout journey

~~~mermaid
flowchart TD
    H[Discover menu] --> B[Select a branch]
    B --> C[Add items to browser basket]
    C --> F[Choose delivery or pickup]
    F --> P[Review visual payment option]
    P --> R[Review demonstration order]
    R --> V{Required demo fields present?}
    V -- No --> E[Show validation message]
    E --> R
    V -- Yes --> M[Local mock API]
    M --> D[Display DEMO confirmation]
    D --> N[No KFC order, payment, or delivery request]
~~~

The payment screen is illustrative. It does not collect card numbers, mobile-money PINs, payment credentials, or other payment secrets. A successful confirmation is a local demo receipt, not proof of a purchase.

### Location and routing journey

~~~mermaid
flowchart TD
    U[Visitor chooses Use precise device location] --> P[Browser requests location permission]
    P --> W[Fresh high-accuracy Geolocation watch]
    W --> A{Position timestamp fresh and reported accuracy ≤ 2 m?}
    A -- No --> X[Ignore update and continue waiting]
    X --> W
    A -- Yes --> O[Accept device-reported fix]
    O --> R[Send coordinates to public OSRM for branch comparison]
    R --> B[Compare mapped branch records]
    B --> D[Request road route to selected branch]
    D --> M[Render route and reported accuracy]
    W --> T{90-second limit reached?}
    T -- Yes --> F[Reject; do not accept a lower-accuracy fix]
    S[Visitor submits a place name] --> N[Send query to Nominatim]
    N --> R2[Use returned place coordinates for route comparison]
~~~

The location gate is deliberately strict, but it is not a certified GPS-only measurement. See [Location accuracy and branch data](#location-accuracy-and-branch-data) and the [media and map strategy](docs/media-strategy.md).

## Menu catalogue and pricing

The catalogue is stored in **src/data/menu.json** and contains 95 product and promotion reference records across 14 categories. The menu is price-sorted and paginated at 12 products per page (eight pages, with 11 products on the last page). Sixty-eight records have distinct product-matched image URLs; the remaining 27 use an explicit photo-pending treatment rather than unrelated or duplicated photographs.

Publicly available price sources do not always agree. Where the source ledger records a difference, the presentation retains a price range instead of silently choosing one figure. An absent price remains unknown rather than being invented. The menu is a composite Kampala-market reference, not a national KFC point-of-sale feed.

- Menu prices and availability may change by branch and date.
- Menu item names, meal contents, modifiers, SKUs, and current prices require franchise/POS confirmation.
- The offers view presents editorial menu highlights, not verified live discounts.
- The source snapshot, price disagreements, image coverage, and refresh rules are documented in [Menu catalogue provenance](docs/menu-catalogue-provenance.md).

## Media, brand assets, and usage rights

The current hero manifest contains seven distinct high-resolution images. Three additional approved high-resolution originals are still required to complete the ten-slide target. The menu grid uses distinct product-matched photographs where a usable match is present; missing images are not replaced with generic food photography.

Some referenced assets originate from KFC Global media resources, product/CDN sources, and third-party restaurant photography. A publicly reachable image or logo file is not a licence to copy, modify, publish, or commercially exploit it. KFC Global’s media library describes restrictions for approved KFC brand use; separate approval may be required for franchise, partner, or independent concept use.

**Before publication or commercial use:** obtain written permission for every KFC mark, logo, photograph, font, and third-party asset; use approved high-resolution masters; and retain any required attribution. See [Media and map strategy](docs/media-strategy.md) and [LICENSE](LICENSE).

## Location accuracy and branch data

The working branch dataset in **src/data/branches.json** contains 28 records. Twenty-two have map coordinates; six have no coordinates and cannot appear as map pins. Seven of the mapped records are explicitly marked as approximate. These values are a research working set, not a franchise-certified store directory or surveyed entrance dataset.

The device-location control:

1. Runs only after the visitor selects the location action and grants browser permission.
2. Requests a high-accuracy Geolocation API update with a zero-millisecond cache age.
3. Ignores invalid or stale updates, including results more than ten seconds old.
4. Accepts only a device-reported horizontal accuracy of **2.0 metres or better**.
5. Waits up to 90 seconds and rejects the position if the threshold is not reached; it does not deliberately fall back to a less accurate Geolocation API result or IP lookup.
6. Sends an accepted origin to the configured public OSRM service to compare mapped branch routes.

A website cannot force the browser or operating system to use GNSS satellites only. The Geolocation API is source-agnostic: the operating system may combine satellite, Wi-Fi, cellular, Bluetooth, or other positioning signals, and the browser does not reveal the source. “≤ 2 m” therefore means the reported uncertainty value passed the application gate; it does not prove the physical position is within two metres.

Branch destination quality is separate from the visitor’s origin accuracy. A precise origin cannot correct an approximate branch pin. The current nearest-branch result compares only the 22 mapped records, not every KFC in Uganda. Confirm the complete branch list and survey each storefront entrance before using the locator for operational navigation.

## External services and data boundaries

| Service or source | Current purpose | Important limitation |
|---|---|---|
| OpenStreetMap tile service | Map background tiles | Public tile service; follow the tile usage policy and attribution requirements |
| Nominatim | Visitor-submitted neighbourhood, road, or landmark search | Search text is sent to an external provider; public service is not a production SLA |
| OSRM public demo service | Route matrix, road distance, and estimated driving duration | Origin and destination coordinates are sent to the service; no live-traffic guarantee or production SLA |
| Image/CDN hosts | Brand, menu, and editorial imagery | Public availability does not grant reuse rights |
| Google Fonts | Barlow Condensed and Source Sans 3 typefaces | External font request and upstream font terms apply |

The current map integrations are demonstrators. A real customer service would need franchise-approved providers, commercial terms, service-level commitments, privacy review, capacity planning, and monitoring.

## JavaScript-disabled experience

The build creates static HTML for the menu listing and numbered menu pages (12 products per page), photo-backed product detail pages, and the editorial offers page, including the available localized route variants. Ordinary links and numbered pagination remain usable without JavaScript; all 95 product links appear exactly once across the eight menu pages.

The following remain JavaScript-dependent: live search, category filtering, map interaction, device geolocation, theme switching, language switching, basket controls, and the demonstration checkout. The static pages identify functions that are unavailable in the no-JavaScript view; they do not pretend to provide a live ordering service.

## Routes and page map

| Route | Purpose |
|---|---|
| **/** | Home and concept introduction |
| **/menu/** | Photo-backed menu catalogue |
| **/menu/page/:page/** | Numbered menu pages |
| **/menu/:slug/** | Photo-backed product detail |
| **/offers/** | Editorial menu highlights, not live promotions |
| **/locations/** | Branch directory, map, and location tools |
| **/story/** | Colonel Sanders and KFC Uganda story |
| **/checkout/** | Demonstration basket and checkout journey |
| **/account/** | Illustrative account and rewards concept |
| **/legal/** | Draft customer policy index |
| **/privacy/**, **/terms/**, **/cookies/** | Draft privacy, terms, and cookie notices |
| **/delivery/**, **/refunds/**, **/allergens/** | Draft delivery, refund, and allergen notices |
| **/accessibility/**, **/legal-notice/** | Website accessibility and brand/legal notices |
| /lg/* | Partial Luganda route scaffold; not complete translation |

The Luganda route structure and a small navigation dictionary exist, but body copy, product descriptions, forms, metadata, policy content, and accessibility strings are not fully translated or native-speaker reviewed. Do not present the localized routes as launch-ready.

## Design and accessibility approach

Interior page headings are centred and concise; the home page retains its editorial alignment. Mobile navigation is a compact row in normal document flow, and menu filters do not cover products while scrolling. The interface uses a restrained KFC-inspired palette, responsive typography, custom CSS, and three appearance modes: System, Light, and Dark. The component set includes semantic page landmarks, a skip link, labelled fields, visible keyboard focus, status announcements, keyboard-operable links and buttons, reduced-motion styling, and an independent branch directory alongside the interactive map.

The accessibility target is **WCAG 2.2 AA**. That is a design target only. No certification or complete conformance claim is made. Manual keyboard and assistive-technology testing, contrast measurement, reflow/zoom checks, and map/dialog review remain necessary. See [Accessibility statement and review checklist](ACCESSIBILITY.md).

## Security and privacy summary

- The current product is a client-side concept with no application server, database, authentication provider, or server-side customer records.
- The basket, selected branch, fulfilment choice, and delivery address are held in browser application state. Theme and locale preferences use browser local storage.
- The account form is demonstrative and does not submit or retain the entered email address.
- The checkout uses a local mock adapter and returns a demonstration receipt only. No order, payment, or delivery request is sent to KFC.
- Device coordinates are requested only after visitor action. Accepted coordinates are sent to the public route service; manually submitted place-search text is sent to Nominatim.
- Response headers include a Content Security Policy, frame restrictions, MIME-sniffing protection, referrer policy, transport security, and a restrictive Permissions Policy. The effective browser policy still requires CSP console verification before release.

See [SECURITY.md](SECURITY.md) for the implemented controls, data flows, known limitations, and responsible disclosure guidance.

## What must be resolved before a real launch

This concept is not production-ready as a KFC customer service. At minimum, a franchise-approved release would require:

1. Written franchise, brand, trademark, logo, photography, and content permissions.
2. A verified national branch directory, confirmed operating details, and surveyed entrance coordinates.
3. An approved product/SKU catalogue, ingredients and allergen matrix, current branch pricing, stock and availability rules.
4. Matching, licensed high-resolution photography for the 27 catalogue records still awaiting a product-specific image, plus three approved hero images.
5. Real ordering, POS, inventory, delivery, identity, rewards, and payment integrations, with server-side validation and transaction controls.
6. An identified data controller, approved privacy notices, retention schedule, customer support channels, and applicable legal review.
7. A contracted mapping/geocoding/routing service and a clear location-data governance model.
8. Complete Luganda translation with professional and native-speaker review.
9. Independent security testing, full browser QA, accessibility testing with people using assistive technologies, and operational acceptance by the franchise owner.

No live integration, approval, licence, or operational commitment is implied by this repository.

## Repository guide

| Location | Responsibility |
|---|---|
| **src/App.jsx** | Route map, lazy-loaded page composition, and locale synchronisation |
| **src/pages/** | Home, menu, product, offers, locations, story, checkout, account, and policy pages |
| **src/components/** | Shared layout, brand, menu, branch, media, checkout, and interface components |
| **src/data/** | Structured menu, branch, and offer reference datasets |
| **src/assets/mediaManifest.js** | Image sources, responsive image variants, and media rights note |
| **src/services/api.js** and **src/services/mockApi.js** | Explicit mock-only ordering boundary |
| **src/store/** | Browser-session state for the basket, selected branch, fulfilment, and locale |
| **scripts/generate-pages-metadata.mjs** | Static catalogue pages, page metadata, sitemap, robots output, and CSP hash generation |
| **public/_headers** | Browser response security headers and Content Security Policy |
| **docs/menu-catalogue-provenance.md** | Data sources, catalogue coverage, price conflicts, and refresh process |
| **docs/media-strategy.md** | Media permissions, image coverage, map accuracy, and external map-service notes |
| **SECURITY.md** | Security posture and vulnerability reporting |
| **ACCESSIBILITY.md** | Accessibility target, included practices, known gaps, and feedback route |
| **LICENSE** | Proprietary project terms and third-party rights exclusions |

## Project documentation

- [Security policy](SECURITY.md)
- [Accessibility statement](ACCESSIBILITY.md)
- [Project licence and third-party rights](LICENSE)
- [Menu catalogue provenance](docs/menu-catalogue-provenance.md)
- [Media and map strategy](docs/media-strategy.md)
- [Language toggle diagnosis and fix](docs/language-toggle-diagnosis.md)
- [Locations layout and performance refinement](docs/locations-and-performance-refinement.md)

---

**Concept statement:** This is a proposed design for discussion and evaluation. It must not be represented as the official KFC Uganda website or used as a live ordering, payment, rewards, or customer-information service without written authorisation and the operational work described above.
