import lockIconUrl from '@/assets/icons/lock.svg';
import cardIconUrl from '@/assets/icons/card.svg';
import closeIconUrl from '@/assets/icons/close.svg';
import errorIconUrl from '@/assets/icons/error.svg';
import couponTagIconUrl from '@/assets/icons/coupon-tag.svg';

interface OrderSummaryCardProps {
  subtotal: number;
  discount: number;
  couponDiscount: number;
  tax: number;
  total: number;
  couponInput: string;
  appliedCoupon: string | null;
  couponStatus: 'idle' | 'valid' | 'invalid';
  couponError: string | null;
  onCouponChange: (value: string) => void;
  onCouponSelect: (value: string) => void;
  onApply: () => void;
  onRemoveCoupon: () => void;
  onContinueShopping: () => void;
  couponCodes: string[];
}

export const OrderSummaryCard = ({
  subtotal,
  discount,
  couponDiscount,
  tax,
  total,
  couponInput,
  appliedCoupon,
  couponStatus,
  couponError,
  onCouponChange,
  onCouponSelect,
  onApply,
  onRemoveCoupon,
  onContinueShopping,
  couponCodes,
}: OrderSummaryCardProps) => {
  return (
    <div className="overflow-hidden rounded-[12px] border border-border bg-white p-6">
      <div className="space-y-4 border-b border-border pb-4">
        <h3 className="text-base font-semibold text-text-primary">Order Summary</h3>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-text-primary">Apply Coupon Code</p>
          {couponStatus === 'valid' && appliedCoupon ? (
            <div className="flex h-[76px] items-center justify-between rounded-[8px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3">
              <div className="flex items-start gap-3">
                <img src={couponTagIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#16A34A]">{appliedCoupon}</p>
                  <p className="text-xs text-[#16A34A]">Coupon applied successfully!</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onRemoveCoupon}
                className="flex h-8 w-8 items-center justify-center rounded-full"
                aria-label="Remove coupon"
              >
                <img src={closeIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <form
              className="flex items-stretch gap-3"
              onSubmit={event => {
                event.preventDefault();
                onApply();
              }}
            >
              <input
                type="text"
                value={couponInput}
                onChange={event => onCouponChange(event.target.value)}
                aria-label="Coupon code"
                className="h-[52px] min-w-0 flex-1 rounded-[8px] border-2 border-border px-4 text-sm text-text-primary"
              />
              <button
                type="submit"
                className="h-[52px] shrink-0 rounded-[8px] bg-primary px-6 text-sm font-semibold text-white"
              >
                Apply
              </button>
            </form>
          )}
          {couponStatus === 'invalid' && couponError ? (
            <div className="flex h-[34px] items-center gap-2 rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-3 text-xs text-[#EF4444]">
              <img src={errorIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              <span>{couponError}</span>
            </div>
          ) : null}
        </div>
        {couponStatus !== 'valid' ? (
          <div className="space-y-2 text-sm text-text-tertiary">
            <p>Try these codes:</p>
            <div className="flex flex-wrap gap-2">
              {couponCodes.map(code => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCouponSelect(code)}
                  className="rounded-[8px] border border-border bg-[#F8FAFF] px-3 py-2 text-xs font-semibold text-primary"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <div className="space-y-3 border-b border-border py-4 text-sm text-text-tertiary">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="text-text-primary" data-testid="cart-subtotal">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Product Discount</span>
          <span className="text-[#16A34A]">-${discount.toFixed(2)}</span>
        </div>
        {couponDiscount > 0 ? (
          <div className="flex items-center justify-between">
            <span>Coupon Discount</span>
            <span className="text-[#16A34A]">-${couponDiscount.toFixed(2)}</span>
          </div>
        ) : null}
        <div className="flex items-center justify-between">
          <span>Tax (8%)</span>
          <span className="text-text-primary">${tax.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span className="text-[#16A34A]">FREE</span>
        </div>
      </div>
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between text-lg font-semibold text-text-primary">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          type="button"
          className="flex h-[56px] w-full items-center justify-center gap-2 rounded-[8px] bg-primary text-sm font-semibold text-white"
        >
          <img src={lockIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          Proceed to Checkout
        </button>
        <button
          type="button"
          onClick={onContinueShopping}
          className="h-[52px] w-full rounded-[8px] border-2 border-border text-sm font-semibold text-text-secondary"
        >
          Continue Shopping
        </button>
        <div className="space-y-2 border-t border-border pt-4 text-xs text-text-tertiary">
          <div className="flex items-center gap-2">
            <img src={lockIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Secure payment with SSL encryption
          </div>
          <div className="flex items-center gap-2">
            <img src={cardIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Multiple payment options available
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryCard;
