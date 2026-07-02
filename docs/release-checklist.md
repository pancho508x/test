# Release Checklist

## Purpose
Launch gate for production release. Every item is mandatory unless explicitly waived with a documented reason.

## 1. Scope and Content Freeze
- Confirm v1 scope boundaries are respected.
- Confirm no ecommerce or pricing UI exists.
- Confirm content freeze date and approved assets list.
- Confirm all required business contact data is final.

## 2. Route and Navigation Integrity
- Verify all required routes are generated and reachable.
- Verify internal linking between homepage, catalog, family, material, about, projects, and contact routes.
- Verify no dead ends and no broken internal links.

## 3. Conversion Path Verification
- Verify sticky WhatsApp CTA appears and works on all routes.
- Verify material detail routes use material-prefilled WhatsApp message.
- Verify homepage uses generic WhatsApp prefill.
- Verify phone tap actions and contact fallback paths work.

## 4. UX and Content Quality
- Verify hero and key gallery images preserve premium visual quality.
- Verify copy tone remains concise, confident, and non-technical.
- Verify missing optional specs never show broken UI.
- Verify related materials and family links appear where expected.

## 5. Accessibility Gate
- Verify keyboard navigation across all core interactive elements.
- Verify visible focus indicators across components.
- Verify heading hierarchy and semantic landmarks.
- Verify alt text quality on meaningful media.
- Verify reduced-motion behavior.
- Verify contrast minimums meet WCAG AA.

## 6. Performance Gate
- Verify hero media is prioritized.
- Verify below-the-fold media lazy-loading.
- Verify media dimensions are reserved to avoid CLS.
- Verify save-data media behavior for video.
- Verify mobile Lighthouse score targets are met or deviations documented.

## 7. SEO and Indexing Gate
- Verify unique title and meta description on every real route.
- Verify canonical tags on every route.
- Verify Open Graph and Twitter metadata coverage.
- Verify Product and LocalBusiness schema output is truthful.
- Verify sitemap includes all generated routes.
- Verify robots configuration allows indexing of required content.

## 8. Analytics Gate
- Verify GA4 and Meta Pixel load conditions are correct.
- Verify event taxonomy implementation is complete.
- Verify WhatsApp, phone, scroll-depth, gallery, and form events dispatch correctly.
- Verify event payload includes route and section context.

## 9. Environment and Deployment Gate
- Verify all required environment variables are present in deployment target.
- Verify preview deploy passes quality checks.
- Verify production build is reproducible.
- Verify rollback path is documented.

## 10. Post-Launch Verification
- Verify live conversion links from production domain.
- Verify Search Console property and sitemap submission.
- Verify analytics real-time events on production.
- Verify no critical console errors on core routes.
- Verify no critical accessibility regressions in production audit.

## Release Sign-off
- Product owner sign-off:
- Engineering sign-off:
- QA sign-off:
- Launch timestamp:
- Rollback owner:
