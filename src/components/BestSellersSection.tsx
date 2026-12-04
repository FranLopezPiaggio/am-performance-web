import Link from 'next/link';
import type { ProductWithVariants } from '@/types/database';
import { mapProductToCard } from '@/lib/mappers/productMapper';
import ProductCard from '@/components/ProductCard';

export default function BestSellersSection({ products }: { products: ProductWithVariants[] }) {
  const displayProducts = products.map(mapProductToCard);

  return (
    <section className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-5xl font-display uppercase tracking-tighter">Más vendidos</h2>
          </div>
          <Link href="/catalogo" className="text-sm font-bold uppercase tracking-widest border-b-2 border-neon-green pb-1 hover:text-neon-green transition-colors">
            Ver Catálogo
          </Link>
        </div>

        {displayProducts.length === 0 ? (
          <div className="text-center text-white/40 font-bold uppercase tracking-widest text-sm">
            Sin productos disponibles
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
