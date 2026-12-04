'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AntesDespuesBackground from '@/components/proyectos/AntesDespuesBackground';
import ProjectForm from '@/components/proyectos/ProjectForm';
import ProjectValue from '@/components/proyectos/ProjectValue';
import ProjectMethod from '@/components/proyectos/ProjectMethod';

export default function ProyectosContent() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => undefined);
      setVideoPaused(false);
    } else {
      v.pause();
      setVideoPaused(true);
    }
  };

  return (
    <main className="min-h-screen bg-brutal-black">
      {/* A. HERO SECTION WITH FORM */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <video
          ref={videoRef}
          src={'/vid/2.mp4'}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover motion-reduce:opacity-0"
        />
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={videoPaused ? 'Reproducir video' : 'Pausar video'}
          className="absolute bottom-4 right-4 z-10 border border-white/40 bg-brutal-black/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-neon-green hover:text-neon-green"
        >
          {videoPaused ? 'Reproducir' : 'Pausar'}
        </button>
        <div className="absolute inset-0 bg-gradient-to-r from-brutal-black via-brutal-black/90 to-brutal-black/40" />

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-display uppercase tracking-tighter leading-none mb-6">
                Diseñamos tu <span className="text-neon-green">gimnasio</span>
              </h1>
              <p className="text-xl text-white/70 max-w-lg">
                Contanos qué espacio querés equipar y te preparamos una cotización sin cargo.
              </p>
            </motion.div>

            <motion.div
              id="contacto"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/5 border border-white/10 p-8 scroll-mt-28"
            >
              <ProjectForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. VALUE PROPOSITION */}
      <ProjectValue />

      {/* C + E: antes/después como fondo del proceso y el CTA final */}
      <div className="relative">
        <AntesDespuesBackground />
        <div className="absolute inset-0 bg-brutal-black/70" />

        <div className="relative">
          <ProjectMethod />

          <section className="py-24">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mb-8">
                Contanos tu proyecto
              </h2>
              <a href="#contacto" className="brutal-btn inline-flex items-center space-x-2">
                <span>Solicitar Cotización</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
