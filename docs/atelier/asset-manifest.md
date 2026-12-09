# Asset production manifest

All production assets are local. The user's reference screenshot is used only for comparison, never as a production background or a crop. Original personal images are unchanged. The portrait was inspected and reused with CSS cropping and restrained grading; it was not uploaded to image generation.

`asset-inventory.json` records the exact path, dimensions, format and byte size of 34 image/vector/PDF artifacts. Font licenses remain with their installed packages. Repository artwork is treated as user-supplied material; its original authorship/license was not independently verified. Generated environments were produced with the built-in image tool using original prompts; no third-party artwork was downloaded.

## Production matrix

| ID / intended use | Dimensions / ratio | Source and rights | Format / bytes | Mobile alternative / status |
| --- | --- | --- | --- | --- |
| hero-environment | 1400×933 / 3:2 | Original generated atelier, prompt A | WebP / 225,970 | 768×512 / 82,620 bytes; implemented |
| personal-hero | 768×1024 / 3:4 | Authentic repository portrait, user supplied | WebP / 29,584 | 480×640 / 12,890 bytes; implemented |
| foliage | Part of atelier/world/lab | Original generated environments | Included in scene files | CSS crop; implemented as scene detail, not an independent animated asset |
| workspace-objects | Part of hero scene | Original generated desk, lamp, laptop and books | Included in atelier WebP | CSS crop; implemented |
| window-landscape | Part of hero scene | Original generated Odisha-inspired setting | Included in atelier WebP | CSS crop; implemented |
| oreo | 200×210 SVG viewBox | Original code-drawn character | Inline SVG in `Companion.tsx` | Scales to context; implemented |
| oreo-states | Same viewBox | Programmable head/arm/eye transforms | CSS/SVG, no sprite download | Reduced-motion fallback; implemented, see state caveats |
| world-panorama | 1920×640 / 3:1 | Original generated panorama, prompt B | WebP / 276,182 | Full-size asset retained for clear tall crops; 768×256 derivative archived but not used for the tall scene |
| journey-path | 900×200 SVG viewBox | Original code | Inline SVG | Responsive viewBox; implemented |
| destinations | Responsive HTML | Original semantic links and CSS shapes | No bitmap | Three staggered mobile markers; implemented |
| tradevault-cover | Existing detail and cover artwork | Repository supplied; not a live screenshot capture | Detail WebP / 50,490; cover / 80,340 | Responsive CSS device; implemented |
| doseloop-cover | Existing detail and cover artwork | Repository supplied; not a live screenshot capture | Detail WebP / 52,448; cover / 88,110 | Responsive CSS device; implemented |
| harvestiq-cover | Existing detail and cover artwork | Repository supplied, financial dashboard | Detail WebP / 28,258; cover / 86,752 | Responsive CSS device; implemented |
| lab-environment | 1600×533 / 3:1 | Original generated atelier, prompt C | WebP / 147,824 | Full-size used for tall crop; 768×256 derivative available; implemented |
| research-diagrams | Responsive HTML | Original diagrams based on repository case-study content | Editable text and arrows | Wraps on mobile; implemented |
| authentic-about | 480×640 / 3:4 source | Original portrait derivative | WebP / 12,890 | Reframed photo with caption; implemented |
| build-scene | Responsive crop | Reuses original atelier | Cached scene + Lucide SVG | Vertical card crop; implemented |
| explore-scene | Responsive crop | Reuses original panorama + telescope icon | Cached scene + Lucide SVG | Vertical card crop; implemented |
| grow-scene | Responsive crop | Reuses original panorama + sprout icon | Cached scene + Lucide SVG | Vertical card crop; implemented |
| contact-landscape | Responsive panorama crop | Reuses original panorama | Cached world WebP | Dark overlay and vertical layout; implemented |
| paper-grain | 160×160 / 1:1 | Original deterministic SVG dots | SVG; exact bytes in inventory | Same tile; implemented |
| decorative-vectors | Responsive | Original CSS/SVG rules; Lucide line icons (ISC) | Inline or CSS | Same components; implemented |
| cm-symbol | 80×68 SVG viewBox | Original path-based monogram | SVG light/dark variants | Used as favicon and header mark; implemented |
| cm-wordmark | 550×70 SVG viewBox | Original mark and wordmark composition | SVG light/dark variants | Compact symbol on small surfaces; implemented |
| social-preview | 1200×630 | Original SVG composition using CM identity | `social-card.svg` + `og-atelier.png` | Standard social image; implemented |
| video-loops | Not generated | Lightweight motion selected | No blocking video downloads | Storyboards in motion document |

The project covers keep the repository's interface artwork rather than fabricating charts or crop-health data. The case-study caption explicitly identifies interface values as demonstration data. The existing DoseLoop artwork includes a phone and dashboard; it is presented as a web application rather than inventing a native mobile implementation.

## Built-in generation prompts

**A — atelier.** “Use case: illustration-story. Create a production website environment asset, landscape 3:2. Original hand-painted cinematic anime environmental illustration, refined warm editorial art, rich natural detail. A sunlit creative engineer's atelier in Odisha, India, arched wooden window looking onto distant ancient Kalinga temple architecture, blue-lavender mountains and peach sunset sky. Wooden desk in foreground with an open unbranded laptop seen from behind, ivory coffee cup, stacked unlabelled books, sketchbook, brass desk lamp on right. Cascading green and golden foliage frames upper corners. The center right has open softly illuminated space for a separate photographic portrait overlay. No people, no robots, no writing, no logos, no UI. Warm ivory, deep olive, brass, burgundy accents. Composition full bleed, sophisticated detailed painterly background, warm afternoon light, not a website screenshot.”

**B — world.** “Use case: illustration-story. Asset: original panoramic landscape background for an interactive personal portfolio, wide 3:1 composition. A richly detailed hand-painted cinematic anime landscape of an imagined Odisha-inspired world. Warm peach-gold sunset, layers of blue-violet mountains, ancient Kalinga temple silhouettes on hills, winding river and stone arched bridge across valley, terraced gardens, olive foliage and little wildflowers in foreground. Sweeping panoramic view with strong atmospheric perspective. Composition lower third detailed valley and bridge; upper middle sky and distant mountains calm enough for separate HTML destination markers. Left side foreground rocky bluff with wildflowers for separate explorer character. Consistent premium illustrated storybook art, painterly natural textures, golden hour, burgundy and warm ivory accents, refined not childish. NO people, NO robots, NO text, NO labels, NO cards, NO UI, NO map symbols, NO website mockup. Edge-to-edge standalone landscape illustration.”

**C — laboratory.** “Use case: illustration-story. Standalone production background illustration, wide landscape 3:1. Warm hand-painted anime-inspired research atelier in same palette as sunset Odisha mountain landscapes: cream, golden brass, deep olive, mahogany and burgundy. Composition: left third quiet softly lit ivory plaster wall suitable behind separate text overlay; center wooden laboratory desk with open notebooks, brass reading lamp, pencils, small glass flask, tiny mechanical components; right third pinboard with blank cream sheets, diagrams with ONLY simple fine interconnected lines and no lettering. Arched sunset window in background, hanging green foliage overhead. Rich elegant painterly detail, cinematic warm lighting, sophisticated imaginative technology workspace, not a chemistry factory. No people, no robots, no text, no writing, no logos, no user interface, no website.”

Selected outputs were optimized into `public/assets/atelier/`. Original generation files remain under the Codex generated-images directory; production does not depend on that directory.
