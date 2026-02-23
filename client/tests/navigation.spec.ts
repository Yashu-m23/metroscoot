import { test, expect } from '@playwright/test';
import { HomePage } from './pages';

/**
 * Home Navigation Test Suite
 */

test.describe('Home page', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test('home page displays key sections', async () => {
    await home.shouldBeVisible();
  });

  test('featured view all navigates to products page', async ({ page }) => {
    await home.clickViewAllFeatured();

    await expect(page).toHaveURL(/\/products/);
  });
});
