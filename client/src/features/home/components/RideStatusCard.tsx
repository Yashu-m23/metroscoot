import { useEffect, useMemo, useState } from 'react';
import type { CurrentRide } from '../hooks/useCurrentRide';

interface RideStatusCardProps {
  ride: CurrentRide | null;
  isLoading: boolean;
  isGuest: boolean;
  onStartRide: () => void;
  onGoToRide: () => void;
}

const formatDuration = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
};

const formatMoney = (value: number) => `₹ ${value.toFixed(2)}`;

export const RideStatusCard = ({ ride, isLoading, isGuest, onStartRide, onGoToRide }: RideStatusCardProps) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!ride?.started_at) {
      return;
    }
    const startedAt = new Date(ride.started_at).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((now - startedAt) / 1000));
      setElapsedSeconds(diff);
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [ride?.started_at]);

  const cost = useMemo(() => {
    if (!ride) return 0;
    if (typeof ride.current_cost === 'number') return ride.current_cost;
    const minutes = Math.ceil(elapsedSeconds / 60);
    return minutes * 10;
  }, [ride, elapsedSeconds]);

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-3xl rounded-3xl bg-white/80 px-6 py-6 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-full rounded-full bg-slate-100" />
          <div className="h-12 w-full rounded-full bg-slate-100" />
        </div>
      </div>
    );
  }

  if (ride && !isGuest) {
    return (
      <div className="mx-auto w-full max-w-3xl rounded-3xl bg-white px-6 py-6 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <div className="flex w-full flex-col gap-3 md:flex-row">
              <div className="flex flex-1 items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm">
                ACTIVE
              </div>
              <div className="flex flex-1 items-center justify-center rounded-full bg-slate-100 px-6 py-3 text-sm font-medium text-slate-800">
                {formatDuration(elapsedSeconds)}
              </div>
              <div className="flex flex-1 items-center justify-center rounded-full bg-slate-100 px-6 py-3 text-base font-semibold text-slate-900">
                {formatMoney(cost)}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToRide}
            className="w-full rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600"
          >
            Go to My Ride
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl rounded-3xl bg-white px-6 py-6 text-center shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onStartRide}
          className="w-full rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600"
        >
          Start a Ride
        </button>
        <p className="text-sm text-slate-500">
          Select a station and unlock a scooter to begin.
        </p>
      </div>
    </div>
  );
};

export default RideStatusCard;
