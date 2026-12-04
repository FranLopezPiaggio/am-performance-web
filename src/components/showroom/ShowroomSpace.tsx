'use client';

import Image from 'next/image';
import { Clock, Package, Users } from 'lucide-react';
import SplitSection from '@/components/SplitSection';
import { useShowroomImages } from './useShowroomImages';

const features = [
  { icon: Users, title: 'Probá antes de comprar', desc: 'Sentate en cada banco, tirá de cada polea. Nadie decide con una foto.' },
  { icon: Package, title: 'Garantía oficial', desc: 'Marcas profesionales con servicio técnico y repuestos.' },
  { icon: Clock, title: 'Visita coordinada', desc: 'Agendá por WhatsApp y elegís horario.' },
];

export default function ShowroomSpace() {
  const { space } = useShowroomImages();
  return (
    <SplitSection
      media={
        <Image
          src={space}
          alt="Interior del showroom de AM Performance en Banfield"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      }
      title="El equipamiento, cara a cara"
    >
      <p className="text-white/60 leading-relaxed mb-8">
        En Banfield podés probar las máquinas y ver los materiales de cerca antes de invertir.
      </p>
      <div className="divide-y divide-white/10 border-t border-white/10">
        {features.map((feature) => (
          <div key={feature.title} className="flex gap-4 py-4">
            <feature.icon className="text-neon-green shrink-0 mt-1" size={20} />
            <div>
              <h3 className="text-sm font-display uppercase tracking-widest mb-1">{feature.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SplitSection>
  );
}
