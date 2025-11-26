import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  quantity: number;
  customizations: {
    metal?: string;
    engraving?: string;
    size?: string;
    chainLength?: string;
  };
  price: number; // Calculated price with customizations
}

interface CartState {
  items: CartItem[];
  isOpen: boolean; // Cart drawer state
  
  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateItem: (productId: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  
  // Computed
  itemCount: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (item) => set((state) => {
        // Check if item with same customizations exists
        const existingIndex = state.items.findIndex(
          i => i.productId === item.productId && 
               JSON.stringify(i.customizations) === JSON.stringify(item.customizations)
        );
        
        if (existingIndex > -1) {
          const newItems = [...state.items];
          newItems[existingIndex].quantity += item.quantity;
          return { items: newItems, isOpen: true };
        }
        
        return { items: [...state.items, item], isOpen: true };
      }),
      
      removeItem: (productId) => set((state) => ({
        items: state.items.filter(i => i.productId !== productId)
      })),
      
      updateItem: (productId, updates) => set((state) => ({
        items: state.items.map(i => 
          i.productId === productId ? { ...i, ...updates } : i
        )
      })),
      
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: () => get().items.reduce((sum, i) => sum + (i.price * i.quantity), 0),
    }),
    {
      name: 'lumiere-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

