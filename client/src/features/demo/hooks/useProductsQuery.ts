import { useQuery } from '@tanstack/react-query';
import { listProductsProductsGet } from '@/api-sdk';
import type { UseProductsQueryResult } from '../types';

/**
 * Query hook for fetching products list using TanStack Query
 * Uses the API SDK to fetch products with optional pagination
 */
export const useProductsQuery = (skip = 0, limit = 10): UseProductsQueryResult => {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['products', skip, limit],
    queryFn: async () => {
      const response = await listProductsProductsGet({
        query: {
          skip,
          limit,
        },
      });

      if (!response.data) {
        throw new Error('Failed to fetch products');
      }

      return response.data;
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
