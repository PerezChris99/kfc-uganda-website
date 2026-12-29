# Problems and audit register

| ID | Severity | Finding | Resolution / evidence | Re-audit |
|---|---|---|---|---|
| KFC-001 | P2 | Repo slug differs from brief | Work remains in accessible repo kfc-uganda-website; brief-named kfc-uganda-web was not accessible | Open — confirm/rename repository |
| KFC-002 | P2 | Licensed KFC fonts unavailable | DM Serif Display + Inter remain placeholders | Open — approved font files |
| KFC-003 | P2 | Approved hero footage unavailable | Poster-first hero; optional video requires approved URL | Open — supply footage |
| KFC-004 | P2 | Menu data and modifiers are not live | Public-reference prices disclosed; no product modifiers are offered until the verified branch-specific menu feed is connected | Open — franchise POS menu and modifiers |
| KFC-005 | P2 | Product photography incomplete | Food-first product layout uses matching public photos where known; missing product photos remain explicitly pending | Open — full approved SKU image set |
| KFC-006 | P2 | Media reuse rights not confirmed | KFC/Tictuk photo references are documented as temporary | Open — written KFC/Yum permission |
| KFC-007 | P2 | Nutrition/allergen matrix absent | Product detail and dedicated legal notice disclose missing verified data | Open — approved ingredients/allergen/nutrition matrix |
| KFC-008 | P2 | Live ordering, payment, rewards and authentication unavailable | Mock-only checkout; no order/payment submission | Open — approved integrations |
| KFC-009 | P2 | Full Luganda coverage incomplete | Navigation-only locale scaffold | Open — professional translation |
| KFC-010 | P2 | Production deployment not fully verified | Cloudflare successfully ran the Vite production build and generated the 28-route sitemap; deploy then failed because the dashboard invoked the Worker command `wrangler deploy` against a Pages project | Open — correct deploy command and verify deployed URL/domain |
| KFC-011 | P2 | Runtime browser and performance audit pending | Playwright mobile/desktop coverage has been authored but not executed in this environment | Open — install, build, run browsers, Lighthouse and axe |
| KFC-012 | P1 | Public branch records conflict and are incomplete | Working directory expanded to 28 public location records, including later KFC Uganda announcements and business listings; no complete-network claim is made | Open — franchise master directory, current exact store count and all entrance GPS pins |
| KFC-013 | P1 | Locations page had no map or route finding | Added Leaflet + OSM tiles, 22 mapped markers from a 28-entry working directory, opt-in location, manual place search, mapped-branch route-time comparison and animated road trail | Browser verification pending; six directory entries remain unpinned |
| KFC-014 | P1 | Public OSM tile and OSRM endpoints are not commercial SLA services | Documented preview-only use and provider/self-host prerequisites | Open — choose production map/routing provider |
| KFC-015 | P2 | Exact store entrance coordinates not published for every location | Every pin has coordinate source/quality metadata and visible approximation notices | Open — franchise confirms exact coordinates |
| KFC-016 | P2 | Live traffic and delivery quote not integrated | Driving times are estimates; no delivery fee/ETA fabricated | Open — approved traffic and delivery API |
| KFC-017 | P1 | Mobile navigation and fixed basket could overlap | Added fixed safe-area iPhone-style mobile dock, More sheet, mobile body clearance and lifted basket bar | Automated mobile tests authored; runtime verification pending |
| KFC-018 | P1 | Legal pages were incomplete and unknown paths fell through to Privacy | Added legal hub and eight draft policies; explicit routes and 404 page | Franchise/legal counsel review and browser verification pending |
| KFC-019 | P2 | Product photography coverage is too thin for the full catalogue | Improved product hierarchy and card treatment; no fake food imagery created; menu page explicitly identifies itself as a curated sample | Open — approved exact-match product shots for every SKU |
| KFC-020 | P2 | Branch selection can include entries without routing coordinates | Directory can still select these branches for the demo; a visible notice now explains that reliable route calculation is unavailable until the exact pin is confirmed | Static check complete; browser test pending |
| KFC-021 | P2 | Preview SEO could create duplicate indexing/canonicals | Vite injects environment-specific canonical/social metadata; build generates sitemap/robots and supports noindex previews | Runtime Pages preview validation pending |
| KFC-022 | P2 | Cloudflare Pages deploy command mismatch | Supplied log confirms build succeeded but deploy used `npx wrangler deploy`; added `deploy:pages` script and exact dashboard correction using `wrangler pages deploy dist --project-name=kfc-uganda-web` | Code correction committed; rerun Cloudflare deployment to verify |
| KFC-023 | P2 | Dependency lockfile missing | Tool versions are pinned in package.json and Node version files; npm lockfile cannot be generated without registry access in this execution environment | Open — run `npm install` on Node 22.23.4 and commit `package-lock.json` before clean `npm ci` builds |
| KFC-024 | P2 | Updated Vite 8 toolchain not executed in a real install | Package versions and Vite config migrated; no dependency install, lint, unit, build or browser suite could run in this environment | Open — execute `npm run check:all` after lockfile generation |

All legal pages remain draft templates, not official KFC Uganda legal policies. No production readiness, WCAG conformance or “100% correct” claim is made before browser tests, franchise data validation, licensing and legal approval.