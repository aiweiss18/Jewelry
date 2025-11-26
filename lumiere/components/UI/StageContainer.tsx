'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { ProgressIndicator } from './ProgressIndicator';

interface StageContainerProps {
  children: ReactNode;
  className?: string;
  showProgress?: boolean;
}

export function StageContainer({ children, className = '', showProgress = true }: StageContainerProps) {
  return (
    <motion.div
      className={`fixed inset-0 bg-[var(--color-lumiere-bg)] flex flex-col items-center p-4 md:p-8 lg:p-12 overflow-y-auto ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      {showProgress && <ProgressIndicator />}
      <div className="w-full max-w-7xl relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] py-12">
        {children}
      </div>
    </motion.div>
  );
}

