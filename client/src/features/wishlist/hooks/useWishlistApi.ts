import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addToWishlist, getWishlist, removeFromWishlist } from '@/api-sdk/sdk.gen';
import { getAuthToken } from '@/utils/authToken';
import type { WishlistItemOut } from '@/api-sdk/types.gen';

export const useWishlistQuery = (enabledOverride?: boolean) => {
  const isAuthed = Boolean(getAuthToken());
  const enabled = enabledOverride ?? isAuthed;
  return useQuery({
    queryKey: ['wishlist'],
    enabled,
    queryFn: async () => {
      const response = await getWishlist();
      return response.data;
    },
  });
};

export const useRemoveFromWishlistMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (productId: number) => {
      await removeFromWishlist({ path: { product_id: productId } });
    },
    onMutate: async productId => {
      await queryClient.cancelQueries({ queryKey: ['wishlist'] });
      const previous = queryClient.getQueryData<WishlistItemOut[]>(['wishlist']);
      queryClient.setQueryData<WishlistItemOut[]>(['wishlist'], current => {
        if (!current) return current;
        return current.filter(item => item.product_id !== productId);
      });
      return { previous };
    },
    onError: (_error, _productId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['wishlist'], context.previous);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
};

export const useAddToWishlistMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (productId: number) => {
      await addToWishlist({
        body: {
          product_id: productId,
        },
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
};

export const useClearWishlistMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (items: WishlistItemOut[]) => {
      await Promise.all(
        items.map(item => removeFromWishlist({ path: { product_id: item.product_id } }))
      );
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['wishlist'] });
      const previous = queryClient.getQueryData<WishlistItemOut[]>(['wishlist']);
      queryClient.setQueryData<WishlistItemOut[]>(['wishlist'], []);
      return { previous };
    },
    onError: (_error, _items, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['wishlist'], context.previous);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
};
