import { useMemo, useState } from 'react';

export const useHomeState = (isGuest = false) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState('Electronics');
  const [promoIndex, setPromoIndex] = useState(0);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string) => {
    if (isGuest) return;
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCategory = (category: string) => {
    setExpandedCategory(prev => (prev === category ? '' : category));
  };

  const nextPromo = (count: number) => {
    setPromoIndex(prev => (prev + 1) % count);
  };

  const prevPromo = (count: number) => {
    setPromoIndex(prev => (prev - 1 + count) % count);
  };

  const favoriteIds = useMemo(() => {
    if (isGuest) {
      return new Set<string>();
    }

    return new Set(Object.keys(favorites).filter(id => favorites[id]));
  }, [favorites, isGuest]);

  return {
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    expandedCategory,
    toggleCategory,
    promoIndex,
    nextPromo,
    prevPromo,
    favoriteIds,
    toggleFavorite,
  };
};

export default useHomeState;
