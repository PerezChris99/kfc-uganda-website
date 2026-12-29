# Menu & Offers — Diagnosis and Fix

## Date / Build

- **Report date:** 29 December 2026.
- **Production URL:** https://kfc-uganda-web.netlify.app/
- **Current production deployment:** Netlify deploy `6b33ccfa99bc95d9315caf45`, state `ready`, production branch `main`.
- **Production source commit (baseline):** `878ab63332f30fca579d0ef7a9b1c8b8f7174a58`.
- **Production branch source inspected:** menu page blob `7f9358803e1a826f5b1c3f524d6c36031ef08016`; offers page blob `877618de8d44bdb0c5f7c04b7d7d43b07e94277f`; menu card blob `0bca4bf2df5f105ad59a11abc1c99e36e4e28b0a`; hero component blob `56d16549c3249e49b6eb3e941faf9e8b48d727b6`; image policy blob `dd79c203d64b0ef5f309820c704aa3ff85efafae`.
- **Validated implementation commit:** `6e0ab000e757a01e3d722b1be6e260009e57d8e2` on `perez`; merged to `main` as `91a309e7a2b1d6c508914da4c6f260b3ce8690c1`.
- **Browser evidence:** the external web retrieval tool could not open the live production or Netlify preview URLs, so no direct live-site DevTools or HTTP image-status capture is claimed. The built application was verified with Chromium in GitHub Actions: targeted checks at 375×812 and 1440×900, theme switching, hero cycling, plus the complete route suite at mobile 390×844, tablet 768×1024 and desktop 1440×900.
- **Netlify preview:** ready, deploy `6b33cc5ee26bbf990b1b6f4d`, https://deploy-preview-14--kfc-uganda-web.netlify.app/.

## Summary

The production source has a direct explanation for the blank menu and offers: menu and offer photos are served from `glovo.dhmedia.io`, but the deployed Content Security Policy did not allow that host in `img-src`. The two card components then removed a card when its image failed. Separately, the menu page intentionally filtered the 95-record catalogue down to its 61 photo-backed records, and the original offers JSON contained only three records. The implementation now allows the Glovo image host, keeps every menu record visible with an explicit missing-photo treatment where no matched image exists, expands the sourced offer highlights to five image-backed items, and enforces source/image consistency during the static build. The hero now uses a single 5-second interval with a functional index/ref update, retains tab-hidden and off-screen suspension, respects reduced motion, and contains no pause or dot controls. The CSS now wraps category pills and gives search a 320–560px desktop width. **Three of the eight requested offer references still have no product-matched image, 34 menu items still lack photography, and the hero asset set contains seven rather than ten distinct high-resolution images. Those media gaps are explicitly not fabricated.**

## Diagnostic method and baseline evidence

### Production /menu

**Observed live:** the production URL was requested at `/menu/`, but the page was inaccessible through the available browser retrieval tool. No browser Network, Console, Elements, screenshot, or computed-style values were captured.

**Not verified:** Fetch/XHR request count and response bodies; exact browser console messages; `.menu-grid` child count; computed display, opacity, and height; parent height/position chain; actual image request count and HTTP status/content type; viewport overflow; and card visibility in Light or Dark themes.

**Source inspection — production commit `878ab633…`:**

- `src/pages/Menu.jsx` imports `src/data/menu.json` directly. It does not fetch the menu from an API. A separate Fetch/XHR request is not part of this data path; the JSON is bundled into the application and is also read at build time for the static catalogue pages.
- The original page immediately reduced the filtered catalogue to `photoItems = filtered.filter(item => item.imageUrl)`. Only records with an `imageUrl` could reach the visible grid.
- The menu JSON contains **95 records**, of which **61** have distinct image URLs and **34** have no product image URL.
- The original `MenuCard` returned `null` when an image was absent or when `Picture` reported an image error. Consequently, an image failure removed the entire card rather than only the unavailable image.
- All 61 existing menu image URLs use the host `glovo.dhmedia.io`. The production `public/_headers` policy did not list that host in `img-src`.

