# Initial audit — 9 December 2026

The starting worktree was already modified. `AGENTS.md` was empty. No existing changes were reverted. A copy of the working source, package files, configuration and README was saved in `baseline/`, with `pre-existing.patch` recording the initial tracked diff. The backup is ignored by Git and contains no environment file. Original photographs, screenshots, PDFs and previous design documentation remain intact.

## Findings

- React 19, TypeScript, TanStack Start/Router, Vite and Nitro with the Vercel preset. The framework and deployment target were retained.
- The homepage imported deleted Experience, ResearchPaper, Skills and Intro components. The root imported deleted platform detection and missing Lenis. Remaining components imported Framer Motion and canvas-confetti, absent from the current package manifest. The source did not represent a coherent buildable baseline.
- Existing CSS used dark indigo, Fraunces and Inter Tight, in conflict with the supplied ivory/wine reference. Google-hosted fonts and obsolete README claims no longer matched installed packages.
- `data.ts` supplied five projects, professional experience, education and an electricity forecasting study. Existing image assets include one authentic portrait, a signature and four product artworks, with optimized WebP derivatives.
- Location is **Jeypore, Odisha, India**, rather than the concept's Bhubaneswar. The email is **chandanmahapatra2400@gmail.com**. MCA is in progress. HarvestIQ is a **crypto portfolio and tax-loss harvesting dashboard**. TradeVault's current backend and authentication are mocked.
- No functioning AI-provider integration was found. The existing server integration was Resend contact delivery. Environment variable names were checked without printing secret values.
- The contact action interpolated unescaped HTML, logged a key prefix, and claimed delivery through a batch including an automatic reply. It now escapes user content, sends only to the portfolio owner, reports failure honestly and keeps credentials on the server. No test email was sent.
- Existing `.vercel/output` files were tracked and already dirty. Build-generated changes are not evidence of a deployment. Nothing was deployed or committed.

## Reference research

The attachment remained the visual authority. No external reference imagery was copied into the site.

| Reference | Access and useful observation |
| --- | --- |
| [Existing portfolio](https://dev-chandan-portfolio.vercel.app/) | Browser accessible; before screenshot saved. Local source was independently inconsistent. |
| [Ethan Smith](https://awersome-portfolio.netlify.app/) | Text accessible; expressive hero composition. No assets reused. |
| [Tom de Koning](https://www.tomdekoning.work/) | Text accessible; concise positioning and strong project hierarchy. |
| [Framer reference 1](https://significant-agency-988105.framer.app/) | Web retrieval failed; not used as visual evidence. |
| [Framer reference 2](https://lovely-nectarine-483107.framer.app/) | Web retrieval failed; not used as visual evidence. |
| [Lusion Storybook](https://v2.lusion.co/work/my-little-storybook/) | Browser inspected and captured: environmental depth, centered editorial title, calm world-building. Browser reported resource/WebGL warnings, limiting motion verification. |
| [Studio Fnt](https://studiofnt.com/) | Text and browser inspected; sparse navigation and project-first structure. Browser imagery failed to load, so no unsupported visual claims. |
| [Ordinary People](https://ordinarypeople.info/about) | Text accessible; multidisciplinary, experiment-led practice and clear editorial organization. |
| [Pinterest reference](https://pin.it/1z7sCt4qn) | Retrieval failed. |
| [Samuel Day case study](https://www.vendry.io/case-study/immersive-illustrated-portfolio-website-takes-visitors-inside-samuel-days-creative-mind-246499) | Supporting research into illustrated storytelling and scroll-based narrative. |

Full animated inspection of every external reference was not achieved; the report distinguishes retrieval from actual browser observation.
