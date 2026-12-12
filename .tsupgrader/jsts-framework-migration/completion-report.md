# Next.js redesign cutover status

## Outcome

The Next.js App Router redesign and repository cutover are implemented. The public scripts now run Next.js, the Angular source/configuration was removed, and the 12 pages reachable from the Angular router are represented in Next.js. This includes dynamic `/services/[slug]` routes and unknown-path handling. Contact-form mapping and subscription access behavior are preserved. Components that were not attached to the Angular router were not exposed as new routes.

Run the Next development server with `npm run dev` at `http://localhost:4200`. Build and serve the production output with `npm run build` and `npm run serve`; the production server uses port 4302.

## Validation evidence

- The post-cutover `npm run build` passed with Next.js 16.5.1 on the current Node 20.19.2 host.
- The post-cutover `npm test` passed with 2 Vitest test files and 2 tests.
- The development server is reachable at `http://localhost:4200/`.
- The production server completed startup on `http://localhost:4302/`, and route compilation succeeded for 12 application pages plus dynamic service/unknown-route handling.
- The pre-cutover Angular source/test baseline is retained for history in `../runtime-validation/source-baseline-result.json`.

## Remaining gates and risks

- A fresh post-cutover persisted runtime-validation run has not been replayed through the runtime-validation tool, so the final plan/hash gate is not yet substantiated.
- Netlify's Next/OpenNext adapter has not received a final successful local adapter build in the latest cutover state.
- No live Netlify deployment was performed.
- No browser/visual review was completed because Playwright Chromium is unavailable and no browser download was approved. HTTP and build evidence do not replace visual QA.
- Next.js 16 requires Node `>=20.9.0`; the package declares this floor and Netlify declares Node 20.
- Git is unavailable in this shell, so repository tracking/staged status could not be verified.
- Dependency audit/remediation was not requested and remains outstanding.
- The real Google Forms endpoint was not submitted during testing.

## Cutover decision

The repository cutover is complete for the 12 currently routed pages. Final production-host deployment, browser QA, and a fresh persisted runtime-validation result remain before the repository can be called fully production-ready.
