import { useQuery } from '@tanstack/react-query';
import { searchProducts } from '@/api-sdk/sdk.gen';

interface UseSearchProductsQueryParams {
  query: string;
  skip?: number;
  limit?: number;
  subcategoryId?: number | null;
  priceMin?: number | null;
  priceMax?: number | null;
}

export const useSearchProductsQuery = ({
  query,
  skip = 0,
  limit = 20,
  subcategoryId = null,
  priceMin = null,
  priceMax = null,
}: UseSearchProductsQueryParams) => {
  const queryKey = ['search-products', query, skip, limit, subcategoryId, priceMin, priceMax];
  const isEnabled = query.trim().length > 0;

  return useQuery({
    queryKey,
    enabled: isEnabled,
    queryFn: async () => {
      const response = await searchProducts({
        query: {
          q: query,
          skip,
          limit,
          subcategory_id: subcategoryId ?? undefined,
          price_min: priceMin ?? undefined,
          price_max: priceMax ?? undefined,
        },
      });
      return response.data;
    },
  });
};

export default useSearchProductsQuery;
