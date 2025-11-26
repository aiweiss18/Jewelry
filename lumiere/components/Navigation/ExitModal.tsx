'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/stores/uiStore';
import { useRouter } from 'next/navigation';

export function ExitModal() {
  const { exitModalOpen, closeExitModal } = useUIStore();
  const router = useRouter();
  
  const handleExit = () => {
    closeExitModal();
    router.push('/shop');
  };
  
  const handleContinue = () => {
    closeExitModal();
  };

  return (
    <AnimatePresence>
      {exitModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleContinue}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--color-lumiere-surface)] border border-[var(--color-lumiere-border)] rounded-lg p-8 max-w-md mx-4 text-center"
            >
              <h2 className="font-display text-xl text-[var(--color-lumiere-text)] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                Leave the experience?
              </h2>
              <p className="text-[var(--color-lumiere-text-muted)] mb-8">
                Your selections won't be saved.
              </p>
              
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleContinue}
                  className="px-6 py-3 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-medium rounded hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={handleExit}
                  className="px-6 py-3 border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text-muted)] rounded hover:border-[var(--color-lumiere-gold)] hover:text-[var(--color-lumiere-gold)] transition-colors"
                >
                  Exit
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

