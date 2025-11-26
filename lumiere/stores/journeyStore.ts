import { create } from 'zustand';
import { Product } from '@/types';

export type Stage = 
  | 'welcome'
  | 'recipient'
  | 'occasion'
  | 'style'
  | 'budget'
  | 'thinking'
  | 'reveal'
  | 'explore'
  | 'customize'
  | 'story'
  | 'complete'
  | 'chat';

interface JourneyState {
  // Current stage
  currentStage: Stage;
  stageHistory: Stage[];
  
  // User selections
  recipient: 'self' | 'partner' | 'family' | 'friend' | null;
  occasion: string | null;
  style: string[];
  budget: { min: number; max: number } | null;
  
  // AI state
  isAIThinking: boolean;
  recommendations: (Product & { narration?: string })[];
  aiNarration: string | null;
  
  // Selected product (for deep dive)
  selectedProduct: Product | null;
  customizations: Record<string, any>;
  
  // Chat mode toggle
  showChat: boolean;
  
  // Actions
  setStage: (stage: Stage) => void;
  goBack: () => void;
  setRecipient: (recipient: 'self' | 'partner' | 'family' | 'friend') => void;
  setOccasion: (occasion: string) => void;
  addStyle: (style: string) => void;
  removeStyle: (style: string) => void;
  setBudget: (budget: { min: number; max: number } | null) => void;
  setRecommendations: (products: (Product & { narration?: string })[]) => void;
  selectProduct: (product: Product) => void;
  updateCustomization: (key: string, value: any) => void;
  toggleChat: () => void;
  reset: () => void;
}

const initialState = {
  currentStage: 'welcome' as Stage,
  stageHistory: [] as Stage[],
  recipient: null,
  occasion: null,
  style: [],
  budget: null,
  isAIThinking: false,
  recommendations: [],
  aiNarration: null,
  selectedProduct: null,
  customizations: {},
  showChat: false,
};

export const useJourneyStore = create<JourneyState>((set, get) => ({
  ...initialState,
  
  setStage: (stage: Stage) => {
    const current = get().currentStage;
    set({
      currentStage: stage,
      stageHistory: [...get().stageHistory, current],
      showChat: stage === 'chat' ? true : get().showChat,
    });
  },
  
  goBack: () => {
    const history = get().stageHistory;
    if (history.length > 0) {
      const previousStage = history[history.length - 1];
      set({
        currentStage: previousStage,
        stageHistory: history.slice(0, -1),
      });
    }
  },
  
  setRecipient: (recipient) => set({ recipient }),
  setOccasion: (occasion) => set({ occasion }),
  addStyle: (style) => set({ style: [...get().style, style] }),
  removeStyle: (style) => set({ style: get().style.filter(s => s !== style) }),
  setBudget: (budget) => set({ budget }),
  setRecommendations: (products) => set({ recommendations: products }),
  selectProduct: (product) => set({ selectedProduct: product }),
  updateCustomization: (key, value) => 
    set({ customizations: { ...get().customizations, [key]: value } }),
  toggleChat: () => {
    const current = get().showChat;
    set({ 
      showChat: !current,
      currentStage: !current ? 'chat' : (get().stageHistory[get().stageHistory.length - 1] || 'welcome'),
    });
  },
  reset: () => set(initialState),
}));