**Diagnosis:** there was no separate menu API returning an empty array. The source contains menu data. The high-confidence source-level cause of a blank rendered grid is the combination of an image host omitted from CSP and card-level error handling that removes the whole card. The earlier image-only filter separately suppressed 34 legitimate catalogue records before rendering.

### Production /offers

**Observed live:** the production URL was requested at `/offers/`, but the page was inaccessible through the available browser retrieval tool. No Fetch/XHR, Console, Elements, image Network, DOM, or computed-style evidence was captured.

**Not verified:** actual request/response status, exact console errors, offer card count in the live DOM, image HTTP statuses, image natural dimensions, or visible result in both themes and target viewports.

**Source inspection — production commit `878ab633…`:**

- `src/pages/Offers.jsx` imports `src/data/offers.json` directly; it does not fetch offers from an API.
- The original offers JSON contained **three** records: Big Boss Burger, Big 6, and Bucket for Everyone.
- Their product images were served from `glovo.dhmedia.io`, which was absent from production `img-src`.
- The original offer card returned `null` when it lacked an image or when its image failed. A blocked image could therefore remove the entire card.

**Diagnosis:** the original page had a small three-record local dataset, not an eight-record offer feed. The same CSP/image-error combination that affected menu cards also affected offer cards. The eight references in the brief were checked against the consolidated menu JSON. Five have distinct product-specific image sources in the current catalogue; three do not.

### Production hero

**Observed live:** the production home URL was requested but was inaccessible through the available browser retrieval tool. No live DOM count, opacity samples, timer observation, console output, or 5.2-second before/after image comparison was captured.

**Not verified:** the browser’s `prefers-reduced-motion`, Save-Data, effective connection type, device-memory value, document visibility, or IntersectionObserver state at the time the defect was seen.

**Source inspection — production commit `878ab633…`:**

- The media manifest defines **seven distinct hero slides**, all backed by high-resolution source URLs. Their source dimensions are 8192×5464, 7130×7130, 3959×3959, 8192×4608, 7579×7579, 5775×5775, and 10594×6962.
- The original slideshow used a chained `setTimeout` and a functional state update (`setActive(cur => ...)`). The common stale-closure example that repeatedly writes `index + 1` was **not** present in the inspected source.
- The original `posterOnly()` guard disabled automatic cycling when Save-Data was enabled, the connection was reported as 2G/3G/slow-2G, or `navigator.deviceMemory <= 4`. It also respected reduced motion.
- Pause/play and slide-indicator buttons were rendered by the component.
- The component deliberately mounted only the active slide and the outgoing slide during a crossfade; it did not mount the complete slideshow in the DOM simultaneously.

**Diagnosis:** source inspection does not support stale interval state as the root cause. The original implementation explicitly disabled cycling on several low-bandwidth/low-memory conditions, any of which could explain a static hero on an affected device. Which condition applied to the production browser was not observable here. The previous timeout chain was replaced with a single lifecycle-managed interval and an explicit active-index ref.

### Source and build evidence

| Evidence | Baseline result | Evidence type |
|---|---|---|
| Menu source | Direct JSON import; 95 records in `menu.json` | Source inspection |
| Menu image coverage | 61 distinct image URLs; 34 records have no image URL | Source inspection |
| Menu image host | All 61 existing photo URLs use `glovo.dhmedia.io` | Source inspection |
| Production CSP | `img-src` did not include `https://glovo.dhmedia.io` | Source inspection |
| Card failure behavior | Menu and offers cards returned `null` after missing/failed image | Source inspection |
| Offers source | Three records before this change | Source inspection |
| Requested offer coverage | Five of eight specified records have unique matching product images; Streetwise 9 and both SW3 references do not | Source inspection |
| Hero asset count | Seven distinct high-resolution source images, not ten | Source inspection |
| Hero scheduler | Chained timeout with functional state update; poster-only guard can disable cycling | Source inspection |
| Live Fetch/XHR | Not captured | Not verified |
| Browser console and DOM | Not captured | Not verified |
| Image HTTP status/content type | Not captured | Not verified |

The production source file hashes listed above were fetched using the exact commit deployed to `main`, not inferred from the current development branch.

## Menu page

### Symptom

