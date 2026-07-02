Given your project, I would actually **change a few recommendations** from my previous answer.

This isn't a generic marketing website anymore. You're essentially creating a **production-ready luxury marketing platform** with all assets version-controlled in Git. There is **no CMS**, **no user uploads**, and **every image is handcrafted**.

That changes the architecture quite a bit.

---

# Philosophy

I would optimize for these priorities, in order:

1. Performance
2. Developer Experience
3. Maintainability
4. Scalability
5. AI-agent friendliness

The last point is important because this project is clearly intended to be built largely by AI coding agents. That means the architecture should minimize ambiguity and maximize convention.

---

# Package Manager

**pnpm** (required)

Never npm.

Never yarn.

Reasons:

* faster installs
* better dependency deduplication
* strict node_modules layout catches bad imports
* ideal for CI/CD
* preferred for modern Astro projects

The AI should always generate commands like:

```bash
pnpm create astro
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm test
```

---

# Runtime

Node.js 22 LTS

```
>=22 <23
```

---

# Language

TypeScript

Strict Mode

```json
{
  "strict": true
}
```

No JavaScript.

---

# Framework

Astro

This is honestly the perfect use case for Astro.

Why?

* Static pages
* Amazing SEO
* Tiny JS
* React Islands
* Image optimization
* Markdown support
* Excellent routing

---

# Interactive Components

React

ONLY where interactivity exists.

Examples

* Mobile menu

* Gallery

* Carousel

* Expandable specs

* Contact form

* Material filter

Everything else remains Astro.

---

# Styling

TailwindCSS v4

combined with

CSS Variables

Create a real design system.

```
src/styles/

tokens.css

globals.css

animations.css

utilities.css
```

---

# Motion

GSAP

Plugins

* ScrollTrigger

* ScrollToPlugin

* Observer

Don't install unnecessary plugins.

---

# Icons

Lucide

---

# Images

This is where I'd change things.

Your tree already tells me exactly how the project should work.

```
images/

hero1.png

hero2.png

hero3.png

hero4.png

family-dark-01.png

family-dark-02.png

material-carrara-hero.png

material-carrara-edge.png

...
```

This is fantastic.

I would NOT reorganize them.

Instead I'd create a typed image registry.

```
src/lib/images.ts
```

Example

```ts
export const Images = {

    hero: [

        "/images/hero1.png",

        "/images/hero2.png",

        "/images/hero3.png",

        "/images/hero4.png"

    ],

    families: {

        whites: [

            "/images/family-whites-01.png",

            "/images/family-whites-02.png"

        ]

    }

}
```

Now every component imports from one place.

No hardcoded paths.

---

# Materials

Do NOT infer materials from filenames.

Create data.

```
src/data/

materials.ts

families.ts

projects.ts
```

The image filenames remain dumb.

The data describes relationships.

Example

```ts
{
    slug:"carrara-selecto",

    hero:"material-carrara-selecto-hero.png",

    edge:"material-carrara-selecto-edge.png",

    family:"whites"
}
```

This separation makes everything much cleaner.

---

# Folder Structure

This is what I'd build.

```
project/

images/

src/

    components/

        ui/

        layout/

        sections/

        materials/

        projects/

    pages/

    layouts/

    data/

        materials.ts

        projects.ts

        families.ts

        navigation.ts

    lib/

        analytics.ts

        images.ts

        seo.ts

        schema.ts

        whatsapp.ts

        animations.ts

    styles/

    types/

    hooks/

    utils/

    content/

public/

README.md

site-specification.md

techStackArchitecture.md
```

---

# Forms

React Hook Form

*

Zod

Submission

↓

Web3Forms

No backend.

---

# Analytics

Google Analytics 4

Meta Pixel

Google Search Console

Future

Microsoft Clarity

---

# SEO

Automatic

Every page

gets

* canonical

* title

* description

* OG image

* twitter

* schema

* breadcrumbs

---

# Schema

