import { useQuery } from '@tanstack/react-query';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const useReceipts = () => {
  const token = getAuthToken();
  return useQuery({
    queryKey: ['rides', 'receipts'],
    queryFn: async () => {
      if (!token) return { rides: [], total: 0 };
      const response = await fetch(`${API_BASE_URL}/rides/receipts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) return { rides: [], total: 0 };
      return response.json();
    },
    enabled: Boolean(token),
  });
};

export const useSummary = () => {
  const token = getAuthToken();
  return useQuery({
    queryKey: ['rides', 'summary'],
    queryFn: async () => {
      if (!token) return { total_rides: 0, total_spent: 0, total_distance_meters: 0 };
      const response = await fetch(`${API_BASE_URL}/rides/summary`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) return { total_rides: 0, total_spent: 0, total_distance_meters: 0 };
      return response.json();
    },
    enabled: Boolean(token),
  });
};
