'use client';

import { useState } from 'react';
import { StageContainer } from '@/components/UI/StageContainer';
import { CinematicText } from '@/components/UI/CinematicText';
import { FloatingOptionsGroup } from '@/components/UI/FloatingOptionsGroup';
import { useJourneyStore } from '@/stores/journeyStore';

const recipientOptions = [
  { id: 'self', label: 'Myself', icon: '✦' },
  { id: 'partner', label: 'My partner', icon: '♥' },
  { id: 'family', label: 'Family', icon: '❋' },
  { id: 'friend', label: 'A friend', icon: '✧' },
];

export function RecipientStage() {
  const { setRecipient, setStage } = useJourneyStore();
  const [selected, setSelected] = useState<string | null>(null);
  
  const handleSelect = (id: string) => {
    setSelected(id);
    // Per spec: 0.4s delay before transition starts
    setTimeout(() => {
      setRecipient(id as 'self' | 'partner' | 'family' | 'friend');
      setStage('occasion');
    }, 400);
  };
  
  return (
    <StageContainer>
      <div className="flex flex-col items-center w-full">
        <CinematicText delay={0.2} className="mb-8 md:mb-12">
          Who are we finding something beautiful for?
        </CinematicText>
        
        <FloatingOptionsGroup 
          options={recipientOptions}
          selected={selected}
          onSelect={handleSelect}
          layout="horizontal"
        />
      </div>
    </StageContainer>
  );
}

