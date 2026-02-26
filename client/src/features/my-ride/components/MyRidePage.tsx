import { useMemo, useState } from 'react';
import { AlertTriangle, Battery, Clock, Pause, Play, Route, Square, Zap } from 'lucide-react';
import { Button } from '@/design-system/ui/button';
import { Card, CardContent } from '@/design-system/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/design-system/ui/dialog';
import { AppFooter, AppHeader } from '@/layouts';
import type { Station } from '@/features/explore/hooks/useStations';
import { StationGridMap } from '@/features/shared/StationGridMap';

interface RideSummary {
  id: number;
  scooter_id: string;
  station_id: number;
  status: 'UNLOCKING' | 'ACTIVE' | 'PAUSED' | 'ENDED' | 'CANCELLED';
  started_at: string;
  current_cost?: number | null;
  total_cost: number;
  deposit_blocked?: boolean;
}

interface MyRidePageProps {
  ride: RideSummary | null;
  isGuest: boolean;
  isLoading: boolean;
  stations: Station[];
  selectedStationId: number | null;
  onSelectStation: (id: number) => void;
  onGoHome: () => void;
  onGoToRide: () => void;
  onGoToExplore: () => void;
  onGoToProfile: () => void;
  onGoToReceipts: () => void;
  onLogout: () => void;
  userInitial?: string;
  onSearchScooter: (query: string) => void;
  hasActiveRide: boolean;
  rideScooterId?: string | null;
  activeScooterPosition?: { x: number; y: number } | null;
  stationName?: string | null;
  batteryPercent?: number | null;
  durationLabel: string;
  costLabel: string;
  distanceLabel: string;
  pauseRemainingLabel?: string | null;
  isOutOfBounds: boolean;
  oobRemainingLabel?: string | null;
  unlockRemainingLabel?: string | null;
  isActionLoading: boolean;
  error?: string | null;
  onPause: () => void;
  onResume: () => void;
  onEnd: () => void;
  onConfirmUnlock: () => void;
  onCancelUnlock: () => void;
  onBookRide: () => void;
  onLogin: () => void;
}

