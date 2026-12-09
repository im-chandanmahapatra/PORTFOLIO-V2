# The World of Chandan — A Digital Atelier

A reference-driven portfolio for Chandan Mahapatra: an illustrated atelier, authentic portrait, interactive landscape, selected products, research notebook and original OREO companion.

Built with React 19, TypeScript, TanStack Start/Router, Vite and Nitro. The existing Vercel deployment target is retained. Motion uses CSS transforms and layered SVG; there is no required WebGL or video download.

## Run locally

Use Node.js 22.12+ and npm with the checked-in lockfile.

```sh
npm ci
npm run dev
```

Open **http://localhost:3000**. No API key is needed to browse the portfolio or use OREO.

```sh
npm run typecheck
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

The production build writes `.vercel/output`. Preview uses the compiled build. No deployment is performed by these commands.

## Contact setup

Copy `.env.example` to `.env` and configure `RESEND_API_KEY` only if server-side contact delivery is needed. Set `CONTACT_FROM_EMAIL` to an approved sender after verifying the domain with Resend. Keep credentials out of client-side `VITE_` variables and source control.

The contact form validates input, escapes email HTML, limits repeat submissions per process and exposes a direct-email fallback when delivery fails. A production multi-instance abuse limit would require durable storage. Real email delivery was not exercised during the redesign; browser QA intercepted submission requests.

## Content and structure

```text
src/components/atelier/      Homepage, OREO, guide, contact form, research content
src/components/portfolio/    Retained profile/project/research source data
src/routes/                 Home, project case studies, research detail routes
src/server/actions.ts       Server-side contact delivery
src/styles.css              Tokens and component styling
src/styles/responsive.css   Responsive layouts and motion preferences
src/assets/Images/          Original photographs and project artwork (preserved)
src/assets/v2/              Existing optimized image derivatives
public/assets/atelier/     Original environments, CM identity, paper texture
docs/atelier/               Audit, design, assets, architecture and QA evidence
output/playwright/          Screenshots and Lighthouse reports
```

Edit profile, education and project facts in `src/components/portfolio/data.ts`. Edit the four notebook entries in `src/components/atelier/content.ts`. The site's current canonical origin is `https://dev-chandan-portfolio.vercel.app`; update root/route metadata, sitemap and robots together when changing domains.

OREO is a clearly labelled **local portfolio guide with predefined answers**. No language model, microphone or external chat service is connected. Its character is original SVG and its questions never leave the browser.

## Verification and limits

All eleven requested viewport widths were checked for horizontal overflow. Five project routes, four research routes, mobile navigation, guide interactions, PDF access and reduced motion were verified. Production imagery and all local font families load.

Lighthouse accessibility, best-practices and SEO scores were 100 in the recorded desktop/mobile audits. Performance was below the requested target: 51–56 mobile and 63 desktop with simulated throttling. Desktop LCP was 1.3 s; mobile LCP was 3.3–3.8 s. These are local lab measurements, not field results. The project must not be described as achieving a 90+ performance score or the requested 98/100 design target.

See [QA](docs/atelier/quality-assurance.md), [visual comparison and weighted assessment](docs/atelier/visual-fidelity-report.md), [asset manifest and generation prompts](docs/atelier/asset-manifest.md), and [architecture](docs/atelier/architecture.md). The weighted editorial assessment is **80/100**; performance and richer cinematic layering remain the main gaps.

A safe copy of the original dirty working source is retained locally in ignored `docs/atelier/baseline/`. Original photographs and prior documentation were not overwritten. Nothing was committed, pushed or deployed.

Personal photographs and project materials remain their owners' property. Font and icon licenses remain with their packages. The original generated environments and code-drawn CM/OREO assets were created for this portfolio; no external reference-site artwork is bundled.
