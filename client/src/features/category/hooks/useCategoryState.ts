import { useMemo, useState } from 'react';

interface WishlistState {
  favoriteIds: Set<string>;
  toggleFavorite: (id: string) => void;
}

const fallbackWishlistState: WishlistState = {
  favoriteIds: new Set<string>(),
  toggleFavorite: () => {},
};

export const useCategoryState = (
  wishlistState: WishlistState = fallbackWishlistState,
  isGuest = false
) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState('Electronics');

  const toggleCategory = (category: string) => {
    setExpandedCategory(prev => (prev === category ? '' : category));
  };

  const toggleFavorite = (id: string) => {
    if (isGuest) return;
    wishlistState.toggleFavorite(id);
  };

  const resolvedFavoriteIds = useMemo(() => {
    if (isGuest) {
      return new Set<string>();
    }

    return wishlistState.favoriteIds;
  }, [wishlistState.favoriteIds, isGuest]);

  return {
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    expandedCategory,
    toggleCategory,
    favoriteIds: resolvedFavoriteIds,
    toggleFavorite,
  };
};

export default useCategoryState;
