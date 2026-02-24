import { useMemo } from 'react';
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
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="w-full max-w-md rounded-3xl bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-slate-900">Explore Scooters</h2>
            <p className="mt-2 text-sm text-slate-500">Select a station to see nearby scooters.</p>
            <select
              className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm"
              value={selectedStationId ?? ''}
              onChange={event => onSelectStation(Number(event.target.value))}
              data-testid="station-select"
            >
              <option value="">Select station</option>
              {stations.map(station => (
                <option key={station.id} value={station.id}>
                  {station.name}
                </option>
              ))}
            </select>

            <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {availableCount}/{scooters.length} available
            </div>

            {selectedScooter ? (
              <div className="mt-6 rounded-2xl border border-slate-200 p-4">
                <div className="text-sm text-slate-500">Scooter ID</div>
                <div className="font-semibold text-slate-900" data-testid="scooter-id">
                  {selectedScooter.id}
                </div>
                <div className="mt-3 text-sm text-slate-500">Battery</div>
                <div className="font-medium text-slate-900">{selectedScooter.battery_percent}%</div>
                <div className="mt-3 text-sm text-slate-500">Status</div>
                <div className="font-medium text-slate-900">{selectedScooter.status}</div>

                <button
                  type="button"
                  disabled={
                    selectedScooter.status !== 'AVAILABLE' || selectedScooter.battery_percent < 20
                  }
                  onClick={() => onUnlock('1234')}
                  className="mt-4 w-full rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
                  data-testid="unlock-btn"
                >
                  Unlock
                </button>
              </div>
            ) : null}
          </aside>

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
                <button
                  key={scooter.id}
                  type="button"
                  onClick={() => onSelectScooter(scooter)}
                  className="flex items-center gap-3 rounded-xl bg-slate-800 px-3 py-2 text-left text-sm hover:bg-slate-700"
                  data-testid="scooter-row"
                >
                  <span
                    className={`h-3 w-3 rounded-full ${getBatteryColor(scooter.battery_percent)}`}
                  />
                  <div>
                    <div className="font-medium">{scooter.id}</div>
                    <div className="text-xs text-slate-400">{scooter.battery_percent}%</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
