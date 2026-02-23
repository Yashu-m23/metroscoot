import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import avatarUrl from '@/assets/icons/avatar.svg';
import heartIconUrl from '@/assets/icons/heart.svg';
import cartIconUrl from '@/assets/icons/cart.svg';
import { Badge, SearchInput } from '@/design-system';
import { SearchDropdown } from './SearchDropdown';

export const HeaderBar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const [searchValue, setSearchValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="flex min-h-[42px] flex-col gap-4 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
      <div className="hidden lg:block" />
      <div className="relative w-full lg:w-[576px] lg:justify-self-center">
        <SearchInput
          placeholder="Search products..."
          value={searchValue}
          onChange={event => setSearchValue(event.target.value)}
          onFocus={() => setIsDropdownOpen(true)}
        />
        <SearchDropdown
          isOpen={isDropdownOpen}
          onSelect={value => setSearchValue(value)}
          onClose={() => setIsDropdownOpen(false)}
          inputValue={searchValue}
        />
      </div>
      <div className="z-10 flex items-center gap-6 lg:justify-self-end">
        <button
          type="button"
          aria-label="Profile"
          className="cursor-pointer"
          onClick={() => {
            // placeholder
          }}
        >
          <img src={avatarUrl} alt="User" className="h-10 w-10 rounded-full" />
        </button>
        <button
          type="button"
          className="relative cursor-pointer"
          aria-label="Wishlist"
          onClick={() => {
            // placeholder
          }}
        >
          <img src={heartIconUrl} alt="" aria-hidden="true" className="h-5 w-5" />
          {isGuest ? null : (
            <span className="absolute -right-3 -top-3">
              {/* TODO: Replace hardcoded counts with dynamic values once API is wired. */}
              <Badge value={1} className="bg-red-500" />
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
          {isGuest ? null : (
            <span className="absolute -right-3 -top-3">
              <Badge value={1} className="bg-primary" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default HeaderBar;
