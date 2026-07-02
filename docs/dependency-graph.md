# Dependency Graph

## Purpose
Provide hard build sequencing and dependency gates to prevent rework and architectural drift.

## Master Dependency Graph
```mermaid
flowchart TD
  A[stack and conventions baseline] --> B[design tokens and global styles]
  A --> C[content schemas and typed data]
  C --> D[route constants and metadata defaults]
  C --> E[image registry]
  B --> F[shared ui primitives]
  D --> G[base layout]
  F --> G
  G --> H[header footer sticky cta]
  C --> I[catalog and family pages]
  E --> I
  I --> J[material detail template]
  J --> K[specs related materials conversion prefill]
  H --> L[homepage composition]
  I --> L
  C --> M[about projects contact pages]
  G --> N[seo and schema helpers]
  G --> O[analytics framework]
  N --> P[sitemap robots]
  O --> Q[event instrumentation]
  G --> R[motion module]
  R --> S[page-level motion]
  Q --> T[test harness]
  P --> T
  S --> T
  T --> U[release hardening and deployment]
```

## Hard Gates

### Gate 1: Foundation Complete
Must be true before page expansion:
- Stack alignment verified.
- Type system and linting stable.
- Tokenized styles available.

### Gate 2: Content Contract Stable
Must be true before detail pages:
- Materials, families, and projects typed.
- Optional spec fields supported.
- Route constants and image registry in place.

### Gate 3: Global Shell Stable
Must be true before broad section work:
- Base layout functional.
- Header, footer, sticky CTA integrated.

### Gate 4: Conversion Path Stable
Must be true before analytics hardening:
- Material-specific WhatsApp prefill working.
- Homepage generic CTA path working.

### Gate 5: Platform Hardening
Must be true before launch:
- SEO metadata and schema generated.
- Sitemap and robots generated.
- Analytics instrumentation validated.
- Accessibility and performance checks passing.

## Ordering Constraints
- Do not build motion before lifecycle strategy is finalized.
- Do not instrument analytics without event taxonomy.
- Do not add schema before content fields are mapped.
- Do not build release automation without passing quality checks.

## Change Impact Rules
- Changes to schemas impact routes, UI, SEO, and tests.
- Changes to route constants impact navigation and canonical URLs.
- Changes to image registry impact all visual surfaces.
- Changes to CTA helper impact conversion and analytics.
