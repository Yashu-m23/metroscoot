import { test, expect } from '@playwright/test';
import {
  routeStations,
  routeScooters,
  routeCurrentRide,
  mockScooters,
  setAuth,
} from '../../utils/mockApi';

test('Station Map → Scooter List → Battery check → Unlock initiation', async ({ page }) => {
  await setAuth(page);
  await routeStations(page);
  await routeScooters(page);
  await routeCurrentRide(page, null);

  await page.goto('/#/explore');
  await page.getByTestId('header-station-select').click();
  await page.getByRole('menuitem').first().click();

  await page.getByTestId('scooter-row').nth(1).click();
  await expect(page.getByText(/Battery too low/i)).toBeVisible();
  await expect(page.getByTestId('unlock-btn')).toBeDisabled();

  await page.getByTestId('scooter-row').nth(2).click();
  await expect(page.getByTestId('unlock-btn')).toBeEnabled();
  await page.getByTestId('unlock-btn').click();
  await expect(page.getByTestId('access-key-input')).toBeVisible();

  expect(mockScooters.length).toBeGreaterThan(0);
});
