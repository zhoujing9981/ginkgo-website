# Ginkgo Lab LLC Corporate Website

A React and TypeScript corporate site built with Vite and served by Cloudflare Workers with Static Assets.

## Local development

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm test
```

The development server supports hot reload on the public pages. Run `npm run preview` to build and run the production artifact locally with Cloudflare's runtime. Integration tests need a production build and permission to bind a loopback port. To test an already running preview, set `TEST_SITE_ORIGIN` to its local URL before running `npm test`. In restricted development environments, set `WRANGLER_LOG_PATH` to a writable directory.

## Architecture and content

- `src/content` holds verified company facts, navigation, service descriptions, industry decisions, technical copy, and resource status.
- `src/pages` and `src/components` hold page layouts and reusable components. Figure labels distinguish conceptual illustrations and synthetic data from evidence.
- `npm run build` type-checks the project, builds the Vite and Cloudflare environments, then prerenders public pages into `dist/client`. Navigation uses regular links and native disclosures. The small browser script enhances dismissal and keyboard behavior. No production rendering requires client-side React.
- `worker/index.ts` routes the API. `GET /api/health` returns `{"status":"ok","service":"ginkgo-website"}`. Unsupported methods return 405 with `Allow: GET`. Unknown API paths return a JSON 404. Unknown documents return the prerendered 404 page with HTTP 404.
- Cloudflare serves static pages and assets directly. `public/_headers` applies security and cache policies to static responses. API response headers are set in the Worker.

See [Website Requirements](docs/WEBSITE_REQUIREMENTS.md) and [Implementation Plan](docs/IMPLEMENTATION_PLAN.md) for scope and owner revisions.

## Publishing Technical Insights

Register a reviewed article in `src/content/resources.ts`. Use a unique kebab-case slug and supply a verified author, date, category, title, and description. Import its Markdown body as a Vite raw asset using `?raw`. Markdown supports headings, tables, lists, links, and references. Use a standalone `[[figure:figure-key]]` marker with a registered React figure for SVGs, charts, or native MathML. Include text alternatives and identify synthetic data. Raw HTML in Markdown is disabled. Add confirmed related-article slugs when available.

The next build publishes the article at `/insights/<slug>`. The route is also included in the sitemap when a public origin is configured.

## Release configuration

- Set the confirmed public HTTPS origin as `SITE_ORIGIN` in the build environment or a local `.env.production.local` file. See `.env.example`. Without it, canonical URLs, the absolute Open Graph URLs, and the sitemap are omitted.
- Set the verified business mailbox in `src/content/site.ts`. The contact section displays an availability message until an address is supplied.
- The original company logo is served from `public/images/brand`. The Inter and IBM Plex Mono font licenses are included in the build under `/licenses/`.
- Check `npm run lint`, `npm run build`, and `npm test`, review production preview, and verify the public contact link and content claims. Record the previous Cloudflare deployment version for rollback.
- Once explicitly authorized to deploy to the intended Cloudflare account, run `npm run deploy`. After deployment, check the nine pages, canonical URLs, sitemap, contact link, 404 behavior, and health API. If a material regression occurs, coordinate rollback to the recorded version.
- DNS, nameservers, Google Workspace, production settings, and domain bindings require separate authorization. Use `npm run cf-typegen` if Worker bindings change.

The initial site has no contact form, analytics integration, live AI services, payments, or authentication. AI Lab entries are marked Planned. Future applications can be deployed independently when their scope and infrastructure are approved.
