# Accessibility

Target: WCAG 2.2 AA.

Current implementation includes semantic landmarks, a skip link, visible keyboard focus, labelled controls, native form semantics, reduced-motion styles, responsive layouts, a bottom navigation dock, a native modal More sheet, and a separate semantic branch directory.

## Map accessibility
- Browser geolocation is opt-in and never requested automatically.
- Permission denied, timeout and unavailable-location states have explanatory alternatives.
- Branch names and addresses remain available in a directory independent of the map.
- The interactive map contains 22 currently mapped pins from a 28-entry public working directory. Six additional entries remain visible in the directory but are excluded from nearest-branch routing until coordinates are confirmed.
- Nearest-branch output compares mapped pins only. Some mapped pins are host-premises or area approximations and are visibly marked.
- Markers have titles and keyboard activation; popups expose branch name, address and a call link when a verified public phone is available.
- The map includes a textual status, nearest-mapped-branch summary and OpenStreetMap attribution.

## Not yet certified
Automated axe checks, manual keyboard navigation, VoiceOver/TalkBack, bottom-sheet focus return, map popup focus order, colour contrast measurement, reflow/zoom and checkout testing must run against a browser preview. Leaflet is an enhancement; the semantic directory remains usable independently of the map. No WCAG conformance claim is made before that testing.
