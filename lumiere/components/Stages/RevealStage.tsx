'use client';

import { useState } from 'react';
import { StageContainer } from '@/components/UI/StageContainer';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductImage } from '@/components/UI/ProductImage';
import { TypewriterText } from '@/components/UI/TypewriterText';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function RevealStage() {
  const { recommendations, selectProduct, setStage } = useJourneyStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  if (!recommendations || recommendations.length === 0) {
    return (
      <StageContainer>
        <p className="text-[var(--color-lumiere-text-muted)]">No recommendations available</p>
        <button 
          onClick={() => setStage('welcome')}
          className="mt-4 px-6 py-2 border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text)] rounded"
        >
          Start Over
        </button>
      </StageContainer>
    );
  }
  
  const currentProduct = recommendations[currentIndex];
  
  return (
    <StageContainer>
      {/* Main product content */}
      <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto px-6 pt-8 md:pt-12 pb-40">
        {/* Top intro text - Now in content flow */}
        <motion.p
          className="font-display text-lg md:text-xl text-[var(--color-lumiere-text-soft)] text-center mb-8 md:mb-12"
          style={{ fontFamily: 'Playfair Display, serif' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          I've selected {recommendations.length} piece{recommendations.length > 1 ? 's' : ''} for you.
        </motion.p>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            className="flex flex-col items-center w-full"
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(10px)' }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              filter: 'blur(0px)',
            }}
            exit={{ opacity: 0, scale: 1.1, x: currentIndex === 0 ? -100 : 100 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Light source effect */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[var(--color-lumiere-gold)]/10 blur-3xl pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Product Image */}
            <motion.div 
              className="w-full max-w-xs md:max-w-sm aspect-square mb-10 md:mb-12 relative z-10"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <ProductImage 
                category={currentProduct.category} 
                name={currentProduct.name} 
              />
            </motion.div>
            
            {/* Product Name */}
            <motion.h2
              className="font-display text-3xl md:text-4xl lg:text-5xl text-[var(--color-lumiere-text)] mb-6 md:mb-8 text-center relative z-10 px-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              {currentProduct.name}
            </motion.h2>
            
            {/* Description/Narration */}
            <motion.div
              className="max-w-2xl text-center mb-8 md:mb-10 relative z-10 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              <TypewriterText 
                text={currentProduct.narration || currentProduct.story}
                speed={40}
              />
            </motion.div>
            
            {/* Price */}
            <motion.p
              className="text-2xl md:text-3xl text-[var(--color-lumiere-gold)] font-semibold mb-8 md:mb-10 relative z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.0, type: 'spring', stiffness: 200 }}
            >
              ${currentProduct.price.toLocaleString()}
            </motion.p>
            
            {/* Explore Button - Now part of the content flow */}
            <motion.button
              className="px-10 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-all duration-300 shadow-lg shadow-[var(--color-lumiere-gold)]/20 hover:shadow-xl hover:shadow-[var(--color-lumiere-gold)]/30 relative z-10 mt-2"
              onClick={() => {
                selectProduct(currentProduct);
                setStage('explore');
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.5, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore This Piece
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Navigation - Fixed at bottom with more space */}
      <div className="fixed bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 md:gap-8 z-20 bg-[var(--color-lumiere-bg)]/90 backdrop-blur-md px-6 py-3 rounded-full border border-[var(--color-lumiere-border)]/50">
        <button 
          onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
          disabled={currentIndex === 0}
          className="text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors p-2"
          aria-label="Previous product"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        
        <div className="flex gap-2 items-center">
          {recommendations.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`transition-all duration-300 ${
                i === currentIndex 
                  ? 'w-2.5 h-2.5 bg-[var(--color-lumiere-gold)]' 
                  : 'w-2 h-2 bg-[var(--color-lumiere-text-subtle)] hover:bg-[var(--color-lumiere-text-muted)]'
              } rounded-full`}
              aria-label={`Go to product ${i + 1}`}
            />
          ))}
        </div>
        
        <button 
          onClick={() => setCurrentIndex(i => Math.min(recommendations.length - 1, i + 1))}
          disabled={currentIndex === recommendations.length - 1}
          className="text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors p-2"
          aria-label="Next product"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
    </StageContainer>
  );
}

