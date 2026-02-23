import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addProductReview, getProductReviews } from '@/api-sdk/sdk.gen';

export const useProductReviewsQuery = (productId?: number) => {
  return useQuery({
    queryKey: ['product-reviews', productId],
    enabled: Number.isFinite(productId),
    queryFn: async () => {
      if (!productId) return [];
      const response = await getProductReviews({ path: { product_id: productId } });
      return response.data;
    },
  });
};

export const useAddProductReviewMutation = (productId?: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { rating: number; reviewText: string }) => {
      if (!productId) {
        throw new Error('Missing product id');
      }
      await addProductReview({
        path: { product_id: productId },
        body: {
          rating: payload.rating,
          review_text: payload.reviewText,
        },
      });
    },
    onSuccess: async () => {
      if (!productId) return;
      await queryClient.invalidateQueries({ queryKey: ['product-reviews', productId] });
    },
  });
};

export default useProductReviewsQuery;
