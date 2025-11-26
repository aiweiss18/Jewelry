'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useJourneyStore } from '@/stores/journeyStore';
import { AmbientBackground } from '@/components/UI/AmbientBackground';
import { useRouter } from 'next/navigation';

export function WelcomeStage() {
  const { setStage } = useJourneyStore();
  const router = useRouter();
  const [showButtons, setShowButtons] = useState(false);
  const [letters, setLetters] = useState<string[]>([]);
  const word = 'Lumière';

  useEffect(() => {
    // Letter-by-letter animation
    const timer = setTimeout(() => {
      const letterArray: string[] = [];
      for (let i = 0; i < word.length; i++) {
        setTimeout(() => {
          setLetters([...letterArray, word[i]]);
          letterArray.push(word[i]);
        }, i * 100);
      }
    }, 500);

    // Show buttons after delay
    const buttonsTimer = setTimeout(() => setShowButtons(true), 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(buttonsTimer);
    };
  }, []);

  const handleAIExperience = () => {
    setStage('recipient');
  };

  const handleShopCatalog = () => {
    router.push('/shop');
  };
  
  return (
    <motion.div 
      className="fixed inset-0 bg-[var(--color-lumiere-void)] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.7 }}
    >
      <AmbientBackground variant="particles" intensity={0.2} />
      
      <div className="text-center z-10 px-6">
        <motion.div
          className="font-display text-6xl md:text-7xl font-semibold text-[var(--color-lumiere-text)] mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'inline-block' }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>
        
        <motion.p 
          className="font-sans text-lg md:text-xl text-[var(--color-lumiere-text-muted)] mt-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          Your Personal AI Jeweler
        </motion.p>
        
        <AnimatePresence>
          {showButtons && (
            <motion.div
              className="flex flex-col sm:flex-row gap-4 items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.button
                onClick={handleAIExperience}
                className="px-10 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-all duration-300 shadow-lg shadow-[var(--color-lumiere-gold)]/20 hover:shadow-xl hover:shadow-[var(--color-lumiere-gold)]/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Begin Your Designer AI Experience
              </motion.button>
              
              <motion.button
                onClick={handleShopCatalog}
                className="px-10 py-4 border-2 border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text)] font-semibold rounded-lg hover:border-[var(--color-lumiere-gold)] hover:text-[var(--color-lumiere-gold)] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Browse Catalog
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

