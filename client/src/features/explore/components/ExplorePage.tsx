import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Battery, Zap, ChevronDown, AlertCircle, MapPin } from 'lucide-react';
import { Badge } from '@/design-system/ui/badge';
import { Button } from '@/design-system/ui/button';
import { Card, CardContent } from '@/design-system/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/design-system/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/design-system/ui/dialog';
import { Input } from '@/design-system/ui/input';
import GuestAuthDialog from '@/features/home/components/GuestAuthDialog';
import { AppFooter, AppHeader } from '@/layouts';
import { StationGridMap } from '@/features/shared/StationGridMap';
import type { Scooter, ScooterFilters } from '../hooks/useStationScooters';
import type { Station } from '../hooks/useStations';

interface UnlockRide {
  id: number;
  scooter_id: string;
  station_id: number;
  status: string;
  unlock_deadline?: string | null;
}

interface ExplorePageProps {
  stations: Station[];
  selectedStationId: number | null;
  onSelectStation: (id: number) => void;
  scooters: Scooter[];
  selectedScooter: Scooter | null;
  onSelectScooter: (scooter: Scooter) => void;
  onUnlock: (accessKey: string) => Promise<{
    ok: boolean;
    code?: string;
    message?: string;
    ride?: UnlockRide;
  }>;
  onConfirmUnlock: (rideId: number) => Promise<{ ok: boolean; code?: string; message?: string }>;
  onCancelUnlock: (rideId: number) => Promise<{ ok: boolean; code?: string; message?: string }>;
  onFetchRide: (rideId: number) => Promise<{
    ok: boolean;
    code?: string;
    message?: string;
    ride?: UnlockRide;
  }>;
  isLoading: boolean;
  isGuest: boolean;
  hasActiveRide: boolean;
  filters: ScooterFilters;
  onChangeFilters: (filters: ScooterFilters) => void;
  onGoHome: () => void;
  onGoToRide: () => void;
  onGoToExplore: () => void;
  onGoToProfile: () => void;
  onGoToReceipts: () => void;
  onLogout: () => void;
  userInitial?: string;
  onSearchScooter: (query: string) => void;
}

const getBatteryTone = (battery: number) => {
  if (battery <= 20) return 'red';
  if (battery <= 60) return 'amber';
  return 'green';
};

const batteryClasses = (battery: number) => {
  const tone = getBatteryTone(battery);
  if (tone === 'red') return 'bg-red-500 text-red-500';
  if (tone === 'amber') return 'bg-amber-500 text-amber-500';
  return 'bg-emerald-500 text-emerald-500';
};

const fallbackPositions = [
  { x: 18, y: 52 },
  { x: 34, y: 38 },
  { x: 52, y: 52 },
  { x: 70, y: 44 },
  { x: 82, y: 50 },
  { x: 28, y: 66 },
  { x: 60, y: 62 },
  { x: 74, y: 30 },
];

const computeMapPositions = (items: Scooter[]) => {
  const xStart = 10;
  const xEnd = 90;
  const yStart = 22;
  const yEnd = 78;

  return items.map((_, index) => {
    if (index < fallbackPositions.length) {
      return fallbackPositions[index];
    }
    const x = xStart + Math.random() * (xEnd - xStart);
    const y = yStart + Math.random() * (yEnd - yStart);
    return { x, y };
  });
};

