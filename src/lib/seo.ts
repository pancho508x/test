import { SITE_META } from '@/data/metadata';

export type SeoInput = {
  title?: string;
  description?: string;
  pathname?: string;
  siteUrl?: string;
};

export function buildCanonicalUrl(pathname: string, siteUrl: string) {
  return new URL(pathname, siteUrl).toString();
}

export function buildSeo(input: SeoInput) {
  return {
    title: input.title ?? SITE_META.brandName,
    description: input.description ?? SITE_META.defaultDescription,
    canonical: buildCanonicalUrl(input.pathname ?? '/', input.siteUrl ?? 'https://example.com'),
  };
}
