# AI Rules

This document is the execution contract for AI coding agents working on this repository.

## Mission Lock
- Build a premium, mobile-first marketing site for natural stone.
- Optimize for qualified WhatsApp conversations.
- Never implement ecommerce behavior.
- Never expose pricing, offers, checkout, cart, or account flows.

## Sources of Truth (Strict Order)
1. `docs/site-specification.md`
2. `docs/techStackArquitecture.md`
3. `docs/architecture.md`
4. `docs/route-map.md`
5. `docs/design-system.md`
6. `docs/component-inventory.md`
7. `docs/data-flow.md`
8. `docs/dependency-graph.md`
9. `docs/implementation-backlog.md`
10. `docs/project-manifest.md`
11. `docs/release-checklist.md`
12. `docs/technical-debt.md`

If two docs disagree, follow the highest-priority document and log the conflict in `docs/technical-debt.md`.

## Stack and Tooling Rules
- Use pnpm only.
- Use TypeScript strict mode only.
- Prefer Astro components by default.
- Use React islands only for true interactivity.
- Keep CSS token-driven and centralized.
- Keep animation logic centralized in shared modules.
- Use GSAP only where explicitly justified.

## Code Quality Rules
- Never use `any` unless there is a documented, temporary exception in `docs/technical-debt.md`.
- Never suppress type errors without a documented reason and rollback plan.
- Never duplicate helpers, route constants, schema builders, or CTA generation logic.
- Never hardcode route strings in component markup when shared route constants exist.
- Never hardcode image path literals in page components.
- Never render `undefined`, `null`, or `NaN` to the UI.
- Never create hidden coupling between content shape and UI assumptions.

## Content and Data Rules
- Treat content data as authoritative.
- Material specification fields are optional by design.
- Specifications UI must hide missing fields and hide the entire section when empty.
- Family and material pages must be statically generated and indexable.
- WhatsApp links must be generated through a shared helper.
- Material detail routes must include material-specific prefilled WhatsApp messages.

## Performance and Accessibility Rules
- Prioritize hero media loading and dimension stability.
- Lazy-load below-the-fold media.
- Respect reduced-motion preferences for all non-essential motion.
- Keep semantic HTML landmarks and heading hierarchy correct.
- Keep focus visibility intact for keyboard users.
- Keep color contrast at WCAG AA or better.

## SEO and Analytics Rules
- Every real page must have unique title, description, canonical, and social metadata.
- Structured data must be honest. Never fabricate offers, reviews, or ratings.
- Track conversion events with source context.
- Analytics must observe interactions, not block them.

## Workflow Protocol for AI Agents
1. Read `docs/project-manifest.md` to understand current state.
2. Read the relevant backlog phase in `docs/implementation-backlog.md`.
3. Inspect existing code before creating new modules.
4. Implement the smallest complete change.
5. Validate with build/typecheck/lint/test commands relevant to the change.
6. Update docs if behavior, scope, or constraints changed.
7. Log debt immediately in `docs/technical-debt.md` if any temporary compromise was introduced.

## Forbidden Changes Without Explicit Approval
- Replatforming framework.
- Replacing pnpm.
- Enabling ecommerce features.
- Introducing a CMS as part of v1.
- Switching to horizontal-primary navigation.
- Introducing heavy client-side rendering for static sections.

## Definition of Done
- Builds cleanly.
- Meets relevant acceptance criteria from backlog task.
- Preserves conversion-first behavior.
- Preserves accessibility and performance baselines.
- Updates docs and debt logs when needed.