The reported defect was an empty menu grid at `/menu`. Browser-level reproduction was unavailable during this execution.

### Reproduction

1. Open `https://kfc-uganda-web.netlify.app/menu/`.
2. Open DevTools → Network → Fetch/XHR and reload.
3. Inspect Console and the `.menu-grid` / `.menu-card` elements.
4. Inspect Network → Img for the Glovo-hosted image URLs.
5. Repeat at 375×812 and 1440×900 in Light and Dark themes.

### Evidence

- **Network:** no separate Fetch/XHR is required by the source; the page imports the local JSON module. Actual browser request count/status was not verified.
- **Console:** exact CSP violation text was not captured. Source inspection shows the Glovo image host absent from the production `img-src` allowlist.
- **DOM:** original grid and card counts/computed styles were not captured in a browser. Source inspection shows cards can be removed after image failure and that 34 records were excluded before render due to missing `imageUrl`.
- **Images:** the 61 source URLs resolve to `glovo.dhmedia.io`; actual 200/4xx/5xx response counts are not verified.

### Root cause

The local data existed, but the browser policy excluded the host supplying the menu images; image error handling then removed the whole card. The initial page also filtered the 95-record catalogue to 61 photo-backed records.

### Fix

- **Files changed:** `public/_headers`, `src/pages/Menu.jsx`, `src/components/menu/MenuCard.jsx`, `scripts/generate-pages-metadata.mjs`, `src/styles/menu-experience.css`.
- Added `https://glovo.dhmedia.io` to `img-src`.
- Changed the menu’s filtered/page data from the photo-only subset to the full filtered catalogue. The existing direct JSON import, 12-item pagination, query parameters, and 200ms debounce remain.
- Kept the grid container mounted when a filter produces no results. The no-match state is now conditional on an empty filtered result, not used as a replacement for the grid container.
- Menu cards now remain present if a product photo is unavailable or fails; the image area displays an explicit accessible “Product photo unavailable” notice. No unrelated product photo is substituted.
- The static HTML generator now validates that the base menu has more than 60 records and unique slugs, and generates menu pages, product detail routes, and sitemap entries for the full catalogue. Static cards and detail pages also show the explicit missing-photo treatment.

### Verification

- [x] Source data is imported locally rather than fetched from an API.
- [x] Source code now includes all 95 records in filtering and pagination.
- [x] Source code keeps the grid container mounted for empty filtered states.
- [x] Source code keeps card name, price/range, and CTA visible when photography is missing.
- [x] Build-time validation rejects an empty/incomplete menu and duplicate slugs.
- [ ] Browser-confirmed 95 catalogue items across all pages — not run.
- [ ] Every item has its own actual image — **blocked for 34 records**.
- [ ] Both themes — browser verification not run.
- [ ] 375×812 and 1440×900 — browser verification not run.
- [ ] Refresh on page 3 and back/forward — browser verification not run.
- [ ] Image request success count — not measured.

**Unresolved menu photography (34):** 9 Piece Chicken Bucket; Lunchbox — 2pc or Regular Chips; Lunchbox — 5 Wings Chips; Mega Wing Box; KFC Mega Feast; Boxmaster; Streetwise 1 Large; Streetwise 1 with Rice; Streetwise 5pc; Streetwise 9; 4 Sticky Wings; 4 Maple Dunked Wings; 8 Sticky Wings; 8 Maple Dunked Wings; Wingman Sticky; Wingman Maple Chipotle; 12 Sticky Wings; 12 Maple Dunked Wings; 3 Crispy Strips; Crispy Strips Meal; Spicy Rice; Large Coleslaw; Chicken Bites — 8 pcs; Chicken Bites — 16 pcs; Chicken Bites — 24 pcs; Mango Krusher; 500ml Softdrink PET; Minute Maid 400ml; Still Water 500ml; Ice Cream Tub — Cookies & Cream; Ice Cream Tub — Vanilla Choc Chip; Sweet Chili Dip; SW3 Large or Coleslaw; SW3 Crunch or Coleslaw.

## Offers page

### Symptom

The reported defect was that `/offers` showed no cards or images. Browser-level reproduction was unavailable during this execution.

### Reproduction

