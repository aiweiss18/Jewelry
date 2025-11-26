'use client';

import { StageContainer } from '@/components/UI/StageContainer';
import { CinematicText } from '@/components/UI/CinematicText';
import { StyleCard } from '@/components/UI/StyleCard';
import { useJourneyStore } from '@/stores/journeyStore';
import { motion } from 'framer-motion';

const styleOptions = [
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'romantic', label: 'Romantic' },
  { id: 'bold', label: 'Bold' },
  { id: 'vintage', label: 'Vintage' },
];

export function StyleStage() {
  const { addStyle, removeStyle, setStage, style: selectedStyles, recipient } = useJourneyStore();
  
  const handleToggle = (styleId: string) => {
    if (selectedStyles.includes(styleId)) {
      removeStyle(styleId);
    } else {
      if (selectedStyles.length < 2) {
        addStyle(styleId);
      }
    }
  };
  
  return (
    <StageContainer>
      <div className="flex flex-col items-center w-full">
        <CinematicText delay={0.2}>
          What style speaks to {recipient === 'self' ? 'you' : 'them'}?
        </CinematicText>
        
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-10 md:mt-16 w-full max-w-4xl px-4">
        {styleOptions.map((option, i) => (
          <StyleCard
            key={option.id}
            id={option.id}
            label={option.label}
            selected={selectedStyles.includes(option.id)}
            onSelect={() => handleToggle(option.id)}
            delay={i * 0.1}
          />
        ))}
      </div>
      
      {selectedStyles.length > 0 && (
        <motion.button
          className="mt-10 md:mt-14 px-10 py-3.5 border-2 border-[var(--color-lumiere-gold)] text-[var(--color-lumiere-gold)] rounded-lg hover:bg-[var(--color-lumiere-gold)]/10 transition-all duration-300 font-semibold"
          onClick={() => setStage('budget')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Continue
        </motion.button>
      )}
      </div>
    </StageContainer>
  );
}

