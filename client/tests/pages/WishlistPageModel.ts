import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

export class WishlistPage extends BasePage {
  private readonly heading: Locator = this.page.getByRole('heading', { name: 'My Wishlist' });
  private readonly signInButton: Locator = this.page.getByRole('button', { name: 'Sign In' });
  private readonly wishlistButton: Locator = this.page.getByRole('button', { name: 'Wishlist' });

  async goto() {
    await super.goto('/#/wishlist');
  }

  async assertLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async assertGuestState() {
    await expect(this.signInButton).toBeVisible();
  }

  async clickSignIn() {
    await this.signInButton.click();
  }

  async clickWishlistIcon() {
    await this.wishlistButton.click();
  }
}
