import { test, expect } from '@playwright/test';
import {
  routeStations,
  routeCurrentRide,
  routeRideById,
  buildRide,
  setAuth,
} from '../../utils/mockApi';

test('Active Ride → Billing meter → Distance tracker', async ({ page }) => {
  await setAuth(page);
  const activeRide = buildRide({ status: 'ACTIVE' });
  await routeStations(page);
  await routeCurrentRide(page, activeRide);
  await routeRideById(page, activeRide);

  await page.goto('/#/my-ride');

  await expect(page.getByText('ACTIVE', { exact: true })).toBeVisible();
  await expect(page.getByText('₹30.00', { exact: true })).toBeVisible();
  await expect(page.getByText(/km/)).toBeVisible();
});
