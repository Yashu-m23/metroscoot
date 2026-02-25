import { useQuery } from '@tanstack/react-query';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const useMyRide = () => {
  const token = getAuthToken();
  return useQuery({
    queryKey: ['rides', 'current'],
    queryFn: async () => {
      if (!token) return { ride: null };
      const response = await fetch(`${API_BASE_URL}/rides/current`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        return { ride: null };
      }
      return response.json();
    },
    enabled: Boolean(token),
    refetchOnMount: 'always',
    refetchInterval: query => {
      const ride = query.state.data?.ride;
      if (!ride) return false;
      return ride.status === 'ACTIVE' || ride.status === 'PAUSED' ? 15000 : false;
    },
    staleTime: 0,
  });
};
