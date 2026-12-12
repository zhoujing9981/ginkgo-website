# Ginkgo Lab LLC Corporate Website Implementation Plan

Version 2.0 incorporates the owner’s revisions to the public audience, homepage, Industries page, and technical coverage. [Website Requirements v1.0](WEBSITE_REQUIREMENTS.md) remains the baseline. The owner’s revisions below govern where the documents differ.

## Positioning and audience

Ginkgo Lab is an infrastructure data science and machine learning consultancy. Its strongest differentiator is the owner's professional experience across railway networks, electric power delivery, and water resources planning. The initial site serves small and midsized independent water districts, utilities, cities, transportation planning agencies, natural gas network departments, and other infrastructure decision-making organizations. Infrastructure engineers and engineering consulting firms are also a primary audience.

Keep the approved brand statements and English copy. Describe cross-sector experience as professional background and separate it from company engagements. Present natural gas, municipal, and other new audience segments through planning needs and potential applications. Publish specific projects, clients, credentials, responsibilities, and outcomes only when confirmed and cleared for publication.

## Public pages

| Route | Page | Purpose |
| --- | --- | --- |
| / | Home | Lead with cross-sector experience and give visitors clear next steps |
| /industries | Industries | Summarize existing experience and organize the rest around customers' decisions |
| /capabilities | Services | Explain six consulting services, including independent model validation |
| /infrastructure-machine-learning | Infrastructure ML | Explain why infrastructure machine learning differs from common digital applications |
| /philosophy | Our Approach | Present the four engineering principles and six-stage analytical lifecycle |
| /insights | Technical Insights | Provide an extensible Markdown publishing section |
| /lab | Ginkgo AI Lab | Present the status of planned analytical and AI applications |
| /about | About | Introduce the company and its professional background |
| /contact | Contact | Provide business inquiry guidance and a verified email when supplied |

Show the technical feature directly in the main navigation. Group Insights and AI Lab under Resources. The logo links home and the mobile navigation and footer include a Home link. Provide a branded HTTP 404 page.

## Homepage and technical content

The owner approved an editorial redesign with three homepage sections. This supersedes the earlier homepage sequence.

1. Lead with a responsive railway panorama, the approved headline, a decision-led engineering philosophy, cross-sector applicability, and links to Our Approach and Contact.
2. Feature the infrastructure machine learning article, a synthetic demand peak, and direct links to GIS, SCADA, geocoding, and graph-based methods.
3. Connect planning questions to specific industry and service sections.

Keep the cross-sector comparison on Industries. Present the three advantages on About and the principles and lifecycle on Our Approach. Link to Insights and AI Lab through navigation and the footer.

### Photography

