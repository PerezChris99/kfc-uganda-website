# Mobile-first navigation and product experience

## Mobile navigation
Small viewports use a fixed five-destination iPhone-inspired dock: Home, Menu, Offers, Find us and More. The dock uses safe-area spacing, a translucent KFC-white surface, subtle elevation and KFC-red active state. More opens a native modal bottom sheet for the account/rewards surface, the brand story and the legal hub. Desktop navigation remains in the header.

The basket action is lifted above the dock so the two controls do not overlap. Page content reserves bottom clearance so the fixed dock does not hide the last content or footer links.

## Product presentation
Menu cards use a food-first image stage, a distinct cue derived from existing product tags, product category, concise description, legible UGX reference price and clear actions to view the meal or add it to the basket. The strongest available KFC Uganda/Tictuk photo references are used only where a close product match exists. Items without a matching KFC reference photo retain a designed photo-pending state rather than showing a misleading meal photograph. Public CDN access does not grant commercial reuse rights.

The home page moves featured meal choices immediately below the hero. The three featured cards map to actual items in the curated sample catalogue—Colonel Burger, Lunchbox 2pc and 12 Piece Chicken Bucket—and use matching KFC reference photos. Each card links directly to that item's detail page. They provide a short description, visible reference price and a clear next action. The intended customer journey is appetite → meal discovery → product details → branch → basket. Product pages do not invent portion sizes, extras or modifier prices: those controls must be populated from the selected branch’s approved ordering catalogue.

## Legal pages
The footer exposes the legal hub and each individual page. The set includes privacy, terms, cookies, delivery/pickup, cancellations/refunds, allergens/nutrition, accessibility and brand/legal notice. All are marked as drafts requiring franchise and legal approval. Official operator details, refund windows, retention periods, contact addresses and allergy guarantees are not invented.

## Catalogue navigation\nThe menu is price-sorted and paginated at 12 products per page. React route links and generated static HTML use the same eight-page sequence for the 95-record reference catalogue; all item links remain available without JavaScript. Search and category filters remain JavaScript-dependent.\n\n## Verification still required
- Install, build, lint, unit tests and desktop/mobile Playwright tests.
- Visual checks at 320, 375, 390, 430, 768, 1024 and 1440 CSS-pixel widths, plus real iOS Safari and Android Chrome.
- VoiceOver/TalkBack, keyboard and focus testing for the More sheet, checkout and map.
- Approved product photos and exact product data for all menu SKUs.
- Franchise-approved prices, branch-specific modifiers, nutrition/allergens, brand assets and legal terms.
- Exact store entrance GPS, contracted tile/routing/geocoding provider and traffic/delivery integration.
