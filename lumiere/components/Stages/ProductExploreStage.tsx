'use client';

import { StageContainer } from '@/components/UI/StageContainer';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { ProductImage } from '@/components/UI/ProductImage';
import { ArrowLeft } from 'lucide-react';

export function ProductExploreStage() {
  const { selectedProduct, setStage } = useJourneyStore();
  
  if (!selectedProduct) {
    return (
      <StageContainer>
        <p className="text-[var(--color-lumiere-text-muted)]">No product selected</p>
        <button onClick={() => setStage('reveal')} className="mt-4 px-6 py-2 border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text)] rounded">
          Back
        </button>
      </StageContainer>
    );
  }
  
  return (
    <StageContainer className="flex-row p-0">
      <motion.div 
        className="w-full md:w-3/5 h-full flex items-center justify-center bg-[var(--color-lumiere-void)]"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="w-96 h-96">
          <ProductImage 
            category={selectedProduct.category} 
            name={selectedProduct.name} 
          />
        </div>
      </motion.div>
      
      <motion.div 
        className="w-full md:w-2/5 h-full p-12 flex flex-col justify-center overflow-y-auto"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="font-display text-4xl text-[var(--color-lumiere-text)] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
          {selectedProduct.name}
        </h1>
        
        <p className="font-mono text-2xl text-[var(--color-lumiere-gold)] mt-2 mb-6">
          ${selectedProduct.price.toLocaleString()}
        </p>
        
        <div className="flex gap-2 mb-6">
          <span className="px-3 py-1 bg-[var(--color-lumiere-surface)] text-[var(--color-lumiere-text-muted)] text-sm rounded">
            {selectedProduct.metal}
          </span>
          {selectedProduct.gemstone && (
            <span className="px-3 py-1 bg-[var(--color-lumiere-surface)] text-[var(--color-lumiere-text-muted)] text-sm rounded">
              {selectedProduct.gemstone}
            </span>
          )}
          {selectedProduct.customizable && (
            <span className="px-3 py-1 bg-[var(--color-lumiere-gold-glow)] border border-[var(--color-lumiere-gold)]/30 text-[var(--color-lumiere-gold)] text-sm rounded">
              Customizable
            </span>
          )}
        </div>
        
        <p className="text-lg text-[var(--color-lumiere-text-soft)] mb-6">
          {selectedProduct.description}
        </p>
        
        <p className="text-base text-[var(--color-lumiere-text-muted)] italic mb-8">
          {selectedProduct.story}
        </p>
        
        {selectedProduct.customizable && (
          <div className="mb-8">
            <p className="text-sm text-[var(--color-lumiere-text-muted)] mb-3">Customization Options:</p>
            <ul className="list-disc list-inside text-[var(--color-lumiere-text-muted)] space-y-1">
              {selectedProduct.customOptions?.map((option, idx) => (
                <li key={idx}>{option}</li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="flex gap-4 mt-auto">
          {selectedProduct.customizable && (
            <button 
              className="px-6 py-3 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-medium rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
              onClick={() => setStage('customize')}
            >
              Customize This Piece
            </button>
          )}
          <button 
            className="px-6 py-3 border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text)] rounded-lg hover:border-[var(--color-lumiere-gold)] transition-colors"
            onClick={() => setStage('story')}
          >
            Hear the Story
          </button>
        </div>
        
        <button 
          className="mt-6 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] flex items-center gap-2"
          onClick={() => setStage('reveal')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to selections
        </button>
      </motion.div>
    </StageContainer>
  );
}

