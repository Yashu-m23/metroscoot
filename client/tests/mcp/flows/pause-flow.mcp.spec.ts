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

test('Ride Pause → Resume', async ({ page }) => {
  await setAuth(page);
  const activeRide = buildRide({ status: 'ACTIVE' });
  await routeStations(page);
  await routeCurrentRide(page, activeRide);
  await routeRideById(page, activeRide);
  await routeRideActions(page);

  await page.goto('/#/my-ride');

  await page.getByTestId('pause-btn').click();
  await expect(page.getByText(/Ride Paused/i)).toBeVisible();
  await page.getByTestId('resume-btn').click();
  await expect(page.getByText('ACTIVE')).toBeVisible();
});

test('Ride Pause → Auto-end after 10 min', async ({ page }) => {
  await setAuth(page);
  const pausedRide = buildRide({ status: 'PAUSED' });
  await routeStations(page);
  await routeCurrentRide(page, pausedRide);
  await routeRideById(page, pausedRide);
  await routeRideActions(page);
  await routeReceipts(page, pausedRide);

  await page.addInitScript(() => {
    const started = new Date(Date.now() - 601_000).toISOString();
    window.localStorage.setItem('metroscoot:ride:99:pause_started_at_iso', started);
  });

  await page.goto('/#/my-ride');
  await expect(page).toHaveURL(/\/receipts/, { timeout: 10000 });
});
