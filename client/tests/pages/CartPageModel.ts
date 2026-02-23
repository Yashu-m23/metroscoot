import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePageModel';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get title() {
    return this.page.getByRole('heading', { name: 'Shopping Cart' });
  }

  get qtyValue() {
    return this.page.getByText('1', { exact: true }).first();
  }

  get incrementButton() {
    return this.page.getByRole('button', { name: '+' });
  }

  get couponInput() {
    return this.page.getByLabel('Coupon code');
  }

  get applyCouponButton() {
    return this.page.getByRole('button', { name: 'Apply' });
  }

  get couponChipWelcome() {
    return this.page.getByRole('button', { name: 'WELCOME20' });
  }

  get couponChipWcm() {
    return this.page.getByRole('button', { name: 'WCM10' });
  }

  get couponSuccessBanner() {
    return this.page.getByText('Coupon applied successfully!');
  }

  get couponErrorAlert() {
    return this.page.getByText('Invalid coupon code');
  }

  get couponFirstOrderAlert() {
    return this.page.getByText('WCM10 is valid only for first orders');
  }

  get couponDiscountRow() {
    return this.page.getByText('Coupon Discount');
  }

  get removeCouponButton() {
    return this.page.getByRole('button', { name: 'Remove coupon' });
  }

  async goto() {
    await super.goto('/#/cart');
  }

  async assertLoaded() {
    await expect(this.title).toBeVisible();
  }
}
