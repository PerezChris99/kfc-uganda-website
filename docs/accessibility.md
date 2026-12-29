# Accessibility

Target: WCAG 2.2 AA.

Current implementation includes semantic landmarks, a skip link, visible keyboard focus, labelled controls, native form semantics, reduced-motion styles, a responsive branch directory and an interactive map with keyboard-enabled pins/popups and visible OpenStreetMap attribution.

Map accessibility:
- Browser geolocation is opt-in, not automatic.
- Permission denied, timeout and unavailable-location states have explanatory alternatives.
- The branch list remains available independently of the map.
- Markers have titles and keyboard activation; each popup exposes the branch name, address and call link.
- The map includes a textual status and the nearest branch/route summary.

Not yet certified: automated axe checks, manual keyboard navigation, screen-reader testing, map popup focus order, contrast measurement and full checkout testing must run against the preview. Leaflet's interactive map is an enhancement; all branch names and phone numbers remain exposed in the adjacent semantic directory.