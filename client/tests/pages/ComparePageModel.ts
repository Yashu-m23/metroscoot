import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePageModel';

export class ComparePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get title() {
    return this.page.getByRole('heading', { name: 'Compare Laptops' });
  }

  get addToCartButtons() {
    return this.page.getByRole('button', { name: 'Add to Cart' });
  }

  get highlightToggle() {
    return this.page.getByLabel('Highlighted rows show differences');
  }

  async goto() {
    await super.goto('/#/compare');
  }

  async assertLoaded() {
    await expect(this.title).toBeVisible();
  }
}
