import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Sign In Page Object
 */
export class SignInPage extends BasePage {
  private readonly heading: Locator = this.page.getByRole('heading', { name: 'ShopHub' });
  private readonly subtitle: Locator = this.page.getByText(
    'Welcome back! Please sign in to continue.'
  );
  private readonly emailInput: Locator = this.page.getByLabel('Email Address');
  private readonly passwordInput: Locator = this.page.getByRole('textbox', {
    name: 'Password',
    exact: true,
  });
  private readonly signInButton: Locator = this.page.getByRole('button', { name: 'Sign In' });
  private readonly emailError: Locator = this.page.getByText(
    'Please enter a valid email address'
  );
  private readonly togglePasswordButton: Locator = this.page
    .getByRole('button', {
      name: 'Show password',
    })
    .first();

  async goto() {
    await super.goto('/#/signin');
  }

  async shouldBeVisible() {
    await expect(this.heading).toBeVisible();
    await expect(this.subtitle).toBeVisible();
  }

  async shouldHaveDisabledButton() {
    await expect(this.signInButton).toBeDisabled();
  }

  async fillForm() {
    await this.emailInput.fill('john@example.com');
    await this.passwordInput.fill('password123');
  }

  async fillInvalidEmail() {
    await this.emailInput.fill('rajat');
  }

  async shouldEnableButton() {
    await expect(this.signInButton).toBeEnabled();
  }

  async togglePasswordVisibility() {
    await this.togglePasswordButton.click();
  }

  async shouldHavePasswordType(type: 'password' | 'text') {
    await expect(this.passwordInput).toHaveAttribute('type', type);
  }

  async shouldShowEmailError() {
    await expect(this.emailError).toBeVisible();
  }
}
