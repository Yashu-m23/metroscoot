import type { Page } from '@playwright/test';

export const mockStations = [
  { id: 1, name: 'Metro Hub A', latitude: 12.0, longitude: 77.0, hub_radius_meters: 400 },
  { id: 2, name: 'Metro Hub B', latitude: 12.1, longitude: 77.1, hub_radius_meters: 400 },
  { id: 3, name: 'Metro Hub C', latitude: 12.2, longitude: 77.2, hub_radius_meters: 400 },
];

export const mockScooters = [
  { id: 'SCOOTER_01_01', station_id: 1, battery_percent: 78, status: 'AVAILABLE' },
  { id: 'SCOOTER_01_02', station_id: 1, battery_percent: 15, status: 'AVAILABLE' },
  { id: 'SCOOTER_01_03', station_id: 1, battery_percent: 55, status: 'AVAILABLE' },
];

export const buildRide = (overrides: Record<string, unknown> = {}) => ({
  id: 99,
  user_id: 1,
  scooter_id: 'SCOOTER_01_01',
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
  ...overrides,
});

export const setAuth = async (page: Page) => {
  await page.addInitScript(() => {
    window.sessionStorage.setItem('auth_token', 'test-token');
  });
};

export const routeStations = async (page: Page) => {
  await page.route('**/stations', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockStations),
    });
  });
};

export const routeScooters = async (page: Page, scooters = mockScooters) => {
  await page.route('**/stations/1/scooters**', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(scooters),
    });
  });
};

export const routeCurrentRide = async (page: Page, ride: Record<string, unknown> | null) => {
  await page.route('**/rides/current', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ride }),
    });
  });
};

export const routeRideById = async (page: Page, ride: Record<string, unknown>) => {
  await page.route('**/rides/99', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(ride),
    });
  });
};

export const routeRideActions = async (page: Page) => {
  await page.route('**/rides/99/pause', route => route.fulfill({ status: 200, body: '{}' }));
  await page.route('**/rides/99/resume', route => route.fulfill({ status: 200, body: '{}' }));
  await page.route('**/rides/99/end', route => route.fulfill({ status: 200, body: '{}' }));
};

export const routeReceipts = async (page: Page, ride: Record<string, unknown>) => {
  await page.route('**/rides/receipts**', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ rides: [ride], total: 1, page: 1, limit: 10 }),
    });
  });
  await page.route('**/rides/summary', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ total_rides: 1, total_spent: 30, total_distance_meters: 120 }),
    });
  });
};
