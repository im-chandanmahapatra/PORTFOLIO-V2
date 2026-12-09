# Visual system

The reference establishes a warm digital atelier, with an editorial left-hand hero, environmental art on the right, an identity strip, a panoramic journey, three products, a laboratory, a personal introduction, capabilities and a sunset close. The implementation keeps that sequence in semantic HTML. It never uses the reference screenshot as a production background or section crop.

## Tokens

| Role | Value |
| --- | --- |
| Canvas / surface / sand | `#FAF5EB` / `#F1E7D7` / `#E5D4B9` |
| Wine / dark wine | `#681F25` / `#471619` |
| Olive / brass | `#343D29` / `#B78B49` |
| Text / secondary / border | `#281E19` / `#65564A` / `#D8C9B3` |

Instrument Serif regular and italic provide the editorial signature. Manrope is the interface/body family, with IBM Plex Mono for small technical annotations. Fonts are served locally; the selected Latin WOFF2 files total approximately 82 KB. Font package licenses remain in `node_modules/@fontsource*` and are SIL OFL licenses. Brass is used primarily for decoration rather than body copy.

`src/styles.css` owns base tokens and component styles. `src/styles/responsive.css` owns tablet/mobile adaptations, the three refinement passes and reduced-motion behavior. The desktop canvas caps at 1504 px; the sunset footer caps at 1600 px. The layout uses section-specific CSS grids aligned to common outer margins rather than an unnecessary universal 12-column wrapper.

Mobile is recomposed: text precedes the atelier artwork, the identity strip wraps, the panorama becomes a vertical journey, projects stack, lab notes remain tangible links, and the contact section becomes a single column. Breakpoints are 1200, 950, 700 and 370 px, with an extra wide-screen rule above 1600 px. Tested viewport widths are listed in the QA report.

The CM monogram is original path-based SVG, with light/dark compact marks and horizontal wordmarks. A local static grain SVG adds light texture without a full-page turbulence filter. Buttons, destinations and links have visible focus styles. Native scrolling and reduced-motion preferences are respected.
