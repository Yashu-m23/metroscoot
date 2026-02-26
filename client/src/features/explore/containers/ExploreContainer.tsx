import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ExplorePage from '../components/ExplorePage';
import { useStations } from '../hooks/useStations';
import { useStationScooters, type Scooter, type ScooterFilters } from '../hooks/useStationScooters';
import { getAuthToken } from '@/utils/authToken';
import { useCurrentRide } from '@/features/home/hooks/useCurrentRide';
import { clearAuthToken } from '@/utils/authToken';
import { getUserName } from '@/utils/userProfile';
import { useQueryClient } from '@tanstack/react-query';
import { clearRideSession, getRideSession, setRideSession } from '@/utils/rideSession';
import { useSelectedStation } from '@/hooks/useSelectedStation';
import { findScooterById } from '@/utils/scooterSearch';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const ExploreContainer = () => {
  const navigate = useNavigate();
  const location = useLocation();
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
  const rideSession = getRideSession();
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

  useEffect(() => {
    const state = location.state as { highlightScooterId?: string; stationId?: number } | null;
    if (!state) return;
    window.setTimeout(() => {
      if (state.stationId) {
        setSelectedStationId(state.stationId);
      }
      if (state.highlightScooterId) {
        setSelectedScooterId(state.highlightScooterId);
      }
      navigate('/explore', { replace: true, state: null });
    }, 0);
  }, [location.state, navigate, setSelectedStationId]);

  const handleUnlock = async (accessKey: string) => {
    if (!token) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }
    if (rideSession) {
      navigate('/my-ride');
      return { ok: false, code: 'ACTIVE_RIDE', message: 'Ride already active.' };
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
      const data = await response.json();
      const ride = data.ride ?? data;
      setRideSession({
        ride_id: ride.id,
        station_id: ride.station_id,
        scooter_id: ride.scooter_id,
        last_known_status: ride.status,
        cached_at: new Date().toISOString(),
      });
      return { ok: true, ride };
    }

    let errorCode = 'ERROR';
    let errorMessage = 'Unable to unlock scooter.';
    try {
      const payload = await response.json();
      if (payload?.error?.code) {
        errorCode = payload.error.code;
        errorMessage = payload.error.message ?? errorMessage;
      }
    } catch {
      // ignore parse errors
    }

    if (response.status === 401) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }

    if (response.status === 409) {
      navigate('/my-ride');
      return { ok: false, code: 'ACTIVE_RIDE', message: 'Ride already active.' };
    }

    if (errorCode === 'INVALID_ACCESS_KEY') {
      return { ok: false, code: errorCode, message: 'Wrong access key. Try again.' };
    }

    return { ok: false, code: errorCode, message: errorMessage };
  };

  const handleConfirmUnlock = async (rideId: number) => {
    if (!token) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }
    const response = await fetch(`${API_BASE_URL}/rides/${rideId}/confirm-unlock`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 409) {
      return { ok: false, code: 'UNLOCK_TIMEOUT', message: 'Unlock timed out.' };
    }
    if (!response.ok) {
      return { ok: false, code: 'ERROR', message: 'Unable to confirm unlock.' };
    }
    const data = await response.json();
    const ride = data.ride ?? data;
    setRideSession({
      ride_id: ride.id,
      station_id: ride.station_id,
      scooter_id: ride.scooter_id,
      last_known_status: ride.status,
      cached_at: new Date().toISOString(),
    });
    await queryClient.invalidateQueries({ queryKey: ['rides', 'current'] });
    navigate('/my-ride');
    return { ok: true, ride };
  };

  const handleCancelUnlock = async (rideId: number) => {
    if (!token) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }
    const response = await fetch(`${API_BASE_URL}/rides/${rideId}/cancel`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    clearRideSession();
    if (!response.ok) {
      return { ok: false, code: 'ERROR', message: 'Unable to cancel unlock.' };
    }
    return { ok: true };
  };

  const handleFetchRide = async (rideId: number) => {
    if (!token) {
      return { ok: false, code: 'UNAUTHORIZED', message: 'Login required.' };
    }
    const response = await fetch(`${API_BASE_URL}/rides/${rideId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
      return { ok: false, code: 'ERROR', message: 'Unable to fetch ride.' };
    }
    const ride = await response.json();
    if (ride.status === 'CANCELLED' || ride.status === 'ENDED') {
      clearRideSession();
    } else {
      setRideSession({
        ride_id: ride.id,
        station_id: ride.station_id,
        scooter_id: ride.scooter_id,
        last_known_status: ride.status,
        cached_at: new Date().toISOString(),
      });
    }
    return { ok: true, ride };
  };

  const handleSearchScooter = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    try {
      const scooter = await findScooterById(trimmed);
      if (!scooter) {
        window.alert('Scooter not found.');
        return;
      }
      setSelectedStationId(scooter.station_id);
      setSelectedScooterId(scooter.id);
      navigate('/explore', {
        state: { highlightScooterId: scooter.id, stationId: scooter.station_id },
      });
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
      onConfirmUnlock={handleConfirmUnlock}
      onCancelUnlock={handleCancelUnlock}
      onFetchRide={handleFetchRide}
      isLoading={stationsQuery.isLoading || scootersQuery.isLoading}
      isGuest={!token || isGuest}
      hasActiveRide={Boolean(ride) || Boolean(rideSession)}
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
