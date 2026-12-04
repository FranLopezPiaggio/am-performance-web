import React from 'react';
import { Package, Users, Wrench } from 'lucide-react';

export default function ProjectValue() {
  return (
    <section className="py-20 md:py-24 bg-brutal-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-12 border-b border-white/10 pb-6">
          Qué incluye el servicio
        </h2>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          <div className="md:col-span-3">
            <h3 className="flex items-center gap-3 text-3xl md:text-5xl font-display uppercase tracking-tighter mb-5">
              <Users className="text-neon-green shrink-0" size={32} />
              Asesoría técnica
            </h3>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">
              Relevamos el espacio y definimos qué equipo va en cada sector, según tu
              disciplina, tu presupuesto y el uso real que le va a dar el gimnasio.
            </p>
          </div>

          <div className="md:col-span-2 divide-y divide-white/10 border-t border-white/10 md:border-t-0">
            {[
              {
                icon: Package,
                title: 'Equipamiento profesional',
                description: 'Máquinas con garantía oficial y repuestos disponibles en el país.',
              },
              {
                icon: Wrench,
                title: 'Instalación y soporte',
                description: 'Coordinamos entrega e instalación. Hay servicio técnico post-venta.',
              },
            ].map((item) => (
              <div key={item.title} className="py-6 first:pt-0 last:pb-0">
                <h3 className="flex items-center gap-3 text-lg font-display uppercase tracking-widest mb-2">
                  <item.icon className="text-neon-green shrink-0" size={20} />
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
