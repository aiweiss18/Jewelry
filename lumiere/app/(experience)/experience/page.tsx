'use client';

import { AnimatePresence } from 'framer-motion';
import { useJourneyStore } from '@/stores/journeyStore';
import { WelcomeStage } from '@/components/Stages/WelcomeStage';
import { RecipientStage } from '@/components/Stages/RecipientStage';
import { OccasionStage } from '@/components/Stages/OccasionStage';
import { StyleStage } from '@/components/Stages/StyleStage';
import { BudgetStage } from '@/components/Stages/BudgetStage';
import { ThinkingStage } from '@/components/Stages/ThinkingStage';
import { RevealStage } from '@/components/Stages/RevealStage';
import { ProductExploreStage } from '@/components/Stages/ProductExploreStage';
import { CustomizeStage } from '@/components/Stages/CustomizeStage';
import { StoryStage } from '@/components/Stages/StoryStage';
import { CompleteStage } from '@/components/Stages/CompleteStage';
import { ChatStage } from '@/components/Stages/ChatStage';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const stages = {
  welcome: WelcomeStage,
  recipient: RecipientStage,
  occasion: OccasionStage,
  style: StyleStage,
  budget: BudgetStage,
  thinking: ThinkingStage,
  reveal: RevealStage,
  explore: ProductExploreStage,
  customize: CustomizeStage,
  story: StoryStage,
  complete: CompleteStage,
  chat: ChatStage,
};

export default function ExperiencePage() {
  const { currentStage, showChat, toggleChat } = useJourneyStore();
  const StageComponent = stages[currentStage as keyof typeof stages];

  return (
    <main className="min-h-screen bg-[var(--color-lumiere-void)] relative overflow-hidden">
      <AnimatePresence mode="wait">
        {showChat ? (
          <ChatStage key="chat" />
        ) : (
          <StageComponent key={currentStage} />
        )}
      </AnimatePresence>
      
      {/* Chat button - always visible except on welcome and chat stages */}
      {!showChat && currentStage !== 'welcome' && (
        <motion.button
          className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] rounded-full flex items-center justify-center shadow-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors z-40"
          onClick={toggleChat}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Open Chat"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      )}
    </main>
  );
}

