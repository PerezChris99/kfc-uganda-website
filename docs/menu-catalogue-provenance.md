# Menu catalogue provenance and media audit

Snapshot: 29 December 2026. This is a composite KFC Uganda menu reference for the Kampala concept site, not an official nationally complete KFC point-of-sale feed.

## Sources
- [KFC Uganda official site](https://kfc.ug/) — category context; prices and availability vary by branch.
- [KFC Uganda on Glovo (Kampala)](https://glovoapp.com/en/ug/kampala/stores/kfc-kpa1) — marketplace listings, prices and product photos reviewed 29 Dec 2026; not a national KFC POS feed.
- [FastFoodsMenu — KFC Uganda prices](https://fastfoodsmenu.com/kfc-menu-prices-in-uganda/) — secondary price reference.
- [VibenCare — KFC Victoria Mall menu](https://vibencare.com/explore/uganda-places/kfc-victoria-mall-entebbe-wakiso) — branch-specific secondary reference.
- User-supplied menu brief — rows without independent corroboration are marked `user_supplied_unverified`.

## Catalogue coverage
The ledger contains 95 product and promotion records. The full menu is sorted by displayed minimum reference price and paginated at 12 products per page (eight pages; 11 products on the final page). React navigation and generated no-JavaScript pages use the same ordering; category and search filters narrow the same price-sorted list. There are 68 distinct product-photo URLs and 27 records still awaiting a verified, unique match. The new matches cover 9-piece chicken bucket, Mega Wing Box, Chicken Bites 8 pcs, Boxmaster, 3 Crispy Strips, 4 Sticky/Dunked Wings and Mango Krusher. Several use official KFC sources from other markets where the product itself is the same; their market origin is recorded in each item's `imageSource`.

The build generates eight static menu pages (including localized equivalents), static offers, and static detail pages for all products. Every item appears exactly once in the no-JavaScript catalogue; search and category filtering remain JavaScript-dependent and are explicitly marked unavailable on static pages.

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


## Product photography update — 29 Dec 2026
Seven unique product-matched images were added to reduce the unmatched-photo set from 34 to 27. The latest catalogue contains 68 distinct image URLs for 95 records, with 27 products still using an explicit photo-pending treatment. Image hosts added to the CSP are the official KFC regional asset host and the KFC Uganda social-media image host. Cross-market images are recorded transparently rather than presented as Uganda-specific photographs. Their reuse rights must still be confirmed before commercial/public brand use. The remaining 27 products are intentionally not assigned unrelated or duplicate images.