const formatTime = (isoString?: string) => {
  if (!isoString) return '--';
  const hasTimezone = /([zZ]|[+-]\d{2}:\d{2})$/.test(isoString);
  const date = new Date(hasTimezone ? isoString : `${isoString}Z`);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const MyRidePage = ({
  ride,
  isGuest,
  isLoading,
  stations,
  selectedStationId,
  onSelectStation,
  onGoHome,
  onGoToRide,
  onGoToExplore,
  onGoToProfile,
  onGoToReceipts,
  onLogout,
  userInitial,
  onSearchScooter,
  hasActiveRide,
  rideScooterId,
  activeScooterPosition,
  stationName,
  batteryPercent,
  durationLabel,
  costLabel,
  distanceLabel,
  pauseRemainingLabel,
  isOutOfBounds,
  oobRemainingLabel,
  unlockRemainingLabel,
  isActionLoading,
  error,
  onPause,
  onResume,
  onEnd,
  onConfirmUnlock,
  onCancelUnlock,
  onBookRide,
  onLogin,
}: MyRidePageProps) => {
  const [endOpen, setEndOpen] = useState(false);

  const summaryStyles = useMemo(() => {
    if (ride?.status === 'PAUSED') {
      return {
        container: 'border-amber-200 bg-amber-50',
        dot: 'bg-amber-500',
        text: 'text-amber-700',
      };
    }
    return {
      container: 'border-emerald-200 bg-emerald-50',
      dot: 'bg-emerald-500',
      text: 'text-emerald-700',
    };
  }, [ride?.status]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <AppHeader
        stations={stations}
        selectedStationId={selectedStationId}
        onSelectStation={id => onSelectStation(Number(id))}
        onGoHome={onGoHome}
        onGoToRide={onGoToRide}
        onGoToExplore={onGoToExplore}
        onGoToProfile={onGoToProfile}
        onGoToReceipts={onGoToReceipts}
        onLogout={onLogout}
        onSearchScooter={onSearchScooter}
        isGuest={isGuest}
        hasActiveRide={hasActiveRide}
        userInitial={userInitial}
      />

      <main className="flex-1 px-6 py-12">
        {isGuest ? (
          <Card className="mx-auto max-w-xl rounded-3xl border-border bg-card text-center shadow">
            <CardContent className="space-y-4 p-8">
              <div className="text-lg font-semibold">Please log in</div>
              <p className="text-sm text-muted-foreground">Sign in to view and manage your ride.</p>
              <Button onClick={onLogin} className="w-full rounded-full">
                Go to Login
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {!isGuest && !ride ? (
          <Card className="mx-auto max-w-xl rounded-3xl border-border bg-card text-center shadow">
            <CardContent className="space-y-4 p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <Zap className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="text-lg font-semibold">No Active Ride</div>
              <p className="text-sm text-muted-foreground">
                You don't have an active ride at the moment.
              </p>
              <Button onClick={onBookRide} className="w-full rounded-full">
                Book a Ride
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {!isGuest && ride?.status === 'UNLOCKING' ? (
          <Card className="mx-auto max-w-xl rounded-3xl border-border bg-card text-center shadow">
            <CardContent className="space-y-4 p-8">
              <div className="text-lg font-semibold">Unlocking scooter…</div>
              <p className="text-sm text-muted-foreground">Waiting for scooter confirmation.</p>
              <div className="text-sm text-foreground/80">
                Time remaining:{' '}
                <span className="font-semibold">{unlockRemainingLabel ?? '--:--'}</span>
              </div>
              <div className="flex flex-col gap-3">
                <Button className="w-full" onClick={onConfirmUnlock}>
                  Confirm Unlock
                </Button>
                <Button variant="outline" className="w-full" onClick={onCancelUnlock}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : null}

        {!isGuest && ride?.status === 'CANCELLED' ? (
          <Card className="mx-auto max-w-xl rounded-3xl border-border bg-card text-center shadow">
            <CardContent className="space-y-4 p-8">
              <div className="text-lg font-semibold">Unlock cancelled</div>
              <p className="text-sm text-muted-foreground">
                The unlock session was cancelled or timed out.
              </p>
              <Button onClick={onBookRide} className="w-full rounded-full">
                Explore scooters
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {!isGuest && ride && ride.status !== 'UNLOCKING' && ride.status !== 'CANCELLED' ? (
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
            <Card className={`rounded-3xl border ${summaryStyles.container}`}>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${summaryStyles.dot}`} />
                    <span className={`text-sm font-semibold ${summaryStyles.text}`}>
                      {ride.status}
                    </span>
                  </div>
                  <span className="text-2xl font-semibold text-foreground">{costLabel}</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 text-sm text-foreground/80">
                    <Clock className="h-4 w-4" />
                    <div>
                      <div className="text-xs text-foreground/60">Duration</div>
                      <div className="font-semibold">{durationLabel}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground/80">
                    <Battery className="h-4 w-4" />
                    <div>
                      <div className="text-xs text-foreground/60">Battery</div>
                      <div className="font-semibold">
                        {batteryPercent !== null && batteryPercent !== undefined
                          ? `${batteryPercent}%`
                          : '—'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground/80">
                    <Route className="h-4 w-4" />
                    <div>
                      <div className="text-xs text-foreground/60">Distance</div>
                      <div className="font-semibold">{distanceLabel}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {activeScooterPosition ? (
              <StationGridMap
                dots={[
                  {
                    id: rideScooterId ?? 'active',
                    x: activeScooterPosition.x,
                    y: activeScooterPosition.y,
                    colorClass: 'bg-emerald-500',
                    isActiveRide: true,
                  },
                ]}
                stationName={stationName ?? 'Active Scooter'}
                showLegend={false}
              />
            ) : null}

            <Card className="rounded-3xl border-border bg-card">
              <CardContent className="space-y-4 p-6">
                <div className="text-sm font-semibold">Ride Details</div>
                <div className="grid grid-cols-2 gap-3 text-sm text-foreground/80">
                  <div>Scooter ID</div>
                  <div className="text-right font-semibold text-foreground">{ride.scooter_id}</div>
                  <div>Station</div>
                  <div className="text-right font-semibold text-foreground">
                    {stationName ?? `STN${ride.station_id}`}
                  </div>
                  <div>Started At</div>
                  <div className="text-right font-semibold text-foreground">
                    {formatTime(ride.started_at)}
                  </div>
                  <div>Deposit (Blocked)</div>
                  <div className="text-right font-semibold text-foreground">
                    {ride.deposit_blocked ? '₹500' : '₹0'}
                  </div>
                </div>
              </CardContent>
            </Card>

            {isOutOfBounds ? (
              <Card className="rounded-3xl border border-amber-200 bg-amber-50">
                <CardContent className="space-y-2 p-5 text-sm text-amber-700">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertTriangle className="h-4 w-4" />
                    Out of bounds
                  </div>
                  <div>Return within {oobRemainingLabel ?? '--:--'} to avoid auto-end.</div>
                </CardContent>
              </Card>
            ) : null}

            {ride.status === 'PAUSED' ? (
              <Card className="rounded-3xl border border-amber-200 bg-amber-50">
                <CardContent className="space-y-1 p-5 text-sm text-amber-700">
                  <div className="font-semibold">Ride Paused</div>
                  <div>Auto-end in: {pauseRemainingLabel ?? '--:--'}</div>
                  <div className="text-xs text-amber-700/80">Reduced rate while paused: ₹5/min</div>
                </CardContent>
              </Card>
            ) : null}

            <Card className="rounded-3xl border-border bg-card">
              <CardContent className="space-y-4 p-6">
                <div className="text-sm font-semibold">Ride Controls</div>
                {error ? <div className="text-sm text-red-500">{error}</div> : null}
                {isOutOfBounds ? (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
                    Return to Metro Hub to end the ride.
                  </div>
                ) : null}
                <div className="flex flex-col gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={onPause}
                    disabled={isActionLoading || ride.status !== 'ACTIVE'}
                    data-testid="pause-btn"
                  >
                    <Pause className="h-4 w-4" />
                    Pause Ride
                  </Button>
                  <Button
                    type="button"
                    className="w-full"
                    onClick={onResume}
                    disabled={isActionLoading || ride.status !== 'PAUSED'}
                    data-testid="resume-btn"
                  >
                    <Play className="h-4 w-4" />
                    Resume Ride
                  </Button>
                </div>

                <Dialog open={endOpen} onOpenChange={setEndOpen}>
                  <DialogTrigger asChild>
                    <Button
                      type="button"
                      variant="destructive"
                      className="w-full"
                      disabled={isActionLoading || isOutOfBounds}
                      data-testid="end-btn"
                    >
                      <Square className="h-4 w-4" />
                      End Ride
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>End ride?</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to end this ride now?
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setEndOpen(false)}>
                        Cancel
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          setEndOpen(false);
                          onEnd();
                        }}
                        disabled={isOutOfBounds}
                        data-testid="confirm-end-btn"
                      >
                        End Ride
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {isLoading ? (
          <div className="mt-6 text-center text-xs text-muted-foreground">Refreshing ride…</div>
        ) : null}
      </main>

      <div className="mt-auto">
        <AppFooter />
      </div>
    </div>
  );
};

export default MyRidePage;
