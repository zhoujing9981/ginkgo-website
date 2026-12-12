# Ginkgo Lab LLC — Repository Development Guidelines

## Project Requirements

- Read docs/WEBSITE_REQUIREMENTS.md before making significant changes.
- Treat WEBSITE_REQUIREMENTS.md as the authoritative business, branding, design, and technical requirements.
- Preserve approved requirements unless the repository owner explicitly changes them.

## Language

- Discuss implementation plans and design decisions with the repository owner in Chinese.
- Write all website content, source code, code comments, and technical documentation in English.

## Technology Stack

- React.
- TypeScript.
- Vite.
- Cloudflare Workers with Static Assets.
- npm.
- Git.

Preserve the existing working Cloudflare configuration unless changes are justified and approved.

## Architecture

- Maintain modular and reusable components.
- Separate business content from presentation components.
- Centralize design tokens and business configuration.
- Separate frontend and backend responsibilities.
- Minimize unnecessary dependencies.
- Avoid premature architectural complexity.

## Corporate Branding

- Preserve the original company logo.
- Follow the approved color palette and typography.
- Maintain a bright, professional, scientific engineering consultancy aesthetic.
- Do not introduce generic AI startup graphics or excessive visual effects.

## Content Integrity

- Do not fabricate customers, testimonials, credentials, licenses, project results, or professional experience.
- Distinguish confirmed experience from potential capabilities.
- Clearly label synthetic charts and conceptual illustrations.
- Do not disclose confidential employer or customer information.

## Security

- Never commit credentials or secrets.
- Never expose sensitive configuration to frontend code.
- Do not introduce paid services without approval.
- Do not modify DNS, nameservers, Google Workspace, or production Cloudflare settings without approval.
- Do not deploy to production without explicit authorization.

## Development Process

- Inspect the existing repository before implementing changes.
- Preserve unrelated user modifications.
- Obtain approval for the initial implementation plan.
- Implement approved changes incrementally.
- Run relevant tests and production builds after significant changes.
- Report actual test results and remaining limitations.
- Update documentation when architecture or development procedures change.

## Git

- Do not execute destructive Git operations without approval.
- Do not overwrite unrelated changes.
- Prefer small, logically organized changes.
- Request approval before committing or pushing unless previously authorized.

## Definition of Done

A task is complete only when the requested functionality is implemented, relevant validation has been performed, and remaining limitations have been documented.

# Repository Guidelines

## Project Structure

- `src/main.tsx` mounts the React app. Edit `src/App.tsx` for the main view, `src/App.css` for component styles, and `src/index.css` for global styles.
- Put assets imported by components in `src/assets/`. Use `public/` for files served directly by URL, such as `/favicon.svg`.
- `worker/index.ts` handles requests under `/api/`. Configure the Cloudflare Worker in `wrangler.jsonc` and the React and Cloudflare plugins in `vite.config.ts`.

## Development Commands

- `npm ci` installs dependencies from the committed lockfile.
- `npm run dev` starts Vite with the React app and local Worker.
- `npm run lint` checks TypeScript and TSX with ESLint, including React Hooks and Fast Refresh rules.
- `npm run build` runs the TypeScript project build followed by the Vite production build.
- `npm run preview` builds and serves the production bundle locally.
- `npm run cf-typegen` regenerates `worker-configuration.d.ts` after binding changes.
- `npm run deploy` builds and publishes the Worker and site to Cloudflare.

## Coding Style and Naming

Use two-space indentation in TypeScript and TSX. Name React components and their files in PascalCase, such as `App.tsx`. Use camelCase for functions and state variables. Follow the surrounding punctuation style. React source uses single quotes and omits semicolons. The Worker uses double quotes and semicolons.

## Testing

Run `npm run lint`, `npm run build`, and `npm test` before submitting changes. The Node test runner checks the built site through the local Cloudflare preview. Check affected views with `npm run dev` and verify production routing with `npm run preview`. For API changes, verify that `GET /api/health` returns the documented JSON and that unknown API paths return a JSON 404.

## Commits and Pull Requests

The only commit uses an imperative subject, “Initialize web application via create-cloudflare CLI.” Follow that pattern with a short, specific verb phrase. In pull requests, explain the change, link relevant issues, and list checks performed. Include screenshots for visible changes.
