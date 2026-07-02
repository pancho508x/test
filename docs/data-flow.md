# Data Flow

## Purpose
Define canonical data paths from source content to rendered UI, conversion actions, SEO output, and analytics events.

## Core Principle
Data models drive UI. UI never invents domain state.

## Flow A: Content to Static Routes
```mermaid
flowchart TD
  A[materials data] --> B[route params]
  C[families data] --> B
  B --> D[static paths generation]
  D --> E[family pages]
  D --> F[material detail pages]
  E --> G[internal links]
  F --> G
```

Contract:
- Route params must map to typed entities.
- Missing entities must return safe not-found behavior.
- Route generation must be deterministic at build time.

## Flow B: Media Resolution
```mermaid
flowchart TD
  A[entity image keys] --> B[typed image registry]
  B --> C[optimized image component]
  C --> D[responsive sources]
  D --> E[rendered media]
```

Contract:
- Entity data stores references, not raw path literals in templates.
- Registry is the single path authority.
- Renderers enforce dimensions to prevent layout shift.

## Flow C: Material Detail Conversion Path
```mermaid
flowchart TD
  A[material detail route] --> B[current material context]
  B --> C[whatsapp helper]
  C --> D[prefilled whatsapp url]
  D --> E[sticky cta and local ctas]
  E --> F[analytics conversion event]
```

Contract:
- Material name is encoded into prefilled message.
- CTA rendering must not fail when optional material fields are missing.
- Conversion tracking payload includes page and section source.

## Flow D: Homepage Conversion Path
```mermaid
flowchart TD
  A[hero + trust + family discovery] --> B[visitor confidence]
  B --> C[sticky whatsapp cta]
  C --> D[generic prefilled whatsapp message]
  D --> E[analytics conversion event]
```

Contract:
- Homepage uses generic message, not material-specific context.
- CTA remains available from load.

## Flow E: SEO and Schema Output
```mermaid
flowchart TD
  A[route context] --> B[seo metadata helper]
  C[material and business data] --> D[schema helper]
  B --> E[head tags]
  D --> E
  E --> F[indexable page output]
```

Contract:
- Titles/descriptions must be unique per real route.
- Schema must be truthful and omit unavailable commercial fields.

## Flow F: Analytics Dispatch
```mermaid
flowchart TD
  A[user interaction] --> B[component callback]
  B --> C[analytics helper]
  C --> D[provider adapter]
  D --> E[GA4/Pixel event]
```

Contract:
- Components emit semantic intent.
- Analytics layer translates intent to provider-specific events.
- Tracking failures must not block navigation or CTA behavior.

## Defensive Rendering Rules
- Optional specification fields are filtered before render.
- Empty specs block is hidden entirely.
- Optional content blocks render only when valid content exists.
- Fallback states prefer graceful omission over placeholder noise.
