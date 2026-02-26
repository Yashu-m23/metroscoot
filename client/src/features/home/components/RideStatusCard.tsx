import { useEffect, useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { Badge } from '@/design-system/ui/badge';
import { Button } from '@/design-system/ui/button';
import { Card, CardContent } from '@/design-system/ui/card';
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

const parseBackendDate = (value?: string) => {
  if (!value) return null;
  const hasTimezone = /([zZ]|[+-]\d{2}:\d{2})$/.test(value);
  return new Date(hasTimezone ? value : `${value}Z`);
};

export const RideStatusCard = ({
  ride,
  isLoading,
  isGuest,
  onStartRide,
  onGoToRide,
}: RideStatusCardProps) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!ride?.started_at) {
      return;
    }
    const startedAt = parseBackendDate(ride.started_at)?.getTime();
    if (!startedAt) return;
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
      <Card className="mx-auto w-full max-w-3xl rounded-3xl border-none bg-card/80 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
        <CardContent className="px-6 py-6">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-full rounded-full bg-muted" />
            <div className="h-12 w-full rounded-full bg-muted" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (ride && !isGuest) {
    const isPaused = ride.status === 'PAUSED';
    const statusLabel = isPaused ? 'PAUSED' : 'ACTIVE';
    return (
      <Card className="mx-auto w-full max-w-3xl rounded-3xl border-none bg-card shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
        <CardContent className="px-6 py-6">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
              <div className="flex w-full flex-col gap-3 md:flex-row">
                <Badge
                  className={`flex flex-1 justify-center rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground ${
                    isPaused ? 'bg-amber-500' : 'bg-primary'
                  }`}
                >
                  {statusLabel}
                </Badge>
                <Badge
                  variant="secondary"
                  className="flex flex-1 justify-center rounded-full px-6 py-3 text-sm font-medium"
                >
                  {formatDuration(elapsedSeconds)}
                </Badge>
                <Badge
                  variant="secondary"
                  className="flex flex-1 justify-center rounded-full px-6 py-3 text-base font-semibold"
                >
                  {formatMoney(cost)}
                </Badge>
              </div>
            </div>
            <Button type="button" onClick={onGoToRide} className="w-full rounded-full">
              Go to My Ride
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto w-full max-w-2xl rounded-3xl border-none bg-card text-center shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
      <CardContent className="px-8 py-8">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MapPin className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-foreground">Ready to ride?</h3>
            <p className="text-sm text-muted-foreground">
              Select a station and unlock a scooter to get started.
            </p>
          </div>
          <Button
            type="button"
            onClick={onStartRide}
            className="w-full max-w-md rounded-full bg-foreground text-background hover:bg-foreground/90"
          >
            Start a Ride
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RideStatusCard;
