'use client';

import { ArrowRight, MapPin } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { CONTACT } from '@/lib/config/contact';
import { SHOWROOM } from '@/lib/config/showroom';
import { useShowroomImages } from './useShowroomImages';
import ShowroomMap from './ShowroomMap';

export default function ShowroomInfo() {
  const { info } = useShowroomImages();
  return (
    <>
      {/* Información del Local */}
      <section className="py-20 md:py-28 bg-brutal-black relative overflow-hidden">
        <div
          style={{ backgroundImage: `url(${info})` }}
          className="absolute inset-0 bg-cover bg-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brutal-black via-brutal-black/80 to-brutal-black/60" />

        <div className="relative max-w-6xl mx-auto px-4">
          <div className="flex flex-col items-end pt-20">
            <div className="w-full md:w-auto md:max-w-md bg-brutal-black/80 border border-neon-green p-8 brutal-shadow mb-8 text-left">
              <h2 className="flex items-start gap-3 text-2xl md:text-3xl font-display uppercase tracking-tighter mb-4">
                <MapPin className="text-neon-green shrink-0 mt-1" size={28} />
                {CONTACT.address}
              </h2>
              <p className="text-white/60 text-lg mb-6">
                Horario: {SHOWROOM.hours}
              </p>
              <a
                href={getWhatsAppUrl('showroom')}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn-strong w-full flex items-center justify-center space-x-2 py-4 px-8 uppercase tracking-widest text-sm"
              >
                <span>Agendar visita</span>
                <ArrowRight size={20} />
              </a>
            </div>

            <div className="mt-8 w-full md:w-2/3">
              <ShowroomMap />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}