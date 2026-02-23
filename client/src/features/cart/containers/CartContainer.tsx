import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCategoryState } from '@/features/category/hooks';
import { useWishlistState } from '@/features/wishlist/hooks';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import CartHeader from '../components/CartHeader';
import CartItemCard from '../components/CartItemCard';
import DeliveryInfoCard from '../components/DeliveryInfoCard';
import EmptyCartState from '../components/EmptyCartState';
import OrderSummaryCard from '../components/OrderSummaryCard';
import { cartItem, couponCodes } from '../mockData';
import {
  useAddToCartMutation,
  useCartQuery,
  useCartState,
  useRemoveFromCartMutation,
} from '../hooks';
import { getAuthToken } from '@/utils/authToken';

export const CartContainer = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const wishlistState = useWishlistState({ isGuest });
  const categoryState = useCategoryState(wishlistState, isGuest);
  const isAuthed = Boolean(getAuthToken());
  const cartQuery = useCartQuery(!isGuest && isAuthed);
  const addToCartMutation = useAddToCartMutation();
  const removeFromCartMutation = useRemoveFromCartMutation();
  const fallbackCartItems = !isGuest && !isAuthed ? [cartItem] : [];
  const [fallbackQuantity, setFallbackQuantity] = useState(1);
  const hasFallback = fallbackCartItems.length > 0 && !cartQuery.data;
  const fallbackMappedItems = fallbackCartItems.map(item => ({
    id: 0,
    product_id: 0,
    quantity: fallbackQuantity,
    product: {
      id: 0,
      name: item.title,
      description: '',
      price: item.price,
      original_price: item.oldPrice,
      rating: 0,
      review_count: 0,
      brand: '',
      image_url: item.image,
      stock: 1,
      subcategory_id: 0,
      subcategory_name: '',
      category_name: '',
    },
  }));
  const cartItems = cartQuery.data ?? fallbackMappedItems;
  const {
    couponInput,
    appliedCoupon,
    couponStatus,
    couponError,
    couponDiscount,
    setCouponInput,
    setCouponSelected,
    applyCoupon,
    clearCoupon,
    totals,
  } = useCartState(cartItems);
  const isCartEmpty =
    isGuest ||
    (!isAuthed && fallbackCartItems.length === 0) ||
    cartItems.length === 0 ||
    fallbackQuantity === 0;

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
      <div className="mx-auto max-w-[1160px] space-y-6">
        {cartQuery.isLoading && !isGuest ? (
          <div className="px-6 py-10 text-sm text-text-tertiary">Loading cart...</div>
        ) : cartQuery.error && !isGuest ? (
          <div className="px-6 py-10 text-sm text-text-tertiary">
            Failed to load cart.{' '}
            <button
              type="button"
              onClick={() => cartQuery.refetch()}
              className="font-semibold text-primary"
            >
              Retry
            </button>
          </div>
        ) : isCartEmpty ? (
          <EmptyCartState onContinueShopping={() => navigate('/')} />
        ) : (
          <>
            <CartHeader itemCount={cartItems.length} />
            <div className="grid gap-8 lg:grid-cols-[750px_340px]">
              <div className="space-y-4">
                {cartItems.map(item => {
                  const originalPrice = item.product.original_price ?? null;
                  const savings =
                    originalPrice && originalPrice > item.product.price
                      ? (originalPrice - item.product.price) * item.quantity
                      : null;
                  return (
                    <CartItemCard
                      key={item.id}
                      image={item.product.image_url || ''}
                      title={item.product.name}
                      price={item.product.price}
                      oldPrice={originalPrice}
                      savings={savings}
                      quantity={item.quantity}
                      onIncrement={() => {
                        if (hasFallback) {
                          setFallbackQuantity(value => value + 1);
                          return;
                        }
                        addToCartMutation.mutate({ productId: item.product_id, quantity: 1 });
                      }}
                      onDecrement={() => {
                        if (hasFallback) {
                          setFallbackQuantity(value => (value > 1 ? value - 1 : 1));
                          return;
                        }
                        if (item.quantity === 1) {
                          removeFromCartMutation.mutate(item.id);
                        }
                      }}
                      onRemove={() => {
                        if (hasFallback) {
                          setFallbackQuantity(0);
                          return;
                        }
                        removeFromCartMutation.mutate(item.id);
                      }}
                      disableDecrement={!hasFallback && item.quantity > 1}
                    />
                  );
                })}
                <DeliveryInfoCard />
              </div>
              <OrderSummaryCard
                subtotal={totals.subtotal}
                discount={totals.discount}
                tax={totals.tax}
                total={totals.total}
                couponDiscount={couponDiscount}
                couponInput={couponInput}
                appliedCoupon={appliedCoupon}
                couponStatus={couponStatus}
                couponError={couponError}
                onCouponChange={setCouponInput}
                onCouponSelect={setCouponSelected}
                onApply={applyCoupon}
                onRemoveCoupon={clearCoupon}
                onContinueShopping={() => navigate('/')}
                couponCodes={couponCodes}
              />
            </div>
          </>
        )}
      </div>
    </ShopShell>
  );
};

export default CartContainer;
