import { useCallback, useState } from 'react';

const STORAGE_KEY = 'metroscoot:selected_station_id';

export const useSelectedStation = () => {
  const [selectedStationId, setSelectedStationId] = useState<number | null>(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = Number.parseInt(stored, 10);
    return Number.isNaN(parsed) ? null : parsed;
  });

  const updateSelectedStationId = useCallback((id: number | null) => {
    if (id === null) {
      window.localStorage.removeItem(STORAGE_KEY);
      setSelectedStationId(null);
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, String(id));
    setSelectedStationId(id);
  }, []);

  return { selectedStationId, setSelectedStationId: updateSelectedStationId };
};

export default useSelectedStation;
