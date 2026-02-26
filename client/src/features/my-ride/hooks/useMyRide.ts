import { useQuery } from '@tanstack/react-query';
import { getAuthToken } from '@/utils/authToken';
import { clearRideSession, getRideSession } from '@/utils/rideSession';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const useMyRide = () => {
  const token = getAuthToken();
  const session = getRideSession();
  const rideId = session?.ride_id;
  return useQuery({
    queryKey: ['rides', 'current', rideId],
    queryFn: async () => {
      if (!token) return { ride: null };
      const endpoint = rideId ? `${API_BASE_URL}/rides/${rideId}` : `${API_BASE_URL}/rides/current`;
      const response = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 404) {
        clearRideSession();
        return { ride: null };
      }
      if (!response.ok) {
        return { ride: null };
      }
      const data = await response.json();
      if ('ride' in data) {
        if (data.ride?.status === 'ENDED' || data.ride?.status === 'CANCELLED') {
          clearRideSession();
        }
        return data;
      }
      if (data?.status === 'ENDED' || data?.status === 'CANCELLED') {
        clearRideSession();
      }
      return { ride: data };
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
