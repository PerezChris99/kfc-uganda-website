# Language toggle diagnosis and fix

**Status:** Fixed on `perez`; regression coverage added.

## Reported symptom

After switching to Luganda, selecting **EN** could leave the site on a Luganda route or send the visitor straight back to the `/lg` route. The language control and the active URL could briefly disagree.

## Root cause

The locale was being synchronised in both directions at the same time:

1. `Header.jsx` changed the Zustand locale store, called `i18n.changeLanguage`, updated the document language, and navigated to the other URL namespace as separate operations.
2. `LocaleSync` watched both the current route and the locale store. While the old `/lg/...` route was still active, its effect treated that route as authoritative and changed the locale store back to `lg`.
3. Once the effect observed an English pathname with the store still set to `lg`, it prefixed the pathname with `/lg` again.

That feedback loop made the English selection unstable. The underlying issue was competing sources of truth, not a missing English translation file.

## Changes made

- Added `src/localeRouting.js` so English/Luganda path conversion is shared by the header and locale synchroniser. Nested paths are retained.
- Changed the header language buttons to request a route change only. They no longer mutate i18next, the locale store, or the document language independently.
- Changed `LocaleSync` so a saved Luganda preference can redirect to a Luganda route **once during initial page resolution**. After that initial resolution, the current route is authoritative: `/lg` paths select Luganda and ordinary paths select English.
- The synchroniser now updates i18next, the Zustand locale store, `localStorage`, and `document.documentElement.lang` from the committed route.
- Preserved the current query string and hash when switching languages.
- Kept cross-tab preference changes: a storage event navigates the current tab to the matching language route, after which the normal route synchroniser updates the active locale.

## Regression coverage

`tests/e2e/language-toggle.spec.js` covers the failure path on a nested menu page:

1. Load a Luganda route and verify the Luganda document language and selected control.
2. Switch to English and verify the matching English route, active control, navigation label, document language, and saved preference.
3. Verify the URL does not revert to `/lg` after the route synchronisation settles.
4. Reload and verify the English route and language remain active.
5. Switch back to Luganda and verify the nested route and saved preference update in the opposite direction.
6. Verify query strings and URL hashes survive both switches.

The project Playwright workflow runs this alongside the existing responsive and navigation regression suite.

## Language-content boundary

This change repairs locale selection and routing; it does **not** complete the Luganda translation. The repository still describes its Luganda experience as partial. Page body copy, product details, forms, policy content, metadata, and accessibility strings require full translation and native-speaker review before the localized experience should be treated as launch-ready.

## Development and release workflow

- `perez` is the only development branch.
- Work is committed and validated on `perez`.
- Completed work is merged from `perez` into `main` through a pull request.
- Do not create feature or temporary branches for subsequent work.
- `main` remains the release branch; do not push implementation commits directly to it.
