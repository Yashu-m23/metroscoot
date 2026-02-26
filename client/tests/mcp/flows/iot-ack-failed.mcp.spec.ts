import { test, expect } from '@playwright/test';
import { routeStations, routeScooters, routeCurrentRide, setAuth } from '../../utils/mockApi';

const mockAckFailureScooters = [
  { id: 'SCOOTER_03_10', station_id: 1, battery_percent: 62, status: 'AVAILABLE' },
  { id: 'SCOOTER_03_11', station_id: 1, battery_percent: 48, status: 'AVAILABLE' },
  { id: 'SCOOTER_03_12', station_id: 1, battery_percent: 72, status: 'AVAILABLE' },
];

test('Unlock → IoT ACK failed (SCOOTER_03_12)', async ({ page }) => {
  await page.addInitScript(() => {
    const originalNow = Date.now;
    (window as { __timeOffset?: number }).__timeOffset = 0;
    Date.now = () => originalNow() + ((window as { __timeOffset?: number }).__timeOffset ?? 0);
  });

  await setAuth(page);
  await routeStations(page);
  await routeScooters(page, mockAckFailureScooters);
  await routeCurrentRide(page, null);

  await page.route('**/rides/unlock', route => {
    route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        ride: {
          id: 99,
          user_id: 1,
          scooter_id: 'SCOOTER_03_12',
          station_id: 1,
          status: 'UNLOCKING',
          unlock_deadline: new Date(Date.now() + 30_000).toISOString(),
        },
      }),
    });
  });

  await page.goto('/#/explore');
  await page.getByTestId('header-station-select').click();
  await page.getByRole('menuitem').first().click();

  await page.getByTestId('scooter-row').filter({ hasText: 'SCOOTER_03_12' }).first().click();

  await page.getByTestId('unlock-btn').click();
  await page.getByTestId('access-key-input').fill('1234');
  await page.getByTestId('verify-unlock').click();

  await expect(page.getByText(/Waiting for scooter confirmation/i)).toBeVisible();

  await page.evaluate(() => {
    (window as { __timeOffset?: number }).__timeOffset = 31_000;
  });
  await page.waitForTimeout(1100);

  await expect(page.getByText(/IoT ACK failed\./i)).toBeVisible();
  await expect(page.getByRole('button', { name: 'OK' })).toBeDisabled();
});
