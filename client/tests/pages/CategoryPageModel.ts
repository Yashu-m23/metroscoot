import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Category Page Object
 */
export class CategoryPage extends BasePage {
  private readonly heading: Locator = this.page.getByRole('heading', { name: /Category:/ });

  async shouldBeVisible() {
    await expect(this.heading).toBeVisible();
  }
}
