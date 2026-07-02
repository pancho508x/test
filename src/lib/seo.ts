import { SITE_META } from '@/data/metadata';

export type SeoInput = {
  title?: string;
  description?: string;
  pathname?: string;
  siteUrl?: string;
  ogImage?: string;
  ogType?: string;
};

export type SeoOutput = {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  twitterCard: string;
};

export function buildCanonicalUrl(pathname: string, siteUrl: string) {
  return new URL(pathname, siteUrl).toString();
}

export function buildSeo(input: SeoInput): SeoOutput {
  const siteUrl = input.siteUrl ?? 'https://ejmploTest508.com';
  const title = input.title ?? SITE_META.brandName;
  const description = input.description ?? SITE_META.defaultDescription;
  const canonical = buildCanonicalUrl(input.pathname ?? '/', siteUrl);
  const ogImage = input.ogImage ?? `${siteUrl}/og-image.svg`;

  return {
    title,
    description,
    canonical,
    ogTitle: title,
    ogDescription: description,
    ogImage,
    ogType: input.ogType ?? 'website',
    twitterCard: 'summary_large_image',
  };
}
