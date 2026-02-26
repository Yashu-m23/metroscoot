import { test, expect } from '@playwright/test';
import {
  routeStations,
  routeCurrentRide,
  routeRideById,
  buildRide,
  setAuth,
} from '../../utils/mockApi';

test('Geo-fence → Out-of-bounds warning → Session impact', async ({ page }) => {
  await setAuth(page);
  const activeRide = buildRide({ status: 'ACTIVE' });
  await routeStations(page);
  await routeCurrentRide(page, activeRide);
  await routeRideById(page, activeRide);

  await page.addInitScript(() => {
    const start = new Date(Date.now() - 70_000).toISOString();
    window.localStorage.setItem('metroscoot:ride:99:geofence_start', start);
  });

  await page.goto('/#/my-ride');

  await expect(page.getByText(/Out of bounds/i)).toBeVisible();
  await expect(page.getByText(/Return within/i)).toBeVisible();
  await expect(page.getByTestId('end-btn')).toBeDisabled();
});
