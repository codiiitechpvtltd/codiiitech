# Angular to Next.js migration inventory

## Scope and baseline

- Repository and package: `D:\CodiiiTechSolutionPvtLtd\company_frontend\CodiiiTech` (one npm package).
- Source: Angular 18 standalone application (`@angular/*` 18.1/18.2); target: Next.js App Router.
- Source baseline: `source-baseline-blocked` (captured from an isolated copy of the exact source tree at `C:\Users\HP\AppData\Local\Temp\codii-angular-baseline-bcfb2015b51e4912b0b2939b0a028fde` because workspace `npm ci` first hit `EPERM` on an empty read-only npm temp directory). The isolated `npm ci` succeeded on Node v20.19.2/npm 10.8.2. Persisted source result: `../runtime-validation/source-baseline-result.json`; plan hash `7e3124a17e37dd7a521d6079630b7cd8dc951c6e1b6cafffb50b3279ae5656ce`.
- Baseline evidence: production build passed (`ng build`, output `dist/codiii-tech`); home route returned HTTP 200 on isolated port 4301. The test assertion failed before executing tests (0 tests parsed) due genuine source defects: `subscription.guard.spec.ts` imports nonexistent `subscriptionGuard` while the source exports `SubscriptionGuard`; `notification.service.spec.ts` has an incorrect module path; and `payment.service.ts` has an unreturned path under strict TypeScript. Root workspace setup failure is preserved in `../runtime-validation/workspace-setup-blocked-result.json`; the separate source run's HTTP response was verified against its own Angular server on port 4301, not the pre-existing listener on 4200.
- Source tree evidence: `src/app/app.routes.ts`, `src/app/app.component.*`, `angular.json`, `package.json`, `package-lock.json`, `src/netlify.toml`, and `public/`.
- The package-lock v3 root dependency declarations exactly match `package.json`. No git/url/file/workspace dependencies were found. Lockfile package metadata contains lifecycle/native-optional packages (esbuild, fsevents, lmdb, msgpackr-extract, nice-napi and platform-specific esbuild/lmdb packages); `npm ci` is the reproducibility check. No `engines` declaration exists. Netlify declares Node 20.
- Source build: `npm run build` → Angular production output `dist/codiii-tech`.
- Source development/start: `npm start` → Angular CLI dev server on port 4200 with file-change rebuild/live reload; `npm run watch` → Angular build watch.
- Source tests: `npm test` → Angular CLI/Karma/Jasmine; deterministic baseline invocation is `npm test -- --watch=false`.
- Deployment: `src/netlify.toml` configures Netlify to run `ng build --configuration production`, publish `dist/codiii-tech`, and rewrite all routes to `/index.html`. There is no root `netlify.toml`.
- `server.ts` states the previous SSR/Express server was removed; current `angular.json` builds a client-only SPA. There is no active server/API entrypoint in the production setup.

## Reachable behavior inventory

`src/app/app.routes.ts` declares 13 route entries: 12 component routes plus wildcard redirect to `/`.

The scanned Angular source contains exactly 22 component TypeScript files, 6 services, and 25 Jasmine spec files. The 12 active component routes are listed below; the other components/services/specs belong to unreachable or shared source modules and are not active routes.

| Route family | Exact source units / behavior |
|---|---|
| Landing and shared shell | `/` (HomeComponent), header, notification region, footer. Home embeds Services, About, Career, Testimonials, Team, Stats and CTA sections. Scroll-to-section and scroll-to-top behavior. |
| Company content | `/about`, `/services`, `/services/:slug` (ComingSoon), `/career`, `/privacy`. Footer also previews privacy content in a dropdown. |
| Contact | `/contact`; required name, email, phone and message plus optional website; `fetch` POST to the existing Google Forms endpoint with entry IDs 1434008827 (name), 1327517062 (email), 497248504 (mobile), 262763108 (website) and 666453298 (message); loading, success/error notification and reset. |
| Work and access | `/portfolio`; `/projects` guarded by SubscriptionGuard; `/subscription`; `/no-access`; `/comming-soon`. `/services/:slug` also renders ComingSoon. Unknown paths redirect to `/`. |
| Unreachable feature source | Blog, project CRUD/detail, auth, pricing and admin/dashboard component/service files exist in `src/app`, but are not attached to the active router or root shell. Preserve only when evidence shows these are shipped/reachable; do not silently make them public as part of the redesign. |
| Shared assets/styles | Angular component/global styles, public assets including brand logos, hero illustration, service icons and image assets; sitemap and Netlify headers/redirects. Keep framework-independent assets/content and reproduce route-specific visual behavior. |

