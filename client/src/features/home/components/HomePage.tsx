import { useEffect, useMemo, useRef, useState } from 'react';
import HomeHeroMap from './HomeHeroMap';
import RideStatusCard from './RideStatusCard';
import type { CurrentRide } from '../hooks/useCurrentRide';

interface HomePageProps {
  stations: { id: number | string; name: string }[];
  selectedStationId: string | number | null;
  onSelectStation: (id: string | number) => void;
  onSearchScooter: (query: string) => void;
  hasActiveRide: boolean;
  isGuest: boolean;
  isRideLoading: boolean;
  ride: CurrentRide | null;
  onStartRide: () => void;
  onGoToRide: () => void;
  onGoToProfile: () => void;
  onGoToReceipts: () => void;
  onLogout: () => void;
  isStationsLoading: boolean;
  isStationsError: boolean;
  onRetryStations: () => void;
  showStationError: boolean;
}

export const HomePage = ({
  stations,
  selectedStationId,
  onSelectStation,
  onSearchScooter,
  hasActiveRide,
  isGuest,
  isRideLoading,
  ride,
  onStartRide,
  onGoToRide,
  onGoToProfile,
  onGoToReceipts,
  onLogout,
  isStationsLoading,
  isStationsError,
  onRetryStations,
  showStationError,
}: HomePageProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showStationBlock, setShowStationBlock] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!profileRef.current) return;
      if (profileRef.current.contains(event.target as Node)) return;
      setProfileOpen(false);
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const stationOptions = useMemo(() => {
    if (stations.length) return stations;
    return [
      { id: 'a', name: 'Metro Hub A' },
      { id: 'b', name: 'Metro Hub B' },
      { id: 'c', name: 'Metro Hub C' },
    ];
  }, [stations]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? 'shadow-[0_6px_20px_rgba(15,23,42,0.08)]' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => (window.location.href = '#/')}
              className="flex items-center gap-2 text-lg font-semibold text-slate-900"
            >
              <span className="text-xl font-semibold text-emerald-500">🛴</span>
              <span>MetroScoot</span>
            </button>
            <div className="ml-4">
              <select
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                value={selectedStationId ?? ''}
                onChange={event => {
                  const nextId = event.target.value;
                  if (hasActiveRide) {
                    setShowStationBlock(true);
                    return;
                  }
                  if (nextId) {
                    onSelectStation(nextId);
                  }
                }}
              >
                <option value="">Select Station</option>
                {stationOptions.map(option => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
            <button
              type="button"
              className="transition hover:text-slate-900"
              onClick={onStartRide}
            >
              Explore
            </button>
            <button
              type="button"
              className="relative flex items-center gap-2 transition hover:text-slate-900"
              onClick={onGoToRide}
            >
              <span>My Ride</span>
              {hasActiveRide ? (
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              ) : null}
            </button>
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="relative hidden max-w-xs flex-1 md:block">
              <input
                value={searchValue}
                onChange={event => setSearchValue(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') {
                    onSearchScooter(searchValue);
                  }
                }}
                placeholder="Search Scooter ID"
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-emerald-400 focus:outline-none"
              />
            </div>
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(value => !value)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-lg"
              >
                {isGuest ? '👤' : '🙂'}
              </button>
              {profileOpen ? (
                <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-100 bg-white p-2 text-sm text-slate-700 shadow-lg">
                  <button
                    type="button"
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                    onClick={onGoToProfile}
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                    onClick={onGoToReceipts}
                  >
                    Receipts
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-lg px-3 py-2 text-left text-red-500 hover:bg-red-50"
                    onClick={onLogout}
                  >
                    Logout
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <main>
        <HomeHeroMap stations={stations} isLoading={isStationsLoading} />
        {isStationsError ? (
          <div className="hidden" aria-hidden="true" />
        ) : null}
        {showStationError ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-xl">
              <h3 className="text-lg font-semibold text-slate-900">Stations Unavailable</h3>
              <p className="mt-2 text-sm text-slate-500">
                Unable to load stations. Please try again.
              </p>
              <button
                type="button"
                className="mt-4 w-full rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white"
                onClick={onRetryStations}
              >
                Retry
              </button>
            </div>
          </div>
        ) : null}
        <section className="relative mt-8 px-6 pb-20">
          <RideStatusCard
            ride={ride}
            isGuest={isGuest}
            isLoading={isRideLoading}
            onStartRide={onStartRide}
            onGoToRide={onGoToRide}
          />
        </section>
      </main>

      <footer className="bg-slate-900 py-6 text-sm text-slate-300">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" className="hover:text-white">
              Privacy
            </button>
            <button type="button" className="hover:text-white">
              Accessibility
            </button>
            <button type="button" className="hover:text-white">
              Terms
            </button>
            <button type="button" className="hover:text-white">
              Helpline
            </button>
          </div>
          <div className="text-slate-400">© 2026 MetroScoot</div>
        </div>
      </footer>

      {showStationBlock ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">Station Locked</h3>
            <p className="mt-2 text-sm text-slate-500">
              You can’t switch stations during an active ride.
            </p>
            <button
              type="button"
              className="mt-4 w-full rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white"
              onClick={() => setShowStationBlock(false)}
            >
              Got it
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default HomePage;
