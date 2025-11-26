'use client';

import { useEffect, useState } from 'react';
import { StageContainer } from '@/components/UI/StageContainer';
import { AIThinking } from '@/components/UI/AIThinking';
import { motion } from 'framer-motion';
import { useJourneyStore } from '@/stores/journeyStore';
import { AmbientBackground } from '@/components/UI/AmbientBackground';

const thinkingMessages = [
  "Finding something special...",
  "Let me find the perfect pieces...",
  "I think I know exactly what you'd love...",
  "Give me a moment...",
];

export function ThinkingStage() {
  const { 
    recipient, occasion, style, budget,
    setRecommendations, setStage 
  } = useJourneyStore();
  const [messageIndex, setMessageIndex] = useState(0);
  const [lightScale, setLightScale] = useState(0.5);
  
  useEffect(() => {
    // Rotate messages
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % thinkingMessages.length);
    }, 2000);

    // Build anticipation with light
    const lightInterval = setInterval(() => {
      setLightScale((prev) => Math.min(prev + 0.1, 1.2));
    }, 500);

    async function getRecommendations() {
      try {
        const response = await fetch('/api/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ recipient, occasion, style, budget }),
        });
        
        if (!response.ok) {
          throw new Error('Failed to get recommendations');
        }
        
        const data = await response.json();
        setRecommendations(data.products || []);
        
        // Minimum display time for the animation (3.5s as per spec)
        await new Promise(resolve => setTimeout(resolve, 3500));
        setStage('reveal');
      } catch (error) {
        console.error('Error getting recommendations:', error);
        // Still wait minimum time even on error
        await new Promise(resolve => setTimeout(resolve, 3500));
        setStage('reveal');
      }
    }
    
    getRecommendations();

    return () => {
      clearInterval(messageInterval);
      clearInterval(lightInterval);
    };
  }, [recipient, occasion, style, budget, setRecommendations, setStage]);
  
  return (
    <StageContainer className="items-center justify-center bg-[var(--color-lumiere-void)]">
      <AmbientBackground variant="glow" />
      
      {/* Central light point */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--color-lumiere-gold)]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: lightScale,
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          scale: { duration: 1 },
          opacity: { duration: 2, repeat: Infinity }
        }}
      />
      
      {/* Particles gathering */}
      <div className="absolute inset-0 pointer-events-none">
        {typeof window !== 'undefined' && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[var(--color-lumiere-gold)]"
            initial={{
              x: Math.random() * (window.innerWidth || 1920),
              y: Math.random() * (window.innerHeight || 1080),
              opacity: 0.3,
            }}
            animate={{
              x: (window.innerWidth || 1920) / 2,
              y: (window.innerHeight || 1080) / 2,
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 0, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        <AIThinking />
        
        <motion.p 
          key={messageIndex}
          className="font-display text-2xl text-[var(--color-lumiere-text-soft)] mt-8"
          style={{ fontFamily: 'Playfair Display, serif' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          {thinkingMessages[messageIndex]}
        </motion.p>
      </div>
    </StageContainer>
  );
}

