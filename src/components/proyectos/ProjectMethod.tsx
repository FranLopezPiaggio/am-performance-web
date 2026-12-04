import React from 'react';

const STEPS = [
  { step: '01', title: 'Consulta', desc: 'Relevamos el espacio y tus necesidades' },
  { step: '02', title: 'Distribución', desc: 'Definimos qué equipo va en cada sector' },
  { step: '03', title: 'Cotización', desc: 'Presupuesto detallado por equipo' },
  { step: '04', title: 'Ejecución', desc: 'Entrega e instalación' },
  { step: '05', title: 'Soporte', desc: 'Post-venta y repuestos' },
];

export default function ProjectMethod() {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-10">
          Cómo Trabajamos
        </h2>

        <ol className="divide-y divide-white/10 border-y border-white/10">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className="grid grid-cols-[3rem_1fr] md:grid-cols-[4rem_16rem_1fr] gap-x-6 py-5 items-baseline"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-neon-green tabular-nums">
                {item.step}
              </span>
              <h3 className="font-display uppercase tracking-widest text-lg md:text-xl">
                {item.title}
              </h3>
              <p className="col-span-2 md:col-span-1 text-white/60 text-sm leading-relaxed">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
