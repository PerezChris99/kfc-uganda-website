# Problems and audit register

| ID | Severity | Finding | Root cause | Resolution / evidence | Re-audit |
|---|---|---|---|---|---|
| KFC-001 | P2 | Repo slug differs from brief | kfc-uganda-web was not found in connected account | Use only matching repo, kfc-uganda-website; documented | Open — rename action unavailable |
| KFC-002 | P2 | Licensed KFC fonts unavailable | No licensed font files supplied | DM Serif Display + Inter placeholders | Open — replace after approval |
| KFC-003 | P2 | Approved hero footage unavailable | No real KFC footage URL supplied | Poster-first hero; optional footage via approved environment URL | Open — supply footage |
| KFC-004 | P2 | Menu data and modifiers are not live | Public menu snapshot is not a POS feed | Prices marked reference-only; modifier deltas are demo values | Open — franchise POS feed |
| KFC-005 | P2 | Product photography incomplete | Only selected official KFC CDN photos were verified | Missing product photos are explicitly marked pending | Open — approved product catalogue |
| KFC-006 | P2 | Media reuse rights not confirmed | Public CDN accessibility is not a commercial licence | Reference-only use documented | Open — written KFC/Yum permission |
| KFC-007 | P2 | Nutrition/allergen matrix absent | No verified nutrition dataset supplied | Item detail explicitly discloses that fact | Open — approved matrix |
| KFC-008 | P2 | Live ordering, payment, rewards and authentication unavailable | No approved service contracts or credentials supplied | Mock-only flow; no order/payment submission | Open — approved integrations and security review |
| KFC-009 | P2 | Full Luganda coverage incomplete | Only the navigation locale is translated | Language switch and scaffold present; incomplete coverage disclosed | Open — professional translation |
| KFC-010 | P2 | Production deployment not configured | No production host/domain chosen | Static Vite build configured; no production deploy | Open — select host and domain |
| KFC-011 | P2 | Runtime browser and performance audit pending | Dependencies and browser tests had not been run | Vitest/Playwright/Lighthouse plan recorded | Re-audit in preview deployment |
| KFC-012 | P1 | Store list stale and incomplete | Existing branch data came from a third-party listing that conflicted with the official KFC locator | Replaced with all 19 stores listed by KFC Uganda; official names, addresses and public phone numbers preserved | Source verified; several coordinates remain explicitly approximate |
| KFC-013 | P1 | Locations page had no interactive map or route finding | Previous UI only linked to external OSM text search | Added Leaflet + OSM tiles, 19 branch markers, opt-in browser geolocation, address search, road-time comparison, OSRM route geometry and animated snake trail | Source committed; map/browser interaction verification pending |
| KFC-014 | P1 | Standard OSM tile and OSRM demo services are not production-grade commercial guarantees | Public tile service has best-effort availability; OSRM demo restricts use to reasonable non-commercial use | Public endpoints used only for pitch preview; provider/self-hosted routing and tiles are production prerequisites | Open — select commercial OSM tile/routing provider |
| KFC-015 | P2 | Some exact store entrance coordinates are not published on KFC's locator | Official locator provides street/area or Plus Code but not GPS for every branch | Each coordinate has an origin/quality tag; map warns on approximate pins | Open — franchise confirms 19 lat/lon entrance pins |
| KFC-016 | P2 | Live traffic and delivery-service availability not integrated | Public routing demo does not return KFC delivery coverage or traffic data | Route labelled as estimated driving time; no delivery fee/ETA is fabricated | Open — integrate approved traffic/delivery API |

The Locations map is a functional pitch implementation, not a production navigation or delivery guarantee. No production readiness, WCAG conformance or 100% correctness certification is claimed before runtime/browser testing and franchise validation.