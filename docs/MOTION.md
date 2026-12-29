# Motion and interaction inventory

The inspected public source loads React, Framer and Motion modules, plus bespoke components (logo ticker, slider, counters, integration filtering and more). It does not expose the private project editor or canonical authoring source. A GSAP runtime was not established as the original primary animation engine. This local project deliberately replaces the hosted runtime with editable vanilla JS + locally bundled GSAP 3.13.0 and ScrollTrigger 3.13.0.

| Pattern | Local implementation / edit location |
|---|---|
| Appear ID animation | `src/motion/<route>.json`: original public initial/final opacity, x/y, scale, rotation, spring parameters, delay and responsive variant entries. `main.js` translates defaults to GSAP timeline; easing/duration are customizable. |
| Scroll reveal | GSAP ScrollTrigger, once per visible section heading or identified initially hidden widget layer. `config.js` controls start, duration, displacement, stagger, easing. |
| Logo ticker | Infinite duplicated local track, pixel speed and pause-on-hover configurable. |
| Customer stories slider | Retained published track geometry and slide artwork; dot navigation, loop by index, autoplay/pause, touch/pointer swipe; transition settings editable. |
| Numeric metrics | Once-per-view GSAP tween of numeric labels with original suffix and precision. |
| Budget request widget | Local sample interaction with request-sent state reset; no actual request is transmitted. |
| Header/dropdown/mobile menu | Reconstructed accessible dropdown and mobile panel; local data array controls labels and page links. |
| FAQ | Expanded/collapsed answer, optional exclusivity, keyboard support and animated height. The closed-state content was not fully distinct in the public source; editable replacement answers are identified in config. |
| Integration search | Live filtering against locally rendered integration cards with an empty-state message. |
| Forms | Browser validation, local enabled/disabled states, success toast. No network submit. |
| Reduced motion | CSS `prefers-reduced-motion`, JS skips GSAP and continuous ticker/autoplay when requested. |

The original bundle contains more proprietary animation/variant logic than public SSR metadata can describe. Exact private timelines, all design-editor states, custom spring physics, original form backend and authored code are not recoverable from the reference URL alone. The implementation preserves the published visual structure and rebuilds important interactions with explicit, editable settings rather than embedding the original compiled runtime. Test and refine pacing to taste in VS Code.
