# Motion and OREO

The selected implementation is layered SVG plus CSS transforms. It avoids a WebGL runtime and separate animation dependency. No videos or generated animation clips were produced; the environment is layered still artwork with lightweight motion.

## OREO

`Companion.tsx` draws an original cream robot with a dark face, amber eyes, brass joints and a burgundy scarf. Head, arm, eyes and body are separate vector groups. States are typed as idle, greeting, happy, curious, thinking, listening, speaking, exploring, sleeping, error and reduced-motion.

The hero greets with two arm waves. The world explorer tilts its head when a destination is hovered or focused. The lab uses a thinking pose. Opening the guide focuses the question field; focus changes the listening pose, and choosing a response changes the speaking pose. Sleeping and error poses are available visual states but are not artificial application events. Not every state is continuously exercised in the UI.

The guide uses predefined answers from repository content. It covers identity, projects, stack, research, professional experience, education, résumé and contact. Unknown questions receive an explicit fallback. Input is bounded to 300 characters and rendered as text. No question leaves the browser, no microphone is requested, and no AI provider is connected. The interface explicitly identifies itself as a curated guide rather than generative AI.

Native `<dialog>` provides modal semantics and Escape dismissal. Explicit forward/reverse Tab wrapping keeps focus among its controls, and closing restores focus to the trigger. There is no persistent floating widget covering content. A future provider can replace the answer resolver behind a server endpoint, but would need separate credentials, validation, request limits and grounded-response tests; none are claimed today.

## Motion vocabulary

- Feedback: 180 ms; cards: 320–500 ms; headline: 800–900 ms.
- Hero environment and portrait respond to pointer depth on hover-capable devices only.
- Project cards use restrained perspective tilt; previews and arrows respond independently.
- Journey path thickness responds to destination selection; OREO responds to hover and keyboard focus.
- The header gains a restrained border on scroll and marks visible navigation sections.
- An intersection observer pauses character animation outside nearby sections.
- Reduced motion disables animations, transitions and parallax. The browser check confirms computed OREO animation is `none`.

## Lightweight loop storyboards

| Scene | First/final frame and movement | Duration / responsive treatment |
| --- | --- | --- |
| Hero | Same static atelier frame; greeting arm rises and returns; portrait/environment use a maximum few degrees of pointer tilt | Two 1-second waves; no required loader; mobile remains still except greeting |
| World | Same sunset valley frame; explorer head gently turns and returns; path highlights on interaction | 8-second occasional head cycle; vertical mobile composition |
| Lab | Same desk frame; thinking pose with occasional blink | 7-second blink interval; pinned notes respond to focus/hover |
| Contact | Same sunset landscape throughout | Static by design; all links remain immediately available |

These are equivalent lightweight treatments, not claims of full cinematic video, camera travel, photorealistic 3D, independent foliage animation or a rigged GLB character.
