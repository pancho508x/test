# Architecture

## Purpose
Define a stable, implementation-grade architecture for a conversion-first natural stone website.

## Architectural North Star
- Primary objective: maximize qualified WhatsApp contact initiations.
- Secondary objectives: trust, discoverability, and low-friction browsing.
- Technical objective: static-first delivery with selective interactivity.

## System Model
- Runtime: static-first Astro pages.
- Language: TypeScript strict mode.
- Interactivity: React islands only where stateful behavior is required.
- Styling: Tailwind v4 plus CSS variables and tokenized global styles.
- Animation: GSAP with strict lifecycle controls.
- Deployment: Vercel with CI-driven quality gates.

## Layered Architecture

### 1) Experience Layer
- Shared page shell and global chrome.
- Hero, family previews, trust blocks, galleries, specs, contact paths.
- Sticky WhatsApp CTA across all routes.

### 2) Content and Domain Layer
- Typed materials, families, and projects.
- Business identity and contact metadata.
- Route and metadata constants.
- Image registry and media references.

### 3) Interaction Layer
- Mobile navigation.
- Bounded horizontal components.
- Specifications disclosure.
- Contact form handling.
- Save-data aware media behavior.

### 4) Cross-Cutting Platform Layer
- SEO metadata and schema generation.
- Analytics event dispatch and provider adapters.
- Accessibility guarantees.
- Performance strategy and budgets.

## Route Architecture
- Hybrid model with cinematic home and indexable detail routes.
- Every family and material gets a real URL.
- No query-string-only discoverability for core catalog pages.
- Internal linking between catalog, family, material, contact, and related items is mandatory.

## Data Architecture
- Content files define business entities.
- UI renders defensively against partial content.
- Optional material specs must never break build or UI.
- Relationships are declared in data, never inferred from filenames.

## Rendering Strategy
- Default to server-rendered Astro templates.
- Add client islands only for interaction requiring browser runtime.
- Keep hydration boundaries small and explicit.
- Avoid rendering whole pages as client apps.

## Motion Architecture
- Motion is additive and removable.
- Respect reduced motion globally.
- Keep pinned moments rare.
- If Astro view transitions are used, GSAP must initialize on `astro:page-load` and clean up on `astro:before-swap`.

## Reliability and Safety Constraints
- No fabricated business claims in copy or schema.
- No fabricated pricing or offers in structured data.
- No reliance on runtime data services for critical page rendering.
- No hidden dependency on optional assets.

## Performance Strategy
- Hero media prioritized.
- Below-the-fold media lazy-loaded.
- Stable intrinsic dimensions for all media to protect CLS.
- Optimize for mobile network variability and save-data preferences.

## Security and Privacy Baseline
- No sensitive secrets exposed in public client code.
- Use only required environment variables.
- Keep external script usage minimal and auditable.

## Non-Goals
- Ecommerce stack.
- User accounts and gated auth in v1.
- Full CMS integration in v1.
- Horizontal-primary page navigation.

## Architecture Decision Discipline
- Any architectural exception must include:
1. Why current architecture was insufficient.
2. Scope and rollback strategy.
3. Impact on performance, SEO, and conversion.
4. Entry in `docs/technical-debt.md` when temporary.
