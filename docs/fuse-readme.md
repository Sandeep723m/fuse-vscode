# Fuse — editable standalone website project

A self-contained multipage VS Code project reconstructed from the reference site's public rendered HTML, CSS, assets, responsive variants, and publicly delivered appear-animation metadata on 29 December 2026. The original private visual-editor project and backend were not available. This is a standalone implementation, not an export of the proprietary editor and not a screenshot-based site.

## Quick start (macOS/Windows/Linux)
1. Unzip the archive. Open the `fuse-vscode` folder in VS Code.
2. Use Node.js 18 or newer (`node -v`). No dependency install or account is required: the animation libraries are bundled locally.
3. Open the VS Code terminal and run:

   ```sh
   npm run dev
   ```

4. Open `http://localhost:5173/`. Edit the source files and refresh. Set `PORT=8080` before the command if you need another port.

For static deployment:

```sh
npm run check
npm run build
npm run preview
```

The build creates `dist/`, one folder/index.html per source route and a `404.html`. Deploy `dist/` on a static web host that supports directory index pages and custom 404 fallback. The preview and production output do not require the original hosted platform. The `dist/` folder is intentionally not duplicated in this ZIP; generate it from the editable source using the command above.

## Contents
- 34 sitemap pages, one custom 404 page, and a local-only sign-in fallback (the reference sign-in link pointed to a template creator, not an account service).
- `src/pages/*/layout.html`: each route's outer layout with explicit `<!-- include: ... -->` references.
- `src/pages/*/sections/*.html`: individually editable section/variant markup; `data-component` identifies source component/layer names. Responsive variants are intentionally preserved to retain their published geometry.
- `src/pages/*/sprites.html`: page-specific SVG symbols, vector assets editable as markup.
- `src/components/`: shared header/footer/CTA and remaining layout variants, deduplicated by content. Search for filenames in `layout.html` to see which pages import them.
- `src/styles/tokens.css`: semantic color and font aliases, mapped to the site's actual 46 color variables. Central palette editing.
- `src/styles/fonts.css`: preserved locally hosted webfont declarations; `public/assets/fonts/` holds the actual files.
- `src/styles/routes/*.css`: editable original rendered geometry and responsive CSS. Generated layout selectors were renamed consistently to `fuse-*`; they remain deliberately granular for fidelity. For a redesign add clearer selectors via the existing component attributes, or replace sections with hand-authored components.
- `src/styles/site.css`: independent accessible interaction/state styling.
- `src/js/config.js`: editable nav, form, FAQ, ticker, slider and animation settings.
- `src/js/main.js`: independent JavaScript behavior, GSAP and ScrollTrigger-based reveal/widget/counter animations, nav, accordion, ticker, slider, search, demo state and forms.
- `src/motion/*.json`: extracted public appear-animation metadata including initial/final states and timing by breakpoint; other motion is implemented in the editable JS layer.
- `public/assets/`: 315 downloaded image, vector and font assets stored locally. Original size variants resolve to the same full-resolution image; `docs/ASSET_INDEX.json` lists every file and size.
- `public/vendor/`: GSAP 3.13.0 and ScrollTrigger 3.13.0. These are replacement libraries used by the local project; the original inspected site delivered React, Framer and Motion bundles.
- `docs/`: design system, tokens, route inventory, technical inspection, motion notes, asset index and verification report.

## How to edit
**Colors/fonts:** change the semantic variables in `src/styles/tokens.css`. The route styles preserve preset rules and reference these aliases; miniature dashboard artwork may use additional inline colors or font overrides, which can be edited directly in the section HTML. Search for the color or component label to update those.

**Text, images and page order:** choose a route in `src/routes.json` or `docs/PAGE_INVENTORY.md`, edit its section files, and reorder the `include` comments in the route layout. For desktop, tablet and phone duplicated markup, change matching variants consistently. Replace asset files or update `src`/CSS URL paths to the new local file.

**Header/footer/links:** edit the corresponding reused fragments and `navigation` array in `src/js/config.js`. Add a new route by cloning a page folder, creating a stylesheet and motion JSON, and adding a route record to `src/routes.json`.

**Motion:** update the settings at the top of `src/js/config.js`. The JSON gives the original public appear-state values; the GSAP timeline interpolates them and adds standalone ScrollTrigger entrances. Section and widget behavior may not reproduce every original frame or unpublished variant; the independent implementation is customizable.

**Forms/auth:** all forms are front-end-only demo flows. No data is sent, no original analytics or form endpoints are included, and the sign-in fallback does not collect credentials. Connect an authorized backend/CRM and real authentication only after specifying your integration. FAQ closed answers and menu panels have locally editable reconstructed content where the SSR only delivered the closed state.

## Important scope and usage
The site uses the reference's public presentation layer, branding, media and textual material, with published layout and responsive CSS preserved and hosted runtime/badge/URL removed from the rendered project. Public availability does not grant redistribution or commercial-use rights. Before republishing, confirm the template, logos, customer quotes, images and fonts are licensed for your intended use, replace demo claims with verified product data, and retain any required attribution. The project is delivered for editing/reference; it does not claim ownership of the source brand or assets. GSAP and other bundled assets remain subject to their respective license terms. Review the GSAP license at https://gsap.com/standard-license/ before distribution.

The source design is not represented as an exact pixel-by-pixel verified clone at every width. See `docs/VERIFICATION.md` for the tests actually performed and remaining visual verification. 
