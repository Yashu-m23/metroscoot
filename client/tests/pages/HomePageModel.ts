import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePageModel';

/**
 * Home Page Object
 */
export class HomePage extends BasePage {
  private readonly searchInput: Locator = this.page.getByPlaceholder('Search products...');
  private readonly featuredHeading: Locator = this.page.getByRole('heading', {
    name: 'Featured Products',
  });
  private readonly sidebarHeading: Locator = this.page
    .getByText('Categories', { exact: true })
    .first();
  private readonly viewAllFeatured: Locator = this.page
    .getByRole('link', { name: 'View All' })
    .first();

  async goto() {
    await super.goto('/');
  }

  async shouldBeVisible() {
    await expect(this.searchInput).toBeVisible();
    await expect(this.featuredHeading).toBeVisible();
    await expect(this.sidebarHeading).toBeVisible();
  }

  async clickViewAllFeatured() {
    await this.viewAllFeatured.click();
  }
}