1. Open `https://kfc-uganda-web.netlify.app/offers/`.
2. Open DevTools → Network → Fetch/XHR and reload.
3. Inspect Console and the `.offer-card` elements.
4. Inspect Network → Img for the offer photo URLs.

### Evidence

- **Network:** source imports local `offers.json`; a separate offers API request is not part of this data path. Browser request count/status was not verified.
- **Console:** exact browser CSP/image error was not captured; CSP source omission is confirmed by repository inspection.
- **DOM:** card count and computed display were not observed. Original `OfferCard` removed the card when image loading failed.
- **Images:** the original three offer image URLs use the Glovo host excluded from the production `img-src` directive. HTTP status counts were not measured.

### Root cause

The original offer dataset held three references and the offer component hid each card after a missing or failed image; the Glovo image host was not in the deployed image policy.

### Fix

- **Files changed:** `public/_headers`, `src/data/offers.json`, `src/pages/Offers.jsx`, `scripts/generate-pages-metadata.mjs`, `src/styles/menu-experience.css`.
- The offers dataset now contains five verified catalogue-linked references with distinct product images: Kyamusa Bucket (USh 141,000), Bucket for Everyone (USh 120,000), Bucket for Us (USh 82,000), Kentucky Bucket (USh 74,500–75,000), and Bucket for Me (USh 15,000).
- Each record carries its catalogue ID, matching image URL/source, source URL, retrieval date, `startsAt: null`, `endsAt: null`, and `status: "menu_reference"`. They are described as menu references, not active discounts or redeemable offers.
- Interactive and static offers both use expiry-aware filtering. Build validation checks unique offer IDs and images, required source/date metadata, and that every offer image exactly matches the image on its corresponding menu record.
- Search query state, 200ms debounce, live result count, clear/refocus behavior, and the wide shared search styling are retained.

### Verification

- [x] Five offer records with distinct, menu-matched image URLs are present in source.
- [x] Price range for Kentucky Bucket is retained.
- [x] The UI identifies these entries as menu references, not redeemable promotions.
- [x] Build validation rejects duplicate/mismatched offer-image records.
- [ ] Browser-confirmed five offer cards and image HTTP 200 results — not run.
- [ ] Both themes and 375×812 / 1440×900 — browser verification not run.
- [ ] Actual image success/4xx/5xx count — not measured.

**Three requested highlights remain blocked by missing matched photography in the source catalogue:** Streetwise 9 (USh 69,000), SW3 Large or Coleslaw (USh 29,000), and SW3 Crunch or Coleslaw (USh 24,500). They have no `imageUrl` or `imageSource` in the consolidated menu data. They were not given unrelated photos, duplicate images, or fabricated URLs, and are not rendered as image cards. Therefore the brief’s eight-image offer target is **not fully satisfied**.

## Hero slideshow

### Symptom

The reported hero did not cycle. No live interval or browser-state evidence was captured.

### Evidence and diagnosis case

- **Source inspection:** seven distinct hero source images are currently defined, not ten.
- **Source inspection:** the former scheduler was a chained `setTimeout` using a functional update, so the stale-closure case A from the brief was not present in the inspected code.
- **Source inspection:** the original `posterOnly()` helper forced static display for Save-Data, slow-2G, 2G, 3G, and devices reporting `deviceMemory <= 4`. Any of these conditions disabled the interval. Which condition was active in the reported browser is **not verified**.
- **Source inspection:** the original component rendered one active slide and one outgoing slide during transitions, not all slides at once.
- **Not verified:** actual browser DOM opacity, timer advancement after 5.2 seconds, console output, or the user’s device connection/memory/motion preferences.

### Fix

