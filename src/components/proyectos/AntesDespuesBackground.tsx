'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ANTES = '/img/antes.jpeg';
const DESPUES = '/img/despues.jpeg';

const TRIGGER_TIMEOUT_MS = 3000;
const CROSSFADE_S = 3;

export default function AntesDespuesBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [showAfter, setShowAfter] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preAfter = new Image();
    preAfter.src = DESPUES;

    // La transición se dispara cuando la sección entra en el viewport:
    // espera TRIGGER_TIMEOUT_MS y luego inicia el crossfade.
    let timer: ReturnType<typeof setTimeout> | undefined;
    let observer: IntersectionObserver | null = null;
    const root = rootRef.current;

    if (root && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer?.disconnect();
            timer = setTimeout(() => setShowAfter(true), TRIGGER_TIMEOUT_MS);
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(root);
    } else {
      timer = setTimeout(() => setShowAfter(true), TRIGGER_TIMEOUT_MS);
    }

    return () => {
      observer?.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0" aria-hidden="true">
      {/* ANTES */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{ backgroundImage: `url(${ANTES})` }}
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: 1.08, x: '-1.5%' }
          }
          initial={{ scale: 1, x: '0%' }}
          transition={{ duration: 18, ease: 'linear' }}
        />
      </motion.div>

      {/* DESPUES — entra al trigger y queda fijo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showAfter ? 1 : 0 }}
        transition={{ duration: CROSSFADE_S, ease: 'easeInOut' }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{ backgroundImage: `url(${DESPUES})` }}
          initial={prefersReducedMotion ? false : { scale: 1.1, x: '1%' }}
          animate={
            prefersReducedMotion
              ? undefined
              : showAfter
                ? { scale: 1.02, x: '0%' }
                : undefined
          }
          transition={{ duration: 9, ease: 'easeOut' }}
        />
      </motion.div>
    </div>
  );
}
