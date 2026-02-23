import { useMemo, useState } from 'react';
import { cartItem, orderSummaryDefaults } from '../mockData';

type CouponStatus = 'idle' | 'valid' | 'invalid';

export const useCartState = () => {
  const [quantity, setQuantity] = useState(1);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponStatus, setCouponStatus] = useState<CouponStatus>('idle');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [orderCount] = useState(() => {
    if (typeof window === 'undefined') {
      return 0;
    }

    const storedCount = Number(window.localStorage.getItem('orderCount') ?? '0');
    return Number.isNaN(storedCount) ? 0 : storedCount;
  });

  const subtotal = cartItem.price * quantity;
  const discount = cartItem.savings * quantity;
  const tax = subtotal * orderSummaryDefaults.taxRate;
  const isFirstOrder = orderCount === 0;
  const couponDiscount = useMemo(() => {
    if (couponStatus !== 'valid' || !appliedCoupon) {
      return 0;
    }

    if (appliedCoupon === 'WELCOME20') {
      return subtotal * 0.2;
    }

    if (appliedCoupon === 'WCM10') {
      const baseAmount = Math.max(0, subtotal - discount);
      return baseAmount * 0.1;
    }

    return 0;
  }, [appliedCoupon, couponStatus, discount, subtotal]);
  const total = subtotal - discount - couponDiscount + tax;

  const handleCouponChange = (value: string) => {
    setCouponInput(value);
    if (couponStatus !== 'idle') {
      setCouponStatus('idle');
      setCouponError(null);
    }
  };

  const handleCouponSelect = (value: string) => {
    setCouponInput(value);
    setCouponStatus('idle');
    setCouponError(null);
  };

  const applyCoupon = () => {
    const normalizedCode = couponInput.trim().toUpperCase();

    if (!normalizedCode) {
      setAppliedCoupon(null);
      setCouponStatus('invalid');
      setCouponError('Invalid coupon code');
      return;
    }

    if (normalizedCode === 'WELCOME20') {
      setAppliedCoupon(normalizedCode);
      setCouponStatus('valid');
      setCouponError(null);
      setCouponInput(normalizedCode);
      return;
    }

    if (normalizedCode === 'WCM10') {
      if (!isFirstOrder) {
        setAppliedCoupon(null);
        setCouponStatus('invalid');
        setCouponError('WCM10 is valid only for first orders');
        return;
      }

      setAppliedCoupon(normalizedCode);
      setCouponStatus('valid');
      setCouponError(null);
      setCouponInput(normalizedCode);
      return;
    }

    setAppliedCoupon(null);
    setCouponStatus('invalid');
    setCouponError('Invalid coupon code');
  };

  const clearCoupon = () => {
    setAppliedCoupon(null);
    setCouponStatus('idle');
    setCouponError(null);
    setCouponInput('');
  };

  return {
    quantity,
    couponInput,
    appliedCoupon,
    couponStatus,
    couponError,
    couponDiscount,
    setCouponInput: handleCouponChange,
    setCouponSelected: handleCouponSelect,
    applyCoupon,
    clearCoupon,
    setQuantity,
    increment: () => setQuantity(value => value + 1),
    decrement: () => setQuantity(value => (value > 1 ? value - 1 : 1)),
    totals: useMemo(
      () => ({
        subtotal,
        discount,
        tax,
        couponDiscount,
        total,
      }),
      [subtotal, discount, tax, couponDiscount, total]
    ),
  };
};
