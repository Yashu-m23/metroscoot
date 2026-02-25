import { useMemo, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { AppFooter, AppHeader } from '@/layouts';
import { Badge } from '@/design-system/ui/badge';
import { Button } from '@/design-system/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/design-system/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/design-system/ui/dialog';
import { formatCurrencyINR, formatDateTime, formatDuration, formatKm } from '@/utils/format';

interface StationOption {
  id: number | string;
  name: string;
}

interface ReceiptRide {
  id: number;
  scooter_id: string;
  station_id: number;
  started_at: string;
  ended_at?: string | null;
  total_cost: number;
  total_duration_seconds: number;
  total_distance_meters: number;
}

interface ReceiptsPageProps {
  stations: StationOption[];
  selectedStationId: number | null;
  onSelectStation: (id: number | string) => void;
  onGoHome: () => void;
  onGoToRide: () => void;
  onGoToExplore: () => void;
  onGoToProfile: () => void;
  onGoToReceipts: () => void;
  onLogout: () => void;
  onSearchScooter: (query: string) => void;
  isGuest: boolean;
  hasActiveRide: boolean;
  userInitial?: string;
  rides: ReceiptRide[];
  total: number;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  summary: { total_rides: number; total_spent: number; total_distance_meters: number };
  currentRide: { deposit_blocked: boolean } | null;
  isLoading: boolean;
  isError: boolean;
  isUnauthorized: boolean;
  onRetry: () => void;
  highlightRideId?: number;
  onClearHighlight: () => void;
}

export const ReceiptsPage = ({
  stations,
  selectedStationId,
  onSelectStation,
  onGoHome,
  onGoToRide,
  onGoToExplore,
  onGoToProfile,
  onGoToReceipts,
  onLogout,
  onSearchScooter,
  isGuest,
  hasActiveRide,
  userInitial,
  rides,
  total,
  page,
  limit,
  onPageChange,
  summary,
  currentRide,
  isLoading,
  isError,
  isUnauthorized,
  onRetry,
  highlightRideId,
  onClearHighlight,
}: ReceiptsPageProps) => {
  const [selectedRide, setSelectedRide] = useState<ReceiptRide | null>(null);

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const depositBlocked = Boolean(currentRide?.deposit_blocked);
  const avgRideCost = summary.total_rides > 0 ? summary.total_spent / summary.total_rides : 0;

  const stationLookup = useMemo(() => {
    const map = new Map<number | string, string>();
    stations.forEach(station => map.set(station.id, station.name));
    return map;
  }, [stations]);

  const highlightedRide = highlightRideId
    ? (rides.find(item => item.id === highlightRideId) ?? null)
    : null;
  const modalRide = selectedRide ?? highlightedRide;

  if (isUnauthorized) {
    return (
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <AppHeader
          stations={stations}
          selectedStationId={selectedStationId}
          onSelectStation={onSelectStation}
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
        <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-1 items-center px-6 pt-24 pb-16">
          <Card className="w-full rounded-3xl border-border bg-card">
            <CardContent className="space-y-4 p-8 text-center">
              <CardTitle>Log in to view receipts</CardTitle>
              <CardDescription>Sign in to access your ride history.</CardDescription>
              <Button onClick={onGoToProfile} className="w-full">
                Log in
              </Button>
            </CardContent>
          </Card>
        </main>
        <div className="mt-auto">
          <AppFooter />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <AppHeader
        stations={stations}
        selectedStationId={selectedStationId}
        onSelectStation={onSelectStation}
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

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-24 pb-16">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Receipts & Deposit</h1>
          <p className="text-sm text-muted-foreground">View your ride history and deposit status</p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2.2fr_1fr]">
          <Card className="rounded-3xl border-border bg-card">
            <CardHeader>
              <CardTitle>Ride History</CardTitle>
              <CardDescription>Your past rides and receipts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={`skeleton-${index}`}
                      className="h-20 w-full rounded-2xl bg-muted/60 animate-pulse"
                    />
                  ))}
                </div>
              ) : null}

              {!isLoading && isError ? (
                <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                  <div>Unable to load receipts.</div>
                  <Button variant="outline" size="sm" className="mt-3" onClick={onRetry}>
                    Retry
                  </Button>
                </div>
              ) : null}

              {!isLoading && !isError && rides.length === 0 ? (
                <div className="rounded-2xl border border-border bg-muted/30 p-6 text-center">
                  <div className="text-sm font-semibold">No receipts yet</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Complete a ride to see history here.
                  </div>
                  <Button className="mt-4" onClick={onGoToExplore}>
                    Explore scooters
                  </Button>
                </div>
              ) : null}

              {!isLoading && !isError && rides.length > 0 ? (
                <div className="space-y-3">
                  {rides.map(ride => {
                    const stationName =
                      stationLookup.get(ride.station_id) ?? `STN${ride.station_id}`;
                    const rideLabel = `RIDE-${String(ride.id).padStart(3, '0')}`;
                    const metaTime = formatDateTime(ride.ended_at ?? ride.started_at);
                    return (
                      <div
                        key={ride.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedRide(ride)}
                        onKeyDown={event => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            setSelectedRide(ride);
                          }
                        }}
                        className={`rounded-2xl border border-border px-4 py-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted/50 ${
                          selectedRide?.id === ride.id || highlightedRide?.id === ride.id
                            ? 'ring-1 ring-ring bg-muted/30'
                            : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold">{rideLabel}</span>
                            <Badge variant="secondary">Completed</Badge>
                          </div>
                          <div className="text-sm font-semibold">
                            {formatCurrencyINR(ride.total_cost)}
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                          <span>{metaTime}</span>
                          <span>{ride.scooter_id}</span>
                          <span>{stationName}</span>
                          <span>{formatDuration(ride.total_duration_seconds)}</span>
                          <span>{formatKm(ride.total_distance_meters)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              <div className="flex items-center justify-between pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(Math.max(1, page - 1))}
                  disabled={page <= 1}
                >
                  Previous
                </Button>
                <div className="text-xs text-muted-foreground">
                  Page {page} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(Math.min(totalPages, page + 1))}
                  disabled={page * limit >= total}
                >
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-3xl border-border bg-card">
              <CardHeader>
                <CardTitle>Deposit Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-semibold">₹500</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <Badge
                    className={`flex items-center gap-1 ${
                      depositBlocked ? 'bg-muted text-foreground' : 'bg-primary/10 text-primary'
                    }`}
                  >
                    {depositBlocked ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Unlock className="h-3.5 w-3.5" />
                    )}
                    {depositBlocked ? 'Blocked' : 'Released'}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {depositBlocked
                    ? 'Deposit is blocked during a ride and will be released when you return to the Metro Hub and end the ride.'
                    : 'No active ride. Your deposit is currently not blocked.'}
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-border bg-card">
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total rides</span>
                  <span className="font-semibold">{summary.total_rides}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total spent</span>
                  <span className="font-semibold">{formatCurrencyINR(summary.total_spent)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total distance</span>
                  <span className="font-semibold">{formatKm(summary.total_distance_meters)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Avg. ride cost</span>
                  <span className="font-semibold">{formatCurrencyINR(avgRideCost)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <div className="mt-auto">
        <AppFooter />
      </div>

      <Dialog
        open={Boolean(modalRide)}
        onOpenChange={open => {
          if (!open) {
            setSelectedRide(null);
            if (highlightRideId) {
              onClearHighlight();
            }
          }
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Receipt — RIDE-{String(modalRide?.id ?? '').padStart(3, '0')}</DialogTitle>
          </DialogHeader>
          {modalRide ? (
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Scooter ID</span>
                <span className="font-medium">{modalRide.scooter_id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Station</span>
                <span className="font-medium">
                  {stationLookup.get(modalRide.station_id) ?? `STN${modalRide.station_id}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Started at</span>
                <span className="font-medium">{formatDateTime(modalRide.started_at)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Ended at</span>
                <span className="font-medium">{formatDateTime(modalRide.ended_at)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-medium">
                  {formatDuration(modalRide.total_duration_seconds)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Distance</span>
                <span className="font-medium">{formatKm(modalRide.total_distance_meters)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total cost</span>
                <span className="font-semibold">{formatCurrencyINR(modalRide.total_cost)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Deposit</span>
                <Badge className="bg-primary/10 text-primary">Released</Badge>
              </div>
              <Button
                variant="outline"
                className="mt-2 w-full"
                onClick={() => setSelectedRide(null)}
              >
                Close
              </Button>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReceiptsPage;
