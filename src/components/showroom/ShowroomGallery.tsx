'use client';

import Image from 'next/image';
import { useShowroomImages } from './useShowroomImages';

export default function ShowroomGallery() {
  const { gallery } = useShowroomImages();
  return (
    <section className="py-16 md:py-28 bg-brutal-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-right mb-12 border-b border-white/10 pb-6">
          <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-none ml-auto max-w-3xl">
            Adentro del showroom
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {gallery.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 brutal-shadow transition-colors hover:border-neon-green/60"
            >
              <Image
                src={img}
                alt={`Equipamiento del showroom de AM Performance, foto ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}