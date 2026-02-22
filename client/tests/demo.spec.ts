import { test } from '@playwright/test';
import { DemoPage } from './pages';

/**
 * Demo Page Smoke Test
 */

test('demo page displays correctly', async ({ page }) => {
  const demo = new DemoPage(page);
  await demo.goto();
  await demo.shouldBeVisible();
});
