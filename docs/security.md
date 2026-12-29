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