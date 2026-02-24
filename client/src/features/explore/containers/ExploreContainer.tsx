import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExplorePage from '../components/ExplorePage';
import { useStations } from '../hooks/useStations';
import { useStationScooters } from '../hooks/useStationScooters';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const ExploreContainer = () => {
  const navigate = useNavigate();
  const stationsQuery = useStations();
  const stations = stationsQuery.data ?? [];
  const [selectedStationId, setSelectedStationId] = useState<number | null>(null);
  const scootersQuery = useStationScooters(selectedStationId ?? undefined);
  const scooters = useMemo(() => scootersQuery.data ?? [], [scootersQuery.data]);
  const [selectedScooterId, setSelectedScooterId] = useState<string | null>(null);

  const selectedScooter = useMemo(() => {
    if (!selectedScooterId) return null;
    return scooters.find(scooter => scooter.id === selectedScooterId) ?? null;
  }, [selectedScooterId, scooters]);

  const handleUnlock = async (accessKey: string) => {
    const token = getAuthToken();
    if (!token) {
      navigate('/signin');
      return;
    }
    if (!selectedScooter || !selectedStationId) return;

    const response = await fetch(`${API_BASE_URL}/rides/unlock`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        scooter_id: selectedScooter.id,
        station_id: selectedStationId,
        access_key: accessKey,
      }),
    });

    if (response.ok) {
      navigate('/my-ride');
    } else {
      window.alert('Unable to unlock scooter.');
    }
  };

  return (
    <ExplorePage
      stations={stations}
      selectedStationId={selectedStationId}
      onSelectStation={id => {
        setSelectedStationId(id);
        setSelectedScooterId(null);
      }}
      scooters={scooters}
      selectedScooter={selectedScooter}
      onSelectScooter={scooter => setSelectedScooterId(scooter.id)}
      onUnlock={handleUnlock}
      isLoading={stationsQuery.isLoading || scootersQuery.isLoading}
    />
  );
};

export default ExploreContainer;
