import { useEffect, useMemo, useState } from 'react';

type RideStatus = 'ACTIVE' | 'PAUSED' | 'ENDED';

export type OobPhase = 'IN_BOUNDS' | 'OUT_OF_BOUNDS' | 'RETURNING' | 'COMPLETE';

interface UseGeofenceSimulationParams {
  rideId?: number;
  rideStatus?: RideStatus | null;
  startDelaySeconds?: number;
  oobDurationSeconds?: number;
  returnDurationSeconds?: number;
}

interface GeofenceSimulationState {
  isOutOfBounds: boolean;
  oobRemainingSeconds: number | null;
  phase: OobPhase;
  progress: number;
}

const getKey = (rideId: number | undefined, suffix: string) =>
  rideId ? `metroscoot:ride:${rideId}:${suffix}` : null;

export const useGeofenceSimulation = ({
  rideId,
  rideStatus,
  startDelaySeconds = 60,
  oobDurationSeconds = 30,
  returnDurationSeconds = 30,
}: UseGeofenceSimulationParams): GeofenceSimulationState => {
  const [phase, setPhase] = useState<OobPhase>('IN_BOUNDS');
  const [oobRemainingSeconds, setOobRemainingSeconds] = useState<number | null>(null);

  const startKey = getKey(rideId, 'geofence_start');
  const doneKey = getKey(rideId, 'geofence_done');

  useEffect(() => {
    if (!rideId || !startKey) return;
    if (rideStatus !== 'ACTIVE' && rideStatus !== 'PAUSED') return;

    const stored = window.localStorage.getItem(startKey);
    if (!stored) {
      window.localStorage.setItem(startKey, new Date().toISOString());
    }
  }, [rideId, rideStatus, startKey]);

  useEffect(() => {
    if (!rideId || !startKey) return;
    if (rideStatus !== 'ACTIVE') return;

    const tick = () => {
      if (doneKey && window.localStorage.getItem(doneKey) === 'true') {
        setPhase('IN_BOUNDS');
        setOobRemainingSeconds(null);
        return;
      }

      const startedAt = window.localStorage.getItem(startKey);
      if (!startedAt) return;
      const elapsed = Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000);

      if (elapsed < startDelaySeconds) {
        setPhase('IN_BOUNDS');
        setOobRemainingSeconds(null);
        return;
      }

      if (elapsed < startDelaySeconds + oobDurationSeconds) {
        setPhase('OUT_OF_BOUNDS');
        const remaining = startDelaySeconds + oobDurationSeconds - elapsed;
        setOobRemainingSeconds(remaining);
        return;
      }

      if (elapsed < startDelaySeconds + oobDurationSeconds + returnDurationSeconds) {
        setPhase('RETURNING');
        setOobRemainingSeconds(null);
        return;
      }

      if (doneKey) {
        window.localStorage.setItem(doneKey, 'true');
      }
      setPhase('IN_BOUNDS');
      setOobRemainingSeconds(null);
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [
    rideId,
    rideStatus,
    startDelaySeconds,
    oobDurationSeconds,
    returnDurationSeconds,
    startKey,
    doneKey,
  ]);

  const progress = useMemo(() => {
    if (phase === 'IN_BOUNDS') return 0;
    if (phase === 'OUT_OF_BOUNDS') return 1;
    if (phase === 'RETURNING') return 2;
    return 3;
  }, [phase]);

  return {
    isOutOfBounds: phase === 'OUT_OF_BOUNDS',
    oobRemainingSeconds,
    phase,
    progress,
  };
};

export default useGeofenceSimulation;
