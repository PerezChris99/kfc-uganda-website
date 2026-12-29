# Menu catalogue data provenance

Snapshot: 29 December 2026. This is a composite menu reference for the Kampala concept site, not an official nationally complete KFC point-of-sale feed.

## Sources
- [KFC Uganda official site](https://kfc.ug/) — official brand and category context; branch prices and availability vary.
- [KFC Uganda on Glovo (Kampala)](https://glovoapp.com/en/ug/kampala/stores/kfc-kpa1) — current merchant product listings, prices and product photos reviewed 29 Dec 2026. A marketplace listing, not a nationwide POS feed.
- [FastFoodsMenu — KFC Uganda](https://fastfoodsmenu.com/kfc-menu-prices-in-uganda/) — secondary price reference reviewed 29 Dec 2026.
- [VibenCare — KFC Victoria Mall menu](https://vibencare.com/explore/uganda-places/kfc-victoria-mall-entebbe-wakiso) — branch-specific secondary reference reviewed 29 Dec 2026.
- User-provided menu brief — entries without independent corroboration are marked `user_supplied_unverified`.

## Catalogue coverage

The ledger contains **103 product and promotion records**, including **67 unique photo-backed records** and **36 records withheld from the card grid because a distinct matching image was not verified**.

| Category | Records |
|---|---:|
| Buckets | 3 |
| Sharing | 5 |
| Chicken Pieces | 7 |
| Box Meals | 8 |
| Burgers | 6 |
| Twisters | 4 |
| Streetwise | 23 |
| Wings | 12 |
| Snacks & Sides | 15 |
| Krushers | 5 |
| Drinks | 10 |
| Desserts | 2 |
| Extras | 1 |
| Promos | 2 |
| **Total** | **103** |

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
| Streetwise combinations | current Glovo Kampala values | older FastFoodsMenu/VibenCare values | ranges retained on discrepant records |

The numeric `price` and `mealPrice` fields retain the current Kampala marketplace values for compatibility with the existing concept basket. The menu UI uses `priceRange` or `mealPriceRange` where public sources disagree. The basket is not a live KFC checkout.

## Image coverage

Rendered menu cards use individual Glovo merchant product images. Each menu image URL is unique by record. The thumbnails are delivered at 320×320 and are suitable for product cards only; they are not hero-grade masters. Entries without an individually matched image stay in the ledger and appear in the “awaiting distinct verified photography” disclosure rather than receiving a generic or reused picture.

The current project manifest contains **7 distinct high-resolution food images wider than 1,920px**, three short of the requested 10. The 320px merchant thumbnails have not been upscaled and represented as HD. Three additional approved high-resolution assets are required before the ten-slide hero can pass acceptance.

## Refresh procedure

1. Confirm the selected KFC branch and open its current merchant menu.
2. Record the retrieval date and exact listing URL for each changed price.
3. Verify product name, description and variant structure before changing the record.
4. Store conflicting values in `alternativePriceSources` and add a `priceRange`; never silently discard differences.
5. Mark uncorroborated user entries as `user_supplied_unverified` with `source.url: null`.
6. Add only unique, product-matched image URLs after checking that they resolve.
7. Run lint, unit, browser, accessibility and responsive checks before release.

The official KFC Uganda site confirms category context but does not provide an accessible, complete national product/price feed in this research session. Branch availability therefore remains unverified in this concept catalogue.
