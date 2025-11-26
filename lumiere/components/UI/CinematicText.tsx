'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CinematicTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function CinematicText({ children, delay = 0, className = '' }: CinematicTextProps) {
  return (
    <motion.h1
      className={`font-display text-3xl md:text-4xl lg:text-5xl text-[var(--color-lumiere-text)] text-center px-4 md:px-6 ${className}`}
      style={{ fontFamily: 'Playfair Display, serif' }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.h1>
  );
}

