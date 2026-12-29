# Security and privacy notes

- No client-side secrets or API credentials are included.
- VITE_* values are public build-time configuration only.
- The mock API is demonstration code; it does not persist personal data or submit live orders.
- Payment UI captures no card number, CVV, mobile-money PIN or payment credential.
- Static response headers include CSP, nosniff, frame denial, referrer policy, HSTS and restrictive permissions policy.
- CSP permits a SHA-256 hash for the static JSON-LD block and does not permit unsafe-inline.
- No analytics vendor is configured. Analytics event dispatch is disabled unless explicit consent is stored.
- Production ordering must use a server-side adapter and an approved PCI-compliant payment provider.
- A production threat model, dependency audit, CSP report validation, server rate limiting and privacy review remain required once live APIs are introduced.

## Production browser scan — 29 December 2026

The published Netlify site was scanned after the previous production release using a browser-visible secret-exposure scan. The report graded the site **A**, reported **zero findings** (critical, high, medium or informational), and checked 27 site resources. The scan covered public HTML, same-site JavaScript bundles/chunks, public source maps, response headers and common exposed-file paths. Report: https://hostwares.com/tools/api-key-scanner/report/lNZGT8qxDeAr5jNIG5rCUOcm

This is a point-in-time check of the deployed public surface. It does not prove the absence of every vulnerability, validate third-party provider accounts, or replace dependency review, server-side threat modelling and production access-control testing. The current site remains a frontend concept: it does not process real payments, persist account credentials or submit live orders. Keep all privileged credentials out of VITE_* variables and browser bundles; use server-side functions and least-privilege credentials when approved services are introduced.


## Dependency audit result — 29 December 2026

The first CI audit exposed advisories in React Router, jsdom's parse5 dependency and i18next. The affected packages were upgraded to patched releases. On the subsequent CI run, `npm audit --audit-level=moderate` returned **zero known vulnerabilities** for the resolved dependency tree. The audit is now a required CI gate.

The repository does not yet commit a dependency lockfile. That remains a reproducibility gap: the audit checks the versions resolved by the current install, and a future install can resolve different transitive versions. Commit and maintain the package lock before treating dependency resolution as fully reproducible.
