'use client';

import { useJourneyStore } from '@/stores/journeyStore';
import { AmbientBackground } from './AmbientBackground';

export function ProgressIndicator() {
  const { currentStage, recipient, occasion, style, budget } = useJourneyStore();
  
  // Calculate progress based on stages completed
  const getProgress = () => {
    if (currentStage === 'welcome') return 0;
    if (currentStage === 'recipient') return 0.1;
    if (currentStage === 'occasion') return 0.2;
    if (currentStage === 'style') return 0.3;
    if (currentStage === 'budget') return 0.4;
    if (currentStage === 'thinking') return 0.5;
    if (currentStage === 'reveal') return 0.6;
    if (currentStage === 'explore') return 0.7;
    if (currentStage === 'customize') return 0.8;
    if (currentStage === 'story') return 0.9;
    return 1;
  };

  const progress = getProgress();
  const intensity = Math.min(progress * 0.5 + 0.2, 0.7);
  const warmth = progress * 0.3;

  return (
    <>
      <AmbientBackground variant="particles" intensity={intensity} />
      {progress > 0.2 && (
        <AmbientBackground variant="warm" />
      )}
      {progress > 0.5 && (
        <div 
          className="fixed inset-0 pointer-events-none transition-opacity duration-1000"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(201, 169, 98, ${warmth * 0.1}), transparent 70%)`,
            opacity: warmth,
          }}
        />
      )}
    </>
  );
}

