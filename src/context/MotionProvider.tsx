'use client';

import { LazyMotion, MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={() => import('framer-motion').then((mod) => mod.domAnimation)}>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
