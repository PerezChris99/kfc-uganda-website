# Cloudflare Pages deployment

## Recommended deployment model

Use **Cloudflare Pages with Git integration**. Choose Git integration up front; Cloudflare documents that a Git-integrated Pages project cannot later switch to Direct Upload.

| Setting | Value |
|---|---|
| Project name | `kfc-uganda-web` |
| Git repository | `PerezChris99/kfc-uganda-website` |
| Production branch | `main` |
| Preview branch | `perez` |
| Framework preset | Vite |
| Root directory | `/` (repository root) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Toolchain | Vite `8.4.6`, React plugin `6.4.0`, Vitest `5.1.2`, Playwright `1.66.1` |
| Node.js | `22.23.4` (pinned in `.node-version` and `.nvmrc`) |

If Cloudflare reports that the project name is unavailable, choose another unique Pages project name and update the `name` in `wrangler.jsonc` and the fallback URL in `vite.config.js` / `scripts/generate-pages-metadata.mjs`.

## Create the Pages project

1. Open the Cloudflare dashboard and go to **Workers & Pages**.
2. Choose **Create application**, then **Pages**, then **Connect to Git** / **Import an existing Git repository**.
3. Authorize Cloudflare Pages to access the GitHub repository `PerezChris99/kfc-uganda-website`.
4. Select the repository and set the build values from the table above.
5. Set `main` as the production branch. Do not let the branch first pushed become production by accident.
6. Under **Settings → Build → Branch control**, confirm `main` is the production branch. For previews, select **Custom branches**, include `perez`, and leave the exclude list empty. This limits automatic preview deployments to the development branch instead of deploying every branch.
7. Save and deploy. Cloudflare will build `main` as the production branch and `perez` as a preview; preview commits do not replace production.

## Fixing the deploy-command error in the supplied build log

The log shows that `npm run build` completed successfully, then Cloudflare ran `npx wrangler deploy`. Wrangler recognised that the target is a **Pages project** and refused to deploy it as a Worker. This is a deploy-command configuration error, not a Vite build failure.

The repository now provides this exact Pages command:

```bash
npm run deploy:pages
```

It runs:

```bash
wrangler pages deploy dist --project-name=kfc-uganda-web
```

In the Cloudflare dashboard, open the connected project's **Settings → Builds** (or **Settings → Build → Deploy command**, depending on the dashboard view) and replace `npx wrangler deploy` with `npm run deploy:pages`. Keep the build command as `npm run build` and the output folder as `dist`. Do not change the Vite build command.

If the project is configured through the classic Cloudflare Pages Git integration UI and has no separate Deploy command field, leave that field absent: Pages publishes the configured build output directory automatically after a successful build. Do not add `wrangler deploy` to a Pages build.

The CLI command explicitly names the Pages project. In a connected Git workspace, Wrangler detects the current branch and creates a production or preview Pages deployment accordingly. The command requires the Cloudflare build environment's authenticated Pages deployment context.

## Troubleshooting: Wrangler authentication error 10000

If the Vite build succeeds but `wrangler pages deploy` fails with Cloudflare API error `10000` and reports that it is using `CLOUDFLARE_API_TOKEN`, the deployment token is not authorized for the Pages API operation or is scoped to the wrong account. The Cloudflare account's user membership role does not replace API-token permissions.

1. In Cloudflare, open **Manage Account → Account API tokens → Create Token → Create Custom Token**.
2. Add the permission **Account → Cloudflare Pages → Edit**. Cloudflare's current Pages API documentation specifies this permission for deploy automation.
3. Under **Account Resources**, select **Include → Specific account → Kweeziperez712@gmail.com's Account** (the account shown in the supplied log). Confirm the account ID matches the ID used by the build environment.
4. Create the token and copy it once. In the build environment, replace the existing secret named exactly `CLOUDFLARE_API_TOKEN` with the new token. Do not use a `VITE_` variable, commit the token, or paste it into logs/issues/chat. If the platform supports it, keep it as a secret and restrict it to deployment environments.
5. Set `CLOUDFLARE_ACCOUNT_ID` to the account ID shown by Wrangler if the account is not already selected explicitly. This is an account identifier, not a secret.
6. Rerun the deployment. Do not print the token to verify it; use the deployment result.

Do not substitute a Global API key or a token scoped only to DNS/zone access or unrelated Workers permissions. If the account selection or permission cannot be changed by you, the account administrator who owns token creation must do it.