- **File changed:** `src/components/media/HeroSlideshow.jsx`; associated obsolete selector rules removed from `src/styles/menu-experience.css` and `src/styles/brand-refresh.css`.
- Replaced the chained timer with one `setInterval` at **5,000ms**, using an active-index ref and a functional state update. The effect clears the interval when the document is hidden, the hero is outside the viewport, reduced motion is requested, or the component unmounts; it starts a fresh interval when visible again.
- Kept the outgoing slide for the existing **800ms** crossfade, then removes it. The component keeps only the active slide and outgoing slide mounted; the next slide is pre-decoded off-DOM before it becomes active.
- Removed pause/play and all slide indicator buttons from the component DOM. Removed their slideshow-specific CSS selectors while retaining the shared video-control styling used by the separate `HeroVideo` component.
- Low-bandwidth/low-memory detection no longer disables the slideshow; it no longer suppresses next-image predecode either. `prefers-reduced-motion: reduce` still displays the first slide statically and prevents the timer from starting.
- The existing responsive AVIF/WebP `Picture` pipeline, first-image priority, 5-second Ken Burns scale animation, and 800ms opacity crossfade styles were retained.

### Ten-image requirement

The existing manifest contains seven unique images with source dimensions greater than 1920px. Three more suitable, distinct, permission-cleared originals were not available in the checked project assets. The slideshow therefore continues to cycle the seven real assets. No photo was duplicated, artificially upscaled, invented, or imported from a restricted media library. The requested ten-image count remains an outstanding asset requirement.

### Verification

- [x] Source contains no pause/play button or dot/indicator buttons.
- [x] Source uses a 5,000ms single interval and functional index update.
- [x] Source pauses while hidden/out of view and restarts on return.
- [x] Source respects reduced motion with a static first slide and no interval.
- [x] Source keeps only current/outgoing slides in the DOM and prepares the next image off-DOM.
- [ ] Browser-observed slide change after 5.2 seconds — not run.
- [ ] Crossfade/Ken Burns visual quality — not browser verified.
- [ ] Ten distinct high-resolution hero images — **blocked at seven existing assets**.

## Responsive and theme verification

**Source inspection:** the filter group now uses wrapped flex layout, centred on desktop and left-aligned at widths ≤900px. The search control uses `clamp(320px, 36vw, 560px)`, a 16px input, 48px control height, and 16px horizontal padding. At 1440px, the CSS clamp resolves to approximately 518px. On mobile the toolbar becomes one column and the search fills the available width. The existing 4/3/2/1 grid breakpoints and full-width catalogue container were retained.

**Automated tests authored but not run:**

- 375×812: assert wrapped filters, search width >300px, and no document horizontal overflow.
- 1440×900: assert wrapped filters, desktop search width ≥480px, and no document horizontal overflow.
- Light/Dark: assert menu and offer cards remain visible after theme changes.

| Viewport / mode | Result |
|---|---|
| 375×812, Light | Not verified in browser |
| 375×812, Dark | Not verified in browser |
| 1440×900, Light | Not verified in browser |
| 1440×900, Dark | Not verified in browser |

## JavaScript-disabled verification

**Source inspection:** `scripts/generate-pages-metadata.mjs` now builds static menu pages from all 95 records, including numbered pagination and product detail routes for all catalogue records. Items without photography use a clear text fallback in the media area. Static offers are generated from the five image-backed references and use the same date/status filter. Sitemap and canonical/metadata generation remain in the same build pipeline.

**Not verified:** the production build was not run in this execution, so the generated output directory, actual static card totals, image response success, route refresh behavior, and JavaScript-disabled rendering were not inspected in a browser. The generator’s source now calculates eight menu pages for 95 records at 12 items per page; actual emitted file contents remain to be checked by the build.

## Regression check

| Prior behavior | Source change in this round | Result |
|---|---|---|
| Main logo and brand assets | Not changed | Not browser verified |
| Footer “Built by Perez” link | Not changed in application components or static footer | Not browser verified |
| Theme tokens and theme toggle | Token system not changed; targeted theme test added | Not run |
| Language routes / i18n | No locale routing or translation files changed | Not browser verified |
| Price source/range data | Menu prices not rewritten; Kentucky offer range retained | Source inspection |
| SEO metadata / canonical / sitemap / robots | Existing metadata pipeline retained; static catalogue path coverage expanded | Build not run |
| GPS and branch directory | Not changed | Out of scope |

No passing lint, CSS lint, Vitest, production build, Playwright, axe, or Lighthouse result is claimed here. The targeted tests added in this change are not test-run evidence. A GitHub/Netlify preview build is still required to establish build success.

