# Implementation Backlog

## Purpose
This backlog is the canonical build sequence for AI agents. Work top-down unless the manifest explicitly authorizes a different order.

## Global Execution Rules
- Complete one task end-to-end before starting another.
- Keep changes small, typed, and validated.
- Respect all constraints from site specification and AI rules.
- If a temporary compromise is introduced, log it in technical debt immediately.

## Phase 1. Foundation and Contracts

### Task 1.1 Stack and baseline verification
- Objective: confirm pnpm workflow, TypeScript strictness, Astro baseline, and runtime constraints.
- Acceptance criteria:
1. Build and typecheck pass.
2. No contradictory stack configuration remains.
3. Shared baseline documented in manifest.
- Validation:
1. Run build.
2. Run typecheck/check command.

### Task 1.2 Tokenized style foundation
- Objective: establish clear separation between tokens, global styles, animations, and utility styles.
- Acceptance criteria:
1. Token categories are centralized.
2. Reusable style layers exist and are imported consistently.
3. Global a11y-safe defaults are present.
- Validation:
1. Build passes.
2. Visual smoke test for typography, spacing, focus visibility.

### Task 1.3 Typed domain schema hardening
- Objective: formalize typed data contracts for materials, families, projects, business metadata, and navigation.
- Acceptance criteria:
1. Optional material specs modeled as optional fields.
2. Route-safe slug fields required and validated.
3. Shared typed interfaces reused across pages/components.
- Validation:
1. Build passes with partial and full data records.
2. No runtime crashes from missing optional fields.

## Phase 2. Shared Platform

### Task 2.1 Layout shell and global chrome
- Objective: finalize base layout plus header, footer, sticky WhatsApp CTA.
- Acceptance criteria:
1. Shared layout wraps all main routes.
2. Header/footer render consistently on all pages.
3. Sticky CTA exists on all pages and supports page-aware prefill.
- Validation:
1. Route smoke test for core pages.
2. Keyboard navigation check for header/footer/CTA.

### Task 2.2 Shared UI primitives
- Objective: stabilize reusable primitives before section-level divergence.
- Acceptance criteria:
1. Section heading, buttons/links, card/stat primitives reusable and token-driven.
2. No duplicated CTA styling logic in page sections.
- Validation:
1. Build passes.
2. At least two pages consume each critical primitive.

### Task 2.3 Core helper modules
- Objective: centralize images, routes, metadata, schema, analytics, and WhatsApp URL generation.
- Acceptance criteria:
1. No page hardcodes image path literals or WhatsApp URL string assembly.
2. Metadata and schema helpers are route-context aware.
3. Analytics helper supports event payload consistency.
- Validation:
1. Helper unit tests where applicable.
2. Manual spot-check of rendered output.

## Phase 3. Core Page Experience

### Task 3.1 Homepage conversion path
- Objective: build hero, family preview, trust/story preview, and contact hub.
- Acceptance criteria:
1. Hero supports premium visual tone and stable loading behavior.
2. Family preview links to real family routes.
3. Trust and contact sections are conversion-oriented and concise.
4. Sticky CTA is present from load.
- Validation:
1. Mobile-first visual check.
2. CTA click path verification.

### Task 3.2 Catalog and family pages
- Objective: make materials hub and family pages production-ready and indexable.
- Acceptance criteria:
1. Catalog hub exposes all families.
2. Family pages list only in-family materials.
3. Family pages include contact and back-to-catalog paths.
- Validation:
1. Static route generation check.
2. Internal link integrity check.

### Task 3.3 Material detail template
- Objective: convert specific material interest to WhatsApp.
- Acceptance criteria:
1. Hero, description, gallery, applications, related materials present.
2. Specs section filters missing data and hides when empty.
3. WhatsApp prefill includes material name.
- Validation:
1. Test pages with full and partial data.
2. Verify encoded WhatsApp link output.

### Task 3.4 About, projects, and contact pages
- Objective: complete trust, proof, and fallback conversion destinations.
- Acceptance criteria:
1. About page expands trust narrative.
2. Projects page presents installed work clearly.
3. Contact page includes WhatsApp, phone, map/address, and form path.
- Validation:
1. Navigation and CTA checks.
2. Mobile readability check.

## Phase 4. Interaction and Motion

### Task 4.1 Interactive islands
- Objective: add only required client interactivity.
- Acceptance criteria:
1. Mobile menu is accessible.
2. Carousels are bounded and do not hijack vertical scroll.
3. Video handling respects save-data behavior.
4. Form behavior validates and submits with clear feedback.
- Validation:
1. Keyboard and touch behavior checks.
2. Save-data simulation check.

### Task 4.2 Motion framework
- Objective: apply restrained motion while preserving performance and accessibility.
- Acceptance criteria:
1. Shared GSAP setup and lifecycle handling are centralized.
2. Reduced-motion preference fully honored.
3. Motion remains subtle and non-blocking.
4. No stale trigger behavior after route transitions if transitions are enabled.
- Validation:
1. Cross-route motion smoke test.
2. Reduced-motion mode test.

## Phase 5. Platform Hardening

### Task 5.1 SEO and schema
- Objective: ensure complete technical SEO coverage.
- Acceptance criteria:
1. Unique metadata on every route.
2. Honest LocalBusiness and Product schema generation.
3. Sitemap and robots generation complete.
- Validation:
1. Head/source inspection.
2. Structured data validation pass.

### Task 5.2 Analytics instrumentation
- Objective: make conversion behavior measurable.
- Acceptance criteria:
1. Event taxonomy defined and implemented.
2. WhatsApp, phone, scroll-depth, gallery, and form events tracked.
3. Event payload includes route/section origin context.
- Validation:
1. Browser devtools/network verification.
2. Analytics debug validation in staging.

### Task 5.3 Accessibility and performance
- Objective: pass launch quality thresholds.
- Acceptance criteria:
1. WCAG AA contrast and keyboard support across core pages.
2. Focus visibility and semantics complete.
3. Hero LCP and media loading strategy optimized.
4. CLS under control via reserved dimensions.
- Validation:
1. axe pass on core routes.
2. Lighthouse mobile audit and CWV review.

## Phase 6. Release Readiness

### Task 6.1 Test harness
- Objective: create confidence gates for helpers and critical flows.
- Acceptance criteria:
1. Unit tests for helper logic.
2. End-to-end tests for critical conversion paths.
3. Accessibility checks in CI where feasible.
- Validation:
1. Test suite run in CI and local.

### Task 6.2 Deployment and operationalization
- Objective: ensure repeatable deploys and launch controls.
- Acceptance criteria:
1. Environment variables documented and validated.
2. Preview and production deployments reproducible.
3. Release checklist completed before launch.
- Validation:
1. Staging release rehearsal.
2. Production launch dry run.

## Deferred Scope (Not v1)
- Multilingual rollout.
- CMS migration.
- Inventory sync automation.
- Case-study subroutes for projects.
- Trade portal and authenticated experiences.

## Backlog Maintenance Rules
- Add new tasks only with objective, acceptance criteria, and validation steps.
- Keep tasks implementation-focused and measurable.
- Mark blocked tasks with reason and dependency.
