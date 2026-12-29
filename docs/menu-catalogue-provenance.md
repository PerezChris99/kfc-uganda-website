# Menu catalogue provenance and media audit

Snapshot: 29 December 2026. This is a composite KFC Uganda menu reference for the Kampala concept site, not an official nationally complete KFC POS feed.

## Sources
- [KFC Uganda official site](https://kfc.ug/) — official brand/category context; prices and availability vary by branch.
- [KFC Uganda on Glovo (Kampala)](https://glovoapp.com/en/ug/kampala/stores/kfc-kpa1) — current merchant marketplace catalogue, prices and item photos reviewed 29 Dec 2026. This is not a national KFC POS feed.
- [FastFoodsMenu — Uganda KFC prices](https://fastfoodsmenu.com/kfc-menu-prices-in-uganda/) — secondary reference.
- [VibenCare — KFC Victoria Mall menu](https://vibencare.com/explore/uganda-places/kfc-victoria-mall-entebbe-wakiso) — branch-specific secondary reference.
- User-supplied menu brief — entries not independently corroborated are marked `user_supplied_unverified`.

## Catalogue records

The ledger contains **96 product and promotion records**, including **62 photo-backed records with unique image URLs**, and **34 records withheld from the card grid because a distinct matching image could not be verified**.

| Category | Records |
|---|---:|
| Buckets | 3 |
| Sharing | 5 |
| Chicken Pieces | 7 |
| Box Meals | 8 |
| Burgers | 6 |
| Twisters | 4 |
| Streetwise | 16 |
| Wings | 12 |
| Snacks & Sides | 15 |
| Krushers | 5 |
| Drinks | 10 |
| Desserts | 2 |
| Extras | 1 |
| Promos | 2 |
| **Total** | **96** |

True Streetwise standalone/meal variants have been folded into one product record where the current/secondary listing associates them with the same product configuration.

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
| Streetwise combinations | marketplace and branch references differ | VibenCare/FastFoodsMenu | variant ranges retained |

The `price` and `mealPrice` values are the current Kampala marketplace snapshot for compatibility with the concept basket. The UI shows ranges where public sources disagree. The basket is not a live KFC checkout.

## Image coverage

Only product-specific images with unique URLs from the reviewed Glovo product listing are rendered as menu cards. Merchant thumbnails are 320×320 and used for product cards only; they are not hero-grade master photographs. Items without a distinct matching image remain in the data ledger and are listed in the “awaiting distinct verified photography” disclosure.

Seven distinct high-resolution images wider than 1,920px currently exist in the repository. The requested ten-image hero therefore remains **three images short**. Smaller merchant product images have not been artificially upscaled and represented as HD.

## Refresh procedure

1. Select the relevant KFC branch and open its live menu.
2. Record the exact product listing URL and retrieval date for each price change.
3. Confirm product name, description and variant structure before editing a record.
4. Preserve disagreements in `alternativePriceSources`, `priceRange` and `mealPriceRange`; never silently overwrite a conflicting source.
5. Keep unverified user-provided values marked as such, with `source.url: null`.
6. Add only unique matching product photos that resolve successfully.
7. Run lint, tests, browser, accessibility and responsive checks before approving a release.

The official KFC Uganda website supplies category context but no accessible complete nationwide product/price feed in this review. Branch availability is unknown for this concept catalogue.
