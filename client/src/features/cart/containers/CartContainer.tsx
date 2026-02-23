import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useCategoryState } from '@/features/category/hooks';
import CartHeader from '../components/CartHeader';
import CartItemCard from '../components/CartItemCard';
import DeliveryInfoCard from '../components/DeliveryInfoCard';
import OrderSummaryCard from '../components/OrderSummaryCard';
import { cartItem, couponCodes } from '../mockData';
import { useCartState } from '../hooks';
import { useNavigate } from 'react-router-dom';

export const CartContainer = () => {
  const categoryState = useCategoryState();
  const navigate = useNavigate();
  const {
    quantity,
    increment,
    decrement,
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
  } = useCartState();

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
        <CartHeader itemCount={1} />
        <div className="grid gap-8 lg:grid-cols-[750px_340px]">
          <div className="space-y-4">
            <CartItemCard
              image={cartItem.image}
              title={cartItem.title}
              ram={cartItem.ram}
              processor={cartItem.processor}
              storage={cartItem.storage}
              color={cartItem.color}
              price={cartItem.price}
              oldPrice={cartItem.oldPrice}
              savings={cartItem.savings}
              quantity={quantity}
              onIncrement={increment}
              onDecrement={decrement}
            />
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
      </div>
    </ShopShell>
  );
};

export default CartContainer;
