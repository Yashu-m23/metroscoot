import pinIconUrl from '@/assets/icons/pin.svg';

export const DeliveryCheck = () => {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-text-tertiary">Check Delivery Availability</p>
      <div className="flex items-center gap-4">
        <div className="flex flex-1 items-center gap-2 rounded-[8px] border border-border bg-white px-4 py-3">
          <img src={pinIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
          <input
            type="text"
            placeholder="Enter pincode"
            className="w-full bg-transparent text-sm text-text-secondary outline-none"
          />
        </div>
        <button className="h-[52px] rounded-[8px] bg-primary px-6 text-sm font-semibold text-white">
          Check
        </button>
      </div>
    </div>
  );
};

export default DeliveryCheck;
