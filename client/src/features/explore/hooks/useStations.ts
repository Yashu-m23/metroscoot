import { useQuery } from '@tanstack/react-query';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface Station {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  hub_radius_meters: number;
}

export const useStations = () => {
  return useQuery({
    queryKey: ['stations'],
    queryFn: async (): Promise<Station[]> => {
      const response = await fetch(`${API_BASE_URL}/stations`);
      if (!response.ok) {
        throw new Error('Failed to load stations');
      }
      return response.json();
    },
  });
};
