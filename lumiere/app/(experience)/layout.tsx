'use client';

import { useJourneyStore } from '@/stores/journeyStore';
import { useUIStore } from '@/stores/uiStore';
import { BackButton } from '@/components/Navigation/BackButton';
import { ExitModal } from '@/components/Navigation/ExitModal';
import { X } from 'lucide-react';
import Link from 'next/link';

const stageOrder = [
  'welcome',
  'recipient', 
  'occasion', 
  'style', 
  'budget', 
  'thinking', 
  'reveal',
  'explore',
  'customize',
  'story'
];

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentStage, goBack } = useJourneyStore();
  const { openExitModal } = useUIStore();
  
  const currentIndex = stageOrder.indexOf(currentStage);
  const showHeader = currentStage !== 'welcome';
  
  return (
    <div className="min-h-screen bg-[var(--color-lumiere-void)]">
      {/* Minimal header - only shows after welcome */}
      {showHeader && (
        <header className="fixed top-0 left-0 right-0 z-40 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Back button */}
            <BackButton onClick={goBack} />
            
            {/* Logo - clicking opens exit modal */}
            <button 
              onClick={openExitModal}
              className="font-display text-lg text-[var(--color-lumiere-text)] hover:text-[var(--color-lumiere-gold)] transition-colors"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Lumière
            </button>
            
            {/* Close button */}
            <button
              onClick={openExitModal}
              className="p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>
      )}
      
      {/* Main content */}
      {children}
      
      {/* Exit confirmation modal */}
      <ExitModal />
    </div>
  );
}

