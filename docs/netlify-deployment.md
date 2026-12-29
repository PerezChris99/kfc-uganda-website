# Netlify deployment

## Project

A Netlify project named `kfc-uganda-web` has been created in the connected Netlify team.

- Dashboard: https://app.netlify.com/projects/kfc-uganda-web
- Site URL: https://kfc-uganda-web.netlify.app
- Repository: https://github.com/PerezChris99/kfc-uganda-website
- Production branch: `main`
- Preview branch: `perez`

The project is not live yet. It must first be connected to the GitHub repository.

## Connect GitHub

1. Open the Netlify project dashboard above.
2. Choose the option to set up continuous deployment or connect a Git provider.
3. Select GitHub. Authorise the Netlify GitHub App if prompted. Grant access to `PerezChris99/kfc-uganda-website`.
4. Select `PerezChris99/kfc-uganda-website` as the repository.
5. Set `main` as the production branch.
6. Confirm the repository root (`/`) as the base directory.
7. Use the build command `npm run build` and publish directory `dist`. The committed `netlify.toml` supplies these values, so Netlify should detect them automatically.
8. Save and start the first deploy.

Do not create a second Netlify site. Use the existing `kfc-uganda-web` project.

## Build and routing

The root `netlify.toml` is the source of truth:

- Node.js `22.23.4`
- Build command: `npm run build`
- Publish directory: `dist`
- SPA rewrite: all non-file routes fall back to `/index.html` with status `200`, allowing React Router to resolve paths such as `/menu`, `/locations` and product details.
- The Vite build script generates a sitemap, robots rules and the JSON-LD CSP hash. The static `public/_headers` file is copied to `dist` and Netlify applies those headers to files it serves.

The app remains a static Vite site. It does not require Netlify Functions, a server runtime, or a deploy token.

## Branches and previews

1. In the project's configuration, open **Build & deploy → Continuous deployment → Branches and deploy contexts** (labels may vary in the current Netlify UI).
2. Keep `main` as the production branch.
3. Enable a branch deploy for `perez`.
4. Leave Deploy Previews enabled for pull requests targeting `main`.

The `perez` branch deploy is for development review. A pull request from `perez` to `main` can also receive its own Deploy Preview. Only merges/pushes to `main` publish a production deploy.

## SEO and domain safety

All current deployment contexts set `VITE_SITE_INDEXABLE=false`. The site remains noindex while using the temporary `netlify.app` host and while KFC Uganda brand/domain approvals are outstanding. `VITE_SITE_URL` currently points to `https://kfc-uganda-web.netlify.app` for canonical, Open Graph and sitemap URLs.

Do not enable indexing or attach a KFC-branded custom domain until the franchise/rights holder authorises the domain and approves the site. After authorisation, update `VITE_SITE_URL` in the production context and set `VITE_SITE_INDEXABLE=true` for production only, then redeploy. Keep preview contexts noindex.

## Local development

```bash
npm install
npm run dev
npm run check:all
```

The `.netlify/` directory is ignored by Git because it contains local CLI link state. No Cloudflare API token or Wrangler configuration is required for this hosting flow.

## Release gate

The previous Cloudflare log confirms that Vite completed a production build and generated metadata, but it did not prove the app was deployed or browser-tested. The first Netlify build and hosted URL are still pending. After connecting the repository, confirm the production deploy is `Published`, open the site, test direct navigation and refreshes on nested routes, then run the existing lint, unit, Playwright, Lighthouse and accessibility checks. The lack of a committed npm lockfile remains an outstanding reproducibility issue.
