import locationIconUrl from '@/assets/icons/location.svg';
import truckIconUrl from '@/assets/icons/truck.svg';
import offerIconUrl from '@/assets/icons/offer.svg';

export const TopBar = () => {
  return (
    <div className="h-[42px] bg-[#3F3F3F]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 text-sm text-white/90">
        <span>Welcome to Shophub</span>
        <div className="flex items-center gap-6 text-white/80">
          <span className="flex items-center gap-2">
            <img src={locationIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Deliver to 423651
          </span>
          <span className="flex items-center gap-2">
            <img src={truckIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            Track your order
          </span>
          <span className="flex items-center gap-2">
            <img src={offerIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
            All Offers
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
