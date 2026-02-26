const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

interface ScooterSearchResult {
  id: string;
  station_id: number;
}

export const findScooterById = async (query: string): Promise<ScooterSearchResult | null> => {
  const trimmed = query.trim();
  if (!trimmed) return null;

  const searchUrl = `${API_BASE_URL}/scooters/search?id=${encodeURIComponent(trimmed)}`;
  const response = await fetch(searchUrl);
  if (response.ok) {
    return response.json();
  }

  const stationsResponse = await fetch(`${API_BASE_URL}/stations`);
  if (!stationsResponse.ok) return null;
  const stations = (await stationsResponse.json()) as { id: number }[];

  for (const station of stations) {
    const scootersResponse = await fetch(
      `${API_BASE_URL}/stations/${station.id}/scooters?available=false&page=1&limit=100&sort_by=battery`
    );
    if (!scootersResponse.ok) continue;
    const scooters = (await scootersResponse.json()) as { id: string; station_id: number }[];
    const match = scooters.find(scooter => scooter.id.toLowerCase() === trimmed.toLowerCase());
    if (match) return match;
  }

  return null;
};

export default findScooterById;
