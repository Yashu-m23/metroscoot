import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Category Page Object
 */
export class CategoryPage extends BasePage {
  private readonly heading: Locator = this.page.getByRole('heading', {
    name: /^Explore /,
    level: 1,
  });

  async shouldBeVisible() {
    await expect(this.heading).toBeVisible();
  }
}
