import { useQuery } from '@tanstack/react-query';
import { listProducts, type PaginatedProducts } from '@/api-sdk';

interface ProductsQueryParams {
  skip?: number;
  limit?: number;
  categoryId?: number | null;
  subcategoryId?: number | null;
  priceMin?: number | null;
  priceMax?: number | null;
  ratingMin?: number | null;
}

export const useProductsQuery = (params: ProductsQueryParams) => {
  const {
    skip = 0,
    limit = 20,
    categoryId = null,
    subcategoryId = null,
    priceMin = null,
    priceMax = null,
    ratingMin = null,
  } = params;

  const query = useQuery({
    queryKey: ['products', skip, limit, categoryId, subcategoryId, priceMin, priceMax, ratingMin],
    queryFn: async (): Promise<PaginatedProducts> => {
      const response = await listProducts({
        query: {
          skip,
          limit,
          category_id: categoryId,
          subcategory_id: subcategoryId,
          price_min: priceMin,
          price_max: priceMax,
          rating_min: ratingMin,
        },
      });

      if (!response.data) {
        throw new Error('Failed to load products');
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

export default useProductsQuery;
