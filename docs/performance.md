# Performance budgets

Targets from the brief: mobile Lighthouse performance 95+, LCP ≤2.0s on 3G, CLS ≤0.05, INP ≤200ms, initial JS ≤150KB gzipped and CSS ≤40KB gzipped.

Engineering controls include lazy-loaded route modules, explicit media dimensions/aspect ratios, CDN preconnect, below-fold lazy images, minimal third-party JavaScript and no analytics vendor by default.

Not measured: Lighthouse, real-device LCP/INP, gzip bundle sizes and CLS. These require an installed production build and preview deployment. Do not claim target budgets passed until measurements are recorded.