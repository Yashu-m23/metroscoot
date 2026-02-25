import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExplorePage from '../components/ExplorePage';
import { useStations } from '../hooks/useStations';
import { useStationScooters, type Scooter, type ScooterFilters } from '../hooks/useStationScooters';
import { getAuthToken } from '@/utils/authToken';
import { useCurrentRide } from '@/features/home/hooks/useCurrentRide';
import { clearAuthToken } from '@/utils/authToken';
import { getUserName } from '@/utils/userProfile';
import { useQueryClient } from '@tanstack/react-query';
import { useSelectedStation } from '@/hooks/useSelectedStation';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const ExploreContainer = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const stationsQuery = useStations();
  const stations = stationsQuery.data ?? [];
  const { selectedStationId, setSelectedStationId } = useSelectedStation();
  const [filters, setFilters] = useState<ScooterFilters>({
    available: false,
    sortBy: 'battery',
  });
  const scootersQuery = useStationScooters(selectedStationId ?? undefined, filters);
  const scooters = useMemo(() => scootersQuery.data ?? [], [scootersQuery.data]);
  const [selectedScooterId, setSelectedScooterId] = useState<string | null>(null);
  const { ride, isGuest } = useCurrentRide();
  const activeRideScooterId = ride?.scooter_id ?? null;
  const token = getAuthToken();
  const userName = getUserName();
  const userInitial = userName?.trim()?.charAt(0)?.toUpperCase();

  const effectiveScooters = useMemo(() => {
    if (!activeRideScooterId) return scooters;
    return scooters.map(scooter =>
      scooter.id === activeRideScooterId && scooter.status === 'AVAILABLE'
        ? { ...scooter, status: 'IN_USE' as Scooter['status'] }
        : scooter
    );
  }, [scooters, activeRideScooterId]);

  const selectedScooter = useMemo(() => {
    if (!selectedScooterId) return null;
    return effectiveScooters.find(scooter => scooter.id === selectedScooterId) ?? null;
  }, [selectedScooterId, effectiveScooters]);

  const handleUnlock = async (accessKey: string) => {
    if (!token) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }
    if (!selectedScooter || !selectedStationId) {
      return { ok: false, code: 'INVALID', message: 'Select a scooter first.' };
    }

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
      await queryClient.invalidateQueries({ queryKey: ['rides', 'current'] });
      await queryClient.invalidateQueries({
        queryKey: ['stations', selectedStationId, 'scooters'],
      });
      navigate('/my-ride');
      return { ok: true };
    }

    if (response.status === 401) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }

    if (response.status === 409) {
      navigate('/my-ride');
      return { ok: false, code: 'ACTIVE_RIDE', message: 'Ride already active.' };
    }

    return { ok: false, code: 'ERROR', message: 'Unable to unlock scooter.' };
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
    <ExplorePage
      stations={stations}
      selectedStationId={selectedStationId}
      onSelectStation={id => {
        setSelectedStationId(id);
        setSelectedScooterId(null);
      }}
      scooters={effectiveScooters}
      selectedScooter={selectedScooter}
      onSelectScooter={scooter => setSelectedScooterId(scooter.id)}
      onUnlock={handleUnlock}
      isLoading={stationsQuery.isLoading || scootersQuery.isLoading}
      isGuest={!token || isGuest}
      hasActiveRide={Boolean(ride)}
      filters={filters}
      onChangeFilters={setFilters}
      onGoHome={() => navigate('/')}
      onGoToRide={() => navigate('/my-ride')}
      onGoToExplore={() => navigate('/explore')}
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
      onSearchScooter={handleSearchScooter}
    />
  );
};

export default ExploreContainer;
