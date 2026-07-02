# Route Map

## Purpose
Define required route patterns, route responsibilities, and non-negotiable invariants for SEO and conversion.

## Route Patterns (Canonical)
- `/`
- `/materiales`
- `/materiales/[familia]`
- `/materiales/[familia]/[material]`
- `/nosotros`
- `/proyectos`
- `/contacto`

Concrete material routes are generated from content data and must not be manually hardcoded in docs as a fixed list.

## Route Responsibilities
| Route | Core Job | Primary CTA | Secondary Paths | Indexing Requirement |
|---|---|---|---|---|
| `/` | Cinematic first impression and trust priming | Sticky WhatsApp CTA | `/materiales`, `/nosotros`, `/proyectos`, `/contacto` | Yes |
| `/materiales` | Family discovery hub | Family route exploration | `/contacto` | Yes |
| `/materiales/[familia]` | Family-level browsing and SEO entry | Material detail exploration | `/materiales`, `/contacto` | Yes |
| `/materiales/[familia]/[material]` | Convert specific material intent | Sticky material-prefilled WhatsApp CTA | Related materials, family page | Yes |
| `/nosotros` | Expanded trust narrative | Contact actions | `/materiales` | Yes |
| `/proyectos` | Installed-work proof | Contact and catalog exploration | Future project detail expansion | Yes |
| `/contacto` | Stable conversion destination | WhatsApp, phone, form | Map/social links | Yes |

## Route Invariants
- Every route uses shared layout shell.
- Every route has unique metadata.
- Every route has canonical URL.
- Every route is reachable through internal linking.
- Every route remains usable without JavaScript for core reading and navigation.

## Dynamic Route Rules
- Family and material slugs come from typed content.
- Slugs must be URL-safe and stable.
- Build should fail for duplicate slugs.
- Unknown slug pairs must resolve to not-found behavior.

## Conversion Rules by Route
- Homepage uses generic prefilled WhatsApp message.
- Material detail pages use material-specific prefilled WhatsApp message.
- Contact page exposes all supported contact paths.

## SEO Rules by Route
- Material detail pages include Product schema without fabricated offers/reviews.
- Homepage and/or contact page include LocalBusiness schema when business data is available.
- Sitemap includes every generated family and material route.

## Anti-Patterns (Disallowed)
- Query-only pages as primary discoverability path.
- In-page anchor navigation replacing required real routes.
- Duplicate content routes with conflicting canonicals.
