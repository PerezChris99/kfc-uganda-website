# Menu catalogue data provenance

Snapshot: 29 December 2026. This is a composite menu reference for the Kampala concept site, not an official nationally complete KFC point-of-sale feed.

## Sources
- [KFC Uganda official site](https://kfc.ug/) — official brand and category context; branch prices and availability vary.
- [KFC Uganda on Glovo (Kampala)](https://glovoapp.com/en/ug/kampala/stores/kfc-kpa1) — current merchant product listings, prices and product photos reviewed on 29 Dec 2026. A marketplace listing, not a nationwide POS feed.
- [FastFoodsMenu KFC Uganda]( https://fastfoodsmenu.com/kfc-menu-prices-in-uganda/) — secondary reference, retrieved 29 Dec 2026.
- [VibenCare KFC Victoria Mall menu](https://vibencare.com/explore/uganda-places/kfc-victoria-mall-entebbe-wakiso) — branch-specific secondary reference, retrieved 29 Dec 2026.
- User-provided menu brief — rows that could not be independently matched are marked user_supplied_unverified.

## Price conflicts
The data ledger preserves conflicts including 9-piece chicken (55k–56k), 12-piece bucket (69k–71k), 15-piece (85k–86k), 18-piece (98k–100k), Bargain Bucket (69k–70k), Kentucky Bucket (74.5k–75k), Colonel Bucket Feast (80.5k–81k), Nyama Nyama burger/meal (27k–30k / 34k–37k), and Chicken Lunch Box (26k–36k). Glovo Kampala is the primary current marketplace value, while alternatives remain attached to individual records.

## Image coverage
Every product card requires a distinct verified image URL. The photos added to product records are individual Glovo merchant thumbnails (320×320), with no duplicate URLs. Records without an individually matched image remain visible in the “awaiting distinct verified photography” disclosure and are withheld from the visual grid.

The hero source assets currently contain **7 distinct high-resolution images wider than 1,920px**, not 10. Three additional approved master photos are required to satisfy the ten-slide requirement. The existing small Glovo product thumbnails are not enlarged or misrepresented as HD hero photographs.

## Refresh procedure
1. Confirm the selected KFC branch and open its current merchant menu.
2. Record a retrieval date and exact source URL for every changed price.
3. Verify item name, description and variant structure before updating the record.
4. Store conflicts in `alternativePriceSources` and show `priceRange`; never overwrite conflicts silently.
5. Mark user-only values as unverified with `source.url: null`.
6. Add only unique, product-matched image URLs that load successfully.
7. Run lint, unit, browser, accessibility and responsive checks before release.
