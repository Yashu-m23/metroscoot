import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Demo Page Object
 *
 * Maps the Demo feature page: header, product list, loading/error states.
 */
export class DemoPage extends BasePage {
  /** Page heading — contains "Demo" in a styled span + " Page" */
  private readonly heading: Locator = this.page.getByRole('heading', { name: 'Demo Page' });

  /** Subtitle describing the feature */
  private readonly description: Locator = this.page.getByText(
    'Simple feature demonstrating clean architecture'
  );

  /** Products section heading */
  private readonly productsHeading: Locator = this.page.getByRole('heading', {
    name: 'Products Data',
  });

  /** Refetch button inside the products section */
  private readonly refetchButton: Locator = this.page.getByRole('button', { name: 'Refetch' });

  /** Loading indicator text */
  private readonly loadingText: Locator = this.page.getByText('Loading products...');

  /** Error message (partial match) */
  private readonly errorText: Locator = this.page.getByText('Error:');

  /** Empty state message */
  private readonly emptyText: Locator = this.page.getByText('No products data available');

  // ── Actions ──────────────────────────────────────────────

  async goto() {
    await super.goto('/#/demo');
  }

  async refetch() {
    await this.refetchButton.click();
  }

  // ── Assertions ───────────────────────────────────────────

  async shouldBeVisible() {
    await expect(this.heading).toBeVisible();
    await expect(this.description).toBeVisible();
  }

  async shouldShowProducts() {
    await expect(this.productsHeading).toBeVisible();
  }

  async shouldShowLoading() {
    await expect(this.loadingText).toBeVisible();
  }

  async shouldShowError() {
    await expect(this.errorText).toBeVisible();
  }
}
