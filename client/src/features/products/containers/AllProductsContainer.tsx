import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useCategoryState } from '@/features/category/hooks';
import { useWishlistState } from '@/features/wishlist/hooks';
import { useProductsQuery } from '../hooks';
import { ProductCard } from '@/features/home/components/ProductCard';
import Pagination from '@/features/category/components/Pagination';
import type { CategoryProduct } from '@/features/category/types';

export const AllProductsContainer = () => {
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const wishlistState = useWishlistState({ isGuest });
  const categoryState = useCategoryState(wishlistState, isGuest);
  const navigate = useNavigate();
  const [skip, setSkip] = useState(0);
  const limit = 20;
  const productsQuery = useProductsQuery({ skip, limit });

  const products = useMemo<CategoryProduct[]>(() => {
    if (!productsQuery.data) return [];
    return productsQuery.data.items.map(item => ({
      id: item.id.toString(),
      title: item.name,
      price: item.price,
      oldPrice: item.original_price ?? undefined,
      rating: item.rating ?? 0,
      reviews: item.review_count ?? 0,
      tag: item.category_name || undefined,
      image: item.image_url || '',
    }));
  }, [productsQuery.data]);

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
          <p className="text-sm text-text-tertiary">All products</p>
          <h1 className="text-2xl font-semibold text-text-primary">All Products</h1>
          {productsQuery.data?.total ? (
            <p className="text-sm text-text-tertiary">{productsQuery.data.total} items found</p>
          ) : null}
        </div>

        {productsQuery.isLoading ? (
          <div className="py-10 text-sm text-text-tertiary">Loading products...</div>
        ) : productsQuery.error ? (
          <div className="py-10 text-sm text-text-tertiary">
            Failed to load products.{' '}
            <button
              type="button"
              onClick={() => productsQuery.refetch()}
              className="font-semibold text-primary"
            >
              Retry
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold text-text-primary">No products found</p>
            <p className="mt-2 text-sm text-text-tertiary">
              Try browsing categories or check back later.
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
              totalCount={productsQuery.data?.total ?? 0}
              skip={skip}
              limit={limit}
              onPageChange={page => setSkip((page - 1) * limit)}
              className="mt-6"
            />
          </>
        )}
      </div>
    </ShopShell>
  );
};

export default AllProductsContainer;
