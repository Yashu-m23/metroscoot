import { test } from '@playwright/test';
import { ProductPage } from './pages';

/**
 * PDP Smoke Tests
 */

test.describe('Product Detail Page', () => {
  test('out of stock page displays correctly', async ({ page }) => {
    const pdp = new ProductPage(page);
    await pdp.gotoOutOfStock();
    await pdp.shouldShowOutOfStock();
  });

  test('in stock page displays correctly', async ({ page }) => {
    const pdp = new ProductPage(page);
    await pdp.gotoInStock();
    await pdp.shouldShowInStock();
  });

  test('guest add to cart prompts sign in', async ({ page }) => {
    const pdp = new ProductPage(page);
    await pdp.gotoGuestInStock();
    await pdp.openGuestAddToCartPrompt();
    await pdp.shouldShowSignInPrompt();
  });

  test('guest buy now prompts sign in', async ({ page }) => {
    const pdp = new ProductPage(page);
    await pdp.gotoGuestInStock();
    await pdp.openGuestBuyNowPrompt();
    await pdp.shouldShowSignInPrompt();
  });
});
