import { useQuery } from '@tanstack/react-query';
import { listSubCategories, type SubCategoryOut } from '@/api-sdk';

export const useSubCategoriesQuery = (categoryId?: number | null) => {
  const query = useQuery({
    queryKey: ['subcategories', categoryId ?? 'all'],
    queryFn: async (): Promise<SubCategoryOut[]> => {
      const response = await listSubCategories({
        query: {
          category_id: categoryId ?? undefined,
        },
      });

      if (!response.data) {
        throw new Error('Failed to load subcategories');
      }

      return response.data;
    },
    enabled: categoryId !== undefined && categoryId !== null,
  });

  return {
    data: query.data ?? null,
    isLoading: query.isLoading,
    error: query.isError ? (query.error as Error) : null,
    refetch: query.refetch,
  };
};

export default useSubCategoriesQuery;
