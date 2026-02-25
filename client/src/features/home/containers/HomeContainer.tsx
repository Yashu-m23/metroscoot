import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HomePage from '../components/HomePage';
import { useCurrentRide } from '../hooks/useCurrentRide';
import { getAuthToken } from '@/utils/authToken';
import { getUserName } from '@/utils/userProfile';
import { useQuery } from '@tanstack/react-query';
import { clearAuthToken } from '@/utils/authToken';
import { useSelectedStation } from '@/hooks/useSelectedStation';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

interface Station {
  id: number;
  name: string;
}

export const HomeContainer = () => {
  const navigate = useNavigate();
  const { selectedStationId, setSelectedStationId } = useSelectedStation();
  const [showStationError, setShowStationError] = useState(false);
  const [showGuestDialog, setShowGuestDialog] = useState(false);
  const { ride, isLoading: isRideLoading, isGuest } = useCurrentRide();
  const token = getAuthToken();
  const userName = getUserName();
  const userInitial = userName?.trim()?.charAt(0)?.toUpperCase();

  const stationsQuery = useQuery({
    queryKey: ['stations'],
    queryFn: async (): Promise<Station[]> => {
      const response = await fetch(`${API_BASE_URL}/stations`);
      if (!response.ok) {
        throw new Error('Failed to load stations');
      }
      return response.json();
    },
  });

  const stations = useMemo(() => stationsQuery.data ?? [], [stationsQuery.data]);

  const handleRetryStations = async () => {
    const result = await stationsQuery.refetch();
    if (result.error) {
      setShowStationError(true);
    } else {
      setShowStationError(false);
    }
  };

  const handleSearchScooter = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/scooters/search?id=${encodeURIComponent(trimmed)}`
      );
      if (!response.ok) {
        window.alert('Scooter not found.');
        return;
      }
      navigate('/explore');
    } catch {
      window.alert('Unable to search for scooter.');
    }
  };

  return (
    <HomePage
      stations={stations}
      selectedStationId={selectedStationId}
      onSelectStation={id => setSelectedStationId(Number(id))}
      onGoHome={() => navigate('/')}
      onSearchScooter={handleSearchScooter}
      hasActiveRide={Boolean(ride)}
      isGuest={!token || isGuest}
      isRideLoading={isRideLoading}
      ride={ride}
      onStartRide={() => {
        if (!token || isGuest) {
          setShowGuestDialog(true);
          return;
        }
        navigate('/explore');
      }}
      onGoToRide={() => {
        if (!token || isGuest) {
          setShowGuestDialog(true);
          return;
        }
        navigate('/my-ride');
      }}
      onGoToExplore={() => {
        if (!token || isGuest) {
          setShowGuestDialog(true);
          return;
        }
        navigate('/explore');
      }}
      onGoToProfile={() => {
        if (!token || isGuest) {
          navigate('/signup');
          return;
        }
        navigate('/profile');
      }}
      onGoToReceipts={() => navigate('/receipts')}
      onLogout={() => {
        clearAuthToken();
        navigate('/');
      }}
      userInitial={userInitial}
      showGuestDialog={showGuestDialog}
      onCloseGuestDialog={() => setShowGuestDialog(false)}
      isStationsLoading={stationsQuery.isLoading}
      isStationsError={stationsQuery.isError}
      onRetryStations={handleRetryStations}
      showStationError={showStationError && stationsQuery.isError}
    />
  );
};

export default HomeContainer;
