import { useQuery } from '@tanstack/react-query';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface Scooter {
  id: string;
  station_id: number;
  battery_percent: number;
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';
  current_lat?: number | null;
  current_lng?: number | null;
}

export interface ScooterFilters {
  available: boolean;
  minBattery?: number;
  sortBy: 'battery' | 'last_updated';
}

const buildQuery = (filters: ScooterFilters) => {
  const params = new URLSearchParams();
  params.set('available', String(filters.available));
  if (filters.minBattery !== undefined) {
    params.set('min_battery', String(filters.minBattery));
  }
  params.set('page', '1');
  params.set('limit', '100');
  params.set('sort_by', filters.sortBy);
  return params.toString();
};

export const useStationScooters = (stationId?: number | string, filters?: ScooterFilters) => {
  return useQuery({
    queryKey: ['stations', stationId, 'scooters', filters],
    queryFn: async (): Promise<Scooter[]> => {
      if (!stationId || !filters) return [];
      const response = await fetch(
        `${API_BASE_URL}/stations/${stationId}/scooters?${buildQuery(filters)}`
      );
      if (!response.ok) {
        throw new Error('Failed to load scooters');
      }
      return response.json();
    },
    enabled: Boolean(stationId && filters),
  });
};
