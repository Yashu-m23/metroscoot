import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Home Page Object
 *
 */
export class HomePage extends BasePage {
  /** "Proceed to Showcase" navigation button */
  private readonly showcaseButton: Locator = this.page.getByRole('button', {
    name: 'Proceed to Showcase',
  });

  /** "Proceed to Demo" navigation button */
  private readonly demoButton: Locator = this.page.getByRole('button', { name: 'Proceed to Demo' });

  // ── Actions ──────────────────────────────────────────────

  async goto() {
    await super.goto('/');
  }

  async navigateToDemo() {
    await this.demoButton.click();
  }

  async navigateToShowcase() {
    await this.showcaseButton.click();
  }

  // ── Assertions ───────────────────────────────────────────

  async shouldBeVisible() {
    await expect(this.showcaseButton).toBeVisible();
    await expect(this.demoButton).toBeVisible();
  }

  async shouldHaveButtonsEnabled() {
    await expect(this.showcaseButton).toBeEnabled();
    await expect(this.demoButton).toBeEnabled();
  }
}
