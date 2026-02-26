import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MyRidePage from '../components/MyRidePage';
import { useMyRide } from '../hooks/useMyRide';
import { useScooter } from '../hooks/useScooter';
import { useGeofenceSimulation } from '../hooks/useGeofenceSimulation';
import { useScooterAnimation } from '../hooks/useScooterAnimation';
import { getAuthToken } from '@/utils/authToken';
import { useStations } from '@/features/explore/hooks/useStations';
import { clearAuthToken } from '@/utils/authToken';
import { getUserName } from '@/utils/userProfile';
import { useSelectedStation } from '@/hooks/useSelectedStation';
import { useToast } from '@/components/useToast';
import { clearRideSession, setRideSession } from '@/utils/rideSession';
import { useQueryClient } from '@tanstack/react-query';
import { findScooterById } from '@/utils/scooterSearch';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

const parseBackendDate = (value?: string) => {
  if (!value) return null;
  const hasTimezone = /([zZ]|[+-]\d{2}:\d{2})$/.test(value);
  return new Date(hasTimezone ? value : `${value}Z`);
};

export const MyRideContainer = () => {
  const navigate = useNavigate();
  const token = getAuthToken();
  const queryClient = useQueryClient();
  const { data, refetch } = useMyRide();
  const ride = data?.ride ?? null;
  const stationsQuery = useStations();
  const { selectedStationId, setSelectedStationId } = useSelectedStation();
  const scooterQuery = useScooter(ride?.scooter_id);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [distanceMeters, setDistanceMeters] = useState(0);
  const [pauseRemainingSeconds, setPauseRemainingSeconds] = useState<number | null>(null);
  const autoEndedRef = useRef(false);
  const [localStatus, setLocalStatus] = useState<'ACTIVE' | 'PAUSED' | 'ENDED' | null>(null);
  const [isOutOfBounds, setIsOutOfBounds] = useState(false);
  const [oobRemainingSeconds, setOobRemainingSeconds] = useState<number | null>(null);
  const [unlockRemainingLabel, setUnlockRemainingLabel] = useState<string | null>(null);
  const oobStorageKey = 'metroscoot:oob_active';
  const userName = getUserName();
  const userInitial = userName?.trim()?.charAt(0)?.toUpperCase();
  const stations = useMemo(() => stationsQuery.data ?? [], [stationsQuery.data]);
  const { showToast } = useToast();

  useEffect(() => {
    if (ride?.station_id) {
      setSelectedStationId(ride.station_id);
    }
  }, [ride?.station_id, setSelectedStationId]);

  useEffect(() => {
    if (ride?.status) {
      setLocalStatus(ride.status);
    }
  }, [ride?.status]);

  useEffect(() => {
    if (!ride || ride.status !== 'UNLOCKING' || !ride.unlock_deadline) {
      setUnlockRemainingLabel(null);
      return;
    }
    const deadline = new Date(ride.unlock_deadline).getTime();
    const tick = () => {
      const remaining = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      const mins = Math.floor(remaining / 60);
      const secs = remaining % 60;
      setUnlockRemainingLabel(`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [ride]);

  useEffect(() => {
    if (!ride) return;
    if (ride.status === 'ENDED' || ride.status === 'CANCELLED') {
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
  }, [ride]);

  const stationName = useMemo(() => {
    if (!ride?.station_id) return null;
    return stationsQuery.data?.find(station => station.id === ride.station_id)?.name ?? null;
  }, [ride?.station_id, stationsQuery.data]);

  const stationDetails = useMemo(() => {
    if (!ride?.station_id) return null;
    return stationsQuery.data?.find(station => station.id === ride.station_id) ?? null;
  }, [ride?.station_id, stationsQuery.data]);

  const distanceKey = ride ? `metroscoot:ride:${ride.id}:distance_m` : null;
  const pauseStartedKey = ride ? `metroscoot:ride:${ride.id}:pause_started_at_iso` : null;
  const pauseAutoEndKey = ride ? `metroscoot:ride:${ride.id}:pause_autoend_done` : null;
  const geofenceStartKey = ride ? `metroscoot:ride:${ride.id}:geofence_start` : null;
  const geofenceDoneKey = ride ? `metroscoot:ride:${ride.id}:geofence_done` : null;
  const rideStatus = localStatus ?? ride?.status;

  const seededSpeed = useMemo(() => {
    if (!ride) return 0;
    const seed = ride.id * 9301 + 49297;
    const normalized = (seed % 250) / 100;
    return 2 + normalized;
  }, [ride]);

  const callRideAction = useCallback(
    async (path: string, body?: Record<string, unknown>) => {
      if (!token || !ride) return;
      setIsActionLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE_URL}${path}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            ...(body ? { 'Content-Type': 'application/json' } : {}),
          },
          body: body ? JSON.stringify(body) : undefined,
        });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        await refetch();
      } catch (actionError) {
        setError(actionError instanceof Error ? actionError.message : 'Request failed');
      } finally {
        setIsActionLoading(false);
      }
    },
    [token, ride, refetch]
  );

  useEffect(() => {
    if (!ride) return;
    const startedAt = parseBackendDate(ride.started_at)?.getTime();
    if (!startedAt) return;
    const tick = () => {
      const now = Date.now();
      const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000));
      const paused = ride.total_pause_seconds ?? 0;
      setDurationSeconds(Math.max(0, elapsed - paused));
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [ride]);

  useEffect(() => {
    if (!ride || !distanceKey) return;
    const stored = window.localStorage.getItem(distanceKey);
    if (stored) {
      const parsed = Number.parseFloat(stored);
      if (!Number.isNaN(parsed)) {
        setDistanceMeters(parsed);
      }
    } else {
      setDistanceMeters(0);
    }
  }, [ride, distanceKey]);

  useEffect(() => {
    if (!ride || !distanceKey) return;
    if (rideStatus !== 'ACTIVE') return;
    const interval = window.setInterval(() => {
      setDistanceMeters(prev => {
        const next = prev + seededSpeed;
        window.localStorage.setItem(distanceKey, next.toString());
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [ride, rideStatus, distanceKey, seededSpeed]);

  useEffect(() => {
    if (!ride || !pauseStartedKey || !pauseAutoEndKey) return;
    if (rideStatus !== 'PAUSED') {
      window.localStorage.removeItem(pauseStartedKey);
      window.localStorage.removeItem(pauseAutoEndKey);
      setPauseRemainingSeconds(null);
      autoEndedRef.current = false;
      return;
    }

    let pauseStartedAt = window.localStorage.getItem(pauseStartedKey);
    if (!pauseStartedAt) {
      pauseStartedAt = new Date().toISOString();
      window.localStorage.setItem(pauseStartedKey, pauseStartedAt);
    }

    const tick = () => {
      const started = new Date(pauseStartedAt as string).getTime();
      const now = Date.now();
      const elapsed = Math.floor((now - started) / 1000);
      const remaining = Math.max(0, 600 - elapsed);
      setPauseRemainingSeconds(remaining);

      if (remaining === 0 && !autoEndedRef.current) {
        const alreadyDone = window.localStorage.getItem(pauseAutoEndKey);
        if (alreadyDone) return;
        autoEndedRef.current = true;
        window.localStorage.setItem(pauseAutoEndKey, 'true');
        callRideAction(`/rides/${ride.id}/end`).then(() => {
          showToast('Ride completed. Deposit released.');
          window.localStorage.removeItem(oobStorageKey);
          if (distanceKey) window.localStorage.removeItem(distanceKey);
          window.localStorage.removeItem(pauseStartedKey);
          window.localStorage.removeItem(pauseAutoEndKey);
          if (geofenceStartKey) window.localStorage.removeItem(geofenceStartKey);
          if (geofenceDoneKey) window.localStorage.removeItem(geofenceDoneKey);
          clearRideSession();
          queryClient.invalidateQueries({ queryKey: ['rides', 'current'] });
          queryClient.invalidateQueries({ queryKey: ['rides', 'receipts'] });
          queryClient.invalidateQueries({ queryKey: ['rides', 'summary'] });
          navigate('/receipts', { state: { highlightRideId: ride.id } });
        });
      }
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [
    ride,
    rideStatus,
    pauseStartedKey,
    pauseAutoEndKey,
    callRideAction,
    navigate,
    distanceKey,
    geofenceStartKey,
    geofenceDoneKey,
    showToast,
    queryClient,
  ]);

  const geofenceSimulation = useGeofenceSimulation({
    rideId: ride?.id,
    rideStatus: rideStatus ?? null,
  });

  useEffect(() => {
    setIsOutOfBounds(geofenceSimulation.isOutOfBounds);
    setOobRemainingSeconds(geofenceSimulation.oobRemainingSeconds);
  }, [geofenceSimulation.isOutOfBounds, geofenceSimulation.oobRemainingSeconds]);

  useEffect(() => {
    if (isOutOfBounds) {
      window.localStorage.setItem(oobStorageKey, 'true');
    } else {
      window.localStorage.removeItem(oobStorageKey);
    }
  }, [isOutOfBounds]);

  const activeScooterPosition = useScooterAnimation({
    phase: geofenceSimulation.phase,
    isPaused: rideStatus === 'PAUSED',
  });

  const handlePause = async () => {
    setLocalStatus('PAUSED');
    await callRideAction(`/rides/${ride?.id}/pause`);
  };
  const handleResume = async () => {
    setLocalStatus('ACTIVE');
    await callRideAction(`/rides/${ride?.id}/resume`);
  };
  const handleConfirmUnlock = async () => {
    if (!ride) return;
    await callRideAction(`/rides/${ride.id}/confirm-unlock`);
    setLocalStatus('ACTIVE');
  };
  const handleCancelUnlock = async () => {
    if (!ride) return;
    await callRideAction(`/rides/${ride.id}/cancel`);
    clearRideSession();
  };
  const handleEnd = async () => {
    if (!ride) return;
    if (!stationDetails) {
      setError('Return to Metro Hub to end the ride.');
      return;
    }
    const metersToDegrees = (meters: number) => meters / 111111;
    const offset = metersToDegrees(stationDetails.hub_radius_meters + 20);
    const currentLat = isOutOfBounds ? stationDetails.latitude + offset : stationDetails.latitude;
    const currentLng = isOutOfBounds ? stationDetails.longitude + offset : stationDetails.longitude;
    await callRideAction(`/rides/${ride.id}/end`, {
      current_lat: currentLat,
      current_lng: currentLng,
    });
    showToast('Ride completed. Deposit released.');
    window.localStorage.removeItem(oobStorageKey);
    if (ride && distanceKey) {
      window.localStorage.removeItem(distanceKey);
      if (pauseStartedKey) window.localStorage.removeItem(pauseStartedKey);
      if (pauseAutoEndKey) window.localStorage.removeItem(pauseAutoEndKey);
      if (geofenceStartKey) window.localStorage.removeItem(geofenceStartKey);
      if (geofenceDoneKey) window.localStorage.removeItem(geofenceDoneKey);
    }
    clearRideSession();
    queryClient.invalidateQueries({ queryKey: ['rides', 'current'] });
    queryClient.invalidateQueries({ queryKey: ['rides', 'receipts'] });
    queryClient.invalidateQueries({ queryKey: ['rides', 'summary'] });
    if (ride) {
      navigate('/receipts', { state: { highlightRideId: ride.id } });
    } else {
      navigate('/receipts');
    }
  };

  const effectiveRide = useMemo(() => {
    if (!ride) return null;
    return { ...ride, status: localStatus ?? ride.status };
  }, [ride, localStatus]);

  const costLabel = useMemo(() => {
    if (!ride) return '₹0.00';
    if (ride.current_cost !== null && ride.current_cost !== undefined) {
      return `₹${ride.current_cost.toFixed(2)}`;
    }
    const minutes = Math.ceil(durationSeconds / 60);
    return `₹${(minutes * 10).toFixed(2)}`;
  }, [ride, durationSeconds]);

  const distanceLabel = useMemo(() => {
    const km = distanceMeters / 1000;
    return `${km.toFixed(2)} km`;
  }, [distanceMeters]);

  const durationLabel = useMemo(() => {
    const mins = Math.floor(durationSeconds / 60);
    const secs = durationSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [durationSeconds]);

  const pauseRemainingLabel = useMemo(() => {
    if (pauseRemainingSeconds === null) return null;
    const mins = Math.floor(pauseRemainingSeconds / 60);
    const secs = pauseRemainingSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [pauseRemainingSeconds]);

  const oobRemainingLabel = useMemo(() => {
    if (oobRemainingSeconds === null) return null;
    const mins = Math.floor(oobRemainingSeconds / 60);
    const secs = oobRemainingSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [oobRemainingSeconds]);

  return (
    <MyRidePage
      ride={effectiveRide}
      isGuest={!token}
      isLoading={Boolean(token) && data === undefined}
      stations={stations}
      selectedStationId={selectedStationId}
      onSelectStation={setSelectedStationId}
      onGoHome={() => navigate('/')}
      onGoToRide={() => navigate('/my-ride')}
      onGoToExplore={() => navigate('/explore')}
      onGoToProfile={() => {
        if (!token) {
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
      onSearchScooter={async query => {
        const trimmed = query.trim();
        if (!trimmed) return;
        try {
          const scooter = await findScooterById(trimmed);
          if (!scooter) {
            window.alert('Scooter not found.');
            return;
          }
          setSelectedStationId(scooter.station_id);
          navigate('/explore', {
            state: { highlightScooterId: scooter.id, stationId: scooter.station_id },
          });
        } catch {
          window.alert('Unable to search for scooter.');
        }
      }}
      hasActiveRide={Boolean(ride)}
      rideScooterId={ride?.scooter_id ?? null}
      activeScooterPosition={activeScooterPosition}
      stationName={stationName}
      batteryPercent={scooterQuery.data?.battery_percent ?? null}
      durationLabel={durationLabel}
      costLabel={costLabel}
      distanceLabel={distanceLabel}
      pauseRemainingLabel={pauseRemainingLabel}
      isOutOfBounds={isOutOfBounds}
      oobRemainingLabel={oobRemainingLabel}
      unlockRemainingLabel={unlockRemainingLabel}
      isActionLoading={isActionLoading}
      error={error}
      onPause={handlePause}
      onResume={handleResume}
      onConfirmUnlock={handleConfirmUnlock}
      onCancelUnlock={handleCancelUnlock}
      onEnd={handleEnd}
      onBookRide={() => navigate('/explore')}
      onLogin={() => navigate('/login')}
    />
  );
};

export default MyRideContainer;
