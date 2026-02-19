import { test, expect } from '@playwright/test';
import { HomePage, DemoPage } from './pages';

/**
 * Navigation Test Suite
 *
 * Tests cover the core user journey: Home → Demo page.
 * Each test focuses on a single behaviour (Arrange → Act → Assert).
 */

test.describe('Home → Demo navigation', () => {
  let home: HomePage;
  let demo: DemoPage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    demo = new DemoPage(page);
    await home.goto();
  });

  test('home page displays both navigation buttons', async () => {
    await home.shouldBeVisible();
    await home.shouldHaveButtonsEnabled();
  });

  test('clicking "Proceed to Demo" navigates to the demo page', async ({ page }) => {
    await home.navigateToDemo();

    await expect(page).toHaveURL(/\/demo/);
    await demo.shouldBeVisible();
  });

  test('demo page shows the products section after loading', async ({ page }) => {
    await home.navigateToDemo();
    await expect(page).toHaveURL(/\/demo/);

    await demo.shouldShowProducts();
  });

  test('browser back button returns to the home page', async ({ page }) => {
    await home.navigateToDemo();
    await expect(page).toHaveURL(/\/demo/);

    await page.goBack();

    await expect(page).not.toHaveURL(/\/demo/);
    await home.shouldBeVisible();
  });

  test('browser forward button returns to the demo page', async ({ page }) => {
    await home.navigateToDemo();
    await expect(page).toHaveURL(/\/demo/);

    await page.goBack();
    await home.shouldBeVisible();

    await page.goForward();

    await expect(page).toHaveURL(/\/demo/);
    await demo.shouldBeVisible();
  });
});
