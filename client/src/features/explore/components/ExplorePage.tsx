import { useMemo } from 'react';
import { Badge } from '@/design-system/ui/badge';
import { Button } from '@/design-system/ui/button';
import { Card, CardContent } from '@/design-system/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/design-system/ui/dropdown-menu';
import type { Scooter } from '../hooks/useStationScooters';
import type { Station } from '../hooks/useStations';

interface ExplorePageProps {
  stations: Station[];
  selectedStationId: number | null;
  onSelectStation: (id: number) => void;
  scooters: Scooter[];
  selectedScooter: Scooter | null;
  onSelectScooter: (scooter: Scooter) => void;
  onUnlock: (accessKey: string) => void;
  isLoading: boolean;
}

const getBatteryColor = (battery: number) => {
  if (battery < 20) return 'bg-red-500';
  if (battery <= 40) return 'bg-orange-400';
  return 'bg-emerald-400';
};

export const ExplorePage = ({
  stations,
  selectedStationId,
  onSelectStation,
  scooters,
  selectedScooter,
  onSelectScooter,
  onUnlock,
  isLoading,
}: ExplorePageProps) => {
  const availableCount = useMemo(
    () => scooters.filter(s => s.status === 'AVAILABLE' && s.battery_percent >= 20).length,
    [scooters]
  );

  return (
    <div className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row">
          <Card className="w-full max-w-md rounded-3xl border-border bg-card shadow">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-foreground">Explore Scooters</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Select a station to see nearby scooters.
              </p>
              <div className="mt-4" data-testid="station-select">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full rounded-xl border-border bg-background text-sm"
                    >
                      {selectedStationId
                        ? (stations.find(station => station.id === selectedStationId)?.name ??
                          'Select station')
                        : 'Select station'}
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

              <Badge variant="secondary" className="mt-6 rounded-2xl px-4 py-2 text-sm">
                {availableCount}/{scooters.length} available
              </Badge>

              {selectedScooter ? (
                <Card className="mt-6 rounded-2xl border-border">
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Scooter ID</div>
                    <div className="font-semibold text-foreground" data-testid="scooter-id">
                      {selectedScooter.id}
                    </div>
                    <div className="mt-3 text-sm text-muted-foreground">Battery</div>
                    <div className="font-medium text-foreground">
                      {selectedScooter.battery_percent}%
                    </div>
                    <div className="mt-3 text-sm text-muted-foreground">Status</div>
                    <div className="font-medium text-foreground">{selectedScooter.status}</div>

                    <Button
                      type="button"
                      disabled={
                        selectedScooter.status !== 'AVAILABLE' ||
                        selectedScooter.battery_percent < 20
                      }
                      onClick={() => onUnlock('1234')}
                      className="mt-4 w-full rounded-full"
                      data-testid="unlock-btn"
                    >
                      Unlock
                    </Button>
                  </CardContent>
                </Card>
              ) : null}
            </CardContent>
          </Card>

          <section className="flex-1 rounded-3xl bg-slate-900/95 p-6 text-slate-100 shadow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Station Map</h3>
                <p className="text-sm text-slate-300">Static overview for now.</p>
              </div>
              {isLoading ? <span className="text-xs">Loading...</span> : null}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              {scooters.map(scooter => (
                <Button
                  key={scooter.id}
                  type="button"
                  onClick={() => onSelectScooter(scooter)}
                  variant="secondary"
                  className="h-auto justify-start gap-3 rounded-xl bg-slate-800 px-3 py-2 text-left text-sm hover:bg-slate-700"
                  data-testid="scooter-row"
                >
                  <span
                    className={`h-3 w-3 rounded-full ${getBatteryColor(scooter.battery_percent)}`}
                  />
                  <div>
                    <div className="font-medium">{scooter.id}</div>
                    <div className="text-xs text-slate-400">{scooter.battery_percent}%</div>
                  </div>
                </Button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
