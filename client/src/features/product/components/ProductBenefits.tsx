import truckIconUrl from '@/assets/icons/truck-circle.svg';
import shieldIconUrl from '@/assets/icons/shield-circle.svg';
import returnIconUrl from '@/assets/icons/return-circle.svg';

export const ProductBenefits = () => {
  return (
    <div className="border-t border-border pt-6">
      <div className="grid grid-cols-3 gap-6 text-center text-sm text-text-secondary">
        <div className="space-y-2">
          <img src={truckIconUrl} alt="" aria-hidden="true" className="mx-auto h-12 w-12" />
          <p className="font-medium">Free Shipping</p>
        </div>
        <div className="space-y-2">
          <img src={shieldIconUrl} alt="" aria-hidden="true" className="mx-auto h-12 w-12" />
          <p className="font-medium">2 Year Warranty</p>
        </div>
        <div className="space-y-2">
          <img src={returnIconUrl} alt="" aria-hidden="true" className="mx-auto h-12 w-12" />
          <p className="font-medium">30 Day Returns</p>
        </div>
      </div>
    </div>
  );
};

export default ProductBenefits;
