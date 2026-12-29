# Mobile-first navigation and product experience

## Mobile navigation
The compact viewport uses a five-destination iPhone-inspired bottom dock: Home, Menu, Offers, Find us and More. The dock uses safe-area spacing, a translucent KFC-white surface, subtle elevation and KFC-red active state. “More” opens a native modal bottom sheet for the account/rewards surface, brand story and the legal hub. Desktop navigation remains in the header.

The basket bar is lifted above the dock so the two controls do not overlap. Content has bottom clearance to avoid being hidden behind the fixed dock.

## Product presentation
Menu cards use a food-first image stage, a distinct badge based on the product's existing tags, category context, concise product description, legible UGX price and two clear actions: customise or add. The strongest known KFC Uganda/Tictuk image references are reused for hero and menu visuals. Items without an approved matching image retain a designed pending-photo state rather than showing a misleading photograph of a different meal.

The home page moves meal discovery directly below the hero. Featured offer cards explain the product, price reference and route into the menu. The journey is designed to move from appetite to choice to branch to basket, without implying live availability or inventing delivery costs.

## Legal pages
The footer exposes the legal hub and individual policy links. The legal set includes privacy, terms, cookies, delivery/pickup, cancellations/refunds, allergens/nutrition, accessibility and brand/legal notice. All pages are marked as drafts requiring franchise and legal approval. Unknown official operator details, refund windows, retention periods, contact addresses and allergy guarantees are not fabricated.

## Release verification still required
- Build, lint, unit and browser tests.
- Visual checks on real iOS Safari and Android Chrome at 320, 375, 390, 430, 768, 1024 and 1440 CSS-pixel widths.
- VoiceOver/TalkBack and keyboard testing for the bottom sheet and route map.
- Approved product photos, food descriptions, SKU prices, legal policies, operator contact, terms and brand guidelines.
- Exact store entrance coordinates, contracted tile/routing/geocoding provider and traffic/delivery service.