These images illustrate industry settings. They are licensed under the [Unsplash License](https://unsplash.com/license) and are served locally as WebP files.

- [Railway viaduct by Diane Pilkington](https://unsplash.com/photos/train-crossing-a-long-stone-viaduct-over-water-zgtnelERRDE)
- [Transmission towers by Alexandru Boicu](https://unsplash.com/photos/landscape-photography-of-electric-towers-under-a-calm-blue-sky-h0z0ptvGVR8)
- [Elan Valley reservoir by Marcus Woodbridge](https://unsplash.com/photos/aerial-photo-of-dam-during-daytime-EhcI5FPSZs8)

- [Freight terminal by Daniel Miksha](https://unsplash.com/photos/aerial-view-of-stacked-shipping-containers-at-a-port-37mW7MvAOvU)
- [Technical drawings by EnCata PD](https://unsplash.com/photos/metal-components-resting-on-engineering-blueprints-qCmbTEsdvOw)
- [Riverside city by Ilia Bronskiy](https://unsplash.com/photos/an-aerial-view-of-a-city-with-a-river-running-through-it-LrOeu09IjJM)
- [Highway interchange by Horizon flights](https://unsplash.com/photos/aerial-view-of-a-highway-interchange-and-urban-sprawl-UGvnLuq1xR8)

- [Wind by Julia Taubitz](https://unsplash.com/photos/offshore-jack-up-rig-and-wind-turbines-in-calm-water-VVO7hqPYa4c)
- [Plant by Subhash Chand](https://unsplash.com/photos/aerial-view-of-a-water-treatment-plant-with-surrounding-fields-T-q7fVaJgHA)
- [Tracks by Bence Balla-Schottner](https://unsplash.com/photos/aerial-photography-of-train-tracks-during-daytime-ywUOMuLZovY)
- [Field by Joseph Sullan](https://unsplash.com/photos/a-man-in-a-hard-hat-working-on-a-construction-site-eWjO2wrGW5k)
- [Solar by Daniel Miksha](https://unsplash.com/photos/rows-of-solar-panels-in-a-grassy-field-from-above-n2Q4QtRNeUg)
- [Night by Andrew Lvov](https://unsplash.com/photos/aerial-view-of-a-city-at-night-with-glowing-lights-mowtrf9TSZ8)
- [Winter by Henry St.Martin](https://unsplash.com/photos/aerial-view-of-houses-in-a-snowy-residential-neighborhood-P8LB3xVogRk)

Use photographic tiles across all nine public pages. Direct visitors to industry and service sections through descriptive links. Keep upcoming resources visibly labeled and preserve quantitative charts.

### Technical and industry pages

The owner broadened the service scope to infrastructure with shared constraints, connected assets, or long planning horizons. Rail, power, and water describe professional experience. Freight terminal and facility expansion examples illustrate decisions in other settings.

The dedicated feature explains physical constraints and connectivity, data integrity and uncertainty, extreme events and interpretability, and lifecycle and failure consequences. Compare specific application contexts using qualified language. Explain graph methods and simpler baselines. Use an illustrative demand series to explain what average error, peak error, bias, and interval coverage reveal.

The Industries page begins with concise railway, power, and water experience summaries. Organize its remaining sections around water districts, municipalities, transportation planning, natural gas distribution, public electric utilities, railway operators, and consulting firms. Cover the decisions they face, data challenges, and relevant analytical support.

Use original responsive SVGs, text summaries, visible labels, and consistent axes, units, and legends where applicable. Mark conceptual illustrations and synthetic data. Preserve the original company logo on white and use the approved palette, Inter, IBM Plex Mono, system fallbacks, and a bright engineering-report style. Seek approval before creating logo variants.

## Architecture and release

- Keep React, TypeScript, Vite, npm, and Cloudflare Workers with Static Assets. Use build-time React rendering to generate HTML for public routes and the 404 page. Center navigation, page metadata, and sitemap generation on the public route registry. Keep browser JavaScript limited to navigation enhancement.
- Keep company configuration, industry needs, consulting content, philosophy, methodology, and application status separate from presentation. Keep published Insights in reviewed Markdown with metadata, safe rendering, and support for tables, references, related content, and structured technical figures.
- Route API requests to the Worker ahead of static handling. Return the documented health payload, JSON 404 for unknown API paths, and 405 with Allow for unsupported methods on the health endpoint. Use Cloudflare's asset handling for page URLs and HTTP 404 responses.
- Provide route-level metadata, Open Graph, Organization structured data, robots, and a sitemap when the public origin is verified. Apply security headers and verify keyboard access, focus, responsive reflow, chart descriptions, and readable contrast.
- Keep AI Lab entries marked Planned until verified. Separate future applications from the corporate website through approved Workers, routes, repositories, or subdomains. Introduce no paid AI, production authentication, payments, databases, or tracking in this release.
- Develop the branded foundation and confirm prerendering first. Build the technical feature and corporate pages next, then complete diagrams and resource pages. Finish with API integration, accessibility, performance, and route verification.

## Acceptance and open inputs

Run dependency installation from the lockfile, lint, type checks, production build, automated HTTP checks, and local preview. Verify all nine routes, hard refresh, HTML with JavaScript disabled, response headers, unknown routes, and the health API contract. Review browser layouts, keyboard interactions, and contrast. Collect representative screenshots and document checks unavailable in the local environment.

Confirm the public domain and business email before public release. Optional background details, projects, assets, and article drafts require verification before publication. Leave out unsupported claims and placeholder contact data. The original logo's file size is a performance consideration. An optimized variant requires separate approval.

Use a local production preview for owner review. Obtain explicit authorization for production deployment, production Cloudflare settings, or DNS changes. Keep Google Workspace settings intact. Request permission before committing or pushing. Website content, code, comments, and repository documentation are in English. Design and implementation discussions with the owner are in Chinese.

## Version 1.1 verification history

- A clean `npm ci` from the lockfile completed. Type checks, lint, and the production build passed.
- All seven HTTP integration tests passed in the Cloudflare local runtime. Both sitemap configurations were tested, using a reserved test domain in a temporary build. The final build omits absolute site URLs until the public origin is confirmed.
- Chromium verified all nine pages and reloads, keyboard navigation, native mobile navigation without JavaScript, and responsive reflow at widths from 320 to 1920 pixels. An axe scan reported no violations on the nine public pages in the tested desktop configuration.
- A single Lighthouse mobile lab run scored 100 for performance, accessibility, and SEO on both the homepage and the Infrastructure Machine Learning page. LCP was approximately 0.91 seconds on both, with CLS of 0.038 and 0.017 respectively. These are local measurements. Field performance, other browser engines, and production routing remain unverified.
- The original logo matched the deployed asset candidate byte-for-byte. The approved domain, business email, and deployment authorization remain release inputs.
