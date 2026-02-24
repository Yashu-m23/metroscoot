import { useQuery } from '@tanstack/react-query';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface Scooter {
  id: string;
  station_id: number;
  battery_percent: number;
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';
}

export const useStationScooters = (stationId?: number | string) => {
  return useQuery({
    queryKey: ['stations', stationId, 'scooters'],
    queryFn: async (): Promise<Scooter[]> => {
      if (!stationId) return [];
      const response = await fetch(
        `${API_BASE_URL}/stations/${stationId}/scooters?available=false&min_battery=0`
      );
      if (!response.ok) {
        throw new Error('Failed to load scooters');
      }
      return response.json();
    },
    enabled: Boolean(stationId),
  });
};
