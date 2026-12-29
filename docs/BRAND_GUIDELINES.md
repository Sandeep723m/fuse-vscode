# Fuse — Design system & brand direction

Source: public website reference, inspected 29 December 2026. The observed values below are recovered from CSS variables and responsive rules; the recommendations are intended as a reusable system, not an official internal brand manual.

## Brand character
Modern fintech operating system: clarity, financial trust, control, actionability and calm efficiency. Keep the page light and editorial, with generous whitespace, compact simulated product interfaces, cyan highlights and dark ink. Avoid making it look like a crypto exchange or an overly saturated neobank. Use short, benefit-first headlines, precise supporting copy and real product imagery instead of decorative charts that cannot be substantiated.

## Palette
| Role | Observed value |
|---|---|
| Ink primary | #041319 |
| Supporting text | #45474D |
| Muted text | #797C86 |
| White / base | #FFFFFF |
| Soft neutral | #F7F7F7 |
| Cool surface | #F2F3F5 |
| Light cyan surface | #F2FBFD |
| Cyan product accent | #B0FDFE |
| Cyan highlight | #6AF3FF |
| Blue action | #1168EA |
| Blue link | #0177CC |
| Navy | #002F46 |
| Green success | #248830 |
| Border | #EAEAEA |

There are 46 original CSS color tokens; the complete original-ID-to-semantic mapping lives in `DESIGN_TOKENS.json` and `src/styles/tokens.css`. Use the semantic aliases to change colors centrally. On future pages, keep the high-contrast dark ink/white combination; use cyan in highlights, hero glows and interface states. Use green only for successful or positive states and ensure a non-color indication is also provided.

## Typography
Observed font families: Google Sans Flex Variable (display), Google Sans Flex (body and many controls), and Inter for selected mock dashboard/UI content. Locally hosted font files are included. Original responsive font presets from public CSS:

| Style | Desktop | Tablet | Phone | Weight | Line-height |
|---|---:|---:|---:|---:|---:|
| Homepage display | 60px | 38px | 32px | 400 | 1.0667 |
| Section title | 48px / 32px | 32px | 24px | 400 | 1.20 |
| Feature title | 36px / 24px | 24px | 20px | 400 | 1.20 |
| Story quote | 32px | 24px | 20px | 500 | 1.20 |
| Main body | 18px | 18px | 16px | 400 | 1.4333 |
| Navigation | 16px | 16px | Responsive | 400 | 1.25 |
| Primary label | 18px | 16–18px | 16px | 500 | 1.4333 |
| Small caption | 14px | 14px | 14px | 400 | 20px |

Most presets have 0em letter spacing. A single clean type hierarchy, 400-weight headlines, restrained 500/600 labels and smaller UI typography keep the editorial feel. Individual widget-specific pixel sizes are intentionally preserved in source HTML/CSS. Use meaningful headings and readable mobile body text for new pages.

## Layout and responsive system
Observed page breakpoints: desktop ≥1200px; tablet 810–1199px; mobile ≤809px. Some custom slider/counter components introduce additional internal small-device rules. Common wide content max-width is 1312px. Frequent gaps include 8, 12, 16, 24, 32, 40, 60 and 120px. Section paddings include 100px 48px, 80px 30px and 50px 20px variants. Common radii include 8, 12, 15 and 16px plus pill-shaped elements and per-widget fractional scaling. These are observed values; do not infer one universal exact grid for every section.

Recommended new section grid: 12 columns desktop, 8 tablet, 4 mobile; 24px desktop gap, 16px tablet/mobile gap; adapt vertical rhythm to the existing spacing. Center a clear hero; preserve modest rounded corners, subtle borders and low shadows. Use larger white/light-cyan surfaces surrounding smaller, tactile dashboard cards.

## Components and states
Header with navigation, logo, dropdowns, primary demo CTA and collapsed mobile menu. Primary/secondary buttons and linked text. Hero email form, product feature tiles, mock dashboard/widget panels, metric counters, client-logo ticker, integrations grid/search, security cards, procedure steps, customer-story carousel, pricing cards/feature-comparison table, FAQ accordion, shared CTA and footer. Buttons use visual hover/focus states, disabled form submit until valid, and a front-end success toast. The originals' desktop/tablet/phone variants are preserved rather than flattened. Editable replacements are in `src/js/config.js` and `src/js/main.js`.

## Image / asset guidelines
The published visuals mix light abstract cyan gradients and glows, vector icons/logos, stylized product dashboard artwork, UI mockups and editorial case-study images. Store replacements locally, preferably compressed WebP/AVIF for photography, SVG for icons and vector logos, transparent PNG where needed. Product mockups should use accurate, sanitized interface content with plausible dummy values, not fake illegible AI dashboard text. Keep photos neutral and modern, with room for layout crop; avoid overdoing purple neon, financial stock clichés or stock crypto imagery. Use approved third-party marks, verified testimonials and cleared imagery. Provide informative alt text where relevant. `ASSET_INDEX.json` inventories all locally downloaded assets.

## Motion language
A quiet finance-product experience: fades, mild vertical displacement, spring-like easing, scrolling entrances, continuous partner-logo ticker, structured slide transition and short UI state changes. Avoid excessive rotation, parallax or bounce. Respect reduced motion and ensure essential content remains available without the animation. The replacement stack uses local GSAP and ScrollTrigger; public source appearance parameters are preserved in `src/motion`. See `MOTION.md`.
