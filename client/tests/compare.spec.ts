import { test, expect } from '@playwright/test';
import { ComparePage } from './pages';

test.describe('Compare Page', () => {
  test('compare page displays correctly', async ({ page }) => {
    const comparePage = new ComparePage(page);
    await comparePage.goto();
    await comparePage.assertLoaded();

    await expect(comparePage.addToCartButtons).toHaveCount(3);
    await expect(comparePage.highlightToggle).toBeChecked();
  });

  test('highlight toggle controls row highlighting', async ({ page }) => {
    const comparePage = new ComparePage(page);
    await comparePage.goto();

    const highlightedRow = page.getByText('Processor').first().locator('..');
    await expect(highlightedRow).toHaveClass(/bg-\[#FFF7E6\]/);

    await comparePage.highlightToggle.uncheck();
    await expect(highlightedRow).not.toHaveClass(/bg-\[#FFF7E6\]/);
  });
});
