import { useQuery } from '@tanstack/react-query';
import { getProduct, type ProductOut } from '@/api-sdk';

export const useProductQuery = (productId?: number) => {
  const query = useQuery({
    queryKey: ['product', productId],
    queryFn: async (): Promise<ProductOut> => {
      if (!productId) {
        throw new Error('Invalid product id');
      }

      const response = await getProduct({
        path: { product_id: productId },
      });

      if (!response.data) {
        throw new Error('Failed to load product');
      }

      return response.data;
    },
    enabled: Boolean(productId),
  });

  return {
    data: query.data ?? null,
    isLoading: query.isLoading,
    error: query.isError ? (query.error as Error) : null,
    refetch: query.refetch,
  };
};

export default useProductQuery;
