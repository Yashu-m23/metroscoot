import { useQuery } from '@tanstack/react-query';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface ScooterDetail {
  id: string;
  battery_percent: number;
  status: string;
  station_id?: number;
}

export const useScooter = (scooterId?: string) => {
  const token = getAuthToken();
  return useQuery({
    queryKey: ['scooters', scooterId],
    queryFn: async (): Promise<ScooterDetail | null> => {
      if (!scooterId) return null;
      const response = await fetch(`${API_BASE_URL}/scooters/${scooterId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      if (!response.ok) {
        return null;
      }
      return response.json();
    },
    enabled: Boolean(scooterId),
    staleTime: 15000,
  });
};