Automatically generated.

```
Organization

LocalBusiness

Product

Breadcrumb

ImageObject
```

---

# Performance

Astro Image

Even though your images live inside `/images`, I would import them so Astro optimizes them instead of serving the raw PNGs. If the original PNGs are only source assets, consider moving them under `src/assets/images` and let Astro generate optimized AVIF/WebP variants during the build.

Goals

95+

Lighthouse

---

# Accessibility

axe-core

Playwright

Keyboard

Reduced Motion

---

# Testing

Vitest

Playwright

Lighthouse CI

axe-core

---

# Quality

ESLint

Prettier

lint-staged

Husky

Commitlint

---

# CI/CD

GitHub

↓

GitHub Actions

↓

Every PR

runs

```
pnpm install

pnpm lint

pnpm typecheck

pnpm test

pnpm build

Lighthouse

Accessibility

Broken Links
```

↓

Deploy Preview

↓

Merge

↓

Production

---

# Hosting

Vercel

Reasons

* Astro first-class support

* Edge CDN

* Image optimization

* Preview Deployments

* GitHub integration

---

# Environment Variables

```
PUBLIC_SITE_URL

PUBLIC_WHATSAPP_NUMBER

PUBLIC_GA_MEASUREMENT_ID

PUBLIC_META_PIXEL_ID

PUBLIC_GOOGLE_MAPS_URL
```

---

# AI Coding Conventions

This is one of the most important sections I'd add because it will make AI-generated code much more consistent.

The AI should follow these rules throughout the project:

* Use **pnpm** exclusively. Never generate npm or yarn commands.
* Write all code in **TypeScript** with `strict` mode enabled. Do not use JavaScript.
* Prefer **Astro components** by default. Only create React components when client-side interactivity is required.
* Use **functional components** only. Never generate class components.
* Keep components under approximately 250 lines; extract reusable logic into hooks or utilities.
* Avoid duplicated code. Shared functionality belongs in `src/lib`, `src/utils`, or reusable UI components.
* Centralize all constants (routes, navigation, metadata, breakpoints, WhatsApp templates, etc.) instead of scattering string literals.
* Never hardcode image paths inside components. Import them through a centralized image registry or data layer.
* Keep all animations encapsulated in dedicated animation modules instead of mixing GSAP logic directly into presentation components.
* Prefer composition over inheritance and avoid unnecessary abstractions.

---

# Final Tech Stack

| Layer           | Technology                                               |
| --------------- | -------------------------------------------------------- |
| Package Manager | **pnpm**                                                 |
| Runtime         | **Node.js 22 LTS**                                       |
| Language        | **TypeScript (strict)**                                  |
| Framework       | **Astro 5**                                              |
| UI Islands      | **React 19**                                             |
| Styling         | **Tailwind CSS v4 + CSS Variables**                      |
| Animation       | **GSAP + ScrollTrigger**                                 |
| Forms           | **React Hook Form + Zod + Web3Forms**                    |
| Images          | **Astro Assets/Image optimization**                      |
| Icons           | **Lucide React**                                         |
| Analytics       | **Google Analytics 4 + Meta Pixel + Search Console**     |
| SEO             | **Schema.org + Sitemap + Open Graph + Canonical URLs**   |
| Testing         | **Vitest + Playwright + axe-core + Lighthouse CI**       |
| Quality         | **ESLint + Prettier + Husky + lint-staged + Commitlint** |
| CI/CD           | **GitHub Actions**                                       |
| Hosting         | **Vercel**                                               |
| Version Control | **Git + GitHub**                                         |

I would also recommend one structural change to your repository: instead of keeping everything at the root, move the documentation into a dedicated `docs/` directory (for example, `docs/site-specification.md`, `docs/tech-stack-architecture.md`, and `docs/images.md`). Keeping the root focused on application code and configuration makes the project easier for both humans and AI agents to navigate while preserving your current image naming convention, which is already clear and consistent.
