import { useCallback, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import avatarUrl from '@/assets/icons/avatar.svg';
import heartIconUrl from '@/assets/icons/heart.svg';
import cartIconUrl from '@/assets/icons/cart.svg';
import { Badge, SearchInput } from '@/design-system';
import { SearchDropdown } from './SearchDropdown';
import { getAuthToken } from '@/utils/authToken';
import { getUserName } from '@/utils/userProfile';
import { useCartQuery } from '@/features/cart/hooks';
import { useWishlistQuery } from '@/features/wishlist/hooks';
import { useWishlistStore } from '@/stores/wishlistStore';
import { getRecentSearches } from '@/utils/recentSearches';

export const HeaderBar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const [searchValue, setSearchValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isLoggedIn = Boolean(getAuthToken());
  const recentSearches = getRecentSearches();
  const cartQuery = useCartQuery(!isGuest && isLoggedIn);
  const wishlistQuery = useWishlistQuery(!isGuest && isLoggedIn);
  const localWishlistItems = useWishlistStore(state => state.items);
  const cartCount = useMemo(() => {
    if (!cartQuery.data) return 0;
    return cartQuery.data.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartQuery.data]);
  const wishlistCount = useMemo(
    () => (wishlistQuery.data?.length ?? 0) + localWishlistItems.length,
    [localWishlistItems.length, wishlistQuery.data]
  );
  const userInitial = useMemo(() => {
    const name = getUserName();
    if (!name) return '';
    return name.trim().charAt(0).toUpperCase();
  }, []);

  const submitSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      const params = new URLSearchParams();
      params.set('q', trimmed);
      if (isGuest) {
        params.set('guest', '1');
      }
      navigate(`/search?${params.toString()}`);
      setIsDropdownOpen(false);
    },
    [isGuest, navigate]
  );

  return (
    <div className="flex min-h-[42px] flex-col gap-4 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
      <div className="hidden lg:block" />
      <div className="relative w-full lg:w-[576px] lg:justify-self-center">
        <SearchInput
          placeholder="Search products..."
          value={searchValue}
          onChange={event => setSearchValue(event.target.value)}
          onFocus={() => setIsDropdownOpen(true)}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              submitSearch(searchValue);
            }
          }}
        />
        <SearchDropdown
          isOpen={isDropdownOpen}
          onSelect={value => {
            setSearchValue(value);
            submitSearch(value);
          }}
          onClose={() => setIsDropdownOpen(false)}
          inputValue={searchValue}
          recentSearches={recentSearches}
        />
      </div>
      <div className="z-10 flex items-center gap-6 lg:justify-self-end">
        <button
          type="button"
          aria-label="Profile"
          className="cursor-pointer"
          onClick={() => {
            if (!isLoggedIn) {
              navigate('/signup');
            }
          }}
        >
          {isLoggedIn && userInitial ? (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              {userInitial}
            </span>
          ) : (
            <img src={avatarUrl} alt="User" className="h-10 w-10 rounded-full" />
          )}
        </button>
        <button
          type="button"
          className="relative cursor-pointer"
          aria-label="Wishlist"
          onClick={() => {
            if (isGuest) {
              navigate('/wishlist?guest=1');
            } else {
              navigate('/wishlist');
            }
          }}
        >
          <img src={heartIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
          {isGuest || wishlistCount === 0 ? null : (
            <span className="absolute -right-3 -top-3">
              <Badge value={wishlistCount} className="bg-red-500" />
            </span>
          )}
        </button>
        <button
          type="button"
          className="relative cursor-pointer"
          aria-label="Cart"
          onClick={() => {
            navigate(isGuest ? '/guest-cart' : '/cart');
          }}
        >
          <img src={cartIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
          {isGuest || cartCount === 0 ? null : (
            <span className="absolute -right-3 -top-3">
              <Badge value={cartCount} className="bg-primary" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default HeaderBar;
