'use client';

import Image from 'next/image';
import { Package, Users, ArrowRight } from 'lucide-react';
import SplitSection from '@/components/SplitSection';
import { useShowroomImages } from './useShowroomImages';

const features = [
  { icon: Users, title: 'Atención técnica', desc: 'Ingenieros especializados en cada equipamiento' },
  { icon: Package, title: 'Garantía oficial', desc: 'Marcas profesionales con servicio técnico' },
  { icon: ArrowRight, title: 'Planos a medida', desc: 'Diseño técnico para tu proyecto' }
];

export default function ShowroomSpace() {
  const { space } = useShowroomImages();
  return (
    <>
      <SplitSection
        media={
          <Image
            src={'/img/frames/video-1/frame-038.jpg'}
            alt="Equipamiento del showroom de AM Performance"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        }
        title="Un espacio diseñado para el alto rendimiento"
      >
        <p className="text-white/60 leading-relaxed mb-8">
          En nuestro showroom de Banfield podés probar las máquinas y ver los materiales de cerca.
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
    </>
  );
}
