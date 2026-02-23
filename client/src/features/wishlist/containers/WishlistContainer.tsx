import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useCategoryState } from '@/features/category/hooks';
import { useWishlistState } from '../hooks';
import { useAddToCartMutation } from '@/features/cart/hooks';
import { getAuthToken } from '@/utils/authToken';
import type { WishlistItemOut } from '@/api-sdk/types.gen';
import WishlistHeader from '../components/WishlistHeader';
import WishlistItemCard from '../components/WishlistItemCard';
import WishlistCtaBar from '../components/WishlistCtaBar';
import WishlistEmptyState from '../components/WishlistEmptyState';
import {
  useClearWishlistMutation,
  useRemoveFromWishlistMutation,
  useWishlistQuery,
} from '../hooks';
import type { WishlistItemView } from '../types';

export const WishlistContainer = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const wishlistState = useWishlistState({ isGuest });
  const categoryState = useCategoryState(wishlistState, isGuest);
  const isAuthed = Boolean(getAuthToken());

  const wishlistQuery = useWishlistQuery(!isGuest && isAuthed);
  const removeMutation = useRemoveFromWishlistMutation();
  const clearMutation = useClearWishlistMutation();
  const addToCartMutation = useAddToCartMutation();

  const items = useMemo<WishlistItemView[]>(() => {
    if (!wishlistQuery.data) return [];
    return wishlistQuery.data.map(item => ({
      id: item.id,
      productId: item.product_id,
      name: item.product.name,
      category: item.product.category_name || item.product.subcategory_name || 'Category',
      image: item.product.image_url || '',
      price: item.product.price,
      rating: item.product.rating ?? 4.5,
      reviews: item.product.review_count ?? 145,
    }));
  }, [wishlistQuery.data]);

  const showGuestState = isGuest || !isAuthed;
  const isLoading = wishlistQuery.isLoading && !showGuestState;
  const hasError = Boolean(wishlistQuery.error) && !showGuestState;
  const isEmpty = !showGuestState && items.length === 0 && !isLoading;
  const addAllToCart = (data: WishlistItemOut[]) => {
    data.forEach(entry => {
      addToCartMutation.mutate({ productId: entry.product_id, quantity: 1 });
    });
  };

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
      <div className="mx-auto max-w-[1149px] space-y-6">
        {showGuestState ? (
          <WishlistEmptyState mode="guest" onPrimaryAction={() => navigate('/signin')} />
        ) : isLoading ? (
          <div className="px-6 py-10 text-sm text-text-tertiary">Loading wishlist...</div>
        ) : hasError ? (
          <div className="px-6 py-10 text-sm text-text-tertiary">
            Failed to load wishlist.{' '}
            <button
              type="button"
              onClick={() => wishlistQuery.refetch()}
              className="font-semibold text-primary"
            >
              Retry
            </button>
          </div>
        ) : isEmpty ? (
          <WishlistEmptyState mode="empty" onPrimaryAction={() => navigate('/')} />
        ) : (
          <>
            <div className="mx-auto w-full max-w-[1149px]">
              <WishlistHeader
                itemCount={items.length}
                onClearAll={() => clearMutation.mutate(wishlistQuery.data ?? [])}
                disableClear={items.length === 0 || clearMutation.isPending}
              />
            </div>
            <div className="mx-auto grid w-full max-w-[1101px] gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {items.map(item => (
                <WishlistItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={() =>
                    addToCartMutation.mutate({ productId: item.productId, quantity: 1 })
                  }
                  onRemove={() => removeMutation.mutate(item.productId)}
                />
              ))}
            </div>
            <div className="mx-auto w-full max-w-[1101px]">
              <WishlistCtaBar
                onAddAllToCart={() => addAllToCart(wishlistQuery.data ?? [])}
                disableAction={items.length === 0}
              />
            </div>
          </>
        )}
      </div>
    </ShopShell>
  );
};

export default WishlistContainer;
