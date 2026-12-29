# Problems and audit register

| ID | Severity | Finding | Root cause | Resolution / evidence | Re-audit |
|---|---|---|---|---|---|
| KFC-001 | P2 | Repo slug differs from brief | kfc-uganda-web was not found in connected account | Use only matching empty repo, kfc-uganda-website; documented | Open — repo rename action unavailable |
| KFC-002 | P2 | Licensed KFC fonts unavailable | No licensed font files supplied | DM Serif Display + Inter used as documented placeholders | Open — replace after approval |
| KFC-003 | P2 | Approved hero footage unavailable | No real KFC footage URL supplied | Poster-first hero; video opt-in by environment variable | Open — supply footage |
| KFC-004 | P2 | Branch address/hour/phone data incomplete | Public listing provides partial location details and conflicting count | 14 names retained with uncertain addresses flagged | Open — franchise directory required |
| KFC-005 | P2 | Product photography incomplete | Only selected official KFC image URLs could be verified | Missing product photos are explicitly marked pending | Open — complete approved catalogue |
| KFC-006 | P2 | Media reuse rights not confirmed | Public CDN access is not a commercial licence | Assets treated as references pending written approval | Open — obtain written permission |
| KFC-007 | P2 | Menu data and modifiers are not live | Public menu snapshot is not POS source of truth | Prices marked reference-only; modifier deltas are demo values | Open — confirm POS/menu feed |
| KFC-008 | P2 | Nutrition/allergen matrix absent | No verified dataset supplied | Disclosure states verified values are unavailable | Open — franchise-approved matrix |
| KFC-009 | P2 | Delivery quoting and mapped branch pins absent | No delivery, geocoding or branch API | No false fee/ETA; links use public map search | Open — approved API and coordinates |
| KFC-010 | P2 | Live order/payment/rewards/auth not integrated | No API contracts or sandbox credentials | Mock adapter only; no payment data stored and no order sent | Open — integrate with security review |
| KFC-011 | P2 | Luganda content not fully translated | Locale scaffold contains only navigation terms | Switch and translation resources exist; coverage is marked partial | Open — professional translation |
| KFC-012 | P2 | Local build/browser audit not executed | Shell could not resolve GitHub for clone/dependency installation | Check scripts, Vitest and Playwright configuration committed | Open — run checks in connected environment |
| KFC-013 | P2 | Deployment not configured | Host/domain not selected and no deployment account details | Static Vite build and security headers included | Open — select host and connect domain |
| KFC-014 | P1 → closed | Core layout stylesheet was not imported by the app entrypoint | Final styling file was created but the src/main.jsx import was omitted | Added ./styles/core-components.css to the entrypoint in commit 2aeb0bfdba7d57d689afe0a648fb65c6f046b642 | Closed by static source re-fetch: entrypoint contains the import; runtime visual verification remains pending |

No P0/P1 findings are currently known to remain open from the source-level review. Runtime correctness, Lighthouse budgets and WCAG conformance are not certified until the application is installed, built and tested in a browser.