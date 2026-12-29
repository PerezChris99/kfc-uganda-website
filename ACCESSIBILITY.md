# Accessibility Statement and Review Guide

## 1. Statement of intent

Accessibility is a design requirement for this proposed KFC Uganda digital experience concept. The intended target is **WCAG 2.2 Level AA**.

That target is not a declaration of conformance. The current repository has not been independently audited against WCAG 2.2 AA, and this document does not certify that every page, state, component, or third-party widget is accessible.

The project aims to make menu discovery, branch information, and core navigation usable by people who rely on keyboards, screen readers, magnification, reduced motion, and other assistive technologies.

## 2. Current accessibility practices

The following practices are present in the implementation.

### Page structure and navigation

- Semantic document structure with header, navigation, main content, footer, headings, and labelled regions.
- A skip-to-content link that moves keyboard users to the main content area.
- Descriptive page headings and page-level landmarks.
- Navigation labels for primary, mobile, map, and policy navigation.
- Meaningful names for icon-only navigation and close controls.
- Standard anchor links for route changes and static catalogue links.

### Keyboard and focus

- Links and buttons use native interactive elements.
- Visible focus styling is provided through the focus-visible treatment.
- Interactive menu and branch controls are intended to remain keyboard reachable.
- Map markers are created with keyboard support enabled by Leaflet.
- The mobile “More” panel uses a native dialog element with a labelled heading and an explicit close control.

These implementation details still need testing in supported browsers and assistive technologies. Native semantics do not, by themselves, prove that every focus order, dialog transition, or map interaction is correct.

### Forms and status messages

- Form fields use associated labels.
- Required email input uses native input semantics and validation.
- Map location and routing updates use status announcements.
- Errors use alert semantics.
- The illustrative account form reports locally that no account was created and that the email field was not submitted or retained.
- The checkout identifies the payment and order stages as a demonstration and does not request payment credentials.

### Motion and visual preferences

- The appearance control offers System, Light, and Dark modes.
- Reduced-motion media queries reduce or remove non-essential transitions and animations.
- The hero experience includes a pause control and visibility-aware behavior.
- Responsive layouts are designed for narrow mobile screens and larger viewports.
- Text and component styling use scalable CSS sizing in key content areas.

### Map alternatives

The interactive map is not the only way to inspect branch information. A separate branch directory provides textual branch names and addresses, with a search field. This is important because complex maps can be difficult to use with screen readers, switch devices, or keyboard-only navigation.

### JavaScript-disabled catalogue access

Static menu pages, numbered pagination, product detail pages for photo-backed items, and the editorial offers page are generated as ordinary HTML documents. Their links remain usable without JavaScript. Search, category filters, map controls, geolocation, basket controls, and the checkout journey still require JavaScript.

## 3. Accessibility target and reference

The target standard is [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) at Level AA.

Review should cover, at minimum:

- **Perceivable content:** text alternatives, captions where applicable, contrast, structure, and resize/reflow.
- **Operable controls:** keyboard access, visible focus, no keyboard traps, sufficient time, and target size.
- **Understandable information:** clear language, predictable navigation, labels, instructions, and error identification.
- **Robust implementation:** valid semantics, programmatic names, states, and compatibility with assistive technology.

A WCAG conformance claim requires evaluation against the applicable success criteria across the full scope of the site, not a visual inspection of the home page alone.

## 4. Known limitations and work still required

The following items remain open or require current evidence.

### No completed independent audit

No complete WCAG 2.2 AA audit, accessibility certification, or independent expert evaluation is claimed. Automated tools alone cannot establish conformance.

### Keyboard-only review

Complete a keyboard-only review of every route and interaction, including:

- Header and mobile navigation.
- Theme and locale controls.
- Menu search, category filters, variants, and pagination.
- Branch search, map markers, map controls, popups, and directions.
- Mobile “More” dialog opening, closing, Escape behavior, and focus return.
- Checkout steps, validation errors, and status changes.
- Legal page navigation and all disclosure/accordion elements.

Confirm a logical focus order, a clearly visible focus indicator, no keyboard trap, and a working way to dismiss overlays.

### Screen-reader and assistive-technology review

Test representative routes with current versions of major screen-reader/browser combinations, including NVDA with Firefox or Chrome, VoiceOver with Safari on Apple devices, and TalkBack with Chrome on Android.

