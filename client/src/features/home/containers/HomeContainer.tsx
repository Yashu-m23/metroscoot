import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { HomeView } from '../components';
import { useHomeState } from '../hooks';
import { categoryCards, promoSlides, quickAccess, footerCategories } from '../mockData';
import { useDemoProductsQuery } from '@/features/products';
import type { ProductItem } from '../types';

/**
 * Container component for Home
 */
export const HomeContainer = () => {
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const state = useHomeState(isGuest);
  const navigate = useNavigate();
  const demoProductsQuery = useDemoProductsQuery();

  const demoItems = useMemo<ProductItem[]>(() => {
    if (!demoProductsQuery.data) return [];

    return demoProductsQuery.data.map(product => ({
      id: product.id.toString(),
      title: product.name,
      price: product.price,
      oldPrice: product.original_price ?? undefined,
      rating: product.rating ?? 0,
      reviews: product.review_count ?? 0,
      tag: product.category_name || undefined,
      image: product.image_url || '',
    }));
  }, [demoProductsQuery.data]);

  const featuredProducts = demoItems.slice(0, 4);
  const trendingProducts = demoItems.slice(4, 8);

  const statusMessage = demoProductsQuery.isLoading
    ? 'Loading products...'
    : demoProductsQuery.error
      ? 'Failed to load products.'
      : undefined;

  return (
    <HomeView
      featuredProducts={featuredProducts}
      trendingProducts={trendingProducts}
      categoryCards={categoryCards}
      promoSlides={promoSlides}
      quickAccess={quickAccess}
      footerCategories={footerCategories}
      onProductClick={id => navigate(`/product/${id}`)}
      statusMessage={statusMessage}
      onRetry={demoProductsQuery.error ? () => demoProductsQuery.refetch() : undefined}
      state={state}
    />
  );
};

export default HomeContainer;
