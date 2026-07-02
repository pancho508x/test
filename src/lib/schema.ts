import { business } from '@/data/business';
import type { Material } from '@/data/materials';
import type { FamilySlug } from '@/data/families';

/**
 * LocalBusiness schema for the organization.
 * Used globally on all pages to establish entity identity to search engines.
 */
export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: 'Selección y distribución de piedra natural premium. Materiales en familias blancas, oscuras, madera y exóticas con contacto directo y inspección comercial.',
    url: 'https://ejmploTest508.com',
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.split(',')[0] || business.address,
      addressCountry: 'MX',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Sales',
      telephone: business.phone,
      availableLanguage: 'es-MX',
    },
  };
}

/**
 * Product schema for material detail pages.
 * Helps search engines understand individual material products.
 */
export function buildProductSchema(material: Material, familyName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: material.name,
    description: material.description,
    sku: material.slug,
    category: familyName,
    url: `https://ejmploTest508.com/materiales/${material.family}/${material.slug}`,
    // image could be added if material.heroImage is a full URL; here we link to it
    image: `https://ejmploTest508.com${material.heroImage}`,
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    // Availability is contextual; assuming in-stock for now
    availability: 'https://schema.org/InStock',
    manufacturer: {
      '@type': 'Organization',
      name: business.name,
    },
  };
}

/**
 * BreadcrumbList schema for material detail pages.
 * Improves navigation clarity in search results.
 */
export function buildBreadcrumbSchema(familyName: string, materialName: string, familySlug: FamilySlug, materialSlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: 'https://ejmploTest508.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Materiales',
        item: 'https://ejmploTest508.com/materiales',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: familyName,
        item: `https://ejmploTest508.com/materiales/${familySlug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: materialName,
        item: `https://ejmploTest508.com/materiales/${familySlug}/${materialSlug}`,
      },
    ],
  };
}
