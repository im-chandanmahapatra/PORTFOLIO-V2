# Architecture and maintenance

The application retains React 19, TypeScript, TanStack Start/Router, Vite and Nitro's Vercel preset. The generated router now supports `/`, five `/work/$slug` case studies and four `/research/$slug` entries. Invalid detail slugs produce an HTTP 404 with a useful return link.

## Files

- `src/components/atelier/Atelier.tsx`: homepage sections, shared header/footer, responsive navigation and depth interactions.
- `Companion.tsx`: SVG character, bounded local answer resolver and accessible guide dialog.
- `ContactForm.tsx`: lazily loaded form, validation, sending/success/error states and direct-email fallback.
- `content.ts`: four research notebook entries with explicit study, implementation or learning status.
- `src/components/portfolio/data.ts`: retained profile, project, education and research truth. Formatting changed; factual content was preserved.
- `src/routes/__root.tsx`: SSR shell, local styles, metadata, Person schema and fallback pages.
- `src/routes/index.tsx`, `work.$slug.tsx`, `research.$slug.tsx`: route-specific metadata and content.
- `src/server/actions.ts`: server-only Resend action, Zod validation, HTML escaping and per-process rate limit.
- `src/styles.css`, `src/styles/responsive.css`: design tokens and responsive styling.
- `public/assets/atelier/`: original environments, CM assets and paper grain. `public/og-atelier.png` is the social preview.
- `public/robots.txt`, `sitemap.xml`, `manifest.webmanifest`: updated site identity and routes.
- `package.json`: explicit typecheck and source-scoped lint scripts. `eslint.config.js` excludes generated/build/backup artifacts.

Obsolete portfolio components, theme management and animation helpers were removed only after creating the safe source backup. They referenced absent dependencies and are replaced by the atelier components. The old public assets, original photographs, project images, PDFs and previous documentation were not deleted. Existing prior deletions in the initial worktree should not be mistaken for new deletions in this implementation.

CSS/SVG now own motion. Installed GSAP, Three, React Three Fiber and Tailwind remain in the inherited dependency manifest but are not used by the new client components. They are not part of the homepage runtime bundle. The Tailwind Vite plugin remains for build compatibility; dependency pruning can be done separately with a lockfile review.

## Contact delivery

`RESEND_API_KEY` remains exclusively server-side. `CONTACT_FROM_EMAIL` can specify a verified sender; the inherited onboarding sender is a development fallback. Do not expose either through `VITE_` variables. No actual email was sent during QA. The form's failure path was tested with network interception. Delivery, verified-domain setup and inbox receipt remain unverified.

The in-memory email rate limit is best-effort per process; it is not a distributed abuse-prevention system across serverless instances. A public high-traffic deployment should use a durable limit and an appropriate bot challenge. This limitation is documented rather than hidden behind a claim of production-grade spam protection.

## Deployment and caching

The existing Vercel security headers were retained. Canonicals use the user-supplied `dev-chandan-portfolio.vercel.app` URL. No production deployment occurred. The local Nitro preview does not reproduce all Vercel cache headers, so Lighthouse cache warnings need hosted verification. Public artwork uses stable filenames; adjust its cache policy or version names when replacing it.