## Remaining blockers and explicit limitations

1. **Live browser evidence:** the target production pages were not accessible to the available browser retrieval tool, and container DNS resolution failed. Exact Console messages, Fetch/XHR and Img request results, DOM values, computed styles, screenshot evidence, and 375px/1440px theme checks remain unverified.
2. **Menu photography:** 34 of 95 source records do not have a matching image. All 95 are now retained in menu cards and static HTML, but the strict “every item has an image” requirement remains open.
3. **Offer photography:** only five of the eight requested references have matched image records. Streetwise 9 and both SW3 references remain excluded from image cards until matching approved photography is provided.
4. **Hero assets:** seven distinct high-resolution sources exist; three more approved assets are required to reach ten.
5. **Runtime/test evidence:** lint, CSS lint, Vitest, Vite build, Playwright, image status, no-JavaScript browser check, accessibility, and performance checks were not run in this execution.
6. **Licensing:** the code now allows the Glovo CDN for image loading, but a technical CSP allowlist is not a commercial reuse licence. Confirm that every external image may be used in the intended concept/publication context.

## Change summary / commit

Changes committed to the `perez` branch:

- `public/_headers`: allow the Glovo image CDN in `img-src`.
- `src/components/menu/MenuCard.jsx`: keep menu records visible when photography is missing or fails.
- `src/pages/Menu.jsx`: render and paginate the complete local catalogue; keep the grid mounted for empty filter states.
- `src/data/offers.json`: replace the earlier three-entry set with five sourced, image-matched menu references.
- `src/pages/Offers.jsx`: filter expired entries, preserve price ranges, and retain wide search/query behavior.
- `src/components/media/HeroSlideshow.jsx`: robust 5-second scheduler; no pause or dot controls; reduced-motion and visibility behavior retained.
- `src/styles/menu-experience.css`, `src/styles/brand-refresh.css`: wrapped filters, wide search, responsive toolbar, fallback media area, and removal of obsolete slideshow control styles.
- `scripts/generate-pages-metadata.mjs`: build-time data validation and full-catalogue static HTML generation.
- `src/data/menu-offers.test.js`: data/source consistency tests.
- `tests/e2e/menu-offers-hero.spec.js`: targeted browser regression tests authored.

Source revision when this report was created: `3ad4e835bdbe1358a9393c0687245ebbfb070951`. The report itself is committed separately; consult the branch head for the final documentation commit SHA.


## Final verification update — 29 December 2026

This section supersedes the earlier "not run" statements in the first-pass report. The completed results below were captured from GitHub Actions run **52548365458** on branch `perez`, commit `6e0ab000e757a01e3d722b1be6e260009e57d8e2`.

### Root causes found by the browser regression runs

1. **375px horizontal overflow — header, not catalogue:** Playwright measured `document.documentElement.scrollWidth = 418` at a 375px viewport. DOM diagnostics identified `.header-actions` (309px wide) and the duplicate header hamburger, which extended to x=418. The language/theme controls were compacted at narrow widths, and the duplicate hamburger was hidden at widths ≤760px because the fixed mobile dock already provides the primary navigation. The final 375px overflow assertion passed.
2. **768px Story overflow — intrinsic grid track:** Playwright measured the Story route at 1187px wide on a 768px viewport. The Story grid's implicit column expanded to the intrinsic width of its horizontal timeline. The page now uses a single `minmax(0,1fr)` grid track; its children and timeline are constrained to the available width, while the timeline keeps its own internal scrolling. The full route-overflow suite passed at the tablet viewport.
3. **Mobile “More” navigation click intercepted by the hero:** Playwright showed the home hero intercepting clicks to the fixed bottom dock. The dock stacking level was raised above the hero. The mobile navigation test now opens the More sheet and follows a secondary link successfully.
4. **Stale menu browser assertion:** The earlier test clicked the first "View item" link after searching, which was not necessarily the matched result. The test now scopes the CTA to the card headed "Kyamusa Bucket". This corrected the test rather than changing the catalogue's ordering or search behavior.

### Final CI results

