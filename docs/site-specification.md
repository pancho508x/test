# Site specification v2 — [Client name] Natural Stone
### Production specification for AI coding agent execution

**Purpose of this document:** this is the complete source of truth for building the site. Hand this whole file to an AI coding copilot as project context before generating any code. Every section states not just *what* to build but *why it exists* — if a future contributor (human or AI) can't trace a section back to a conversion or trust rationale, that section should be questioned.

**Prime directive:** the goal is not a beautiful website. The goal is to **maximize the number of qualified visitors who contact the business through WhatsApp.** Every section, animation, and interaction in this document is justified against that goal. Where something exists purely for visual polish, it is labeled as such and kept lightweight.

---

## 1. Project overview

A mobile-first marketing site for a wholesale supplier of raw natural stone materials (marble, granite, and related materials — referred to generically as "materials" below).

**This is not an e-commerce site.** No cart, no checkout, no login, no visible pricing anywhere. Sales close through conversation — WhatsApp, phone, or in-person yard visits. This site is a **trust-building hub**: somewhere a prospect who found the brand on social media, via search, or by word of mouth can go to feel confident about the brand's scale and quality, find the specific material they're picturing, and get in touch through their preferred channel with minimal friction.

**Primary success metric:** WhatsApp contact initiations, tracked per page and per traffic source. Secondary metrics: phone taps, scroll depth on material pages, and catalog-to-WhatsApp conversion rate.

