import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { createClient } from '@/lib/supabase/server';
import { getProduct, getProducts } from '@/lib/supabase/queries';
import { mapProductToCard } from '@/lib/mappers/productMapper';
import { optimizeCloudinaryUrl } from '@/lib/utils/images';
import ProductDetailClient from './ProductDetailClient';

const getProductCached = cache(async (slug: string) => {
  const supabase = await createClient();
  return getProduct(supabase, slug);
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductCached(slug);

  if (!product) {
    return { title: 'Producto no encontrado | AM Performance' };
  }

  const primaryImage =
    product.images.find((image) => image.is_primary) ?? product.images[0];
  const image = primaryImage
    ? optimizeCloudinaryUrl(primaryImage.image_url)
    : undefined;
  const description = (product.short_description ?? product.description ?? '').slice(0, 160);

  return {
    title: `${product.name} | AM Performance`,
    description,
    alternates: { canonical: `/producto/${product.slug}` },
    openGraph: {
      title: product.name,
      description,
      type: 'website',
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductCached(slug);

  if (!product) notFound();

  const supabase = await createClient();
  const relatedRaw = await getProducts(supabase, {
    categorySlug: product.category.slug,
    limit: 5,
  });
  const related = relatedRaw
    .filter((item) => item.id !== product.id)
    .slice(0, 4)
    .map(mapProductToCard);

  return (
    <main className="min-h-screen">
      <Navbar />
      <ProductDetailClient key={product.id} product={product} />

      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-24">
          <h2 className="text-4xl font-display uppercase tracking-tighter mb-12">
            Productos relacionados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} priority={index === 0} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
