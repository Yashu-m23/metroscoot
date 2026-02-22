import { test, expect } from '@playwright/test';
import { BasePage } from './pages';

/**
 * Showcase Page Smoke Test
 */

test('showcase page displays correctly', async ({ page }) => {
  const base = new BasePage(page);
  await base.goto('/#/showcase');
  await expect(page.getByRole('heading', { name: /Build faster/i })).toBeVisible();
  await expect(page.getByText('Component Library')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Buttons/i })).toBeVisible();
});
