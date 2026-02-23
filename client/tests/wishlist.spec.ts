import { test, expect } from '@playwright/test';
import { HomePage, WishlistPage } from './pages';

test.describe('Wishlist Page', () => {
  test('wishlist icon navigates to wishlist page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const wishlist = new WishlistPage(page);
    await wishlist.clickWishlistIcon();

    await expect(page).toHaveURL(/\/wishlist/);
  });

  test('guest users see sign-in empty state', async ({ page }) => {
    const wishlist = new WishlistPage(page);
    await wishlist.goto();

    await wishlist.assertGuestState();
    await wishlist.clickSignIn();
    await expect(page).toHaveURL(/\/signin/);
  });
});
