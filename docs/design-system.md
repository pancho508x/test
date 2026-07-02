# Design System

## Purpose
Establish a restrained, premium visual language where stone photography remains the hero and UI remains quiet, consistent, and conversion-focused.

## Visual Direction
- Tone: luxurious, calm, architectural, tactile.
- UI should support the material, never compete with it.
- Restraint is a quality signal.

## Token Contract

### Color Tokens
- Core neutrals: warm bone, stone gray, charcoal.
- Surface tokens: soft warm surfaces for layered readability.
- Text tokens: high-contrast text on light/dark surfaces.
- Functional tokens: WhatsApp green reserved for primary conversion CTA only.
- Forbidden use: decorative bright accents and unrelated saturated highlights.

### Typography Tokens
- Display: refined editorial face for major headings.
- Body/UI: highly legible sans for utility text.
- Weight discipline: maximum two weights per family.
- Line length: keep body text readable on mobile and desktop.

### Spacing Tokens
- Vertical rhythm should feel unhurried.
- Section spacing scales by viewport size.
- Use tokenized spacing only; no ad hoc magic numbers.

### Radius and Border Tokens
- Radius minimal and intentional.
- Prefer clean edges and thin border separation over soft bubbles.
- CTA shape may differ only when conversion clarity improves.

### Layout Tokens
- Mobile-first containers.
- Max-width constraints for readable text blocks.
- Grid transitions from one column to multi-column progressively.

### Motion Tokens
- Default reveal: fade plus small upward translate.
- Duration budget: restrained and brief.
- Easing: calm settle, no bounce.
- Reduced-motion variant must exist for all non-essential motion.

## Component-Level Rules

### CTA Components
- WhatsApp CTA is the strongest visual weight.
- Other buttons must be visually secondary.
- CTA copy must be clear and action-driven.

### Card Components
- Shared card anatomy for family, material, and project items.
- Avoid ornamental decoration.
- Keep text hierarchy simple and scannable.

### Navigation Components
- Header should prioritize clarity and route discoverability.
- Footer acts as both trust anchor and SEO linking surface.

### Form Components
- Inputs must be legible, high-contrast, and keyboard-friendly.
- Error and success states should be explicit and calm.

### Media Components
- Media should maintain aspect-ratio stability.
- No visual effects that alter perceived true material color.

## Interaction and State Rules
- Hover, focus, active, disabled, and loading states must be defined for all interactive controls.
- Focus styles are mandatory and visible.
- Interaction feedback should be quick and unobtrusive.

## Accessibility Constraints
- Contrast must meet WCAG AA minimums.
- Typography and spacing must preserve readability at small sizes.
- Motion must respect user preferences.

## Design Anti-Patterns (Do Not Implement)
- Glows, heavy drop shadows, or neon accents.
- Overly rounded UI language inconsistent with architectural tone.
- Dense copy blocks without visual breathing room.
- Unbounded motion or scroll-jacking behavior.

## Governance
- New components must map to existing tokens before introducing new ones.
- New tokens require a documented reason and usage examples.
- One-off style exceptions are debt and must be logged.
