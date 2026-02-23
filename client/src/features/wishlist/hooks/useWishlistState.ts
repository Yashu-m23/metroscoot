import { useMemo, useState } from 'react';
import { getAuthToken } from '@/utils/authToken';
import {
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useWishlistQuery,
} from './useWishlistApi';

interface WishlistStateOptions {
  isGuest?: boolean;
}

export const useWishlistState = ({ isGuest = false }: WishlistStateOptions = {}) => {
  const isAuthed = Boolean(getAuthToken());
  const enabled = !isGuest && isAuthed;
  const wishlistQuery = useWishlistQuery(enabled);
  const addMutation = useAddToWishlistMutation();
  const removeMutation = useRemoveFromWishlistMutation();
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  const baseIds = useMemo(() => {
    if (!wishlistQuery.data) return new Set<string>();
    return new Set(wishlistQuery.data.map(item => item.product_id.toString()));
  }, [wishlistQuery.data]);

  const favoriteIds = useMemo(() => {
    const next = new Set(baseIds);
    Object.entries(overrides).forEach(([id, value]) => {
      if (value) {
        next.add(id);
      } else {
        next.delete(id);
      }
    });
    return next;
  }, [baseIds, overrides]);

  const clearOverride = (id: string) => {
    setOverrides(prev => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const toggleFavorite = (id: string) => {
    if (!enabled) return;
    const nextValue = !favoriteIds.has(id);
    setOverrides(prev => ({ ...prev, [id]: nextValue }));
    const productId = Number(id);
    if (!Number.isFinite(productId)) {
      return;
    }

    if (nextValue) {
      addMutation.mutate(productId, {
        onSuccess: () => clearOverride(id),
        onError: () => clearOverride(id),
      });
    } else {
      removeMutation.mutate(productId, {
        onSuccess: () => clearOverride(id),
        onError: () => clearOverride(id),
      });
    }
  };

  return {
    favoriteIds: enabled ? favoriteIds : new Set<string>(),
    toggleFavorite,
    isLoading: wishlistQuery.isLoading,
  };
};

export default useWishlistState;
