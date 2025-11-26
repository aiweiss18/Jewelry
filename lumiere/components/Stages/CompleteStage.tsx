'use client';

import { StageContainer } from '@/components/UI/StageContainer';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export function CompleteStage() {
  const { reset } = useJourneyStore();
  
  return (
    <StageContainer className="items-center justify-center">
      <motion.div
        className="max-w-2xl text-center px-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex justify-center mb-8"
        >
          <CheckCircle className="w-24 h-24 text-[var(--color-lumiere-gold)]" />
        </motion.div>
        
        <h2 className="font-display text-4xl md:text-5xl text-[var(--color-lumiere-text)] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
          Thank You
        </h2>
        
        <motion.p
          className="text-xl text-[var(--color-lumiere-text-soft)] mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          We'll be in touch soon to finalize the details of your commission.
        </motion.p>
        
        <motion.button
          className="px-8 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
          onClick={() => reset()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Start New Journey
        </motion.button>
      </motion.div>
    </StageContainer>
  );
}

