# Problems and audit register

| ID | Severity | Finding | Root cause | Resolution / evidence | Re-audit |
|---|---|---|---|---|---|
| KFC-001 | P2 | Repository slug differs from spec | No connected `kfc-uganda-web` repository was found | Use the only matching empty repo; decision recorded | Open — connector does not expose rename/create repository |
| KFC-002 | P2 | Licensed KFC fonts unavailable | No brand font files supplied | Use documented placeholders | Open — replace after approval |
| KFC-003 | P2 | Approved hero footage unavailable | No KFC video asset supplied | Poster-first hero; video remains opt-in | Open — add approved footage |
| KFC-004 | P2 | Branch data incomplete | Public directory has partial addresses and contradictory count | Keep unknown facts unverified | Open — franchise confirmation |
| KFC-005 | P2 | Live checkout/rewards API unavailable | No approved API contract or credentials | Demo adapter only; no payment is processed | Open — integration needed |
| KFC-006 | P2 | Media rights unconfirmed | Public CDN does not grant reuse rights | Disclose use as visual reference | Open — written approval |
| KFC-007 | P2 | Runtime audit pending | No local build/preview available at setup | Test config included | Open — run tests and Lighthouse on preview |

No P0/P1 findings are knowingly introduced in the foundation. This register is not a certification that runtime checks have passed.