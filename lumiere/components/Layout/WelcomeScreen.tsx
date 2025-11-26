'use client';

import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onBegin: () => void;
}

export default function WelcomeScreen({ onBegin }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[var(--color-lumiere-bg)] flex items-center justify-center z-50"
    >
      <div className="text-center px-6 max-w-2xl">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-display text-6xl md:text-7xl font-semibold text-[var(--color-lumiere-text)] mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Lumière
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[var(--color-lumiere-text-muted)] text-lg md:text-xl mb-12"
        >
          Your Personal AI Jeweler
        </motion.p>
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBegin}
          className="px-8 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-bg)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors shadow-lg shadow-[var(--color-lumiere-gold)]/20"
        >
          Begin Your Experience
        </motion.button>
      </div>
      
      {/* Subtle animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-lumiere-gold)]/5 via-transparent to-[var(--color-lumiere-gold-dark)]/5 animate-pulse" />
      </div>
    </motion.div>
  );
}

