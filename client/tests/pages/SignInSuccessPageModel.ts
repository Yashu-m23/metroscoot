import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Sign In Success Page Object
 */
export class SignInSuccessPage extends BasePage {
  private readonly heading: Locator = this.page.getByRole('heading', { name: 'Welcome Back!' });
  private readonly subtitle: Locator = this.page.getByText(
    "You've successfully signed in to ShopHub"
  );

  async goto() {
    await super.goto('/#/signin-success');
  }

  async shouldBeVisible() {
    await expect(this.heading).toBeVisible();
    await expect(this.subtitle).toBeVisible();
  }
}
