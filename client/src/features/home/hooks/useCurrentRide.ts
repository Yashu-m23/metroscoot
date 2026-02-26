import { useQuery } from '@tanstack/react-query';
import { clearAuthToken, getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface CurrentRide {
  id: number;
  user_id: number;
  scooter_id: string;
  station_id: number;
  status: 'UNLOCKING' | 'ACTIVE' | 'PAUSED' | 'ENDED' | 'CANCELLED';
  deposit_blocked: boolean;
  deposit_released?: boolean;
  unlock_requested_at?: string;
  unlock_deadline?: string | null;
  cancelled_at?: string | null;
  cancel_reason?: string | null;
  started_at: string;
  paused_at?: string | null;
  total_pause_seconds: number;
  ended_at?: string | null;
  total_duration_seconds: number;
  total_cost: number;
  total_distance_meters: number;
  current_cost?: number | null;
}

interface CurrentRideResponse {
  ride: CurrentRide | null;
}

export const useCurrentRide = () => {
  const token = getAuthToken();

  const query = useQuery({
    queryKey: ['rides', 'current'],
    queryFn: async (): Promise<CurrentRideResponse> => {
      if (!token) {
        return { ride: null };
      }
      const response = await fetch(`${API_BASE_URL}/rides/current`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 401) {
        clearAuthToken();
        return { ride: null };
      }
      if (!response.ok) {
        throw new Error('Failed to fetch current ride');
      }
      return response.json();
    },
    enabled: Boolean(token),
    retry: false,
    refetchInterval: query => {
      const ride = query.state.data?.ride;
      if (!ride) return false;
      return ride.status === 'ACTIVE' || ride.status === 'PAUSED' ? 15000 : false;
    },
    staleTime: 0,
  });

  return {
    ...query,
    ride: query.data?.ride ?? null,
    isGuest: !token,
  };
};
