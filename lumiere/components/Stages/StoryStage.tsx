'use client';

import { StageContainer } from '@/components/UI/StageContainer';
import { useJourneyStore } from '@/stores/journeyStore';
import { useCartStore } from '@/stores/cartStore';
import { useUIStore } from '@/stores/uiStore';
import { calculateCustomizedPrice } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function StoryStage() {
  const { selectedProduct, customizations, setStage } = useJourneyStore();
  const { addItem, openCart } = useCartStore();
  const { addToast } = useUIStore();
  const router = useRouter();
  
  const handleCommission = () => {
    if (!selectedProduct) return;
    
    // Calculate price with customizations
    const price = calculateCustomizedPrice(selectedProduct, customizations);
    
    // Add to cart
    addItem({
      productId: selectedProduct.id,
      quantity: 1,
      customizations: customizations,
      price: price,
    });
    
    addToast({
      type: 'success',
      message: `${selectedProduct.name} added to cart`,
    });
    
    // Navigate to cart or complete stage
    setStage('complete');
    // Optionally: router.push('/cart') or openCart()
  };
  
  return (
    <StageContainer className="items-center justify-center">
      <motion.div
        className="max-w-3xl text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-display text-4xl md:text-5xl text-[var(--color-lumiere-text)] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
          This will be made by hand
        </h2>
        
        <motion.p
          className="text-xl text-[var(--color-lumiere-text-soft)] mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          In our family workshop, where three generations of craftspeople have perfected their art.
        </motion.p>
        
        <motion.p
          className="text-lg text-[var(--color-lumiere-text-muted)] mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Your piece will be ready in {selectedProduct?.craftTime || '10-14 days'}.
        </motion.p>
        
        <motion.button
          className="px-8 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
          onClick={handleCommission}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Complete Your Commission
        </motion.button>
        
        <button 
          className="mt-6 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] flex items-center gap-2 mx-auto"
          onClick={() => setStage('explore')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </motion.div>
    </StageContainer>
  );
}

