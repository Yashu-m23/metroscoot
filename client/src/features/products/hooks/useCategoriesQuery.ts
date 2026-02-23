import { useQuery } from '@tanstack/react-query';
import { listCategories, type CategoryOut } from '@/api-sdk';

export const useCategoriesQuery = () => {
  const query = useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<CategoryOut[]> => {
      const response = await listCategories();

      if (!response.data) {
        throw new Error('Failed to load categories');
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

export default useCategoriesQuery;
