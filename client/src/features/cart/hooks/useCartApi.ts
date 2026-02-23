import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addToCart, getCart, removeFromCart } from '@/api-sdk/sdk.gen';
import { getAuthToken } from '@/utils/authToken';
import type { CartItemOut } from '@/api-sdk/types.gen';

export const useCartQuery = (enabledOverride?: boolean) => {
  const isAuthed = Boolean(getAuthToken());
  const enabled = enabledOverride ?? isAuthed;
  return useQuery({
    queryKey: ['cart'],
    enabled,
    queryFn: async () => {
      const response = await getCart();
      return response.data;
    },
  });
};

export const useAddToCartMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { productId: number; quantity?: number }) => {
      await addToCart({
        body: {
          product_id: payload.productId,
          quantity: payload.quantity ?? 1,
        },
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useRemoveFromCartMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (itemId: number) => {
      await removeFromCart({ path: { item_id: itemId } });
    },
    onMutate: async itemId => {
      await queryClient.cancelQueries({ queryKey: ['cart'] });
      const previous = queryClient.getQueryData<CartItemOut[]>(['cart']);
      queryClient.setQueryData<CartItemOut[]>(['cart'], current => {
        if (!current) return current;
        return current.filter(item => item.id !== itemId);
      });
      return { previous };
    },
    onError: (_error, _itemId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['cart'], context.previous);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};
