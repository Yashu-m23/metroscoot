import heartIconUrl from '@/assets/icons/heart.svg';

interface WishlistEmptyStateProps {
  mode: 'guest' | 'empty';
  onPrimaryAction: () => void;
}

export const WishlistEmptyState = ({ mode, onPrimaryAction }: WishlistEmptyStateProps) => {
  const content =
    mode === 'guest'
      ? {
          title: 'Sign in to view your wishlist',
          description: 'Create an account or sign in to save items for later.',
          cta: 'Sign In',
        }
      : {
          title: 'Your Wishlist is Empty',
          description: 'Browse products and tap the heart to save them here.',
          cta: 'Continue Shopping',
        };

  return (
    <div className="flex min-h-[520px] w-full items-center justify-center px-4">
      <div className="w-full max-w-[752px] rounded-[12px] border border-border bg-white px-6 py-12 text-center shadow-sm">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FDECEC]">
          <img src={heartIconUrl} alt="" aria-hidden="true" className="h-10 w-10" />
        </div>
        <h2 className="mt-6 text-[28px] font-semibold text-text-primary">{content.title}</h2>
        <p className="mt-3 text-base text-text-tertiary">{content.description}</p>
        <button
          type="button"
          onClick={onPrimaryAction}
          className="mt-8 h-12 min-w-[200px] rounded-[8px] bg-primary px-8 text-base font-semibold text-white"
        >
          {content.cta}
        </button>
      </div>
    </div>
  );
};

export default WishlistEmptyState;
