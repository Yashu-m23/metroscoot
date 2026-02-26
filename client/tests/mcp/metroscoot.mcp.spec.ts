import { test, expect } from '@playwright/test';

const mockStations = [
  { id: 1, name: 'Metro Hub A', latitude: 12.0, longitude: 77.0, hub_radius_meters: 400 },
  { id: 2, name: 'Metro Hub B', latitude: 12.1, longitude: 77.1, hub_radius_meters: 400 },
  { id: 3, name: 'Metro Hub C', latitude: 12.2, longitude: 77.2, hub_radius_meters: 400 },
];

const mockScooters = [
  { id: 'SCOOTER_01', station_id: 1, battery_percent: 80, status: 'AVAILABLE' },
  { id: 'SCOOTER_02', station_id: 1, battery_percent: 55, status: 'AVAILABLE' },
];

const activeRide = {
  ride: {
    id: 99,
    user_id: 1,
    scooter_id: 'SCOOTER_01',
    station_id: 1,
    status: 'ACTIVE',
    deposit_blocked: true,
    started_at: new Date().toISOString(),
    paused_at: null,
    total_pause_seconds: 0,
    ended_at: null,
    total_duration_seconds: 120,
    total_cost: 30,
    total_distance_meters: 0,
    current_cost: 30,
  },
};

const unlockingRide = {
  ride: {
    id: 99,
    user_id: 1,
    scooter_id: 'SCOOTER_01',
    station_id: 1,
    status: 'UNLOCKING',
    deposit_blocked: true,
    unlock_deadline: new Date(Date.now() + 30_000).toISOString(),
  },
};

test.beforeEach(async ({ page }) => {
  let rideActive = false;
  let rideUnlocking = false;
  await page.addInitScript(() => {
    window.sessionStorage.setItem('auth_token', 'test-token');
  });

  await page.route('**/stations', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockStations),
    });
  });

  await page.route('**/stations/1/scooters**', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockScooters),
    });
  });

  await page.route('**/rides/current', route => {
    let body = { ride: null };
    if (rideActive) {
      body = activeRide;
    } else if (rideUnlocking) {
      body = unlockingRide;
    }
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });

  await page.route('**/rides/unlock', route => {
    rideUnlocking = true;
    route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify(unlockingRide),
    });
  });

  await page.route('**/rides/99/confirm-unlock', route => {
    rideUnlocking = false;
    rideActive = true;
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(activeRide),
    });
  });

  await page.route('**/rides/99', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(activeRide.ride),
    });
  });

  await page.route('**/rides/99/pause', route => route.fulfill({ status: 200, body: '{}' }));
  await page.route('**/rides/99/resume', route => route.fulfill({ status: 200, body: '{}' }));
  await page.route('**/rides/99/end', route => {
    rideActive = false;
    route.fulfill({ status: 200, body: '{}' });
  });

  await page.route('**/rides/receipts', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ rides: [activeRide.ride], total: 1 }),
    });
  });
  await page.route('**/rides/summary', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ total_rides: 1, total_spent: 30, total_distance_meters: 0 }),
    });
  });
});

test('full flow: Home -> Explore -> Unlock -> My Ride -> End -> Receipts', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Start a Ride' })).toBeVisible();
  await page.getByRole('button', { name: 'Start a Ride' }).click();

  await expect(page).toHaveURL(/\/explore/);

  await page.getByTestId('header-station-select').click();
  await page.getByRole('menuitem').first().click();
  await page.getByTestId('scooter-row').first().click();
  await page.getByTestId('unlock-btn').click();
  await page.getByTestId('access-key-input').fill('1234');
  await page.getByTestId('verify-unlock').click();
  await page.getByRole('button', { name: 'OK' }).click();

  await expect(page).toHaveURL(/\/my-ride/, { timeout: 10000 });

  await page.getByTestId('pause-btn').click();
  await page.getByTestId('resume-btn').click();
  await page.getByTestId('end-btn').click();
  await page.getByTestId('confirm-end-btn').click();

  await expect(page).toHaveURL(/\/receipts/);
  await expect(page.getByRole('heading', { name: 'Receipts' })).toBeVisible();
});
