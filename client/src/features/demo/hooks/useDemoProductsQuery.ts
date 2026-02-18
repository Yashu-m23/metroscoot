import { useQuery } from '@tanstack/react-query';
import { demoProductsProductsDemoGet, type PaginatedProducts } from '@/api-sdk';
import type { UseDemoProductsQueryResult } from '../types';

/**
 * Query hook for fetching demo products using TanStack Query
 * Uses the API SDK to fetch 10 demo products picked across different categories
 */
export const useDemoProductsQuery = (): UseDemoProductsQueryResult => {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['demo-products'],
    queryFn: async (): Promise<PaginatedProducts> => {
      const response = await demoProductsProductsDemoGet();

      if (!response.data) {
        throw new Error('Failed to fetch demo products');
      }

      // Transform array response to match PaginatedProducts structure
      return {
        items: response.data,
        total: response.data.length,
        skip: 0,
        limit: response.data.length,
      };
    },
  });

  return {
    data: data ?? null,
    isLoading,
    error: isError ? (error as Error) : null,
    refetch: async () => {
      await refetch();
    },
  };
};

