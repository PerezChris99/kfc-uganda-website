# Architecture decisions

| Decision | Reason | Status |
|---|---|---|
| Use PerezChris99/kfc-uganda-website | Brief named kfc-uganda-web, but no repository of that name was accessible; this was the only matching empty repo. | Recorded |
| Bootstrap root on main, then develop on perez | GitHub requires an initial commit before a branch can be created. All feature commits are on perez. | Recorded |
| React 18 + JSX + Vite + React Router 6 | Required by brief. | Implemented |
| Hand-written CSS, custom properties and layers | No UI framework, Tailwind or CSS-in-JS. | Implemented |
| Zustand for cart, branch and locale | Explicit small state stores. | Implemented |
| i18next English/Luganda scaffold | English base and Luganda navigation labels; full translation remains outstanding. | Partial |
| DM Serif Display + Inter | Licensed KFC fonts were not supplied. | Temporary |
| Poster-first optional video | No approved KFC footage supplied. | Temporary |
| Public KFC/Tictuk photography references | Official product references were available but no reuse permission was confirmed. | Temporary |
| Keep missing photography visibly pending | Avoid synthetic or unrelated menu imagery. | Implemented |
| Public menu/branch seed data | No live POS or authoritative branch feed. | Demo |
| Map-search handoff | Exact coordinates were unavailable for most branches. | Demo |
| No delivery fee/ETA estimate | No verified delivery quote source. | Demo |
| Mock ordering adapter | No approved ordering/payment API contract or sandbox. | Demo |
| No CI workflows | Explicitly prohibited by the brief. | Followed |
| Hold merge/tag pending audit | Dependencies/browser tests/Lighthouse/axe could not be executed in this environment. | Gate held