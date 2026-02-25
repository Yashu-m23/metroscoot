import { useQuery } from '@tanstack/react-query';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

interface ReceiptRide {
  id: number;
  scooter_id: string;
  station_id: number;
  started_at: string;
  ended_at?: string | null;
  total_cost: number;
  total_duration_seconds: number;
  total_distance_meters: number;
}

interface ReceiptsResponse {
  rides: ReceiptRide[];
  page: number;
  limit: number;
  total: number;
}

interface SummaryResponse {
  total_rides: number;
  total_spent: number;
  total_distance_meters: number;
}

export const useReceipts = (page: number, limit: number) => {
  const token = getAuthToken();
  return useQuery<ReceiptsResponse>({
    queryKey: ['rides', 'receipts', page, limit],
    queryFn: async () => {
      if (!token) return { rides: [], total: 0 };
      const response = await fetch(`${API_BASE_URL}/rides/receipts?page=${page}&limit=${limit}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        throw new Error('UNAUTHORIZED');
      }
      if (!response.ok) return { rides: [], total: 0, page, limit };
      return response.json();
    },
    enabled: Boolean(token),
  });
};

export const useSummary = () => {
  const token = getAuthToken();
  return useQuery<SummaryResponse>({
    queryKey: ['rides', 'summary'],
    queryFn: async () => {
      if (!token) return { total_rides: 0, total_spent: 0, total_distance_meters: 0 };
      const response = await fetch(`${API_BASE_URL}/rides/summary`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        throw new Error('UNAUTHORIZED');
      }
      if (!response.ok) return { total_rides: 0, total_spent: 0, total_distance_meters: 0 };
      return response.json();
    },
    enabled: Boolean(token),
  });
};
