import { useQuery } from '@tanstack/react-query';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export const useProfile = () => {
  const token = getAuthToken();
  return useQuery<UserProfile>({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      if (!token) {
        throw new Error('UNAUTHORIZED');
      }
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 401) {
        throw new Error('UNAUTHORIZED');
      }
      if (!response.ok) {
        throw new Error('Failed to load profile');
      }
      return response.json();
    },
    enabled: Boolean(token),
    retry: false,
  });
};

export default useProfile;
