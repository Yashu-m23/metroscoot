import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Product Detail Page Object (PDP)
 */
export class ProductPage extends BasePage {
  private readonly title: Locator = this.page.locator('h1', {
    hasText: /Dell XPS 15/i,
  });
  private readonly price: Locator = this.page.getByText(/\$1,?899\.99/);
  private readonly notifyButton: Locator = this.page.getByRole('button', {
    name: /Notify Me When Available/i,
  });
  private readonly addToCartButton: Locator = this.page.getByRole('button', {
    name: /Add to Cart/i,
  });
  private readonly buyNowButton: Locator = this.page.getByRole('button', {
    name: /Buy Now/i,
  });
  private readonly signInToast: Locator = this.page.getByTestId('sign-in-toast');
  private readonly signInPrompt: Locator = this.signInToast.getByText(
    /Please sign in to add items to your cart/i
  );
  private readonly signInLink: Locator = this.signInToast.getByRole('button', {
    name: 'Sign In',
    exact: true,
  });
  private readonly reviewsSection: Locator = this.page.getByRole('heading', {
    name: /Customer Reviews/i,
  });
  private readonly recentlyViewed: Locator = this.page.getByRole('heading', {
    name: /Recently Viewed/i,
  });

  async gotoOutOfStock() {
    await super.goto('/#/product/dell-xps-15?stock=out');
  }

  async gotoInStock() {
    await super.goto('/#/product/dell-xps-15?stock=in');
  }

  async gotoGuestInStock() {
    await super.goto('/#/product/dell-xps-15?stock=in&guest=1');
  }

  async shouldShowOutOfStock() {
    await expect(this.title).toBeVisible();
    await expect(this.price).toBeVisible();
    await expect(this.notifyButton).toBeVisible();
    await expect(this.addToCartButton).toBeHidden();
    await expect(this.reviewsSection).toBeHidden();
    await expect(this.recentlyViewed).toBeHidden();
  }

  async shouldShowInStock() {
    await expect(this.title).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
    await expect(this.reviewsSection).toBeVisible();
    await expect(this.recentlyViewed).toBeVisible();
  }

  async openGuestAddToCartPrompt() {
    await this.addToCartButton.click();
    await expect(this.signInPrompt).toBeVisible();
  }

  async openGuestBuyNowPrompt() {
    await this.buyNowButton.click();
    await expect(this.signInPrompt).toBeVisible();
  }

  async shouldShowSignInPrompt() {
    await expect(this.signInPrompt).toBeVisible();
    await expect(this.signInLink).toBeVisible();
  }
}
