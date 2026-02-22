import { test, expect } from '@playwright/test';
import { HomePage, CategoryPage } from './pages';

/**
 * Home Navigation Test Suite
 */

test.describe('Home page', () => {
  let home: HomePage;
  let category: CategoryPage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    category = new CategoryPage(page);
    await home.goto();
  });

  test('home page displays key sections', async () => {
    await home.shouldBeVisible();
  });

  test('featured view all navigates to category page', async ({ page }) => {
    await home.clickViewAllFeatured();

    await expect(page).toHaveURL(/\/category\/featured/);
    await category.shouldBeVisible();
  });
});
