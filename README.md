# CodiiTech

The website is built with Next.js App Router, React, and TypeScript.

## Requirements

Node.js 20.9.0 or later.

## Development

```sh
npm install
npm run dev
```

Open [http://localhost:4200](http://localhost:4200). `npm start` and `npm run watch` also start the Next.js development server.

## Build and tests

```sh
npm run build
npm test
npm run serve
```

`npm run serve` starts the production build locally after `npm run build`.

## Routes

The app includes the home, about, services, contact, career, privacy, portfolio, projects, subscription, no-access, and coming-soon pages. Service slugs are rendered dynamically, and unknown paths redirect to the home page.

The contact form continues to submit to its existing Google Forms endpoint. The projects page retains its subscription access check.

## Deployment

The project is configured for a static export. Run `npm run build` and deploy the generated `out` directory. For Cloudflare Pages, use `npm run build` as the build command and `out` as the build output directory. Known service detail routes are generated at build time; unknown paths redirect to the homepage through `public/_redirects`.

The root `netlify.toml` also configures the build command for Netlify.
