import { test, expect } from '@playwright/test';
import { CartPage } from './pages';

test.describe('Cart Page', () => {
  test('cart page displays and qty updates totals', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.assertLoaded();

    const subtotal = page.getByTestId('cart-subtotal');
    await expect(subtotal).toBeVisible();

    await cartPage.incrementButton.click();
    await expect(page.getByTestId('cart-subtotal')).toHaveText('$4299.98');
  });

  test('coupon chip fills input', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.couponChipWelcome.click();
    await expect(cartPage.couponInput).toHaveValue('WELCOME20');
  });

  test('apply WELCOME20 shows success and discount row', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.couponChipWelcome.click();
    await cartPage.applyCouponButton.click();

    await expect(cartPage.couponSuccessBanner).toBeVisible();
    await expect(cartPage.couponDiscountRow).toBeVisible();
  });

  test('invalid coupon shows error alert', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.couponInput.fill('INVALID');
    await cartPage.applyCouponButton.click();

    await expect(cartPage.couponErrorAlert).toBeVisible();
  });

  test('WCM10 requires first order', async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('orderCount', '2');
    });
    const cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.couponInput.fill('WCM10');
    await cartPage.applyCouponButton.click();

    await expect(cartPage.couponFirstOrderAlert).toBeVisible();
  });
});
