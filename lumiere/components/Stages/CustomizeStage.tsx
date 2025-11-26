'use client';

import { useState } from 'react';
import { StageContainer } from '@/components/UI/StageContainer';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';
import { ProductImage } from '@/components/UI/ProductImage';
import { ArrowLeft } from 'lucide-react';

const metals = [
  { id: '14k-yellow', label: '14k Yellow', color: '#FFD700' },
  { id: '14k-white', label: '14k White', color: '#E8E8E8' },
  { id: '14k-rose', label: '14k Rose', color: '#E8B4B8' },
  { id: '18k-yellow', label: '18k Yellow', color: '#FFDF00' },
  { id: 'platinum', label: 'Platinum', color: '#E5E4E2' },
];

export function CustomizeStage() {
  const { selectedProduct, customizations, updateCustomization, setStage } = useJourneyStore();
  const [activeMetal, setActiveMetal] = useState(selectedProduct?.metal || '14k Yellow Gold');
  
  if (!selectedProduct) {
    return (
      <StageContainer>
        <p className="text-[var(--color-lumiere-text-muted)]">No product selected</p>
        <button onClick={() => setStage('explore')} className="mt-4 px-6 py-2 border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text)] rounded">
          Back
        </button>
      </StageContainer>
    );
  }
  
  const currentPrice = selectedProduct.price; // Simplified - would calculate based on customizations
  
  return (
    <StageContainer className="flex-row p-0">
      <div className="w-full md:w-1/2 h-full flex items-center justify-center bg-[var(--color-lumiere-void)] relative">
        <div className="w-96 h-96">
          <ProductImage 
            category={selectedProduct.category} 
            name={selectedProduct.name} 
          />
        </div>
        
        <div className="absolute bottom-12 left-12">
          <p className="text-sm text-[var(--color-lumiere-text-muted)]">Current price</p>
          <p className="font-mono text-2xl text-[var(--color-lumiere-gold)]">
            ${currentPrice.toLocaleString()}
          </p>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 h-full p-12 overflow-y-auto">
        <h2 className="font-display text-3xl text-[var(--color-lumiere-text)] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
          Make it yours
        </h2>
        
        <div className="mb-8">
          <label className="text-sm text-[var(--color-lumiere-text-muted)] mb-3 block">
            Metal
          </label>
          <div className="flex gap-3">
            {metals.map((metal) => (
              <button
                key={metal.id}
                onClick={() => {
                  setActiveMetal(metal.label);
                  updateCustomization('metal', metal.id);
                }}
                className={`
                  w-12 h-12 rounded-full border-2 transition-all
                  ${activeMetal.includes(metal.label.split(' ')[1]) 
                    ? 'border-[var(--color-lumiere-gold)] scale-110' 
                    : 'border-transparent hover:border-[var(--color-lumiere-border)]'
                  }
                `}
                style={{ backgroundColor: metal.color }}
                title={metal.label}
              />
            ))}
          </div>
        </div>
        
        {selectedProduct.customOptions?.includes('Engraving') && (
          <div className="mb-8">
            <label className="text-sm text-[var(--color-lumiere-text-muted)] mb-3 block">
              Engraving (optional)
            </label>
            <input
              type="text"
              maxLength={20}
              placeholder="Up to 20 characters"
              className="w-full bg-[var(--color-lumiere-surface)] border border-[var(--color-lumiere-border)] p-3 text-[var(--color-lumiere-text)] rounded-lg focus:outline-none focus:border-[var(--color-lumiere-gold)]"
              value={customizations.engraving || ''}
              onChange={(e) => updateCustomization('engraving', e.target.value)}
            />
            <p className="text-xs text-[var(--color-lumiere-text-subtle)] mt-2">
              Hidden on the inside—only they'll know it's there.
            </p>
          </div>
        )}
        
        <motion.div 
          className="p-4 bg-[var(--color-lumiere-gold-glow)] border border-[var(--color-lumiere-gold)]/20 rounded-lg mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-base text-[var(--color-lumiere-text-soft)] italic">
            "This combination is elegant—the customization adds a personal touch while keeping it timeless."
          </p>
        </motion.div>
        
        <button 
          className="w-full mt-8 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-medium rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
          onClick={() => setStage('story')}
        >
          Continue with this design
        </button>
        
        <button 
          className="mt-4 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] flex items-center gap-2"
          onClick={() => setStage('explore')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>
    </StageContainer>
  );
}

