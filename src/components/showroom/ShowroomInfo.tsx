'use client';

import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { CONTACT } from '@/lib/config/contact';
import { SHOWROOM } from '@/lib/config/showroom';
import { useShowroomImages } from './useShowroomImages';
import ShowroomMap from './ShowroomMap';

export default function ShowroomInfo() {
  const { info } = useShowroomImages();
  return (
    <section className="py-20 md:py-28 bg-brutal-black relative overflow-hidden">
      <div
        style={{ backgroundImage: `url(${info})` }}
        className="absolute inset-0 bg-cover bg-center opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brutal-black via-brutal-black/80 to-brutal-black/60" />

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-stretch">
          <div className="relative flex h-full flex-col border border-white/15 bg-brutal-black/85 p-8 brutal-shadow backdrop-blur-sm lg:col-span-1">
            <div className="absolute inset-x-0 top-0 h-1 bg-neon-green" />

            <p className="text-neon-green text-xs font-display uppercase tracking-[0.25em] mb-4">
              Showroom Banfield
            </p>

            <h2 className="flex items-start gap-3 text-2xl md:text-3xl font-display uppercase tracking-tighter">
              <MapPin className="text-neon-green shrink-0 mt-1" size={28} />
              {CONTACT.address}
            </h2>

            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4 text-white/60">
              <Clock className="text-neon-green shrink-0" size={18} />
              <span className="text-lg">{SHOWROOM.hours}</span>
            </div>

            <div className="mt-auto pt-8">
              <a
                href={getWhatsAppUrl('showroom')}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn-strong group flex w-full items-center justify-center gap-2"
              >
                <span>Agendar visita</span>
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
              </a>
            </div>
          </div>

          <div className="flex lg:col-span-2">
            <ShowroomMap />
          </div>
        </div>
      </div>
    </section>
  );
}
