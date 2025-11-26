'use client';

import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

interface BackButtonProps {
  onClick: () => void;
  label?: string;
}

export function BackButton({ onClick, label = 'Back' }: BackButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="flex items-center gap-1 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors"
      whileHover={{ x: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <ChevronLeft className="w-5 h-5" />
      <span className="text-sm">{label}</span>
    </motion.button>
  );
}

