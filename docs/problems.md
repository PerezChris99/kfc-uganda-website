# Problems and audit register

| ID | Severity | Finding | Root cause | Resolution / evidence | Re-audit |
|---|---|---|---|---|---|
| KFC-001 | P2 | Repository slug differs from spec | No connected `kfc-uganda-web` repository found | Use the only matching empty repo; decision recorded | Open — repo rename tool unavailable |
| KFC-002 | P2 | Licensed KFC fonts unavailable | No brand font files supplied | DM Serif Display + Inter placeholders | Open — replace after approval |
| KFC-003 | P2 | Approved hero footage unavailable | No KFC video asset supplied | Poster-first hero; video opt-in | Open — add approved footage |
| KFC-004 | P2 | Branch addresses/hours incomplete | Public directory has partial addresses and inconsistent count | Preserve 14 public names; flag uncertain street details | Open — franchise confirmation |
| KFC-005 | P2 | Live checkout/rewards API unavailable | No production API contract/credentials | Mock adapter; no payments/orders submitted | Open — approved integration needed |
| KFC-006 | P2 | Media rights unconfirmed | Public CDN does not grant reuse rights | Reference-only disclosure | Open — written permission |
| KFC-007 | P2 | Product photography incomplete | Only a limited set of official image URLs could be verified | Missing item photos display an honest pending asset state | Open — supply approved catalogue photography |
| KFC-008 | P2 | Delivery quote unavailable | No address validation/delivery API | Fee, minimum and ETA clearly marked unavailable | Open — live quote integration |
| KFC-009 | P2 | Runtime audit pending | No installed dependencies or preview used yet | Vitest/Playwright/lint/build configuration supplied | Open — run checks before merge |

No P0/P1 findings are knowingly introduced by demo behaviour. External and runtime quality certification remains pending.