### Pick one deployment flow

- **Native Cloudflare Pages Git integration:** keep the build command `npm run build` and output directory `dist`. Remove a custom Wrangler deploy command from that workflow and let Pages publish the build output automatically. No separate CLI deployment token is needed for the normal Git integration flow.
- **A custom build pipeline that explicitly runs a deploy command:** keep `npm run deploy:pages` and configure the scoped Pages Edit token above. This produces an explicit Pages deployment through Wrangler.

Avoid configuring two competing deployment mechanisms for the same build unless a second manual deployment is intentional.


## Environment variables

Add these in **Settings → Variables and Secrets** for the relevant deployment environments.

| Variable | Production | Preview (`perez`) |
|---|---|---|
| `VITE_SITE_URL` | Your approved custom domain, or `https://kfc-uganda-web.pages.dev` until one is attached | Same production canonical origin |
| `VITE_SITE_INDEXABLE` | `true` | `false` |
| `VITE_ORDERING_MODE` | `mock` | `mock` |
| `VITE_ANALYTICS_PROVIDER` | `none` | `none` |
| `VITE_KFC_HERO_VIDEO` | Empty until approved footage is supplied | Empty |
| `VITE_KFC_APP_IOS_URL` | Public app URL if approved | Same |
| `VITE_KFC_APP_ANDROID_URL` | Public app URL if approved | Same |

All `VITE_*` values are public build-time configuration and are embedded in client-side assets. Never put API keys, Cloudflare tokens, payment credentials, private signing keys or other secrets in them.

The build generates `sitemap.xml` and `robots.txt` using `VITE_SITE_URL`. Unconfigured builds default to `noindex,nofollow`. Set `VITE_SITE_INDEXABLE=false` for `perez` previews; set it to `true` only for the approved production environment after its domain is connected.

## SPA routing, headers and caching

- Cloudflare Pages serves the root `index.html` for missing paths on a static SPA, provided there is no top-level `404.html`. This project intentionally does not ship a root `404.html`; React Router handles unknown routes and shows the designed 404 page.
- `public/_headers` is copied into `dist`. It defines the security policy, HSTS, referrer policy, permissions policy and cache rules. Fingerprinted Vite assets under `/assets/*` receive a one-year immutable cache; HTML is revalidated. The build script recalculates the CSP SHA-256 hash for the domain-expanded JSON-LD block so changing `VITE_SITE_URL` does not leave a stale policy hash.
- No Pages Functions, Worker runtime, server-side API or database binding is currently required.
- If approved hero footage is later hosted outside `cdn.tictuk.com`, add that exact HTTPS origin to `media-src` in `public/_headers` before enabling the video.

## Local Cloudflare preview

Install dependencies and run:

```bash
npm install
npm run pages:dev
```

Wrangler builds the static Vite application and serves `dist` with Cloudflare Pages routing behaviour at `http://localhost:8788`. The ordinary Vite development server remains available with `npm run dev`.

## Custom domain

After the first successful Pages deployment, open the project's **Custom domains** tab and add the domain that the KFC Uganda franchise/rights holder has authorised. Complete Cloudflare's DNS and certificate instructions. Then update production `VITE_SITE_URL` to the exact HTTPS origin and redeploy so canonicals, Open Graph URLs, robots and sitemap point to that origin.

Do not assume `kfc.ug` or any other KFC-branded domain is available or authorised. The default `pages.dev` origin is a staging/pitch host until domain ownership and brand approval are confirmed.

## Release gate

The repo is prepared for Pages, but a Cloudflare project has not been created or linked from this session. There is currently no committed `package-lock.json`; create it with `npm install` on a networked Node 22.23.4 environment and commit it before relying on reproducible CI-style installs. After the lockfile is committed, use `npm ci` for local clean installs. Before production promotion, run `npm run check:all`, inspect the production preview on real iOS Safari and Android Chrome, run Lighthouse and axe, verify all media permissions, and obtain franchise approval for the brand assets, menu feed, exact branch list, payments, delivery, legal policies and domain.

Cloudflare references:
- [Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Branch deployment controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/)
- [Build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Build image and Node version pinning](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Wrangler Pages configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)
- [Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- [Pages SPA fallback](https://developers.cloudflare.com/pages/configuration/serving-pages/)
