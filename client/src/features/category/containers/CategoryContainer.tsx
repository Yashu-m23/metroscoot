import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { electronicsCategoryData } from '../mockData';
import { CategoryView } from '../components/CategoryView';
import { LaptopPlpView } from '../components/LaptopPlpView';
import { useCategoryState } from '../hooks';
import { useWishlistState } from '@/features/wishlist/hooks';
import { buildFiltersForSubcategory } from '../subcategoryFilters';
import { useCategoriesQuery, useProductsQuery, useSubCategoriesQuery } from '@/features/products';
import type { CategoryProduct, LaptopProduct } from '../types';

const titleCase = (value: string) => {
  if (!value) return '';
  return value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const slugify = (value: string) => value.toLowerCase().replace(/\s+/g, '-');

export const CategoryContainer = () => {
  const { slug = 'electronics' } = useParams();
  const [searchParams] = useSearchParams();
  const subCategory = searchParams.get('sub');
  const isGuest = searchParams.get('guest') === '1';
  const wishlistState = useWishlistState({ isGuest });
  const state = useCategoryState(wishlistState, isGuest);
  const navigate = useNavigate();
  const [skip, setSkip] = useState(0);
  const limit = 20;

  const data = useMemo(() => {
    return {
      ...electronicsCategoryData,
      slug,
      title: titleCase(slug),
    };
  }, [slug]);

  const categoriesQuery = useCategoriesQuery();
  const resolvedCategoryId = useMemo(() => {
    if (!categoriesQuery.data) return null;
    const normalizedSlug = slug.toLowerCase();
    const match = categoriesQuery.data.find(
      category => category.name.toLowerCase().replace(/\s+/g, '-') === normalizedSlug
    );
    return match?.id ?? null;
  }, [categoriesQuery.data, slug]);

  const subCategoriesQuery = useSubCategoriesQuery(resolvedCategoryId ?? undefined);
  const resolvedSubCategoryId = useMemo(() => {
    if (!subCategory || !subCategoriesQuery.data) return null;
    const normalized = subCategory.toLowerCase();
    const match = subCategoriesQuery.data.find(
      item => item.name.toLowerCase().replace(/\s+/g, '-') === normalized
    );
    return match?.id ?? null;
  }, [subCategory, subCategoriesQuery.data]);

  const resolvedSubcategories = useMemo(() => {
    if (!subCategoriesQuery.data) return data.subcategories;
    return subCategoriesQuery.data.map(item => ({
      id: item.id.toString(),
      title: item.name,
      items: item.description || 'Browse products',
      image: item.image_url || '',
    }));
  }, [data.subcategories, subCategoriesQuery.data]);

  const productsQuery = useProductsQuery({
    skip,
    limit,
    categoryId: resolvedCategoryId,
    subcategoryId: resolvedSubCategoryId,
  });

  const featuredProducts = useMemo<CategoryProduct[]>(() => {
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

  const laptopProducts = useMemo<LaptopProduct[]>(() => {
    if (!productsQuery.data) return [];

    return productsQuery.data.items.map(item => ({
      id: item.id.toString(),
      title: item.name,
      description: item.description || '',
      brand: item.brand || 'Unknown',
      ram: 'N/A',
      storage: 'N/A',
      processor: 'N/A',
      rating: item.rating ?? 0,
      reviews: item.review_count ?? 0,
      price: item.price,
      oldPrice: item.original_price ?? undefined,
      discountPct:
        item.original_price && item.original_price > item.price
          ? Math.round(((item.original_price - item.price) / item.original_price) * 100)
          : undefined,
      tag: item.category_name || undefined,
      outOfStock: item.stock <= 0,
      image: item.image_url || '',
    }));
  }, [productsQuery.data]);

  const resolvedSubcategoryName = useMemo(() => {
    if (!subCategory) return null;
    if (subCategoriesQuery.data) {
      const normalized = subCategory.toLowerCase();
      const match = subCategoriesQuery.data.find(
        item => item.name.toLowerCase().replace(/\s+/g, '-') === normalized
      );
      return match?.name ?? titleCase(subCategory);
    }
    return titleCase(subCategory);
  }, [subCategory, subCategoriesQuery.data]);

  const subcategoryFilters = useMemo(() => {
    if (!resolvedSubcategoryName) return [];
    return buildFiltersForSubcategory(resolvedSubcategoryName, laptopProducts);
  }, [laptopProducts, resolvedSubcategoryName]);

  const statusMessage =
    productsQuery.isLoading || categoriesQuery.isLoading
      ? 'Loading products...'
      : productsQuery.error || categoriesQuery.error
        ? 'Failed to load products.'
        : undefined;

  const categoryNotFound =
    !categoriesQuery.isLoading && categoriesQuery.data && resolvedCategoryId === null;

  return (
    <ShopShell
      isSidebarCollapsed={state.isSidebarCollapsed}
      expandedCategory={state.expandedCategory}
      onToggleCollapse={() => state.setIsSidebarCollapsed(!state.isSidebarCollapsed)}
      onToggleCategory={state.toggleCategory}
      footerCategories={footerCategories}
    >
      {statusMessage ? (
        <div className="mx-auto max-w-[1189px] px-6 py-4 text-sm text-text-tertiary">
          {statusMessage}{' '}
          {productsQuery.error || categoriesQuery.error ? (
            <button
              type="button"
              onClick={() => {
                productsQuery.refetch();
                categoriesQuery.refetch();
              }}
              className="font-semibold text-primary"
            >
              Retry
            </button>
          ) : null}
        </div>
      ) : null}
      {categoryNotFound ? (
        <div className="mx-auto max-w-[1189px] px-6 py-16 text-center">
          <p className="text-lg font-semibold text-text-primary">Category not found</p>
          <p className="mt-2 text-sm text-text-tertiary">
            Try browsing other categories or return home.
          </p>
          <button
            type="button"
            onClick={() => navigate(`/${isGuest ? '?guest=1' : ''}`)}
            className="mt-6 text-sm font-semibold text-primary"
          >
            Go to Home
          </button>
        </div>
      ) : subCategory ? (
        <LaptopPlpView
          title={resolvedSubcategoryName ?? titleCase(subCategory)}
          filters={subcategoryFilters}
          products={laptopProducts}
          favoriteIds={state.favoriteIds}
          onToggleFavorite={state.toggleFavorite}
          totalCount={productsQuery.data?.total ?? 0}
          skip={skip}
          limit={limit}
          onPageChange={page => setSkip((page - 1) * limit)}
          onProductClick={id => navigate(`/product/${id}`)}
          isLoading={productsQuery.isLoading}
          error={productsQuery.error?.message ?? null}
        />
      ) : (
        <CategoryView
          data={{ ...data, featuredProducts, subcategories: resolvedSubcategories }}
          favoriteIds={state.favoriteIds}
          onToggleFavorite={state.toggleFavorite}
          onProductClick={id => navigate(`/product/${id}`)}
          onSubcategoryClick={item => {
            const nextParams = new URLSearchParams();
            nextParams.set('sub', slugify(item.title));
            if (isGuest) {
              nextParams.set('guest', '1');
            }
            const queryString = nextParams.toString();
            navigate(`/category/${slug}${queryString ? `?${queryString}` : ''}`);
          }}
          viewAllHref={`/category/${slug}${isGuest ? '?guest=1' : ''}`}
          totalCount={productsQuery.data?.total ?? 0}
          skip={skip}
          limit={limit}
          onPageChange={page => setSkip((page - 1) * limit)}
        />
      )}
    </ShopShell>
  );
};

export default CategoryContainer;
