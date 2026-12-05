import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import BestSellersSection from '@/components/BestSellersSection';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { localBusinessJsonLd } from '@/lib/seo/structured-data';
import { Suspense } from 'react';
import { getCachedCategories, getCachedProducts } from '@/lib/supabase/queries';
import Footer from '@/components/Footer';
import ShowroomBanner from '@/components/ShowroomBanner';
import TrustBar from '@/components/TrustBar';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Equipamiento para gimnasios en Argentina',
  description:
    'Máquinas profesionales, racks, bancos y accesorios para gimnasios, boxes de CrossFit y home gyms. Showroom en Banfield. Pedidos y presupuestos por WhatsApp.',
  alternates: { canonical: '/' },
};

async function CategoryGridWrapper() {
  const categories = await getCachedCategories();
  return <CategoryGrid categories={categories} />;
}

async function BestSellersWrapper() {
  const bestSellers = await getCachedProducts({ limit: 8, isActive: true });
  return <BestSellersSection products={bestSellers} />;
}

function GridFallback() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-square bg-white/5 animate-pulse brutal-shadow" />
        ))}
      </div>
    </section>
  );
}

function BestSellersFallback() {
  return (
    <section className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-white/5 animate-pulse brutal-shadow" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen pt-20 pb-24">
      <JsonLd data={localBusinessJsonLd()} />
      <Navbar />
      <TrustBar />
      <Hero />

      <Suspense fallback={<GridFallback />}>
        <CategoryGridWrapper />
      </Suspense>

      <Suspense fallback={<BestSellersFallback />}>
        <BestSellersWrapper />
      </Suspense>

      {/* Showroom Banner CTA */}
      <ShowroomBanner />

      {/* Footer */}
      <Footer />
    </main>
  );
}
