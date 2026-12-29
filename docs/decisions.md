# Architecture decisions

| Decision | Reason | Status |
|---|---|---|
| Use PerezChris99/kfc-uganda-website | Spec named kfc-uganda-web, but no matching repo was accessible. | Recorded |
| Work only on perez | Specification requires main remain untouched until acceptance. | Followed |
| React 18 + JSX + Vite + React Router 6 | Required stack. | Implemented |
| Hand-written CSS, custom properties and layers | No Tailwind, UI kit or CSS-in-JS. | Implemented |
| Zustand for cart, branch and locale | Small explicit state stores. | Implemented |
| i18next English/Luganda scaffold | Locale coverage is still partial. | Partial |
| Barlow Condensed + Source Sans 3 | Licensed Kentucky Fried Serif/Sans files were not supplied; use a condensed display and neutral non-Inter body face. | Temporary pairing |
| Poster-first optional hero video | No approved MP4 footage supplied. The component waits for idle time, checks Save-Data/network/device memory, pauses off-screen and respects reduced motion. | Implemented; MP4 source pending approval |
| Official KFC portrait/wordmark and archival assets | Exact KFC Global and Yum! assets are used for the lockup and historical logo; Ugandan restaurant references carry credit and pending permission notes. | Implemented; written franchise/media permissions pending |
| Official KFC Uganda store locator is the branch source of truth | It currently lists 19 locations and provides addresses/phones; the prior third-party directory was stale and internally inconsistent. | Implemented |
| Plus Codes and mapped POIs used for approximate branch coordinates | KFC's public locator does not publish GPS pins for every location. Pins carry a quality/source field and visible warning. | Partial; franchise to confirm exact GPS |
| Leaflet + OpenStreetMap standard raster tiles | Open source geographic data and interactive pan/zoom, with visible attribution. | Pitch preview |
| OSRM table selects the branch by estimated driving time; OSRM route draws geometry | Better practical nearest-store selection than straight-line distance where the service responds. | Pitch preview only |
| Public Nominatim search runs only after a user submits a search | Avoid continuous autocomplete and unnecessary geocoding calls. | Implemented |
| Public OSM tile/OSRM endpoints are not production services | OSM tiles are best-effort; OSRM demo is limited to reasonable non-commercial use. | Production provider/self-host required |
| Do not display live delivery fee, minimum order or ETA | No approved delivery/order quote API exists. | Demo |
| Mock API only | No KFC ordering/payment/account API contract or credentials. | Demo |
| No CI workflows | Explicitly prohibited by brief. | Followed |
| Netlify + Git continuous deployment | User switched hosting from Cloudflare to Netlify to avoid custom Cloudflare deployment-token setup; Netlify project `kfc-uganda-web` was created in the connected account. | Project created; GitHub repository connection and first deploy pending |
| Netlify build and SPA routing | Netlify builds from `main`, publishes `dist`, and rewrites client-side routes to `/index.html`; `perez` is reserved for branch previews. | `netlify.toml` committed; dashboard Git connection and branch deploy setting pending |
| Dark KFC brand system | Use KFC red `#E4002B`, off-black `#0A0A0A`, charcoal `#111111`, off-white `#FAFAFA`; restrict glass to navigation and the rewards membership-card concept. | Implemented on `perez`; visual QA pending |
| Scroll motion and chicken back-to-top | Prefer CSS scroll-driven animation and IntersectionObserver; avoid scroll listeners and WebGL. | Implemented; browser QA pending |
| Responsive catalogue imagery | Hero poster supports AVIF/WebP srcsets and high priority; remaining catalogue photos still need approved optimized variants. | Partial |
| Vite 8 + Rolldown | Current Vite toolchain; the previous Rollup manualChunks configuration was removed to avoid deprecated Vite 8 options. | Cloudflare build log confirms Vite production build; Netlify build still pending |
| Hosting migration | Cloudflare deployment was abandoned after a successful build but blocked Pages API authentication; Netlify is now the selected host. | In progress; no live Netlify deploy verified |
| No release tag / production claim until audits pass | Browser tests, mobile/desktop visual checks, Lighthouse, axe and franchise data validation still need evidence. | Gate held