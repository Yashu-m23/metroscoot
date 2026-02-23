import { useEffect } from 'react';
import checkIconUrl from '@/assets/icons/check-circle.svg';
import closeIconUrl from '@/assets/icons/close.svg';
import cartIconUrl from '@/assets/icons/cart.svg';

interface AddToCartToastProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddToCartToast = ({ isOpen, onClose }: AddToCartToastProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const timeout = window.setTimeout(() => {
      onClose();
    }, 6000);
    return () => window.clearTimeout(timeout);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-0 w-[360px] rounded-[12px] border border-border bg-white shadow-xl">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <img src={checkIconUrl} alt="" aria-hidden="true" className="h-10 w-10" />
          <div>
            <p className="text-sm font-semibold text-text-primary">Product added to cart</p>
            <button type="button" className="mt-1 flex items-center gap-2 text-sm text-primary">
              <img src={cartIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              View Cart
            </button>
          </div>
        </div>
        <button type="button" onClick={onClose} className="h-8 w-8 rounded-full bg-[#F3F4F6]">
          <img src={closeIconUrl} alt="Close" className="m-auto h-4 w-4" />
        </button>
      </div>
      <div className="h-1 w-full rounded-b-[12px] bg-[#16A34A] animate-toast-progress" />
    </div>
  );
};

export default AddToCartToast;
