# Performance budgets

Targets from the brief: mobile Lighthouse performance 95+, LCP ≤2.0s on 3G, CLS ≤0.05, INP ≤200ms, initial JS ≤150KB gzipped and CSS ≤40KB gzipped.

Engineering controls include lazy-loaded route modules, explicit media dimensions/aspect ratios, CDN preconnect, below-fold lazy images, minimal third-party JavaScript and no analytics vendor by default.

Not measured: Lighthouse, real-device LCP/INP, gzip bundle sizes and CLS. These require an installed production build and preview deployment. Do not claim target budgets passed until measurements are recorded.

## Responsive media and navigation refinements — 29 December 2026

The home hero now selects a responsive AVIF/WebP source sized against the viewport and a capped device-pixel ratio rather than always pre-decoding the largest source. The first hero still has an eager, high-priority image and matching document preload; the slideshow keeps a decoded image behind the active slide and only applies cross-fades between completed slides. The initial slide no longer fades in over the theme background. Below-fold media retains lazy loading and explicit dimensions.

The mobile dock is fixed above the iOS safe area and the page reserves the corresponding bottom clearance. Catalogue controls share one in-flow layout; category chips scroll inside their own row on narrow screens rather than widening the page.

Lighthouse scores, production Core Web Vitals and real-device network timings remain **unmeasured**. These code changes are not evidence that the stated numerical budgets have passed; measure the published revision on mobile and desktop before making that claim.
