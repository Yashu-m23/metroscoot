import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { HomeView } from '../components';
import { useHomeState } from '../hooks';
import { useWishlistState } from '@/features/wishlist/hooks';
import { categoryCards, promoSlides, footerCategories } from '../mockData';
import { useDemoProductsQuery } from '@/features/products';
import type { ProductItem } from '../types';
import { useQuery } from '@tanstack/react-query';
import { getCart, listOrders } from '@/api-sdk/sdk.gen';
import { getAuthToken } from '@/utils/authToken';
import { getRecentlyViewed } from '@/utils/recentlyViewed';
import { useCategoriesQuery } from '@/features/products';

/**
 * Container component for Home
 */
export const HomeContainer = () => {
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const wishlistState = useWishlistState({ isGuest });
  const state = useHomeState(wishlistState);
  const navigate = useNavigate();
  const demoProductsQuery = useDemoProductsQuery();
  const categoriesQuery = useCategoriesQuery();
  const authToken = getAuthToken();
  const canFetchProtected = Boolean(authToken) && !isGuest;
  const ordersQuery = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const response = await listOrders();
      return response.data;
    },
    enabled: canFetchProtected,
  });
  const cartQuery = useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const response = await getCart();
      return response.data;
    },
    enabled: canFetchProtected,
  });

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

  const apiCategoryCards = useMemo(() => {
    if (!categoriesQuery.data) return categoryCards;
    const fallbackImageByName = new Map(
      categoryCards.map(card => [card.title.toLowerCase(), card.image])
    );
    return categoriesQuery.data.map(category => ({
      id: category.id.toString(),
      title: category.name,
      items: category.description || 'Browse items',
      image: category.image_url || fallbackImageByName.get(category.name.toLowerCase()) || '',
    }));
  }, [categoriesQuery.data]);

  const quickAccess = useMemo(() => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    });
    const formatDate = (value: string) => {
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime())
        ? ''
        : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const orders = ordersQuery.data ?? [];
    const orderItems = orders.slice(0, 3).map(order => {
      const firstItem = order.items?.[0];
      return {
        label: firstItem?.product_name || `Order #${order.id}`,
        meta: formatDate(order.created_at),
        status: order.status || 'Processing',
      };
    });

    const cartItems = (cartQuery.data ?? []).slice(0, 3).map(item => ({
      label: item.product.name,
      meta: `Qty: ${item.quantity}`,
      price: formatter.format(item.product.price * item.quantity),
    }));

    const recentlyViewed = getRecentlyViewed()
      .slice(0, 3)
      .map(item => ({
        label: item.title,
        price: formatter.format(item.price),
      }));

    const orderEmptyMessage = ordersQuery.isLoading
      ? 'Loading orders...'
      : ordersQuery.isError
        ? 'Unable to load orders.'
        : 'No orders yet.';

    const cartEmptyMessage = cartQuery.isLoading
      ? 'Loading cart items...'
      : cartQuery.isError
        ? 'Unable to load cart items.'
        : 'Your cart is empty.';

    return [
      {
        id: 'orders',
        title: 'Your Orders',
        icon: 'box',
        items: orderItems,
        linkText: orderItems.length ? 'View all orders' : undefined,
        emptyMessage: canFetchProtected ? orderEmptyMessage : 'Sign in to view your orders.',
      },
      {
        id: 'recent',
        title: 'Recently Viewed',
        icon: 'clock',
        items: recentlyViewed,
        linkText: recentlyViewed.length ? 'View history' : undefined,
        emptyMessage: 'No recently viewed items.',
      },
      {
        id: 'cart',
        title: 'Cart Items',
        icon: 'cart',
        items: cartItems,
        emptyMessage: canFetchProtected ? cartEmptyMessage : 'Sign in to view your cart.',
      },
    ];
  }, [
    cartQuery.data,
    cartQuery.isError,
    cartQuery.isLoading,
    canFetchProtected,
    ordersQuery.data,
    ordersQuery.isError,
    ordersQuery.isLoading,
  ]);

  const statusMessage = demoProductsQuery.isLoading
    ? 'Loading products...'
    : demoProductsQuery.error
      ? 'Failed to load products.'
      : undefined;

  return (
    <HomeView
      featuredProducts={featuredProducts}
      trendingProducts={trendingProducts}
      featuredViewAllHref={isGuest ? '/products?guest=1' : '/products'}
      trendingViewAllHref={isGuest ? '/products?guest=1' : '/products'}
      categoryCards={apiCategoryCards}
      promoSlides={promoSlides}
      quickAccess={quickAccess}
      footerCategories={footerCategories}
      onProductClick={id => navigate(`/product/${id}`)}
      onExploreCategory={slug => navigate(`/category/${slug}${isGuest ? '?guest=1' : ''}`)}
      statusMessage={statusMessage}
      onRetry={demoProductsQuery.error ? () => demoProductsQuery.refetch() : undefined}
      state={state}
    />
  );
};

export default HomeContainer;
