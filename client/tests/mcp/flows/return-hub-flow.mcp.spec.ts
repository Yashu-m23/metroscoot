import { test, expect } from '@playwright/test';
import {
  routeStations,
  routeCurrentRide,
  routeRideById,
  routeRideActions,
  routeReceipts,
  buildRide,
  setAuth,
} from '../../utils/mockApi';

test('Return to Metro Hub → Deposit Release → Receipt', async ({ page }) => {
  await setAuth(page);
  const activeRide = buildRide({ status: 'ACTIVE' });
  await routeStations(page);
  await routeCurrentRide(page, activeRide);
  await routeRideById(page, activeRide);
  await routeRideActions(page);
  await routeReceipts(page, activeRide);

  await page.addInitScript(() => {
    const start = new Date(Date.now() - 70_000).toISOString();
    window.localStorage.setItem('metroscoot:ride:99:geofence_start', start);
  });

  await page.goto('/#/my-ride');
  await expect(page.getByText(/Return to Metro Hub to end the ride/i)).toBeVisible();
  await expect(page.getByTestId('end-btn')).toBeDisabled();

  await page.evaluate(() => {
    window.localStorage.setItem('metroscoot:ride:99:geofence_done', 'true');
  });
  await page.reload();

  await expect(page.getByTestId('end-btn')).toBeEnabled();
  await page.getByTestId('end-btn').click();
  await page.getByTestId('confirm-end-btn').click();
  await expect(page).toHaveURL(/\/receipts/);
});
