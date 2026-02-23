import truckIconUrl from '@/assets/icons/truck-circle.svg';
import checkIconUrl from '@/assets/icons/check-small.svg';

export const DeliveryInfoCard = () => {
  return (
    <div className="rounded-[12px] border border-border bg-white p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF]">
          <img src={truckIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold text-text-primary">Delivery Information</h3>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <input
          type="text"
          placeholder="Enter delivery pincode"
          className="h-[52px] w-full rounded-[8px] border-2 border-border px-4 text-sm text-text-primary"
        />
        <button
          type="button"
          className="h-[52px] rounded-[8px] bg-primary px-6 text-sm font-semibold text-white"
        >
          Check
        </button>
      </div>
      <div className="mt-4 border-t border-border pt-4 text-sm text-text-tertiary">
        <div className="flex items-center gap-2">
          <img src={checkIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          Free shipping on orders above $1000
        </div>
        <div className="mt-2 flex items-center gap-2">
          <img src={checkIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          COD available for orders under $2000
        </div>
      </div>
    </div>
  );
};

export default DeliveryInfoCard;
