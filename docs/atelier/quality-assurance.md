# Quality assurance — 9 December 2026

## Build and source checks

The production build succeeds with the retained Vercel/Nitro target. TypeScript passes. Source-scoped ESLint passes after formatting and removing a non-component export. The lint command intentionally excludes prior agents' hidden scratch repositories and generated deployment output; it checks the application and configuration. Logs are stored beside this report.

## Functional checks

`qa-browser.js`, `browser-results.json` and `production-results.json` record the checks. Browser automation ran against both development and compiled production previews.

- Widths 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 and 2560: no horizontal overflow.
- All five project routes and four research routes: HTTP 200, expected heading and no mobile overflow.
- Invalid project slug: HTTP 404 and a useful return-home view.
- Mobile navigation opens; Escape closes it and restores the toggle state.
- OREO opens a labelled native dialog, answers project, HarvestIQ and professional-experience questions, and closes with Escape. Twelve forward and twelve reverse Tab steps remain inside the dialog; focus returns to its trigger on close. Unknown questions have a bounded fallback. Questions remain local.
- “View All Work” reveals the two earlier projects and toggles back.
- Contact form validation and sending-error fallback checked. POST requests were intercepted; no email was sent. The direct-email link remains usable on error.
- Résumé, research PDF, robots and sitemap: HTTP 200.
- Production image check: all 14 rendered image instances decode successfully. A transient logo load in an earlier development run was rechecked successfully in production.
- Instrument Serif, Manrope and IBM Plex Mono all load locally.
- Reduced-motion check: computed OREO animation name is `none`.
- Production navigation and screenshots produced no uncaught page errors. Expected logs from the deliberately aborted email request and deliberate 404 are recorded separately.

Keyboard and touch-target behavior were inspected for primary controls. Automated accessibility checks are not a substitute for a complete screen-reader audit; such an audit was not performed.

## Production measurements

Lighthouse ran against the local compiled Nitro preview on Windows/Chrome 158. These are local lab observations, not field Core Web Vitals or hosted Vercel guarantees. Reports are in `output/playwright/`.

| Run | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Initial mobile, simulated throttling | 56 | 100 | 100 | 100 | 3.4 s | 6,790 ms | 0.001 |
| Refined mobile, simulated throttling | 51 | 100 | 100 | 100 | 3.8 s | 7,470 ms | 0 |
| Isolated mobile diagnostic, simulated | 56 | — | — | — | 3.3 s | 7,030 ms | 0 |
| Desktop preset | 63 | 100 | 100 | 100 | 1.3 s | 1,580 ms | 0.001 |
| Mobile diagnostic, applied DevTools throttling | 53 | — | — | — | 4.9 s | 710 ms | 0 |

The isolated trace includes a roughly 1.7-second renderer `RunTask` without attributable child events and with very little reported thread CPU time. Its cause was not established. It would be misleading to blame a specific application function or dismiss the poor scores as merely environmental. The alternate throttling run also remains below target.

The requested performance score of 90+, mobile LCP ≤2.5 s and INP ≤200 ms are **not verified**. INP requires real interactions/field measurement and is not inferred from TBT. No 60 fps claim is made. CLS is comfortably below 0.1 in the recorded runs.

The refined mobile report records approximately **912 KB transferred**, 26 requests, six scripts, two stylesheets and four fonts. Initial production JavaScript chunks total approximately **129 KB gzip**, below the suggested 200 KB budget. Hero environment sizes are 226 KB desktop and 83 KB mobile. High-resolution landscape imagery is retained for sharp vertical mobile crops. Cache warnings partly reflect the local preview rather than deployed Vercel headers; hosted behavior remains untested.

## Remaining limitations

1. Performance is the principal unmet acceptance criterion. The original renderer trace is retained for further diagnosis.
2. Resend's real delivery, sender verification and inbox receipt were not tested. No external message was authorized or sent.
3. OREO is a local curated guide. There is no connected LLM, voice, or external conversation storage.
4. The environment has CSS/SVG depth, not a full real-time 3D world. No cinematic videos were produced.
5. External creative-reference access was partial; the initial audit records which sites were actually observed in a browser.
6. Production deployment was explicitly withheld as requested.
