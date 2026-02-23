import { useState } from 'react';

interface WishlistState {
  favoriteIds: Set<string>;
  toggleFavorite: (id: string) => void;
}

const fallbackWishlistState: WishlistState = {
  favoriteIds: new Set<string>(),
  toggleFavorite: () => {},
};

export const useHomeState = (wishlistState: WishlistState = fallbackWishlistState) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState('Electronics');
  const [promoIndex, setPromoIndex] = useState(0);

  const toggleCategory = (category: string) => {
    setExpandedCategory(prev => (prev === category ? '' : category));
  };

  const nextPromo = (count: number) => {
    setPromoIndex(prev => (prev + 1) % count);
  };

  const prevPromo = (count: number) => {
    setPromoIndex(prev => (prev - 1 + count) % count);
  };

  return {
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    expandedCategory,
    toggleCategory,
    promoIndex,
    nextPromo,
    prevPromo,
    favoriteIds: wishlistState.favoriteIds,
    toggleFavorite: wishlistState.toggleFavorite,
  };
};

export default useHomeState;