Review headings, landmarks, navigation state, labels, required fields, live-region announcements, dialogs, product-card link names, and map alternatives. The map may need a stronger non-map interaction model if users cannot access all essential information through its markers and popups.

### Colour, contrast, zoom, and reflow

Measure text and non-text contrast in every appearance mode, including selected states, disabled controls, map controls, focus outlines, banners, and overlays. Confirm content remains usable at 200% text resizing and 400% zoom or equivalent narrow viewport reflow without unnecessary two-dimensional scrolling.

Do not infer contrast compliance from the palette or from how a page looks on one display.

### Motion and timed content

Verify that reduced-motion preferences suppress non-essential motion throughout the site, not only in the main stylesheet. Confirm the hero pause control has an accessible name and state, automatic slide changes do not obscure content, and visibility changes do not create unexpected movement.

### Map, location, and mobile interaction

Leaflet is a complex third-party interaction. Review zoom controls, keyboard navigation, marker names, popup focus, route status announcements, location errors, and map resize behavior. The branch directory must remain a useful alternative.

The location interface must explain permission requirements, the 2-metre reported-accuracy threshold, the 90-second timeout, the browser/OS source limitation, and the fact that branch pins can be approximate. Do not use colour alone to communicate location or route status.

The fixed mobile navigation and native dialog must be checked on small screens, with safe-area insets, screen magnification, touch exploration, and external keyboards.

### Localisation

The Luganda route structure is only a partial scaffold. Navigation translations are incomplete, and much of the page content, policies, form text, metadata, product descriptions, and accessibility copy remains English. A route with the lg-UG language declaration must not be treated as fully localized until all visible and programmatic strings are translated and reviewed by a professional translator and native Luganda speaker.

### Static fallback coverage

The static fallback is intentionally limited to catalogue-oriented pages. It does not provide a complete no-JavaScript equivalent of the map, account, checkout, theme, or language controls. Make sure the static pages continue to use semantic headings, meaningful links, image alternatives, and clear notices about unavailable functionality.

## 5. Recommended verification matrix

| Review area | Required evidence |
|---|---|
| WCAG 2.2 AA | Criterion-by-criterion evaluation across representative page templates and states |
| Keyboard | Complete keyboard-only walkthrough with recorded focus order and defects |
| Screen readers | Test notes for NVDA, VoiceOver, and TalkBack across navigation, forms, dialogs, and maps |
| Contrast | Measured text and non-text contrast in all themes and interaction states |
| Zoom and reflow | Evidence at 200% text scaling and 400% zoom / equivalent narrow viewport |
| Motion | Reduced-motion test and verification of pause/stop controls for moving content |
| Forms | Label, instruction, validation, error summary, and status announcement checks |
| Maps | Keyboard and screen-reader evaluation plus an equivalent branch-list workflow |
| Localisation | Professional translation and native-speaker review of visible and programmatic strings |
| Regression | Repeatable manual and automated checks for every material interface change |

Record the test date, source revision, browsers, devices, assistive technologies, criteria assessed, and unresolved defects. An automated scan should be treated as one input to this review, not as the final result.

## 6. Feedback and reporting barriers

For barriers in this proposed concept, use the repository’s GitHub issue tracker and describe:

- The page or route where the barrier occurs.
- The device, browser, and assistive technology involved.
- The action that caused the problem and the expected result.
- A concise reproduction sequence.
- Screenshots or recordings only where they do not expose personal information.

Do not include private customer data, personal medical information, passwords, payment information, or precise location history in a report.

A franchise-approved public accessibility contact and customer-support process have not been supplied. They must be confirmed and published before this concept is offered as an official customer service.

## 7. Release position

The current implementation contains useful accessibility foundations, but the full site has not been proven to meet WCAG 2.2 AA. Release as a real KFC Uganda service should require:

1. Completion of the verification matrix.
2. Resolution or documented acceptance of accessibility defects by the responsible operator.
3. Professional completion and review of Luganda translations.
4. Usability testing with disabled people and people who use assistive technologies.
5. A published, operator-approved accessibility statement and support contact.

---

**Accessibility position:** accessibility is a design target and an ongoing review obligation. The project must not claim WCAG 2.2 AA conformance until a complete, documented assessment supports that claim.