**Design mandate:** every section in this document must be traceable to one of these outcomes:
- Increases trust (reduces the buyer's perceived risk of a wrong or low-quality purchase)
- Increases desire (makes the visitor want this specific material)
- Reduces friction (makes contacting the business faster or easier)
- Improves findability (SEO — gets qualified visitors to the site in the first place)

If a proposed feature does none of these, it does not belong in v1.

---

## 2. Design philosophy

**The stone is the hero — not the interface.** This site takes structural cues from Apple's product-page pacing (one idea per screen, deliberate motion, restrained UI) but should **not read as a tech product launch.** Apple sells devices; we are selling something tactile, geological, and permanent. The tone should feel:

- **Luxurious** — generous whitespace, unhurried pacing, nothing crowded
- **Calm** — motion is slow and settled, never energetic or "snappy"
- **Tactile** — photography emphasizes texture, grain, veining, light catching a polished or leathered surface — things a person wants to touch
- **Architectural** — layout has structure and intention, like a well-designed showroom, not a feed
- **Premium** — restraint over decoration; quality is communicated through material and light, not badges or graphics
- **Confident** — short, declarative copy; the site never over-explains or oversells

**Concretely, this means:**
- No tech-launch tropes: no glowing product reveals, no 3D device-style renders, no countdown/launch framing, no bright accent gradients.
- Color palette stays close to the stone itself — warm off-whites, charcoal, stone-gray — rather than pure digital black/white. Think gallery lighting, not app UI.
- Typography can lean slightly editorial (a refined serif for select large headlines is acceptable here, unlike a typical tech product site) to reinforce "premium materials" over "premium gadget." Body text and UI stay in a clean sans for legibility.
- Every photo should look like it was lit to show how the material behaves in real light — natural, directional light preferred over flat studio lighting.

---

## 3. Audience and content strategy

For every page built, the following five questions must have explicit answers before content or copy is written. This is what lets a future AI agent (or writer) understand *why* a page exists, not just what's on it.

### Primary audience segments
1. **Social-media discoverers** — found the brand on Instagram/TikTok/Facebook, want to verify legitimacy and scale before messaging.
2. **Trade professionals** — architects, contractors, interior designers, remodelers sourcing at wholesale volume; need technical specifications alongside the emotional pitch.
3. **Organic searchers** — searching generically ("mármol mayoreo [ciudad]", "[material name] proveedor") with no prior brand awareness; this segment only exists if the site is structured to be found by search engines (see Section 6 and Section 13).

### Per-page content strategy template
Every page in this specification (Section 6 onward) is documented against this template:

| Field | What it captures |
|---|---|
| **Purpose** | Why this page exists in the funnel |
| **Primary emotion** | What the visitor should feel leaving this page |
| **Business goal** | What action this page is optimized to produce |
| **Expected visitor questions** | What the visitor is silently asking that this page must answer |
| **Desired action** | The single primary CTA for this page |

---

## 4. Information architecture — Hybrid model

The original single-scroll-only structure is replaced with a **hybrid architecture**: a cinematic single-scroll homepage for emotional impact, backed by real, indexable pages for SEO, technical buyers, and deep-linking from ads or social.

```
/ (Home — cinematic scroll)
│
├── /materiales (Collections — all families)
│     │
│     ├── /materiales/blancos (Material Family — Whites)
│     │     ├── /materiales/blancos/blanco-carrara (Material Detail)
│     │     ├── /materiales/blancos/statuario (Material Detail)
│     │     └── /materiales/blancos/blanco-gioia (Material Detail)
│     │
│     ├── /materiales/oscuros (Material Family — Dark & black)
│     ├── /materiales/madera (Material Family — Wood-look)
│     └── /materiales/exoticos (Material Family — Exotic/statement)
│
├── /nosotros (About / Trust — expanded version of the homepage story section, for SEO and for visitors who want more depth before contacting)
│
├── /proyectos (Project gallery — expanded version of homepage gallery, each project can eventually become its own case-study page — see Section 13)
│
└── /contacto (Contact — full contact page: WhatsApp, phone, address/map, form; exists both for SEO ["contacto [empresa]"] and as a stable destination for paid ads)
```

**Why hybrid, not single-page:** a single scrolling page cannot rank for material-specific searches ("mármol calacatta gold precio mayoreo") because there is nothing for a search engine to index beyond the homepage. Each material now gets a real URL, a real `<title>`, and real structured data — while the homepage keeps its cinematic, non-indexed-detail role as the emotional front door.

**Navigation implication:** the top nav and footer link to `/materiales`, `/nosotros`, `/proyectos`, and `/contacto` — these are real routes, not scroll anchors, even though the homepage *also* contains condensed versions of this content for the cinematic scroll experience. Homepage sections that summarize a full page (e.g. the homepage's "material families" preview) link out to the corresponding real page.

---

## 5. Global elements

### 5.1 Sticky contact bar
- Persists via `position: sticky` (mobile) through every page on the site, not just the homepage — including material detail pages, where it matters most.
- Content: WhatsApp CTA, pre-filled deep link. On material detail pages specifically, the pre-filled message should include the material name automatically: `https://wa.me/[number]?text=Hola%2C%20me%20interesa%20[nombre%20del%20material]`. This single detail meaningfully reduces friction and is one of the highest-leverage conversion decisions in this document — the visitor never has to type what they're asking about.
- Height ~52–60px, respects iOS safe-area insets, never obscures content or a native "add to home screen" prompt.
- **Why this exists:** it is the single largest lever for the site's stated goal. Every other section is in service of getting the visitor to tap this bar with confidence.

### 5.2 Top navigation
- Minimal: logo/wordmark left, menu icon right → `/materiales`, `/nosotros`, `/proyectos`, `/contacto`, social icons.
- Transparent over hero imagery; becomes a solid, warm off-white (not pure white — see Section 2 palette note) once scrolled past the hero, for legibility.
- **Why:** trade buyers specifically will want to jump straight to `/materiales` or `/contacto` without scrolling through the cinematic story every visit. The nav must support both a first-time emotional visitor and a returning transactional one.

### 5.3 Footer
- Present on every page (not just homepage): contact info repeated, social links, `/nosotros`, sitemap-style links to each material family, legal/privacy links if applicable.
- **Why:** footers are a meaningful source of internal linking for SEO (Section 13) and a safety net for visitors who scrolled past the primary CTA without acting.

### 5.4 Design tokens

**Color**
- Palette derived from the stone itself: warm off-white/bone (not pure `#FFFFFF`), charcoal/near-black (not pure `#000000`), a warm stone-gray midtone.
- One accent color used only for the primary CTA — WhatsApp's recognized green is acceptable and arguably beneficial (instant recognizability of the action), used nowhere else on the site.
- No decorative gradients. No bright/saturated accent colors beyond the single CTA use.

**Typography**
- Large display headlines: a refined serif or high-quality editorial sans (not a default system/tech font) — this is the one deliberate departure from "Apple," to avoid reading as a tech product. Confirm licensing/self-hosting approach before build (Google Fonts self-hosted is acceptable for performance — see Section 9).
- Body/UI text: clean, highly legible sans, small sizes, generous line-height.
- Two weights maximum across the whole site. No bold-heavy headline treatments — confidence comes from restraint, not weight.

**Spacing & corners**
- Generous whitespace throughout; mobile sections should feel roomy, not compressed.
- Minimal corner rounding (0–8px) — architectural, not bubbly. Avoid pill-shaped elements except possibly the CTA button, and even that should be considered against a more architectural squared-off treatment.

**Imagery treatment**
- No drop shadows, no glow, no vignettes as decoration. Let real photographic lighting and shallow depth of field create richness instead of CSS effects.

---

## 6. Homepage — section-by-section specification

**Page-level content strategy**

| Field | Value |
|---|---|
| Purpose | Cinematic first impression; build enough trust and desire in one scroll that a visitor who came from social media feels confident tapping WhatsApp without needing to browse further |
| Primary emotion | Confident desire — "this is a serious, high-quality supplier and I want this material" |
| Business goal | Maximize WhatsApp taps directly from the homepage scroll; secondarily, funnel undecided visitors to `/materiales` |
| Expected visitor questions | "Is this a real, established business?" "Do they have what I'm picturing?" "How do I reach them?" |
| Desired action | Tap the sticky WhatsApp CTA |

Every subsection below states its individual conversion rationale — the specific question from the framework in Section 1 it answers.

### 6.1 Hero

**Conversion rationale:** first-impression trust and desire. A visitor decides within seconds whether this feels like a premium, credible supplier — this section carries almost the entire weight of that first judgment.

**Layers (back to front):**
1. **Background photo** — full-bleed, portrait-cropped macro shot showing texture, veining, and how light plays across a polished or leathered surface. This is not a generic "pretty rock" photo — it should look like it was lit specifically to show tactile quality (see Section 7, Photography Requirements).
2. **Gradient scrim** — minimal, bottom-third only, just enough for text legibility. Must not visibly flatten the photo's lighting.
3. **Headline + supporting line** — one short, declarative line (evocative, not descriptive — SEO copy lives in meta tags, not the visible headline). Example direction: something that speaks to permanence/craft/origin rather than a feature list.
4. **Scroll cue** — small, subtle, positioned to not compete with the headline.
5. **Sticky contact bar** — present from load (see Section 9, open decision resolved: **present from load**, not delayed, since immediate reachability outweighs a marginally cleaner first frame).

**Content needed:** 1 hero-quality portrait photo, 1 headline, 1 supporting line.

### 6.2 Material families (condensed homepage version)

**Conversion rationale:** desire-building and wayfinding. This is where an undecided visitor either finds the material they had in mind or discovers a new favorite — and it's the primary funnel into `/materiales` for people who want to browse before contacting.

**Structure:** one scroll moment per family (see Section 4 for the four families and their real URLs). Each moment is a **condensed preview**, not the full family experience — full browsing happens on the actual `/materiales/[familia]` page.

**Per-family homepage block contains:**
- One striking representative photo (or a bounded horizontal swipe of 2–3 photos, using `scroll-snap`, contained within that section only — see Section 8 for horizontal-motion rules)
- Family name and one short line
- A tap-through labeled clearly (e.g. "Explorar blancos") that navigates to the real `/materiales/[familia]` page — **not** a fake in-page filter. This is a real link for both usability and SEO (internal linking, Section 13).

**Content needed:** 1–3 hero-quality photos per family, one name + one line per family.

### 6.3 Trust and story (condensed homepage version)

**Conversion rationale:** risk reduction. Wholesale/trade purchases are high-consideration; this section exists specifically to reduce the buyer's fear of an unreliable or low-quality supplier before they commit to reaching out.

**Blocks, in scroll order:**
1. **Origin story** — one confident line about sourcing.
2. **Credibility stats** — 3 large numbers (years active, projects supplied, m² delivered) with minimal labels.
3. **Project gallery preview** — 3–4 real installed photos with a tap-through to the full `/proyectos` page.
4. **Behind-the-scenes video** — short, muted, autoplaying loop, pausable, respects data-saver mode (Section 9).

A "Conoce más" (learn more) link sends visitors wanting deeper credibility content to the full `/nosotros` page rather than lengthening the homepage scroll.

**Content needed:** 1 sourcing line, 3 stat numbers + labels, 3–4 project preview photos, 1 short video clip.

### 6.4 Contact hub (homepage close)

**Conversion rationale:** this is the direct, final ask — a visitor who has scrolled this far is warmed up and should be given the lowest-friction possible path to act.

**Visual hierarchy:**
- **Tier 1:** WhatsApp CTA — big, tappable, with a starter message pre-filled with general interest copy (homepage version is generic since no specific material context exists here, unlike the material-detail-page version in 6.4 above).
- **Tier 2:** phone number (`tel:` link), physical location/map if a visitable showroom exists.
- **Tier 3:** social icons, link to `/contacto` for the fallback form and full details.

**Content needed:** WhatsApp number + starter copy, phone number, address if applicable, social handles.

---

## 7. Photography requirements

**This section exists because photography is not an asset checklist item — it is the product.** The entire premium positioning of this site depends on photography quality more than on any code decision. Treat this section as a brief for whoever shoots the material.

### 7.1 Composition requirements
- **Portrait-first.** All hero and family photography should be shot (or carefully cropped) for portrait mobile viewports as the primary target — landscape-only source photography will require a smart crop pass and should be treated as a fallback, not the plan.
- **Macro textures.** Close enough to see veining, crystal structure, grain, and surface finish (polished/honed/leathered) clearly — the material's tactile quality is the entire sell.
- **Finished project photography.** Real installations (kitchens, floors, facades, bathrooms) using the client's materials — this content most directly builds trust because it shows outcome, not raw input.
- **Dramatic, natural lighting.** Directional light that reveals depth and reflectivity — avoid flat, shadowless studio lighting. Golden-hour or controlled directional artificial light both work; flat overhead fluorescent warehouse lighting does not.

### 7.2 Post-processing requirements
- Minimal editing — enhance clarity and true color, don't stylize or filter. The stone's actual color must be accurate; a buyer selecting "warm white" based on a photo that doesn't match the delivered material is a trust failure waiting to happen.
- **Consistent color grading** across the entire photo set — inconsistent white balance between family photos is one of the fastest ways a site reads as "assembled from whatever we had" rather than "premium and considered."

### 7.3 Explicitly avoid
- Stock photography of generic marble/stone — always identifiable as non-authentic to a discerning buyer.
- White-background e-commerce product shots (the exact treatment the *current* Shopify site uses) — this is precisely the visual language this redesign is meant to move away from.
- Busy, cluttered warehouse backgrounds without intentional framing.

### 7.4 Fallback plan if professional photography is unavailable at launch
1. **Phase the rollout by asset readiness.** Launch the hero and highest-priority family (likely "Exotic/statement," the most photogenic) first with professional-quality shots; use the client's best existing phone photography (well-lit, portrait-cropped, color-corrected) for lower-priority families rather than delaying the whole launch.
2. **Never substitute stock photography** to fill a gap — an empty, simpler placeholder block with a "coming soon" tap-through to WhatsApp ("Pregúntanos por este material") is more honest and more on-brand than a generic stock image.
3. Prioritize a single half-day phone shoot (with attention to natural light and steady framing) over indefinite delay — even good phone photography, shot deliberately, outperforms stock photography for authenticity.

---

## 8. Horizontal storytelling — scoped use only

**Vertical scroll remains the primary interaction for the entire site.** Horizontal movement is permitted only as a contained "chapter" within a vertical section — never as the primary navigation model for a page or the whole site.

**Approved uses of horizontal interaction:**
- **Swiping through a family's representative photos** within that family's homepage/family-page section (`scroll-snap`, bounded, does not hijack the page scroll).
- **Finish comparison** on a material detail page — e.g. swiping between polished/honed/leathered finish photos of the same material.
- **Project gallery reveal** — a horizontal filmstrip of finished-project photos within the `/proyectos` page or its homepage preview.
- **Before/after transformations**, if such content exists (e.g. raw slab → finished installation) — a swipe or drag-reveal comparison.

**Explicitly not approved:**
- Horizontal scrolling as the primary navigation for any full page.
- Horizontal scroll-jacking that hijacks the user's vertical scroll gesture and redirects it horizontally without an explicit swipe gesture inside a clearly bounded component.

**Implementation requirement:** every horizontal component must have a visible affordance (dots, partial-next-item peek, or an explicit label) signaling that horizontal content exists — never a hidden interaction the visitor has to discover accidentally.

---

## 9. Motion guidelines (expanded)

Motion in this site should read as **calm, precise, and intentional** — never flashy, never distracting. If in doubt, remove the animation rather than add one.

### 9.1 Timing and easing
- **Maximum single-element animation duration:** 700ms. Nothing should take visibly longer to settle.
- **Recommended easing:** `ease-out` (fast start, slow settle) for entrances; `ease-in-out` only for looping/ambient motion (e.g. a slow ambient zoom on a static hero image, if used). Never a spring/bounce curve — bounce reads as playful/consumer-app, which conflicts with the luxurious/architectural tone (Section 2).
- **Stagger:** if multiple elements in one section animate in, offset by no more than 80–120ms between them — enough to feel considered, not so much it feels slow or gimmicky.

### 9.2 Scroll speed and pinning
- Native scroll speed — do not artificially slow or accelerate the user's scroll gesture.
- **Pinning** (holding a section fixed while content within it changes) is reserved for moments with genuine payoff — e.g. a hero image that stays in place while text crossfades over it, or a single "reveal" moment in the trust section. Do not pin every section; pinning should feel like an intentional pause, not a default pattern. Recommended: no more than 1–2 pinned moments per page.

### 9.3 Loading and image transitions
- Images fade in (never pop in) once loaded, ~300–400ms, `ease-out`.
- Use a low-quality image placeholder (LQIP) or dominant-color placeholder while the full image loads — never a blank white/gray box, which reads as a loading failure on slower connections.
- Page transitions between routes (e.g. homepage → material detail) should feel like a continuation, not a hard reload where framework allows — a brief, subtle crossfade is acceptable; anything more elaborate risks feeling like a tech-product transition (against Section 2's guidance).

**⚠️ Implementation guardrail — Astro View Transitions + GSAP lifecycle:** if `<ViewTransitions />` (or the newer `<ClientRouter />`) is used to achieve this crossfade, Astro effectively becomes a client-side-routed SPA for navigation — the browser's native `window.load`/`DOMContentLoaded` events will **not** fire on subsequent in-app navigations. Any `ScrollTrigger`/GSAP initialization written to run on page load will silently stop working after the first navigation, breaking every scroll-triggered reveal on material detail pages reached via an in-app link. **All GSAP/ScrollTrigger setup must be wrapped in Astro's own lifecycle event, not the browser's:**

```javascript
document.addEventListener('astro:page-load', () => {
  // GSAP / ScrollTrigger init goes here — this fires on both the initial
  // load AND every subsequent view-transition navigation.
});
```

Additionally, any existing `ScrollTrigger` instances must be killed and re-created (not just re-initialized) on `astro:before-swap` to avoid stale triggers pointing at DOM nodes that no view transitions replaced. If the team decides the crossfade isn't worth this added complexity, a plain hard navigation (Astro's default, no `<ViewTransitions />`) is an acceptable simpler fallback and should be the default unless the crossfade is explicitly prioritized.

### 9.4 When to animate — and when not to
**Animate:**
- First entrance of a section into viewport (fade + 16–24px upward shift)
- A single deliberate pinned reveal moment, used sparingly
- Hover/focus states on interactive elements (subtle, <200ms)

**Do not animate:**
- Text re-flowing or resizing
- Anything on every scroll tick (avoid scroll-linked effects that fire continuously and cost performance — reserve scroll-scrubbing for the 1–2 deliberate pinned moments only)
- Elements already visible on initial page load (no animating content that's above the fold on first paint — it should simply be there)
- Any animation for a user with `prefers-reduced-motion: reduce` set — see Section 12 (Accessibility)

---

## 10. Performance requirements

**Performance is part of the design, not a post-launch optimization pass.** A visually rich site that loads slowly on mobile data directly undermines the "premium and confident" positioning this document argues for.

### 10.1 Image and video delivery
- Serve AVIF with WebP fallback for all photography; never ship unoptimized JPEG/PNG as the primary format.
- Responsive image sizes (`srcset`/`sizes`) tuned to actual rendered dimensions per breakpoint — never ship a desktop-resolution image to a mobile viewport.
- **Preload the hero image** specifically (`<link rel="preload">` or framework equivalent) — it is the single largest contributor to perceived load speed.
- Lazy-load every image below the first viewport.
- **Video:** compress aggressively, target well under 5MB for the behind-the-scenes clip; serve via `<video>` with `muted playsinline loop`, never a heavy embedded player. **Pause or skip autoplay entirely when the browser reports a data-saver preference** (`navigator.connection.saveData`) — this single check protects the significant share of the target audience on limited mobile data plans.

### 10.2 Motion and reduced-motion
- Wrap all non-essential animation in a `prefers-reduced-motion` check (see Section 12) — this is both an accessibility requirement and a performance one, since reduced-motion users skip animation-driven layout/paint work entirely.

### 10.3 Targets
- **Lighthouse (mobile) target: 90+ performance, 95+ accessibility, 95+ best practices, 95+ SEO.**
- **Core Web Vitals targets:**
  - LCP (Largest Contentful Paint) under 2.5s on a throttled mobile connection — directly tied to hero image preload/compression above.
  - INP (Interaction to Next Paint) under 200ms — keep scroll-triggered JS lightweight; avoid heavy layout recalculation on scroll.
  - CLS (Cumulative Layout Shift) under 0.1 — always reserve image/video dimensions (explicit `width`/`height` or `aspect-ratio`) so nothing shifts as assets load.

---

## 11. Analytics

Analytics is not optional instrumentation added after launch — since the entire specification is justified against a conversion metric, that metric must be measurable from day one.

### 11.1 Events to track
- WhatsApp CTA clicks — tagged by **which section/page** triggered them (homepage sticky bar vs. material-detail sticky bar vs. contact page vs. catalog item tap) so it's possible to see which pages actually drive contact.
- Phone number clicks (`tel:` link taps)
- `/materiales` (catalog) page visits
- Individual material detail page visits
- Scroll depth on the homepage and on material detail pages (25/50/75/100% milestones)
- Gallery/carousel interactions (horizontal swipes engaged)
- Social icon clicks (outbound to Instagram/Facebook/TikTok)
- Contact form submissions, if the fallback form is in scope

### 11.2 Tooling
- **Google Analytics 4** — event-based tracking for all items above.
- **Meta Pixel** — for retargeting and to measure paid social campaign effectiveness against actual WhatsApp conversions, given the brand's social-first sales motion.
- **Google Search Console** — connected from launch to monitor indexing status and search query performance, directly supporting the SEO goals in Section 13.

---

## 12. Accessibility

Accessibility is a baseline requirement, not a follow-up pass.

- **Contrast ratios:** all text meets WCAG AA (4.5:1 for body text, 3:1 for large headline text) against its background — including text overlaid on photography, which requires the gradient scrim (Section 6.1) to be tuned with this in mind, not just "looks fine."
- **Keyboard navigation:** every interactive element (nav, CTA, horizontal carousels, form fields) is reachable and operable via keyboard alone, in a logical tab order.
- **Focus states:** visible, clear focus indicators on every interactive element — do not remove default focus outlines without a deliberate, equally visible replacement.
- **Alt text:** every meaningful image has descriptive alt text (e.g. "Close-up of Calacatta Gold marble veining, polished finish" rather than "image1.jpg" or empty). Purely decorative images use empty `alt=""` appropriately.
- **Screen reader labels:** icon-only buttons (menu, social icons, WhatsApp CTA icon) carry `aria-label`s describing the action, not just the icon.
- **Reduced motion:** full `prefers-reduced-motion` support as specified in Section 9 — this is both a motion-design requirement and an accessibility one.
- **Semantic HTML:** proper heading hierarchy (single `<h1>` per page, logically nested `<h2>`/`<h3>`), `<nav>`, `<main>`, `<footer>` landmarks, real `<button>`/`<a>` elements rather than `<div>`s with click handlers.

---

## 13. SEO

The hybrid architecture (Section 4) exists specifically to make this section possible — a single-scroll-only site cannot achieve most of what's below.

### 13.1 Per-page metadata
- Unique, descriptive `<title>` and meta description per page — homepage, `/materiales`, each family page, and **each material detail page individually** (e.g. "Mármol Calacatta Gold al mayoreo — [Empresa]").
- Open Graph tags (title, description, image) per page, so shared links (including WhatsApp/social shares) render a rich preview.
- Twitter Card tags mirroring Open Graph.

### 13.2 Structured data
- **LocalBusiness schema** on the homepage/contact page — name, address, phone, hours, geo-coordinates if a physical showroom exists.
- **Product schema (without pricing/offers)** on each material detail page — name, image, description, material category. Omit `offers`/`price` entirely rather than including placeholder pricing.

  **⚠️ Implementation guardrail — avoid structured-data linter warnings:** Google's Rich Results linter and Search Console will flag `Product` schema that omits `offers`, `review`, and `aggregateRating` with non-blocking but noisy warnings — these are warnings, not errors, and do not prevent indexing, but they add clutter to Search Console that can mask genuinely important issues over time. Do not "solve" this by fabricating a fake `offers`, `review`, or `aggregateRating` block — that would misrepresent the material as having pricing or customer reviews it doesn't have. Instead, keep the `Product` entity minimal and complete on the fields that are honestly available (`name`, `image`, `description`, `material`, `brand`) and let those warnings exist; document this as an expected, ignorable Search Console state, rather than having the agent write a workaround schema field. If a cleaner alternative is wanted, `additionalProperty` can be used to attach the specification data from Section 14 (finish, thickness, origin) as structured properties — this adds genuine, accurate detail rather than papering over missing commercial fields.

### 13.3 Technical SEO
- XML sitemap covering every real route (homepage, `/materiales`, every family page, every material detail page, `/nosotros`, `/proyectos`, `/contacto`) — generated automatically from content data, not hand-maintained.
- `robots.txt` permitting full indexing (no accidental blocking of `/materiales/*`).
- Canonical URLs on every page, particularly important if any filtered/query-string views of `/materiales` exist.
- Logical heading structure per page matching the content strategy in Section 3 (one clear `<h1>` stating what the page is about — e.g. the material name on a detail page).
- **Internal linking:** every material detail page links back to its family page and to 2–3 related materials in the same family ("También te puede interesar"); every family page links to `/materiales` and to `/contacto`. This is what lets search engines (and visitors) discover the depth of the catalog from any entry point.
- **Location pages** (e.g. `/materiales?ciudad=` equivalents, or dedicated location landing pages) are a **future consideration** (Section 14), not v1 scope, unless the client currently serves multiple distinct metro areas with different logistics/showrooms.

---

## 14. Material detail page — full specification

This page type did not exist in the previous version of this document and is the most significant structural addition. Each material (e.g. `/materiales/blancos/blanco-carrara`) gets one.

**Page-level content strategy**

| Field | Value |
|---|---|
| Purpose | Convert a specifically-interested visitor (arrived via search, social link, or catalog browse) into a WhatsApp conversation about this exact material |
| Primary emotion | "This is exactly the material I was picturing, and I trust I know enough to ask about it confidently" |
| Business goal | WhatsApp tap with the material name already in context |
| Expected visitor questions | "What does this actually look like in real light?" "What finishes/sizes are available?" "Is this right for my project (indoor/outdoor, application)?" |
| Desired action | Tap the sticky WhatsApp CTA (pre-filled with this material's name) |

**Structure, top to bottom:**
1. **Large hero imagery** of the material — same photography standard as the homepage hero (Section 7), full-bleed, portrait-first.
2. **Material name and one-line description** — evocative, matching the site's overall voice, not a copy-pasted spec sheet opener.
3. **Finish and thickness options** — presented visually (small swatches or labeled photo variants) rather than as a dry list, where photography allows.
4. **Applications** — short, scannable (e.g. "Encimeras, pisos, fachadas" / "Interior y exterior") — answers the buyer's practical question quickly.
5. **Gallery** — 3–6 additional photos, potentially including a finished-project shot using this specific material if available (reinforces the homepage's "project gallery" trust mechanism at the point of highest specific interest).
6. **Expandable "Especificaciones" section** — collapsed by default, visually secondary (smaller type, muted color, positioned after the emotional content) but fully present for the trade-professional audience segment. Contains, where data is available:
   - Finish (pulido, mate, cepillado, etc.)
   - Thickness (grosor)
   - Slab size (tamaño de placa)
   - Available formats
   - Recommended applications
   - Indoor/outdoor suitability
   - Maintenance notes
   - Water absorption, if available
   - Origin (quarry/region)
   - Optional downloadable spec-sheet PDF
   
   **Why collapsed and secondary:** this satisfies the trade-professional's real need without overwhelming the homeowner-type visitor who came for the emotional pitch — the specification in the client's original brief explicitly calls for this data to stay "visually secondary so homeowners aren't overwhelmed," and this pattern (expandable, below the emotional content) achieves that directly.

   **⚠️ Implementation guardrail — missing data must never render broken UI:** since materials are explicitly allowed to launch with incomplete specification data (Section 15), the specifications component must be built defensively from the start, not patched after a build error. Required behavior:
   - Never render a row for a field that is `null`/`undefined`/empty — filter before mapping, e.g. `Object.entries(specs).filter(([_, v]) => !!v)`, rather than mapping every possible field and conditionally hiding it after the fact.
   - Never render literal `undefined`/`null`/`NaN` strings into the DOM under any circumstance.
   - If **zero** specification fields are available for a material, hide the entire expandable section rather than showing an empty, expandable-but-blank accordion — an empty expand affordance reads as a bug.
   - The content-collection schema (Section 16) should type every specification field as optional, not required, so a missing field is a normal, expected state rather than a validation failure that blocks the build.
7. **Related materials** — 2–3 tap-throughs to other materials in the same family, for internal linking (Section 13) and for browsers who haven't committed yet.
8. **Sticky WhatsApp CTA** — present throughout, pre-filled with this material's name (Section 5.1).

**Content needed per material:** minimum 1 hero-quality photo (ideally 3–6 for the gallery), name, one-line description, and as much of the specification list as the client can supply. Materials with incomplete specification data should still launch — the expandable section can show only the fields that are available rather than blocking the page on complete data.

---

## 15. Content & asset checklist

- [ ] 1 portrait-orientation hero photo (macro/texture shot) for the homepage
- [ ] 4–12 family-representative photos (Section 6.2, one set per family)
- [ ] 3–6 photos per material for material detail pages (minimum 1 to launch that material's page)
- [ ] 4–8 real project/installation photos for the trust section and `/proyectos`
- [ ] 1 short (10–20s) behind-the-scenes video clip, muted-safe, compressed under 5MB
- [ ] Logo/wordmark (SVG preferred)
- [ ] WhatsApp business number
- [ ] Physical address(es) if applicable, plus map embed details
- [ ] Social handles: Instagram, Facebook, TikTok
- [ ] Full inventory list with material names, family assignments, and whatever specification data (finish, thickness, origin, etc.) is available per item
- [ ] Business credibility stats: years active, projects supplied, m² delivered (or equivalent)

If photography for a given material is not yet available, that material's detail page can launch with a placeholder state directing to WhatsApp rather than blocking the whole catalog on complete asset coverage (Section 7.4).

---

## 16. Technical implementation notes

- **Framework:** Astro (static-first, with per-material pages generated from a content collection — Astro's content collections feature fits this exact use case: structured JSON/Markdown per material, statically rendered to individual routes). React islands only where interactivity is required (family/finish swipe carousels, expandable specification section).
- **Motion library:** GSAP + ScrollTrigger for scroll-driven reveals and the 1–2 deliberate pinned moments (Section 9). Framer Motion is an acceptable alternative if the project is fully React-based.
- **Forms:** Formspree or Web3Forms for the fallback contact form — no backend/database required.
- **Hosting/deployment:** Vercel or Netlify, connected to a GitHub repo, auto-deploy on push to `main`.
- **Content structure:** each material is one structured content file (JSON or Markdown with frontmatter) containing name, family, description, photo references, and specification fields — this is what makes the material detail pages (Section 14) generate automatically rather than being hand-built per material, and is also what keeps the site "simple to deploy" despite the larger page count.
- **Images:** Astro's built-in image optimization (or equivalent) for responsive `srcset`, lazy-loading, and AVIF/WebP output per Section 10.
- **Sitemap/schema generation:** derive the XML sitemap and per-page structured data (Section 13) programmatically from the same content collection, not maintained by hand.

---

## 17. Future scalability (not v1 scope)

The architecture above should not block these from being added later without a structural rewrite:

- **Multilingual support** — content collection structure (Section 16) should be extensible to a locale field per material without redesigning the routing.
- **CMS integration** — if the client eventually wants to self-serve content updates without touching a repo, the flat content-collection structure can migrate to a headless CMS (e.g. Decap CMS, or a hosted headless CMS) with the same field schema.
- **Inventory synchronization** — if the client's Shopify backend remains the system of record for inventory, a future sync job could keep the content collection updated automatically; not needed for v1 given the low update frequency.
- **Quote requests** — a more structured "request a quote" flow (multi-item selection) could sit alongside the current single-material WhatsApp flow as an alternative path for larger trade orders.
- **Project case studies** — the `/proyectos` gallery entries could each become individual detail pages (mirroring the material detail page pattern) if the client wants deeper storytelling per project.
- **Dealer/trade portal** — a gated area for verified trade accounts (pricing, bulk ordering) is explicitly out of scope for v1 but the current no-pricing, contact-first model doesn't preclude adding this later as a separate authenticated section.

---

## 18. Open decisions to resolve before or during build

1. ~~Hero: fixed vs. auto-cycling background~~ — **resolved: fixed single image for v1.**
2. ~~Sticky bar present from load vs. delayed~~ — **resolved: present from load.**
3. Confirm final family groupings and URL slugs against actual current inventory.
4. Confirm whether a physical showroom/yard exists — determines whether Section 13's LocalBusiness schema and Section 6.4's map embed are populated.
5. Confirm scope of the fallback contact form for v1 (recommended: in scope, given the named trade-professional audience segment who may prefer email/written RFQ over WhatsApp).
6. Confirm typography licensing approach for the editorial display typeface (Section 5.4) — self-hosted Google Font vs. a licensed alternative.
7. Confirm how many materials currently have enough data/photography to launch with a complete specification section (Section 14) versus a partial one.

---

## 19. Explicit non-goals

- Shopping cart, checkout, or payment processing
- User accounts/login (outside of a possible future gated dealer portal, Section 17)
- Visible pricing anywhere on the site
- Faceted/multi-attribute search — filtering stays simple (by family) on `/materiales`
- Live chat widgets or chatbots — WhatsApp already serves this purpose
- Blog/CMS-driven content marketing (out of scope for v1; the content-collection structure does not preclude adding this later)
- Horizontal scroll as primary page navigation (Section 8)

---

## 20. Implementation priorities — build order for the coding agent

**Phase 1 — Foundation**
- Project setup (Astro + repo + hosting connection)
- Design tokens: color palette, typography (including licensing decision from Section 18), spacing scale
- Global navigation and footer components
- Content collection schema for materials (Section 16) — build this early since material detail pages depend on it

**Phase 2 — Homepage core experience**
- Hero section, including image preload and the sticky contact bar (present from load)
- Scroll-triggered reveal system (the reusable fade/shift-up pattern used throughout)
- Motion/pinning framework setup (GSAP + ScrollTrigger baseline), including the `prefers-reduced-motion` fallback path from day one, not bolted on later

**Phase 3 — Catalog and material pages**
- `/materiales` collection page with family filtering
- Material family pages
- Material detail page template, including the expandable specifications section and the pre-filled WhatsApp deep link
- Related-materials internal linking

**Phase 4 — Trust and gallery content**
- Homepage trust/story section (condensed) and full `/nosotros` page
- Homepage project gallery preview and full `/proyectos` page
- Behind-the-scenes video integration with data-saver handling

**Phase 5 — Contact and conversion infrastructure**
- Full `/contacto` page (map, form, all contact methods)
- Analytics instrumentation (GA4, Meta Pixel, Search Console) — wired to every event listed in Section 11, not just page views

**Phase 6 — SEO, performance, and accessibility hardening**
- Structured data (LocalBusiness, Product) across all applicable pages
- XML sitemap and robots.txt, generated from the content collection
- Full accessibility pass against Section 12's checklist
- Lighthouse/Core Web Vitals validation against Section 10's targets, with fixes prioritized by LCP/CLS first (most directly tied to the hero and image-heavy sections)

This order front-loads the highest-conversion-impact work (hero, sticky CTA, motion foundation) before the broader catalog buildout, and treats SEO/performance/accessibility as a dedicated hardening phase rather than a final afterthought — while the underlying requirements (image formats, reduced-motion, semantic HTML) are still built correctly from Phase 1 onward rather than retrofitted.

---

## 21. Known AI-agent implementation pitfalls

This section exists because AI coding agents have predictable failure patterns that a well-written functional spec doesn't automatically prevent. Read this section before starting Phase 2 (where the first pitfall becomes relevant) and again before Phase 3 and Phase 6.

**1. GSAP + Astro view-transition lifecycle mismatch** *(relevant from Phase 2 onward, see Section 9.3)*
If `<ViewTransitions />`/`<ClientRouter />` is used for the homepage→material-detail crossfade, Astro's client-side routing means `window.load` never fires again after the first page. Any GSAP/ScrollTrigger code initialized the normal way will work on the first page a visitor lands on and silently stop working on every page they navigate to afterward — a bug that is easy to miss in testing if the tester always reloads instead of navigating. **Require the agent to initialize inside `astro:page-load`, not `window.load` or a bare top-level script**, and to tear down/recreate `ScrollTrigger` instances on `astro:before-swap`.

**2. Missing data must degrade gracefully, not break the build** *(relevant from Phase 3 onward, see Section 14)*
Since incomplete-data materials are explicitly allowed to launch, the specifications component must be written defensively from the first draft — filtering out empty fields before rendering, never printing literal `undefined`/`null`, and hiding the whole expandable section when no fields exist. **Do not let the agent write a rigid interface that assumes every field is always present** — the content schema should mark every spec field optional from the start.

**3. Product schema warnings without pricing are expected, not a bug to "fix"** *(relevant to Phase 6, see Section 13.2)*
Search Console will show non-blocking warnings for `Product` schema missing `offers`/`review`/`aggregateRating`. **Do not let the agent fabricate placeholder pricing, fake reviews, or an invented rating to silence these warnings** — that would introduce false structured data. Keep the schema honest and minimal on the fields that are genuinely available, and treat the resulting warnings as an accepted, documented state.
