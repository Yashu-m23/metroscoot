import { useQuery } from '@tanstack/react-query';
import { getDemoProducts, type ProductOut } from '@/api-sdk';

export const useDemoProductsQuery = () => {
  const query = useQuery({
    queryKey: ['demo-products'],
    queryFn: async (): Promise<ProductOut[]> => {
      const response = await getDemoProducts();

      if (!response.data) {
        throw new Error('Failed to load demo products');
      }

      return response.data;
    },
  });

  return {
    data: query.data ?? null,
    isLoading: query.isLoading,
    error: query.isError ? (query.error as Error) : null,
    refetch: query.refetch,
  };
};

export default useDemoProductsQuery;
