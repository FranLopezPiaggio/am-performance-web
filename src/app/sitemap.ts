import type { MetadataRoute } from 'next';
import { getCachedCategories, getCachedProducts } from '@/lib/supabase/queries';
import { SITE_URL } from '@/lib/config/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([
    getCachedCategories(),
    getCachedProducts({ isActive: true }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/catalogo`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/proyectos`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/showroom`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((category) => !category.parent_id)
    .map((category) => ({
      url: `${SITE_URL}/catalogo?categoria=${category.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/producto/${product.slug}`,
    lastModified: product.updated_at ? new Date(product.updated_at) : undefined,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
