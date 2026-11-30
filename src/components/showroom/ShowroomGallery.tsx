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
            Conoce nuestros productos en persona
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {gallery.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[3/4] overflow-hidden group bg-white/5 border border-white/10 brutal-shadow"
            >
              <Image
                src={img}
                alt={`Showroom ${i}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="100%"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}