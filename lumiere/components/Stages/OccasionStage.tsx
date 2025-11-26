'use client';

import { useState } from 'react';
import { StageContainer } from '@/components/UI/StageContainer';
import { CinematicText } from '@/components/UI/CinematicText';
import { FloatingOptionsGroup } from '@/components/UI/FloatingOptionsGroup';
import { useJourneyStore } from '@/stores/journeyStore';

export function OccasionStage() {
  const { recipient, setOccasion, setStage } = useJourneyStore();
  const [selected, setSelected] = useState<string | null>(null);
  
  const occasionOptions = recipient === 'self' 
    ? [
        { id: 'treating-myself', label: 'Treating myself', icon: '✨' },
        { id: 'achievement', label: 'Achievement', icon: '🏆' },
        { id: 'new-chapter', label: 'New chapter', icon: '📖' },
        { id: 'everyday-luxury', label: 'Everyday luxury', icon: '💎' },
        { id: 'no-reason', label: 'No reason needed', icon: '💫' },
      ]
    : [
        { id: 'anniversary', label: 'Anniversary', icon: '💕' },
        { id: 'birthday', label: 'Birthday', icon: '🎂' },
        { id: 'engagement', label: 'Engagement', icon: '💍' },
        { id: 'just-because', label: 'Just because', icon: '🌙' },
        { id: 'milestone', label: 'Milestone', icon: '⭐' },
        { id: 'celebration', label: 'Celebration', icon: '🎉' },
        { id: 'thank-you', label: 'Thank you', icon: '🙏' },
        { id: 'not-sure', label: "I'm not sure yet", icon: '🤔' },
      ];
  
  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => {
      setOccasion(id);
      setStage('style');
    }, 400);
  };
  
  return (
    <StageContainer>
      <div className="flex flex-col items-center w-full">
        <CinematicText delay={0.2} className="mb-8 md:mb-12">
          What's the occasion?
        </CinematicText>
        
        <FloatingOptionsGroup 
          options={occasionOptions}
          selected={selected}
          onSelect={handleSelect}
          layout="grid"
        />
      </div>
    </StageContainer>
  );
}

