import { CONTACT } from '@/lib/config/contact';
import { SHOWROOM } from '@/lib/config/showroom';
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config/site';
import type { ProductWithVariants } from '@/types/database';
import { optimizeCloudinaryUrl } from '@/lib/utils/images';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/AMPerformance_Version_original.png`,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Manuel Baliña 2040',
      addressLocality: 'Banfield',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    sameAs: [CONTACT.socials.instagram].filter(Boolean),
  };
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Manuel Baliña 2040',
      addressLocality: 'Banfield',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    sameAs: [CONTACT.socials.instagram].filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'es-AR',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/catalogo?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function productJsonLd(product: ProductWithVariants) {
  const images = [...product.images]
    .sort((a, b) => a.display_order - b.display_order)
    .map((image) => optimizeCloudinaryUrl(image.image_url));
  const variant = product.variants.find((v) => v.is_active) ?? product.variants[0];

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.short_description ?? product.description,
    image: images.length > 0 ? images : undefined,
    sku: variant?.sku ?? product.slug,
    category: product.category.name,
    url: `${SITE_URL}/producto/${product.slug}`,
    brand: product.line ? { '@type': 'Brand', name: product.line.name } : { '@type': 'Brand', name: SITE_NAME },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Precio', value: 'A consultar' },
      { '@type': 'PropertyValue', name: 'Disponibilidad', value: 'A confirmar por WhatsApp' },
      { '@type': 'PropertyValue', name: 'Canal de compra', value: 'Pedido por WhatsApp' },
      ...(SHOWROOM.hours
        ? [{ '@type': 'PropertyValue', name: 'Showroom', value: `Manuel Baliña 2040, Banfield. ${SHOWROOM.hours}` }]
        : []),
    ],
  };
}