export const ExplorePage = ({
  stations,
  selectedStationId,
  onSelectStation,
  scooters,
  selectedScooter,
  onSelectScooter,
  onUnlock,
  onConfirmUnlock,
  onCancelUnlock,
  onFetchRide,
  isLoading,
  isGuest,
  hasActiveRide,
  filters,
  onChangeFilters,
  onGoHome,
  onGoToRide,
  onGoToExplore,
  onGoToProfile,
  onGoToReceipts,
  onLogout,
  userInitial,
  onSearchScooter,
}: ExplorePageProps) => {
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [accessKey, setAccessKey] = useState('');
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [guestDialogOpen, setGuestDialogOpen] = useState(false);
  const [unlockingRide, setUnlockingRide] = useState<UnlockRide | null>(null);
  const [unlockRemaining, setUnlockRemaining] = useState<string | null>(null);
  const [unlockExpired, setUnlockExpired] = useState(false);
  const [unlockAcked, setUnlockAcked] = useState(false);
  const [unlockAckFailed, setUnlockAckFailed] = useState(false);
  const timeoutSettledRef = useRef(false);
  const ackTriggeredRef = useRef(false);
  const unlockDeadlineRef = useRef<number | null>(null);

  const selectedStation = stations.find(station => station.id === selectedStationId) ?? null;
  const mapPositions = useMemo(() => computeMapPositions(scooters), [scooters]);
  const gridDots = useMemo(
    () =>
      scooters.map((scooter, index) => {
        const position = mapPositions[index] ?? { x: 50, y: 50 };
        return {
          id: scooter.id,
          x: position.x,
          y: position.y,
          colorClass: batteryClasses(scooter.battery_percent).split(' ')[0],
          isUnavailable: scooter.status !== 'AVAILABLE',
        };
      }),
    [scooters, mapPositions]
  );

  const availableCount = useMemo(
    () => scooters.filter(s => s.status === 'AVAILABLE' && s.battery_percent >= 20).length,
    [scooters]
  );

  const handleUnlockClick = () => {
    if (isGuest) {
      setGuestDialogOpen(true);
      return;
    }
    if (hasActiveRide) return;
    setUnlockError(null);
    setAccessKey('');
    setUnlockOpen(true);
  };

  const handleConfirmUnlock = async () => {
    if (!accessKey.trim()) {
      setUnlockError('Please enter an access key.');
      return;
    }
    const result = await onUnlock(accessKey.trim());
    if (result.ok && result.ride) {
      setUnlockOpen(false);
      setUnlockingRide(result.ride);
      setUnlockExpired(false);
      setUnlockAcked(false);
      setUnlockAckFailed(false);
      timeoutSettledRef.current = false;
      ackTriggeredRef.current = false;
      unlockDeadlineRef.current = Date.now() + 30_000;
      return;
    }
    if (result.code === 'UNAUTHORIZED') {
      setUnlockOpen(false);
      setGuestDialogOpen(true);
      return;
    }
    setUnlockError(result.message ?? 'Unable to unlock scooter.');
  };

  const handleConfirmUnlocking = useCallback(async () => {
    if (!unlockingRide) return;
    const result = await onConfirmUnlock(unlockingRide.id);
    if (result.ok) {
      setUnlockingRide(null);
      return;
    }
    setUnlockError(result.message ?? 'Unable to confirm unlock.');
    if (result.code === 'UNLOCK_TIMEOUT') {
      setUnlockingRide(null);
    }
  }, [onConfirmUnlock, unlockingRide]);

  const handleCancelUnlocking = async () => {
    if (!unlockingRide) return;
    await onCancelUnlock(unlockingRide.id);
    setUnlockingRide(null);
    setUnlockExpired(false);
    setUnlockAcked(false);
    setUnlockAckFailed(false);
    timeoutSettledRef.current = false;
    ackTriggeredRef.current = false;
    unlockDeadlineRef.current = null;
  };

  useEffect(() => {
    if (!unlockingRide) {
      window.setTimeout(() => {
        setUnlockRemaining(null);
        setUnlockExpired(false);
        setUnlockAcked(false);
        setUnlockAckFailed(false);
        timeoutSettledRef.current = false;
        ackTriggeredRef.current = false;
        unlockDeadlineRef.current = null;
      }, 0);
      return;
    }
    const isAckFailureSim = unlockingRide.scooter_id === 'SCOOTER_03_12';
    if (!unlockDeadlineRef.current) {
      unlockDeadlineRef.current = Date.now() + 30_000;
    }
    const deadline = unlockDeadlineRef.current;
    if (!ackTriggeredRef.current) {
      ackTriggeredRef.current = true;
      if (!isAckFailureSim) {
        window.setTimeout(() => {
          if (unlockExpired || !unlockingRide) return;
          setUnlockAcked(true);
          handleConfirmUnlocking();
        }, 6000);
      }
    }
    const tick = () => {
      const remaining = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      const mins = Math.floor(remaining / 60);
      const secs = remaining % 60;
      setUnlockRemaining(`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
      if (remaining === 0) {
        if (isAckFailureSim && !unlockAckFailed) {
          setUnlockAckFailed(true);
          return;
        }
        if (!timeoutSettledRef.current) {
          timeoutSettledRef.current = true;
          onFetchRide(unlockingRide.id).then(response => {
            if (response.ride?.status === 'CANCELLED') {
              setUnlockExpired(true);
              setUnlockError('Unlock timed out. Please try again.');
            }
          });
        }
      }
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [unlockingRide, onFetchRide, unlockExpired, handleConfirmUnlocking, unlockAckFailed]);

  const isBatteryLow = selectedScooter ? selectedScooter.battery_percent <= 20 : false;
  const canUnlock =
    selectedScooter && selectedScooter.status === 'AVAILABLE' && !isBatteryLow && !hasActiveRide;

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

      <main className="flex-1 px-6 py-10">
        <div className="mx-auto w-full max-w-6xl">
          {!selectedStationId ? (
            <div className="flex min-h-[60vh] items-center justify-center">
              <Card className="w-full max-w-xl">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted text-foreground">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold">
                    Select a station to explore scooters
                  </h2>
                  <p className="mt-2 text-sm text-foreground/70">
                    Choose a metro hub from the station selector.
                  </p>
                  <Button
                    type="button"
                    className="mt-6"
                    data-testid="station-select"
                    onClick={() => {
                      const firstStation = stations[0];
                      if (firstStation) {
                        onSelectStation(firstStation.id);
                      }
                    }}
                  >
                    Select Station
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="flex flex-col gap-6 lg:flex-row">
              <aside className="w-full max-w-md space-y-6">
                <Card>
                  <CardContent className="space-y-4 p-6">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-foreground/70">Station</div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="gap-1">
                            {selectedStation?.name ?? 'Select station'}
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-64">
                          {stations.map(station => (
                            <DropdownMenuItem
                              key={station.id}
                              onClick={() => onSelectStation(station.id)}
                            >
                              {station.name}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">Scooter Details</h2>
                      {selectedScooter ? null : (
                        <p className="mt-2 text-sm text-foreground/70">
                          Select a scooter from the list or map to view details.
                        </p>
                      )}
                    </div>

                    {selectedScooter ? (
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-foreground/70">Scooter ID</div>
                          <div className="text-lg font-semibold" data-testid="scooter-id">
                            {selectedScooter.id}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm text-foreground/70">
                            <span>Battery Level</span>
                            <span
                              className={`text-sm font-semibold ${batteryClasses(selectedScooter.battery_percent).split(' ')[1]}`}
                            >
                              {selectedScooter.battery_percent}%
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Battery className="h-4 w-4 text-foreground/70" />
                            <div className="h-2 w-full rounded-full bg-muted">
                              <div
                                className={`h-2 rounded-full ${batteryClasses(selectedScooter.battery_percent).split(' ')[0]}`}
                                style={{
                                  width: `${Math.min(100, selectedScooter.battery_percent)}%`,
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-sm text-foreground/70">Status</div>
                          <Badge className="mt-2 px-3 py-1">{selectedScooter.status}</Badge>
                        </div>

                        {isBatteryLow ? (
                          <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            <AlertCircle className="h-4 w-4" />
                            Battery too low. Please select another scooter.
                          </div>
                        ) : null}
                        {hasActiveRide ? (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                            You already have an ongoing ride.
                          </div>
                        ) : null}

                        {selectedScooter.status === 'AVAILABLE' ? (
                          <Button
                            type="button"
                            className="w-full"
                            variant={canUnlock ? 'default' : 'secondary'}
                            onClick={handleUnlockClick}
                            disabled={!canUnlock}
                            data-testid="unlock-btn"
                          >
                            <Zap className="h-4 w-4" />
                            Unlock Scooter
                          </Button>
                        ) : null}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="text-sm text-foreground/70">Fleet summary</div>
                    <div className="mt-2 text-lg font-semibold">
                      {availableCount} / {scooters.length} scooters available
                    </div>
                    <div className="mt-1 text-sm text-foreground/70">
                      Station: {selectedStation?.name ?? 'Selected Station'}
                    </div>
                  </CardContent>
                </Card>
              </aside>

              <section className="flex-1 space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <MapPin className="h-4 w-4" />
                        {selectedStation?.name ?? 'Station'}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              Availability: {filters.available ? 'Available' : 'All'}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, available: false })}
                            >
                              All
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, available: true })}
                            >
                              Available only
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              Battery: {filters.minBattery ? `≥${filters.minBattery}%` : 'All'}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, minBattery: undefined })}
                            >
                              All
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, minBattery: 20 })}
                            >
                              ≥20%
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, minBattery: 40 })}
                            >
                              ≥40%
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, minBattery: 60 })}
                            >
                              ≥60%
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              Sort: {filters.sortBy === 'battery' ? 'Battery' : 'Updated'}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem
                              onClick={() => onChangeFilters({ ...filters, sortBy: 'battery' })}
                            >
                              Battery high → low
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                onChangeFilters({ ...filters, sortBy: 'last_updated' })
                              }
                            >
                              Updated recently
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <StationGridMap
                      dots={gridDots}
                      stationName={selectedStation?.name}
                      activeDotId={selectedScooter?.id ?? null}
                      onDotClick={id => {
                        const scooter = scooters.find(item => item.id === id);
                        if (scooter) {
                          onSelectScooter(scooter);
                        }
                      }}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">
                        Scooters at {selectedStation?.name ?? 'Station'}
                      </h3>
                      {isLoading ? (
                        <span className="text-xs text-foreground/70">Loading...</span>
                      ) : null}
                    </div>
                    <div className="mt-4 space-y-3">
                      {scooters.map(scooter => {
                        const selected = selectedScooter?.id === scooter.id;
                        return (
                          <Card
                            key={scooter.id}
                            className={`border-border ${selected ? 'ring-2 ring-primary/40' : ''}`}
                          >
                            <CardContent
                              className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3"
                              onClick={() => onSelectScooter(scooter)}
                              data-testid="scooter-row"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className={`h-3 w-3 rounded-full ${batteryClasses(scooter.battery_percent).split(' ')[0]}`}
                                />
                                <div>
                                  <div className="text-sm font-semibold">{scooter.id}</div>
                                  <div className="text-xs text-foreground/70">
                                    Battery: {scooter.battery_percent}%
                                  </div>
                                </div>
                              </div>
                              <Badge className="px-3 py-1">{scooter.status}</Badge>
                            </CardContent>
                          </Card>
                        );
                      })}
                      {scooters.length === 0 ? (
                        <div className="text-sm text-foreground/70">
                          No scooters available right now.
                        </div>
                      ) : null}
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>
          )}
        </div>
      </main>

      <AppFooter />

      <Dialog open={unlockOpen} onOpenChange={setUnlockOpen}>
        <DialogContent className="w-[320px] max-w-[320px] p-4">
          <DialogHeader>
            <DialogTitle className="text-base">Unlock Scooter</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-xs text-foreground/70">
              Enter your access key to unlock {selectedScooter?.id ?? 'this scooter'}
            </p>
            <div className="space-y-2">
              <div className="text-xs font-medium text-foreground">Access Key</div>
              <Input
                value={accessKey}
                onChange={event => setAccessKey(event.target.value)}
                placeholder="Enter access key"
                data-testid="access-key-input"
                className="h-8 text-xs"
              />
            </div>
            {unlockError ? <p className="text-xs text-red-500">{unlockError}</p> : null}
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setUnlockOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleConfirmUnlock}
                data-testid="verify-unlock"
                disabled={!accessKey.trim()}
                size="sm"
              >
                Unlock
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(unlockingRide)} onOpenChange={() => setUnlockingRide(null)}>
        <DialogContent className="w-[320px] max-w-[320px] p-4">
          <DialogHeader>
            <DialogTitle className="text-base">Unlocking Scooter</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 text-xs text-foreground/70">
            <div>
              {unlockExpired
                ? 'Unlock cancelled.'
                : unlockAckFailed
                  ? 'IoT ACK failed.'
                  : unlockAcked
                    ? 'IoT ACK successful.'
                    : 'Waiting for scooter confirmation.'}
            </div>
            {!unlockExpired ? (
              <div>
                Time remaining: <span className="font-semibold">{unlockRemaining ?? '00:30'}</span>
              </div>
            ) : null}
            {unlockError ? <div className="text-xs text-red-500">{unlockError}</div> : null}
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={handleCancelUnlocking}>
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleConfirmUnlocking}
                disabled={unlockExpired || unlockAckFailed}
              >
                OK
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <GuestAuthDialog open={guestDialogOpen} onClose={() => setGuestDialogOpen(false)} />
    </div>
  );
};

export default ExplorePage;
