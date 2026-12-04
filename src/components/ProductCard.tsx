'use client';

import React from 'react';
import Link from 'next/link';
import SafeImage from '@/components/SafeImage';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { ProductCardData } from '@/lib/mappers/productMapper';

interface ProductCardProps {
  product: ProductCardData;
  priority?: boolean;
}

export default function ProductCard({ product, priority }: ProductCardProps) {
  const { addToCart } = useCart();
  const imageSrc = typeof product.image === 'string' ? product.image : product.image.src;

  return (
    <div className="group relative bg-white/5 border border-white/10 overflow-hidden transition-colors hover:border-neon-green/60">
      <Link
        href={`/producto/${product.slug}`}
        aria-label={`Ver ${product.name}`}
        className="absolute inset-0 z-10"
      />

      {product.isNew && (
        <span className="pointer-events-none absolute top-4 left-4 z-20 bg-neon-green text-brutal-black text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
          Nuevo
        </span>
      )}

      <div className="relative aspect-square overflow-hidden bg-brutal-black">
        <SafeImage
          src={imageSrc}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority={priority}
          className="object-cover"
          referrerPolicy="no-referrer"
        />

        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            addToCart(product, 1);
          }}
          className="absolute bottom-0 left-0 z-20 w-full py-4 bg-neon-green text-brutal-black font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-transform translate-y-0 md:translate-y-full md:group-hover:translate-y-0"
        >
          <ShoppingCart size={16} />
          <span>Agregar al carrito</span>
        </button>
      </div>

      <div className="p-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
          {product.category}
        </p>
        <h3 className="font-display uppercase text-xl leading-tight mb-3">
          {product.name}
        </h3>
        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
          Precio a consultar
        </p>
      </div>
    </div>
  );
}