## Source integration and contract inventory

| Contract | Source value |
|---|---|
| Framework / routing | Angular 18 standalone components and Angular Router; 12 component routes plus wildcard redirect |
| Node floor | No package `engines`; Netlify `NODE_VERSION = "20"`; observed baseline host Node v20.19.2 |
| Development/start command | `start: ng serve`; Angular dev server on 4200, HMR/rebuild behavior from Angular CLI |
| Build command/output | `build: ng build`; Netlify production build publishes `dist/codiii-tech` as a static SPA |
| Test command/runner | `test: ng test`; Karma + Jasmine + Chrome launcher; source test specs are under `src/app` |
| Deployment/hosting | Netlify static hosting; `src/netlify.toml` build command, publish directory and SPA fallback; no root `netlify.toml` |
| Contact transport | Google Forms `formResponse` POST using `fetch` with `mode: "no-cors"` and the five mapped entry IDs; retain fields/validation, loading, result notification and form reset |
| Authentication/subscription | Auth service calls `/api/login`; subscription gate reads browser localStorage key `subscription`; no active login route is configured |
| UI/design | Existing white/light design, header ticker, anchor-driven home layout, responsive component styles; redesign should retain content/actions while updating visual presentation |

## Official target guidance

No curated Angular-to-Next.js guide is supplied by the framework-migration skill. The available Next.js migration guide covers Create React App rather than Angular. Official target references: [Next.js layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages), [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports), and [Netlify Next.js support](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/). Netlify documents automatic Next.js support through its OpenNext adapter; use Next.js App Router/server rendering for dynamic service-slug handling and fallback redirects. Treat this as a manually ported application, not an automated Angular conversion.

## Target setup evidence

- Installed target versions: Next.js 16.5.1 (requires Node `>=20.9.0`), React/React DOM 19.3.1, TypeScript 5.5.4, and Vitest 2.1.9. Both the current Node v20.19.2 host and the Next minimum Node v20.9.0 pass the complete target runtime plan.
- Target is configured in the same package at root `app/`, `components/`, and `lib/`; Angular `src/` remains intact. Public routes are represented in Next App Router, with `/services/[slug]` dynamic and a not-found redirect to `/`.
- Final Next production build succeeds and emits 12 routed application pages plus Next's not-found route; `/services/[slug]` is server-rendered on demand. All 3 focused Vitest tests pass.
- The standalone target plan passes all 15 assertions on both Node v20.19.2 and Node v20.9.0: production build, tests, 13 HTTP probes covering the 12 active route paths (including a dynamic service slug) and unknown-route redirect. Results are saved as `../runtime-validation/standalone-result.json` (host) and `../runtime-validation/minimum-node-20.9-result.json` (minimum Node).
- The existing Angular production build still passes. Its public `build` command, as well as `start`, `test`, `watch` and `src/netlify.toml`, remain unchanged.
- Next dev-server behavior was checked on port 4302: editing About metadata triggered a rebuild and updated the response; a deliberate missing import surfaced a build error and HTTP 500 rather than silently serving stale output; restoring the page returned HTTP 200. The session-owned dev server was stopped; the pre-existing Angular server on port 4200 was left untouched.
- Browser inspection is blocked because the Playwright Chromium executable is not present. No browser download was authorized; use HTTP probes and component tests unless browser installation is approved.

## Source baseline result

The source baseline is not fully green. Build and root-route startup pass; `tests-pass` is a genuine project failure with 0 tests executed because test compilation fails on the three source defects listed above. It is not a harness defect or missing-browser blocker. Do not describe the migration as parity-complete based on this baseline; target checks must still pass and migrated behavior must be independently exercised. The source copy was made before migration code changes; workspace npm install permissions are not baseline evidence because `npm ci` succeeded in the isolated copy.
