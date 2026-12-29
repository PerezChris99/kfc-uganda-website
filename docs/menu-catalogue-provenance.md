# Menu catalogue provenance and media audit

Snapshot: 29 December 2026. This is a composite KFC Uganda menu reference for the Kampala concept site, not an official nationally complete KFC POS feed.

## Sources
- [KFC Uganda official site](https://kfc.ug/) — official category context; availability and prices vary by branch.
- [KFC Uganda on Glovo (Kampala)](https://glovoapp.com/en/ug/kampala/stores/kfc-kpa1) — current merchant marketplace listings, prices, descriptions and product photos reviewed 29 Dec 2026. It is not a national KFC POS feed.
- [FastFoodsMenu — KFC Uganda prices](https://fastfoodsmenu.com/kfc-menu-prices-in-uganda/) — secondary price reference.
- [VibenCare — KFC Victoria Mall menu](https://vibencare.com/explore/uganda-places/kfc-victoria-mall-entebbe-wakiso) — branch-specific secondary menu reference.
- User-supplied menu brief — entries without independent corroboration are marked `user_supplied_unverified`.

## Catalogue records

The data ledger contains **95 product and promotion records**, including **61 photo-backed records with unique image URLs**, and **34 records withheld from the card grid because a distinct matching photo could not be verified**.

| Category | Records |
|---|---:|
| Buckets | 3 |
| Sharing | 5 |
| Chicken Pieces | 7 |
| Box Meals | 8 |
| Burgers | 6 |
| Twisters | 3 |
| Streetwise | 16 |
| Wings | 12 |
| Snacks & Sides | 15 |
| Krushers | 5 |
| Drinks | 10 |
| Desserts | 2 |
| Extras | 1 |
| Promos | 2 |
| **Total** | **95** |

Standalone and meal variants for the same product are consolidated into one card wherever the listings support that pairing. Source-backed short product details are stored with those item records; descriptions that cannot be substantiated are omitted.

## Price conflicts retained

| Product | Current Kampala marketplace | Secondary reference(s) | Display treatment |
|---|---:|---:|---|
| 9-piece chicken | USh 56,000 | USh 55,000 FastFoodsMenu | USh 55,000–56,000 |
| 12-piece bucket | USh 71,000 | USh 69,000 FastFoodsMenu | USh 69,000–71,000 |
| 15-piece bucket | USh 86,000 | USh 85,000 FastFoodsMenu | USh 85,000–86,000 |
| 18-piece bucket | USh 100,000 | USh 98,000 FastFoodsMenu | USh 98,000–100,000 |
| Bargain Bucket | USh 70,000 | USh 69,000 FastFoodsMenu | USh 69,000–70,000 |
| Kentucky Bucket | USh 75,000 | USh 74,500 FastFoodsMenu | USh 74,500–75,000 |
| Colonel Bucket Feast | USh 81,000 | USh 80,500 FastFoodsMenu | USh 80,500–81,000 |
| Nyama Nyama burger / meal | USh 30,000 / 37,000 | USh 27,000 / 34,000 FastFoodsMenu | ranges retained |
| Chicken Lunch Box | USh 36,000 | USh 26,000 VibenCare | USh 26,000–36,000 |
| Boxmaster | USh 24,500 / 31,500 meal | USh 23,000 / 30,000 FastFoodsMenu | ranges retained |
| Streetwise combinations | Kampala marketplace and branch references differ | VibenCare/FastFoodsMenu | standalone/meal price ranges retained |

The `price` and `mealPrice` values retain the primary marketplace or listed branch reference for compatibility with the concept basket. The UI shows ranges where sources disagree. This basket is not a live KFC checkout.

## Image coverage

Only product-specific images with unique URLs from the reviewed Glovo product listing are rendered as menu cards. Merchant thumbnails are 320×320 and used for product cards only; they are not hero-grade master photographs. Items without a distinct matching image remain in the data ledger and are listed in the “awaiting distinct verified photography” disclosure.

Seven distinct high-resolution images wider than 1,920px currently exist in the repository. The requested ten-image hero therefore remains **three images short**. Smaller merchant product images have not been artificially upscaled and represented as HD.

## Refresh procedure

1. Select the relevant KFC branch and open its live menu.
2. Record the exact product listing URL and retrieval date for each changed price.
3. Confirm item name, description and variant structure before editing.
4. Preserve disagreements in `alternativePriceSources`, `priceRange` and `mealPriceRange`; never silently overwrite conflicts.
5. Keep unverified user-provided values marked as such, with `source.url: null`.
6. Add only unique matching product photos after confirming they resolve.
7. Run lint, tests, browser, accessibility and responsive checks before release.

The official KFC Uganda site supplies category context but no accessible complete nationwide product/price feed in this review. Branch availability is unknown for this concept catalogue.
