'use client';

import { useState } from 'react';
import { StageContainer } from '@/components/UI/StageContainer';
import { CinematicText } from '@/components/UI/CinematicText';
import { FloatingOptionsGroup } from '@/components/UI/FloatingOptionsGroup';
import { useJourneyStore } from '@/stores/journeyStore';

const budgetOptions = [
  { id: 'under-500', label: 'Under $500', min: 0, max: 500 },
  { id: '500-1000', label: '$500 - $1,000', min: 500, max: 1000 },
  { id: '1000-2500', label: '$1,000 - $2,500', min: 1000, max: 2500 },
  { id: '2500-5000', label: '$2,500 - $5,000', min: 2500, max: 5000 },
  { id: '5000-plus', label: '$5,000+', min: 5000, max: 50000 },
  { id: 'flexible', label: "I'm flexible", min: 0, max: 50000 },
];

export function BudgetStage() {
  const { setBudget, setStage } = useJourneyStore();
  const [selected, setSelected] = useState<string | null>(null);
  
  const handleSelect = (id: string) => {
    setSelected(id);
    const option = budgetOptions.find(opt => opt.id === id);
    setTimeout(() => {
      if (option) {
        setBudget({ min: option.min, max: option.max });
      }
      setStage('thinking');
    }, 400);
  };
  
  return (
    <StageContainer>
      <div className="flex flex-col items-center w-full">
        <CinematicText delay={0.2} className="mb-8 md:mb-12">
          What range feels right?
        </CinematicText>
        
        <FloatingOptionsGroup 
          options={budgetOptions.map(opt => ({ id: opt.id, label: opt.label }))}
          selected={selected}
          onSelect={handleSelect}
          layout="grid"
        />
      </div>
    </StageContainer>
  );
}

