# Component Inventory

## Purpose
Define component ownership, responsibilities, and implementation constraints so multiple AI agents can build without overlap or drift.

## Status Key
- Planned
- In Progress
- Ready
- Blocked
- Deprecated

## Layout and Global Chrome
| Component | Runtime | Responsibility | Required Inputs | Notes | Status |
|---|---|---|---|---|---|
| BaseLayout | Astro | Shared HTML shell, metadata, global assets, landmarks | Page SEO config, route context, CTA context | Owns structural `<header>`, `<main>`, `<footer>` composition | In Progress |
| SiteHeader | Astro + React island | Primary nav, mobile menu trigger, route-level orientation | Navigation config, logo/brand asset | Transparent over hero, solid after scroll threshold | In Progress |
| SiteFooter | Astro | Contact repetition, internal links, social links | Business config, footer links, family links | SEO-supporting internal link surface | In Progress |
| StickyWhatsAppBar | Astro | Persistent conversion CTA with optional page prefill | WhatsApp helper output, current page context | Must support material-specific prefilled message | In Progress |

## Foundational UI Primitives
| Component | Runtime | Responsibility | Required Inputs | Notes | Status |
|---|---|---|---|---|---|
| SectionHeading | Astro | Standard heading cluster for sections | Eyebrow, title, supporting text | Enforces hierarchy consistency | In Progress |
| Button | Astro | Visual CTA primitive for button semantics | Variant, size, state | WhatsApp green reserved for primary conversion action | Planned |
| LinkButton | Astro | CTA primitive for anchor semantics | Href, variant, size | Must preserve visible focus ring | Planned |
| IconLink | Astro | Icon-only link wrapper with a11y labels | Icon, destination, label | `aria-label` required | Planned |
| Card | Astro | Shared content surface primitive | Slot content, variant | No decorative shadow dependency | Planned |
| StatBlock | Astro | Trust metric rendering | Value, label, optional context | Keeps stats visually restrained | Planned |

## Page and Section Components
| Component | Runtime | Responsibility | Required Inputs | Failure Tolerance | Status |
|---|---|---|---|---|---|
| HomeHero | Astro | First-screen impact and tone setting | Hero image, heading copy, support line | Must degrade safely if secondary copy is missing | Planned |
| HomeFamilies | Astro | Condensed family discovery | Family summaries and preview assets | Must render all existing families, no hardcoded count | In Progress |
| HomeTrustStory | Astro | Risk-reduction narrative and proof blocks | Origin copy, stats, projects, optional video | Hide optional blocks if content absent | Planned |
| HomeContactHub | Astro | Final conversion block before footer | WhatsApp, phone, map/contact links | Must remain usable without map embed | Planned |
| MaterialFamilyHeader | Astro | Family page intro and orientation | Family metadata | Must not rely on optional media | Planned |
| MaterialGrid | Astro | Family and catalog item listing | Material list, family context | Empty-state required when no records | In Progress |
| MaterialHero | Astro | Material detail lead block | Material name, hero image, short description | Uses fallback messaging if image unavailable | Planned |
| MaterialGallery | Astro or React island | Material image exploration | Gallery items, optional finish tags | Must preserve aspect ratio and lazy-loading | In Progress |
| MaterialSpecs | Astro or React island | Optional technical specifications | Optional spec map | Hide rows with missing values and hide section if empty | In Progress |
| RelatedMaterials | Astro | Internal linking to sibling materials | Current material, same-family candidates | Never include cross-family by default | In Progress |
| ProjectGallery | Astro | Installed-work proof grid | Project records | Handles missing descriptions gracefully | Planned |
| AboutStory | Astro | Extended trust narrative | Business story and trust metrics | Avoid copy bloat; keep sections skimmable | Planned |
| ContactForm | React island | Structured fallback inquiry submission | Validation schema, endpoint config | Must show accessible error and success states | Planned |

## Interactive Islands
| Component | Responsibility | Trigger for React usage | Constraints | Status |
|---|---|---|---|---|
| MobileMenu | Responsive nav drawer | Requires open/close state and focus management | Must trap focus and support escape close | Planned |
| Carousel | Bounded horizontal interaction | Requires gesture/state coordination | Must not hijack vertical scroll | Planned |
| SpecsToggle | Optional disclosure behavior | Needed only if native details pattern is insufficient | Prefer native semantics where possible | Planned |
| VideoPlayer | Save-data aware playback | Requires browser API checks | Must pause/avoid autoplay for save-data users | Planned |

## Shared Contracts
- All components consume typed data models.
- Components must be presentational where possible and keep logic in shared utilities.
- Reused patterns belong in primitives, not copied section implementations.

## Accessibility Contracts
- All interactive components expose keyboard support.
- Icon-only controls require explicit labels.
- Focus visibility is mandatory.
- Motion-enabled components require reduced-motion behavior.

## Ownership Boundaries
- Page files orchestrate composition only.
- Business logic belongs in data or lib layers.
- Analytics dispatch should be centralized helpers invoked by components.
