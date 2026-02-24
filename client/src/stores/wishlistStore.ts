import { create } from 'zustand';
import type { WishlistItemView } from '@/features/wishlist/types';

interface WishlistState {
  items: WishlistItemView[];
  addItem: (item: WishlistItemView) => void;
  removeItem: (id: string) => void;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>(set => ({
  items: [],
  addItem: item =>
    set(state => {
      if (state.items.some(existing => existing.id === item.id)) {
        return state;
      }
      return { items: [...state.items, item] };
    }),
  removeItem: id => set(state => ({ items: state.items.filter(item => item.id !== id) })),
  clear: () => set({ items: [] }),
}));