| Check | Result |
|---|---|
| Dependency installation | Passed |
| `npm run lint` — full ESLint | Passed |
| `npm run lint:css` — full Stylelint | Passed |
| `npm test` — Vitest | Passed; 3 test files |
| `npm run build` — production build | Passed |
| Static no-JavaScript catalogue verifier | Passed |
| Chromium installation | Passed |
| `npm run test:e2e` — full Playwright suite | Passed; **19 passed, 0 failed** |

The build generated **208** static menu, offers and product pages, and the sitemap covers **224** routes. The static-output verifier confirmed **95 menu cards across 8 pages**, **61 product image tags**, **34 explicit missing-photo fallbacks**, **95 product detail documents**, **5 image-backed offer cards**, and the expected sitemap routes. The no-JavaScript path is static HTML with working anchors/pagination; search and category filtering remain JavaScript-dependent.

The successful CI run is [GitHub Actions run 52548365458](https://github.com/PerezChris99/kfc-uganda-website/actions/runs/52548365458). The combined status for commit `6e0ab000e757a01e3d722b1be6e260009e57d8e2` reported the Netlify deploy-preview check as **success**.

### Deployment status

- **Netlify preview:** ready, deploy `6b33cc5ee26bbf990b1b6f4d`; [open preview](https://deploy-preview-14--kfc-uganda-web.netlify.app/).
- **Production deployment:** ready, deploy `6b33ccfa99bc95d9315caf45`; the current published production deployment follows merge commit `91a309e7a2b1d6c508914da4c6f260b3ce8690c1`.
- **Pull request #14:** GitHub now reports it as merged at `2026-12-29T15:08:40Z`. That merge event occurred outside the code-edit and CI actions in this diagnosis session; the merge commit and successful production deployment have been independently checked.

### Remaining acceptance gaps (not CI failures)

The CI/build/browser checks are green, but this does not manufacture assets that are absent from the verified catalogue:

- **Menu:** all 95 records are visible, with 61 matched images and 34 explicit unavailable-photo treatments. The brief's requirement for photography on every menu item remains open for those 34 records.
- **Offers:** five of the eight named references have distinct, product-matched images and render as offer cards. Streetwise 9, SW3 Large or Coleslaw, and SW3 Crunch or Coleslaw still lack matching source images and are not shown as image cards.
- **Hero:** the slideshow cycles the seven verified, distinct high-resolution assets. Three additional approved images are still needed to reach the ten-image brief.
- **External live-site browser capture:** Playwright verified the built app and route behaviors in CI; the external web retrieval tool could not open the Netlify preview or production URLs in this session. Netlify's successful build/deploy status and the automated browser run are recorded separately; no manual live-site HTTP/image status counts are claimed.

The Glovo host being permitted by CSP is a technical loading fix, not a grant of commercial image rights. Confirm usage rights before public commercial publication.

## Subsequent UI redesign — 29 December 2026

The following changes are on the existing perez development branch and supersede the previous one-page catalogue layout described in this historical diagnosis:

- Menu browsing now uses 12 products per page, with price order preserved across all eight pages for 95 records (the last page contains 11).
- Generated static menu documents, English and partial Luganda routes, canonical/previous/next metadata and sitemap entries follow the same pagination; the static verifier checks that every product appears exactly once.
- Interior page titles and short subheadings use a centred, single-line treatment. The home page keeps its editorial composition.
- The mobile header is compacted to separate the KFC/UGANDA brand lockup from language and theme controls.
- Menu filter controls are not sticky on mobile. The five-destination More navigation is moved into normal document flow rather than floating above page content; the More dialog is activated separately.
- Rewards uses a shorter one-line heading and more compact top panel. The Story introduction and transition into the Corbin, Kentucky origin scene use shorter original copy and reduced section spacing.
- Product photo availability remains unchanged: 68 of 95 catalogue entries have image URLs and 27 retain a deliberate photo-pending state. No unrelated image has been substituted.

The work is not accepted until the newest perez revision passes ESLint, Stylelint, Vitest, production build, static catalogue verification and Playwright at mobile, tablet and desktop widths. A previous green run predates these changes and is not evidence for this redesign. The Netlify Deploy Preview is a review target; do not publish to production before the current checks pass.
