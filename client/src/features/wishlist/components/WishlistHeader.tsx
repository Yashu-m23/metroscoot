import heartIconUrl from '@/assets/icons/heart.svg';

interface WishlistHeaderProps {
  itemCount: number;
  onClearAll: () => void;
  disableClear: boolean;
}

export const WishlistHeader = ({ itemCount, onClearAll, disableClear }: WishlistHeaderProps) => {
  return (
    <div className="flex flex-col gap-3 border-b border-border px-6 pb-3 pt-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img src={heartIconUrl} alt="" aria-hidden="true" className="h-8 w-8" />
          <h1 className="text-2xl font-semibold text-text-primary">My Wishlist</h1>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          disabled={disableClear}
          className="rounded-[8px] px-3 py-1.5 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:text-text-tertiary disabled:hover:bg-transparent"
        >
          Clear All
        </button>
      </div>
      <p className="text-sm text-text-tertiary">{itemCount} items in your wishlist</p>
    </div>
  );
};

export default WishlistHeader;
