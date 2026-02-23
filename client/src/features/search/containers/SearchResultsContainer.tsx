import { useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useCategoryState } from '@/features/category/hooks';
import { useWishlistState } from '@/features/wishlist/hooks';
import { ProductCard } from '@/features/home/components/ProductCard';
import Pagination from '@/features/category/components/Pagination';
import { useCategoriesQuery } from '@/features/products';
import type { CategoryProduct } from '@/features/category/types';
import { addRecentSearch } from '@/utils/recentSearches';
import { useQuery } from '@tanstack/react-query';
import { listProducts, listSubCategories, searchProducts } from '@/api-sdk/sdk.gen';

export const SearchResultsContainer = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') ?? '';
  const isGuest = searchParams.get('guest') === '1';
  const wishlistState = useWishlistState({ isGuest });
  const categoryState = useCategoryState(wishlistState, isGuest);
  const limit = 20;
  const page = Number(searchParams.get('page') ?? '1') || 1;
  const skip = (page - 1) * limit;
  const categoriesQuery = useCategoriesQuery();
  const subCategoriesQuery = useQuery({
    queryKey: ['subcategories'],
    queryFn: async () => {
      const response = await listSubCategories();
      return response.data;
    },
  });

  const normalizedQuery = query.trim().toLowerCase();
  const slugify = (value: string) => value.toLowerCase().replace(/\s+/g, '-');

  const match = useMemo(() => {
    if (!normalizedQuery) {
      return { type: 'empty' as const };
    }
    const matchedSub = subCategoriesQuery.data?.find(item => {
      const slug = slugify(item.name);
      return slug === normalizedQuery || item.name.toLowerCase().includes(normalizedQuery);
    });
    if (matchedSub) {
      return { type: 'subcategory' as const, id: matchedSub.id };
    }
    const matchedCategory = categoriesQuery.data?.find(item => {
      const slug = slugify(item.name);
      return slug === normalizedQuery || item.name.toLowerCase().includes(normalizedQuery);
    });
    if (matchedCategory) {
      return { type: 'category' as const, id: matchedCategory.id };
    }
    return { type: 'search' as const };
  }, [categoriesQuery.data, normalizedQuery, subCategoriesQuery.data]);

  const searchQuery = useQuery({
    queryKey: [
      'search-results',
      normalizedQuery,
      skip,
      limit,
      match.type,
      'id' in match ? match.id : null,
    ],
    enabled: normalizedQuery.length > 0,
    queryFn: async () => {
      if (match.type === 'subcategory') {
        const response = await listProducts({
          query: { skip, limit, subcategory_id: match.id },
        });
        return response.data;
      }
      if (match.type === 'category') {
        const response = await listProducts({
          query: { skip, limit, category_id: match.id },
        });
        return response.data;
      }
      const response = await searchProducts({
        query: { q: query, skip, limit },
      });
      return response.data;
    },
  });

  useEffect(() => {
    if (searchQuery.data && searchQuery.data.items.length > 0) {
      addRecentSearch(query);
    }
  }, [query, searchQuery.data]);

  const products = useMemo<CategoryProduct[]>(() => {
    if (!searchQuery.data) return [];
    return searchQuery.data.items.map(item => ({
      id: item.id.toString(),
      title: item.name,
      price: item.price,
      oldPrice: item.original_price ?? undefined,
      rating: item.rating ?? 0,
      reviews: item.review_count ?? 0,
      tag: item.category_name || undefined,
      image: item.image_url || '',
    }));
  }, [searchQuery.data]);

  const totalCount = searchQuery.data?.total ?? 0;

  return (
    <ShopShell
      isSidebarCollapsed={categoryState.isSidebarCollapsed}
      expandedCategory={categoryState.expandedCategory}
      onToggleCollapse={() =>
        categoryState.setIsSidebarCollapsed(!categoryState.isSidebarCollapsed)
      }
      onToggleCategory={categoryState.toggleCategory}
      footerCategories={footerCategories}
    >
      <div className="mx-auto max-w-[1189px] px-6 py-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-text-tertiary">Search results</p>
          <h1 className="text-2xl font-semibold text-text-primary">
            {query ? `Results for “${query}”` : 'Search'}
          </h1>
          {totalCount > 0 ? (
            <p className="text-sm text-text-tertiary">{totalCount} items found</p>
          ) : null}
        </div>

        {searchQuery.isLoading ? (
          <div className="py-10 text-sm text-text-tertiary">Loading results...</div>
        ) : searchQuery.error ? (
          <div className="py-10 text-sm text-text-tertiary">
            Failed to load results.{' '}
            <button
              type="button"
              onClick={() => searchQuery.refetch()}
              className="font-semibold text-primary"
            >
              Retry
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold text-text-primary">No results found</p>
            <p className="mt-2 text-sm text-text-tertiary">
              Try searching with a different product or category.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 lg:grid-cols-4 md:grid-cols-2">
              {products.map(item => (
                <ProductCard
                  key={item.id}
                  item={item}
                  isFavorite={false}
                  onToggleFavorite={() => {}}
                  className="rounded-[12px]"
                  imageClassName="h-[266px]"
                  contentClassName="px-4 py-4"
                  onClick={id => navigate(`/product/${id}${isGuest ? '?guest=1' : ''}`)}
                />
              ))}
            </div>
            <Pagination
              totalCount={totalCount}
              skip={skip}
              limit={limit}
              onPageChange={nextPage => {
                const nextParams = new URLSearchParams(searchParams);
                nextParams.set('page', String(nextPage));
                setSearchParams(nextParams);
              }}
              className="mt-6"
            />
          </>
        )}
      </div>
    </ShopShell>
  );
};

export default SearchResultsContainer;
