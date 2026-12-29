# Route navigation and scroll restoration

## Observed behaviour

When a visitor reached the bottom of a page and selected an internal link (for example, a footer destination), the next route opened at the previous scroll offset. The newly rendered page could therefore start with its footer or lower content in view instead of its heading.

## Root cause

The site is a client-side React application using React Router's `BrowserRouter`. Internal `Link` navigation updates the URL and renders a different route inside the existing browser document; it does not perform a full document request. Browsers preserve the current document's scroll offset during that in-place route transition.

The app previously had a manual Back to Top control, but that control only responded when the visitor explicitly activated it. It was not observing route changes. There was no shared scroll-restoration component connected to React Router location changes, so navigation had no instruction to reset the viewport.

This was not a footer positioning or page-height issue. It was a missing single-page-application navigation behaviour.

## Implemented behaviour

`src/components/layout/RouteScrollManager.jsx` listens to the active React Router location and navigation type:

- **PUSH / REPLACE to a different route:** scroll the document to the top immediately after the route commits.
- **Hash navigation:** scroll to the matching in-page element when the fragment target exists.
- **POP (browser Back / Forward):** do not force the viewport to the top; leave history restoration to the browser.

The component is mounted once at the application shell level in `src/App.jsx`, so the behaviour applies consistently to header links, footer links, the mobile dock, and links within page content. It does not require each page or link to implement its own scroll code.

## Regression coverage

Playwright verifies that a footer link navigated from the bottom of the Story page to Locations lands at scroll position zero at both a desktop and mobile viewport.

## Acceptance boundary

The expected default for a new route is the top of the destination page. Browser Back / Forward is intentionally different: it should retain the browser's normal history restoration rather than unexpectedly resetting the user's previous position.
