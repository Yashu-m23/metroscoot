import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Sign Up Page Object
 */
export class SignUpPage extends BasePage {
  private readonly heading: Locator = this.page.getByRole('heading', { name: 'ShopHub' });
  private readonly subtitle: Locator = this.page.getByText('Create your account to get started.');
  private readonly fullNameInput: Locator = this.page.getByLabel('Full Name');
  private readonly emailInput: Locator = this.page.getByLabel('Email Address');
  private readonly passwordInput: Locator = this.page.getByRole('textbox', {
    name: 'Password',
    exact: true,
  });
  private readonly confirmPasswordInput: Locator = this.page.getByRole('textbox', {
    name: 'Confirm Password',
  });
  private readonly confirmPasswordError: Locator = this.page.getByText('Passwords do not match');
  private readonly createAccountButton: Locator = this.page.getByRole('button', {
    name: 'Create Account',
  });
  private readonly togglePasswordButton: Locator = this.page
    .getByRole('button', {
      name: 'Show password',
    })
    .first();

  async goto() {
    await super.goto('/#/signup');
  }

  async shouldBeVisible() {
    await expect(this.heading).toBeVisible();
    await expect(this.subtitle).toBeVisible();
  }

  async shouldHaveDisabledButton() {
    await expect(this.createAccountButton).toBeDisabled();
  }

  async fillForm() {
    await this.fullNameInput.fill('John Doe');
    await this.emailInput.fill('john@example.com');
    await this.passwordInput.fill('password123');
    await this.confirmPasswordInput.fill('password123');
  }

  async fillMismatchedConfirmPassword() {
    await this.passwordInput.fill('password123');
    await this.confirmPasswordInput.fill('password124');
  }

  async shouldEnableButton() {
    await expect(this.createAccountButton).toBeEnabled();
  }

  async togglePasswordVisibility() {
    await this.togglePasswordButton.click();
  }

  async shouldHavePasswordType(type: 'password' | 'text') {
    await expect(this.passwordInput).toHaveAttribute('type', type);
  }

  async shouldShowConfirmPasswordError() {
    await expect(this.confirmPasswordError).toBeVisible();
  }
}
