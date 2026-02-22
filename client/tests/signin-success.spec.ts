import { test } from '@playwright/test';
import { SignInSuccessPage } from './pages';

/**
 * Sign In Success Test Suite
 */

test.describe('Sign In Success', () => {
  let successPage: SignInSuccessPage;

  test.beforeEach(async ({ page }) => {
    successPage = new SignInSuccessPage(page);
    await successPage.goto();
  });

  test('page displays correctly on load', async () => {
    await successPage.shouldBeVisible();
  });
});
