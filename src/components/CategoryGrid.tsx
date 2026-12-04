import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Category } from '@/types/database';

import Cardio from '@/assets/ropes.jpg';
import Machine from '@/assets/machine-inside.jpg';
import Racks from '@/assets/racks.jpg';
import Dumbbells from '@/assets/dumbells.jpg';

// Prioridad editorial para el grid 2x2+2x1+1+1 (4 celdas = 8 posiciones).
// Slugs verificados contra la DB real (2026-12-04). Categorías nuevas sin
// entrada aquí simplemente no salen en el destacado del home.
const FEATURED = [
  { slug: 'estructuras-y-multiestaciones', image: Racks, gridArea: 'md:col-span-2 md:row-span-2' },
  { slug: 'maquinas-lingoteras', image: Machine, gridArea: 'md:col-span-2 md:row-span-1' },
  { slug: 'cardio-y-funcional', image: Cardio, gridArea: 'md:col-span-1 md:row-span-1' },
  { slug: 'peso-libre-y-accesorios', image: Dumbbells, gridArea: 'md:col-span-1 md:row-span-1' },
];

export default function CategoryGrid({ categories: dbCategories }: { categories: Category[] }) {
  const parents = dbCategories.filter((c) => !c.parent_id);

  const display = FEATURED.flatMap((config) => {
    const category = parents.find((c) => c.slug === config.slug);
    return category ? [{ ...config, name: category.name }] : [];
  }).slice(0, 4);

  if (display.length === 0) return null;

  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-5xl font-display uppercase tracking-tighter">Categorías</h2>
        </div>
        <Link href="/catalogo" className="text-sm font-bold uppercase tracking-widest border-b-2 border-neon-green pb-1 hover:text-neon-green transition-colors">
          Ver Todo
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
        {display.map((cat) => (
          <Link
            key={cat.slug}
            href={`/catalogo?categoria=${cat.slug}`}
            className={`group relative block overflow-hidden ${cat.gridArea}`}
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-brutal-black/45 group-hover:bg-brutal-black/30 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="px-4 text-center text-3xl md:text-4xl font-display uppercase tracking-tighter leading-[0.95] text-white">
                {cat.name}
              </h3>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-neon-green scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
          </Link>
        ))}
      </div>
    </section>
  );
}
