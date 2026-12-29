# Brand system

## Approved direction for the concept

- Primary action colour: KFC red `#E4002B`.
- Canvas: off-black `#0A0A0A`.
- Surface: charcoal `#111111`.
- Primary text: off-white `#FAFAFA`.
- Meaningful design tokens: `--color-action`, `--color-surface`, `--color-canvas`, `--color-text`, and `--color-muted`.

The current header, footer and present-day story chapter use the official KFC portrait and wordmark image assets from KFC Global's brand asset library. The 1978 logo from Yum! Brands is used only in the historical timeline. Neither mark is redrawn or approximated. Confirm the relevant brand licence and KFC Uganda franchise approval before public or commercial use.

## Typography

KFC's licensed Kentucky Fried Serif and Kentucky Fried Sans font files were not supplied. The concept uses **Barlow Condensed** for display headings and **Source Sans 3** for body/UI copy. This is a deliberate temporary pairing; it is not represented as official KFC typography. Inter is not used.

## Visual rules

- Dark canvas first, with one red action accent.
- Glass treatment is limited to the sticky navigation and rewards membership-card concept where overlay depth serves a purpose.
- Food and archival photography retain their source contrast. The Colonel imagery is treated as archival material; contemporary Uganda scenes use full colour.
- Headings use balanced wrapping and body copy uses readable line lengths.
- The mobile bottom dock, menu actions and close controls retain touch targets of at least 44 CSS pixels.
- Motion respects `prefers-reduced-motion`; scroll-driven effects animate transform and opacity only.

## Media rights and delivery

KFC Global's media asset library describes a limited licence for approved KFC brand purposes. This does not automatically grant permission to a third-party franchise pitch. Tictuk CDN assets and TortoisePath Uganda location photographs also remain subject to their own reuse terms. Keep the current images clearly labelled as references and obtain written permission before public commercial launch.

Hero video is intentionally optional and is not populated with unapproved footage. When KFC Uganda supplies approved MP4/H.264 footage, set `VITE_KFC_HERO_VIDEO` in Netlify's production build environment. The hero poster remains the LCP image. The video implementation waits for idle time, checks network/data/memory constraints, pauses when not visible and respects reduced motion. Add the exact approved video host to the CSP `media-src` list before setting the variable.

Responsive images use the `Picture` component, which supports AVIF, WebP and fallback sources through `<picture>`. Only the current hero poster has responsive AVIF/WebP source sets configured; the rest of the catalogue still needs approved, optimised variants.
