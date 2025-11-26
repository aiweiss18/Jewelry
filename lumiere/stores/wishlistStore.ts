import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface WishlistState {
  items: string[]; // Array of product IDs
  
  // Actions
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  hasItem: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (productId) => set((state) => ({
        items: state.items.includes(productId) 
          ? state.items 
          : [...state.items, productId]
      })),
      
      removeItem: (productId) => set((state) => ({
        items: state.items.filter(id => id !== productId)
      })),
      
      toggleItem: (productId) => set((state) => ({
        items: state.items.includes(productId)
          ? state.items.filter(id => id !== productId)
          : [...state.items, productId]
      })),
      
      hasItem: (productId) => get().items.includes(productId),
      
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'lumiere-wishlist',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

