import { create } from 'zustand';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface UIState {
  // Mobile menu
  mobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  
  // Auth modal
  authModalOpen: boolean;
  authModalView: 'signin' | 'signup' | 'forgot';
  openAuthModal: (view?: 'signin' | 'signup' | 'forgot') => void;
  closeAuthModal: () => void;
  
  // Exit experience modal
  exitModalOpen: boolean;
  openExitModal: () => void;
  closeExitModal: () => void;
  
  // Toasts
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Mobile menu
  mobileMenuOpen: false,
  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  
  // Auth modal
  authModalOpen: false,
  authModalView: 'signin',
  openAuthModal: (view = 'signin') => set({ authModalOpen: true, authModalView: view }),
  closeAuthModal: () => set({ authModalOpen: false }),
  
  // Exit modal
  exitModalOpen: false,
  openExitModal: () => set({ exitModalOpen: true }),
  closeExitModal: () => set({ exitModalOpen: false }),
  
  // Toasts
  toasts: [],
  addToast: (toast) => set((state) => ({
    toasts: [...state.toasts, { ...toast, id: Date.now().toString() }]
  })),
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter(t => t.id !== id)
  })),
}));

