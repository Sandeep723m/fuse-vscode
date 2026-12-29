# Shift Orbits — Website Design System & Brand Guidelines
**Version:** 1.0 · **Audit date:** 29 December 2026 · **Source:** https://shiftorbits.com/

## 01 — Executive summary

Shift Orbits has a distinctive, human-centered B2B SAP consulting identity: deep teal-green, electric lime, cool off-white, muted gray typography, and warm editorial photography. It is not the conventional blue enterprise SaaS look. Preserve that visual signature for every service, industry, lead-generation, and campaign landing page.

The website uses WordPress/Elementor global design tokens. This document reconstructs the public website's visual system from its rendered desktop styles, global CSS variables and responsive CSS. It is an inferred brand guide, not an official internal brand manual. **Observed** means extracted from the live site; **Recommended** means a proposed improvement or reusable rule for future work.

### Audit coverage
- [Home](https://shiftorbits.com/): hero, rating strip, asymmetric image/stat cards, competency cards, logos, case-study layouts, FAQ, contact and newsletter.
- [About](https://shiftorbits.com/about/): shared navigation, introductory split layout, collaboration imagery, alternating stat cards, values, service process.
- [Services](https://shiftorbits.com/services/): service-card variants, CTA callout, testimonials, four-step process.
- [Contact](https://shiftorbits.com/contact/): form fields, consent, contact methods, newsletter.
- [Blogs](https://shiftorbits.com/blogs/): shared heading/breadcrumb layout, article cards, footer.

Desktop observations were collected at an approximately 1363px viewport. Responsive values are from the global stylesheet; they are not claims that each page was independently visually tested on a physical phone.

## 02 — Brand strategy and experience

| Attribute | Design interpretation |
|---|---|
| Business | SAP Business One consulting, implementation, licensing, customization, support, advisory, training and automation |
| Audience | Small and mid-sized enterprises; business owners; CXOs; IT, finance and operations leaders |
| Positioning | Growth-focused implementation partner with genuine business and technical expertise |
| Personality | Dependable, innovative, approachable, professional and confident |
| Visual language | Contemporary editorial, generous spacing, rounded modular surfaces, purposeful high contrast, simple geometric iconography |
| Tone | Expert but plain-spoken. Focus on business results, operational clarity and partnership, not technological jargon alone |

Writing for landing pages: lead with a business problem or benefit; explain the solution in terms of the specific industry; prove the outcome with a documented case, customer approval, or verified number; finish with a consultation/demo action. Use sentence case and concise headings. Avoid generic promises, exaggerated claims, excessive superlatives and unverified testimonial or ROI statistics.

## 03 — Color system

### Observed global Elementor palette

| Semantic name | HEX / token | Purpose |
|---|---|---|
| Brand primary / deep green | #1C3F3A | Headlines, primary logo mark, dark panels, icons, text on lime |
| Brand accent / electric lime | #E3F488 | Main CTA, active nav pill, prominent numbers, service headers |
| Brand secondary / softened lime | #D6E781 | Secondary accent/variant |
| Green surface | #304E49 | Dark form fields and secondary dark surfaces |
| Text muted | #808187 | Paragraphs, eyebrow labels, inactive nav, secondary information |
| Canvas soft | #F8F9FA | Hero, navigation, alternating section background |
| Surface white | #FFFFFF | Cards, white sections, text on dark green |
| Border light | #8081874F | 31% gray alpha; subtle card/input borders |
| Social / neutral overlay | #1C24361F | 12% dark-alpha neutral icon backgrounds |
| Text inverse muted (legacy) | #FFFFFF7A | 48% white-alpha text over dark green |

Other computed colors include #575A5F (darker gray), #EAEAEB (light divider), #69727D (neutral icon), and #F0AD4E (rating stars). Pink #CC3366 appeared in generic inherited styles but is **not** a signature brand color and should not be promoted to the main design palette without evidence of deliberate use.

### Recommended semantic aliases for new landing pages

| Role | Token | Value |
|---|---|---|
| Brand action | color.action.primary | #E3F488 |
| Primary action hover (proposed) | color.action.hover | #D6E781 |
| Action foreground | color.action.on-primary | #1C3F3A |
| Text primary | color.text.primary | #1C3F3A |
| Accessible body text | color.text.body | #575A5F |
| Decorative muted text | color.text.muted | #808187 |
| Inverse text | color.text.inverse | #FFFFFF |
| Inverse secondary (proposed) | color.text.inverse-muted | #B8C6C3 |
| Background base | color.background.base | #FFFFFF |
| Background subtle | color.background.subtle | #F8F9FA |
| Background brand | color.background.brand | #1C3F3A |
| Background brand raised | color.background.brand-raised | #304E49 |
| Border subtle | color.border.subtle | #8081874F |
| Focus indicator (proposed) | color.focus | #1C3F3A on light/lime; #E3F488 on dark |

Recommended visual balance: around 65–75% white/off-white, 20–30% deep green, 5–10% lime as focal accents (not a measured site ratio). Lime belongs on CTA pills, selected labels, small icon tiles, highlights and occasional contained feature panels; never use it as the main text on white. Use authentic brand greens rather than substituting generic SaaS blue, gradients, or neon green.

### Accessibility contrast checks
Calculated WCAG relative-luminance ratios with opaque colors:
- Deep green on lime: **9.64:1**; deep green on off-white: **10.94:1**; white on deep green: **11.53:1**. Strong combinations.
- Existing gray #808187 on white: **3.88:1**, on off-white: **3.68:1**. Not sufficient for typical normal-sized body text at the 4.5:1 AA target.
- Proposed dark-gray #575A5F on white: **6.92:1**, off-white: **6.57:1**, lime: **5.79:1**.
- Proposed #B8C6C3 on deep green: **6.54:1**. Replace excessively translucent body copy on dark panels.
- White on green-raised #304E49: **9.08:1**. Prefer visible field labels and a distinguishable focus outline.

## 04 — Typography system

**Observed font family:** Figtree, sans-serif for global headings, body, controls and labels. Figtree's clean, rounded geometric forms fit the approachable technology positioning. Use one typeface consistently. No second brand font was observed in the sampled interface.

### Extracted global type scale (px)
The Elementor media rules use desktop above 1024px, tablet up to 1024px and mobile up to 767px. Widget-specific overrides exist, so treat this table as the underlying scale.

| Style | Desktop | Tablet | Mobile | Weight | Line height / tracking |
|---|---:|---:|---:|---:|---|
| Display/hero | 60 | 52 | 44 | 500 | 1.20 / -0.03em |
| Section heading | 45 | 42 | 36 | 500 | 1.15 / -0.03em |
| Subsection/large CTA | 35 | 32 | 30 | 500 | 1.25 / -0.02em |
| Supporting heading | 30 | 28 | 26 | 500 | Not set in global token |
| Stat/strong heading | 28 | 26 | 24 | 600 | -0.03em; 1.20 observed |
| Quote/feature title | 26 | 24 | 22 | 500 | 1.25 / -0.025em |
| Card heading | 22 | 21 | 20 | 500 | 1.25 / -0.02em |
| Lead paragraph / testimonial | 20 | 19 | 18 | 400 | 1.50 / -0.02em |
| CTA/emphasis | 20 | 19 | 18 | 600 | +0.2px tracking |
| Eyebrow | 18 | 17 | 16 | 500 | 1.25 / -0.025em observed |
| Main body | 16 | 15 | 14 | 400 | 1.50 observed |
| Small label/nav | 14 | 14 | 13 | 500 | 1.25 observed |

Additional global tokens: 57px/600 display number (52px tablet; no independent mobile override found), 130px/500 oversized number (100px mobile). These are occasional display/stat styles, not standard copy.

**Recommended new-page refinement:** keep body at 16px minimum on mobile (rather than the site's 14px global fallback). Use H1 36–44px on narrow phones to avoid awkward wrapping; keep H1 weight 500 and tracking near -3%. Use 400 for paragraphs, 500 for headings/cards, 600 for buttons and evidence figures. Avoid bold headings everywhere, italics for decorative marketing, all-caps text blocks and overly long copy lines. Limit hero headlines to about 10–14 words and 2–3 lines on laptop when possible; do not force line breaks that break on mobile.

## 05 — Layout, spacing and shape

### Observed
- Header: full-width off-white sticky navigation, approximately 103px tall at the sampled desktop viewport; brand logo left, central menu, social icons right. Active link is a lime capsule.
- Hero: wide editorial canvas with a split headline/secondary-copy composition. Rounded modular imagery and stat panels below; asymmetrical widths and 30px gaps.
- Common inner container widths observed: about 1290px for broad hero/sections, ~1195px header content, ~1150px case-study panels.
- Services: 4-column desktop cards, 30px gutters, approximately 295px card width; 2 cards plus larger CTA panel on the following row. Header tile can be lime or deep green.
- Wide case studies alternate lime and green content panels with white framing, 15–20px corners and very restrained shadows.
- Cards use 30–35px padding and 15–20px radii. Section and nested gaps observed include 10, 20 and 30px.
- Contact and newsletter forms use rounded inputs with 10–15px radius; pills at 100–200px radius; social icons circular.

### Recommended Figma layout and spacing
Use a 4px base with a small representative semantic scale (0, 4, 8, 12, 16, 20, 24, 30, 32, 35, 40, 48, 64, 80, 96, 120). The 30 and 35 steps preserve existing visual proportions.

| Breakpoint | Grid | Page padding | Gap | Section padding/block spacing |
|---|---|---|---|---|
| Desktop 1025px+ | 12 cols; max 1290px | 36–48px | 30px | 96–120px |
| Tablet 768–1024px | 8 cols | 24–32px | 24px | 64–80px |
| Mobile ≤767px | 4 cols; stack major content | 16–20px | 16px | 48–64px |

These grids, gutters and vertical spacing are recommended conventions, not claims that the existing site uses a formal 12-column grid. Use fixed maximum widths with fluid children. Prefer split headers (6/6 or 7/5) and asymmetric photo/stat modules on desktop; collapse to a single logical reading order on mobile. Use 1–2 columns for service cards on smaller screens according to available width. Maintain clear mobile tap zones, avoid clipping and horizontal overflow.

### Surface tokens
- Radius / small 10px (fields and icon tiles); medium 15px (cards); large 20px (imagery and CTA panels); pill 100/200px or 999px; circular 50%.
- Border / 1px solid #8081874F for standard cards. Use no border where contrast alone separates dark/lime surfaces.
- Shadow / observed case frame: 0 10px 20px -10px rgba(0,0,0,0.10). Prefer flat panels elsewhere; avoid heavy shadows or glassmorphism.

## 06 — Component library

| Component | Observed pattern | Future variant / rule |
|---|---|---|
| Primary CTA | Lime #E3F488, dark green label, 20/600, 15px × 32px pad, pill, ~50px tall | Hover softened lime; visible keyboard focus; disabled state with explicit semantics |
| Secondary CTA | Text/link patterns and green surfaces | Deep-green outline on light or white/lime outline on dark; keep one primary CTA per section |
| Nav | 14/500 muted gray; selected lime capsule, 30px high, 12px horizontal padding | Clear focus, accessible mobile menu; make hit area at least 44px |
| Service card | White; subtle border; 15px corner; 30px pad; contrasting lime or green header; compact geometric icon tiles | Standardized equal-height header and concise 2–3 line description; icon 24px |
| Metric card | Deep green or lime; large number and smaller supporting label | Verified final value available without JS animation; avoid counting up from misleading zeros |
| Partner strip | Original company marks in horizontal carousel on off-white/white | Approved logos only, consistent optical heights, static alternative or manual controls |
| Case-study card | Rounded white outer frame, contrasting content panel and industry imagery | Add challenge, implementation approach, verified result and CTA; do not imply results without evidence |
| Testimonial | Role/company description, avatar, stars and quotation | Use real approved quotes; prefer role-only or initials if anonymous; never imply stock portrait is an actual client |
| FAQ | Collapsible rows, concise question headings | Semantic button, expanded state and clear keyboard operation |
| Contact form | Green field surface #304E49, white text, 10px field corners, 16/400, 8px × 16px pad; 40px single-line fields; textarea 124px | Visible persistent labels, 48–52px fields, inline errors, privacy consent, lime submit on dark |
| Newsletter CTA | Large deep-green rounded container, white title, rounded input, lime capsule action | Retain identity; optional only where content signup is relevant |

Motion: observed hover translations of -10px on certain containers and animated numerical counters/carousels. Recommended: use restrained 160–240ms transitions, optional 2–4px card elevation instead of stronger movement, and respect reduced-motion settings. Avoid autoplay that distracts from conversion. 

## 07 — Brand assets and imagery direction

### Logo
The public logo is a rounded charcoal wordmark with a dark-green orbital/crescent motif. The existing asset includes a small tagline, “innovate - integrate - elevate.” Use the official artwork; do not recreate the wordmark from Figtree or distort the orbit. Source: [logo artwork](https://shiftorbits.com/wp-content/uploads/2024/07/Shiftorbits-logo-02.png).

Recommended handling (not official clear-space specification):
- Primary lockup on white/off-white, maintain aspect ratio and clear space equal to at least half the orbit symbol height.
- For dark backgrounds use only a brand-approved reversed lockup; do not arbitrarily recolor the mark.
- Maintain an optical logo width of about 160–180px for desktop header and 120–150px mobile, subject to legibility.
- Avoid effects, shadows, stretched proportions, gradients, low-contrast placements, recoloring SAP logos or claiming official SAP endorsement without approval.

### Photography actually observed
The homepage and About page use candid corporate photography: diverse professionals engaged in discussion, collaborative meetings, creative planning, tablet/paper work and modern bright offices. A portrait or vertical image is paired with a wide landscape team image. Warm natural daylight, light wood, muted wardrobe and neutral interiors complement the green/lime system. Photos are framed in rounded cards; some carry dark overlays, pill tags or white video-play controls. Client logos and small portrait/avatar circles serve as social proof.

Public image reference examples (reference for composition, not automatic reuse rights):
- [Home image 1](https://shiftorbits.com/wp-content/uploads/2024/08/Shiftorbits-2.jpg) — portrait-oriented workplace/video panel.
- [Home image 2](https://shiftorbits.com/wp-content/uploads/2024/08/Shiftorbits-3.jpg) — group discussion image.
- [About photography](https://shiftorbits.com/wp-content/uploads/2024/08/Shiftorbits-9.jpg), [second](https://shiftorbits.com/wp-content/uploads/2024/08/Shiftorbits-8.jpg), [third](https://shiftorbits.com/wp-content/uploads/2024/08/Shiftorbits-10.jpg) — corporate collaboration.
- [Blogs listing](https://shiftorbits.com/blogs/) — article card thumbnail pattern.

### Recommended image selection by landing-page section

| Section | Choose | Crop |
|---|---|---|
| Hero: SAP B1/consulting | Candid mid-sized Indian or global business team reviewing operations in a bright office; real faces in an authentic work setting | 16:9, 3:2, or 4:5 depending on layout |
| Implementation | Consultant working with operations/finance team, workflow mapping, laptop displaying an approved product view | 3:2 or 4:3 |
| Manufacturing | Real production floor, responsible use of PPE, industrial machinery, tablets showing approved workflow | 16:9 or 3:2 |
| Distribution / inventory | Warehouse aisles, stock verification, barcode scanning, organized dispatch and supply-chain process | 3:2 |
| Retail / e-commerce | Real store/stockroom, POS workflow or business owner examining inventory | 3:2 |
| Finance / analytics | Finance professionals examining reports or a sanitized real SAP B1 dashboard screenshot | 4:3 / 16:9 |
| Automation / integration | Simple document-to-workflow diagram; approved product UI; business process imagery | 16:9 / 4:3 |
| Support / advisory | Human consultant on a professional call or meeting, calm documentary photography | 4:5 / 3:2 |
| Case studies | Actual approved customer environment or deliberately generic sector photo, never falsely label it as the client | 3:2 |
| Background / CTA | Deep-green solid surface, subtle orbital linework or very restrained abstract pattern | Landscape; decorative only |

### Art direction rules
- Natural soft daylight, balanced exposure, professional yet relaxed, muted earthy and neutral colors, realistic business locations.
- Use real business context and human scale. Prefer editorial photography rather than staged handshakes, generic people smiling at camera, robot heads, glowing futuristic interfaces or fake charts.
- Deliberately vary people, age, gender and setting appropriately; avoid stereotypes. Use industrial safety equipment where the setting requires it.
- Preserve whitespace, place subject away from intended text area, and plan alternate mobile crops. Apply a subtle dark overlay only when text is on the image; verify contrast separately.
- For UI screenshots, use real approved or clearly labeled illustrative UI, dummy data, no personal/client details and no invented SAP branding. Never use AI-generated illegible dashboard text as product evidence.
- Keep photographs warm/neutral; use green and lime in UI treatments, not artificial neon tinting over every photo. Avoid surreal AI textures, over-saturated blues/purples, watermarks and text baked into photos.
- Use compressed responsive WebP or AVIF assets, meaningful alt text for informative images and empty alt for purely decorative images. Do not lazy-load the primary above-the-fold hero image; lazy-load below-fold imagery.

### Ready-to-use original image-generation prompt templates
1. **Consulting hero:** Documentary editorial photograph of a small-business leadership team and SAP ERP consultant reviewing an operations plan in a warm modern office, diverse professionals in natural conversation, soft window daylight, neutral wood and stone tones, muted forest-green wardrobe accents, composition weighted to right with open space on left, premium B2B corporate photography, realistic hands and faces, no logos, no text, no watermark, landscape 16:9.
2. **Manufacturing:** Documentary photograph of a manufacturing operations supervisor in appropriate safety equipment reviewing production information on a tablet with a colleague on a well-organized factory floor, natural industrial lighting, realistic machinery, clean neutral color grade, authentic candid moment, no fictional interface close-up, no text or logos, landscape 3:2.
3. **Warehouse:** Authentic distribution center with organized shelves and a staff member conducting inventory verification using a handheld scanner, operational setting, natural balanced lighting, understated earthy tones, strong diagonal composition and realistic details, no visible customer data, no text or logo, landscape 3:2.
4. **Advisory/support:** Warm, professional portrait-oriented image of two business specialists discussing a workflow at a table, genuine interaction and calm confidence, bright office, neutral wardrobe, no staged handshake, no text, no watermark, portrait 4:5.

## 08 — Future landing-page framework

Build page variants from one conversion-focused modular system instead of redesigning each from scratch. Example section order for SAP B1 implementation, migration, licensing, industry solutions or automation:

1. Sticky nav and single primary CTA.
2. Hero: concise industry-specific headline, supporting sentence, primary “Book a Consultation” or “Request a Demo” CTA and approved hero photo.
3. Compact trust strip: relevant proof/approved logos/verified metrics.
4. Current business problems or bottlenecks: 3–4 concise pain points.
5. Solution/benefits: 3–6 modular cards with relevant icons or images.
6. Features or industry-specific modules: operations, inventory, finance, purchasing, sales, reporting as applicable.
7. Proof: genuine case study and approved measurable outcome; optional testimonial.
8. Four-step engagement process, adapted to service.
9. Lead form / final deep-green CTA section.
10. FAQ addressing implementation, support, integration, deployment and cost.
11. Shared footer, approved contact details, privacy and terms.

For paid campaigns, keep the navigation simpler and repeat the primary action at natural decision points. For organic pages, provide a more informative service description, breadcrumbs and internal linking. Use accessible labels, clear heading hierarchy, mobile-first reading order and privacy-conscious analytics. Suggested events: hero CTA click, case-study CTA click, form start, successful submission, phone/email click. Track only on authorized properties; never publish personal info or invented conversion figures.

## 09 — Design system governance & QA

### Figma naming
Use primitives (Color/Brand/Deep Green, Color/Brand/Lime), semantic styles (Text/Primary, Background/Brand, Action/Primary), and component variants (Button/Primary/Default, Button/Primary/Hover, Card/Service/Lime, Card/Service/Green, Field/Dark/Error). Use local variables bound to components. JSON companion records the verified values and separates recommendations.

### Preserve vs improve
**Preserve:** Figtree, deep green/lime pairing, rounded pills/cards, generous editorial whitespace, human-focused photo direction, alternate green/light sections and clear CTA treatment.

**Improve:** body contrast and dark-panel copy; normal-size mobile reading text; consistent component states; form labels/errors; accurate counters and approved case metrics; accessible logo/portrait alt text; reduce unnecessary heading semantically used for body copy (the site sometimes uses H2 for body-width copy). Future pages should have one proper H1, logical H2/H3 nesting and descriptive link labels.

### Pre-publish checklist
- Approved logo, exact colors, Figtree fonts, consistent spacing and component variants.
- H1, primary CTA and benefit clear at desktop and 375px mobile.
- All form inputs labeled; validation, consent and confirmation verified on staging.
- Contrast checks, keyboard focus, reduced motion, accessible carousel and FAQ.
- Accurate images, rights/consents, natural crops, optimized formats and alt text.
- Verified testimonial, client-logo and numeric evidence; no fabricated ROI.
- Correct metadata, responsive layout, links, privacy and event instrumentation.

**Bottom line:** Keep the site recognizably Shift Orbits by using quiet editorial structure, deep green on light backgrounds, restrained lime energy, Figtree typography and credible real-world business photography. Upgrade accessibility and conversion flow without changing brand identity.
