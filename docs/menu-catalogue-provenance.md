# Menu catalogue provenance and media audit

Snapshot: 29 December 2026. This is a composite KFC Uganda menu reference for the Kampala concept site, not an official nationally complete KFC point-of-sale feed.

## Sources
- [KFC Uganda official site](https://kfc.ug/) — category context; prices and availability vary by branch.
- [KFC Uganda on Glovo (Kampala)](https://glovoapp.com/en/ug/kampala/stores/kfc-kpa1) — marketplace listings, prices and product photos reviewed 29 Dec 2026; not a national KFC POS feed.
- [FastFoodsMenu — KFC Uganda prices](https://fastfoodsmenu.com/kfc-menu-prices-in-uganda/) — secondary price reference.
- [VibenCare — KFC Victoria Mall menu](https://vibencare.com/explore/uganda-places/kfc-victoria-mall-entebbe-wakiso) — branch-specific secondary reference.
- User-supplied menu brief — rows without independent corroboration are marked `user_supplied_unverified`.

## Catalogue coverage
The ledger contains 95 product and promotion records. The grid renders 61 product records with 61 distinct product-specific photo URLs. Another 34 records remain in the ledger but are withheld from the visual grid until a matching unique photo is verified.

The build generates static `/menu/` and `/menu/page/N/` documents (including localized routes), static offers, and static detail pages for photo-backed products. Numbered pagination and item links work without JavaScript. Search and category filters remain JavaScript-dependent and are explicitly marked unavailable in the static page.

## Hero-media status
The project contains 7 distinct high-resolution hero images. The requested 10 remains three images short. KFC media-library candidate photos have usage restrictions; they have not been copied into this build without explicit rights approval. Small article thumbnails are not acceptable HD substitutes. Obtain three approved high-resolution master images to finish this item.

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

## Refresh procedure
1. Check the selected branch's current merchant menu.
2. Record the exact source URL and retrieval date for every changed price.
3. Confirm product name, description and variant structure before editing.
4. Preserve disagreements in `alternativePriceSources`, `priceRange` and `mealPriceRange`.
5. Keep user-only estimates marked unverified with `source.url: null`.
6. Add only unique product-matched photos that resolve and have an allowed reuse licence.
7. Run lint, tests, static build, browser, accessibility and responsive checks before release.

## Location accuracy
The locator uses a fresh device Geolocation API watch with `maximumAge: 0` and an acceptance gate of reported horizontal accuracy ≤2.0 m. A website cannot guarantee GNSS-only coordinates because the browser/OS does not expose the underlying position source. The branch destination pins are separate data and several remain approximate; the accepted origin accuracy does not make the branch pins 2 m accurate.
