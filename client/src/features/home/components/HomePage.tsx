import { useEffect, useMemo, useState } from 'react';
import HomeHeroMap from './HomeHeroMap';
import RideStatusCard from './RideStatusCard';
import GuestAuthDialog from './GuestAuthDialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/design-system/ui/dropdown-menu';
import { Button } from '@/design-system/ui/button';
import { Input } from '@/design-system/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/design-system/ui/dialog';
import { Avatar, AvatarFallback } from '@/design-system/ui/avatar';
import { ChevronDown } from 'lucide-react';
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
  userInitial?: string;
  showGuestDialog: boolean;
  onCloseGuestDialog: () => void;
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
  userInitial,
  showGuestDialog,
  onCloseGuestDialog,
  isStationsLoading,
  isStationsError,
  onRetryStations,
  showStationError,
}: HomePageProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showStationBlock, setShowStationBlock] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
    <div className="min-h-screen bg-background text-foreground">
      <header
        className={`sticky top-0 z-40 bg-background/95 backdrop-blur transition-shadow ${
          scrolled ? 'shadow-[0_6px_20px_rgba(15,23,42,0.08)]' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              role="button"
              tabIndex={0}
              onClick={() => (window.location.href = '#/')}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  window.location.href = '#/';
                }
              }}
              className="flex items-center gap-2 text-lg font-semibold text-foreground"
            >
              <span className="text-xl font-semibold text-emerald-500">🛴</span>
              <span>MetroScoot</span>
            </div>
            <div className="ml-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="rounded-full border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm"
                  >
                    {selectedStationId
                      ? (stationOptions.find(option => option.id === selectedStationId)?.name ??
                        'Select Station')
                      : 'Select Station'}
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  {stationOptions.map(option => (
                    <DropdownMenuItem
                      key={option.id}
                      onClick={() => {
                        if (hasActiveRide) {
                          setShowStationBlock(true);
                          return;
                        }
                        onSelectStation(option.id);
                      }}
                    >
                      {option.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
            <div
              role="button"
              tabIndex={0}
              onClick={onStartRide}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  onStartRide();
                }
              }}
              className="cursor-pointer transition hover:text-foreground"
            >
              Explore
            </div>
            <div
              role="button"
              tabIndex={0}
              onClick={onGoToRide}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  onGoToRide();
                }
              }}
              className="relative flex cursor-pointer items-center gap-2 transition hover:text-foreground"
            >
              <span>My Ride</span>
              {hasActiveRide ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="relative hidden max-w-xs flex-1 md:block">
              <Input
                value={searchValue}
                onChange={event => setSearchValue(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') {
                    onSearchScooter(searchValue);
                  }
                }}
                placeholder="Search Scooter ID"
                className="h-10 rounded-full bg-muted px-4 text-sm"
              />
            </div>
            {isGuest ? (
              <Button
                variant="ghost"
                className="h-10 w-10 rounded-full p-0"
                onClick={onGoToProfile}
              >
                <Avatar>
                  <AvatarFallback>👤</AvatarFallback>
                </Avatar>
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 w-10 rounded-full p-0">
                    <Avatar>
                      <AvatarFallback>{userInitial ?? 'M'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40">
                  <DropdownMenuItem onClick={onGoToProfile}>Profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={onGoToReceipts}>Receipts</DropdownMenuItem>
                  <DropdownMenuItem onClick={onLogout} variant="destructive">
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </header>

      <main>
        <HomeHeroMap stations={stations} isLoading={isStationsLoading} />
        {isStationsError ? <div className="hidden" aria-hidden="true" /> : null}
        <Dialog open={showStationError} onOpenChange={() => {}}>
          <DialogContent className="max-w-md text-center">
            <DialogHeader>
              <DialogTitle>Stations Unavailable</DialogTitle>
              <DialogDescription>Unable to load stations. Please try again.</DialogDescription>
            </DialogHeader>
            <Button className="mt-2 w-full" onClick={onRetryStations}>
              Retry
            </Button>
          </DialogContent>
        </Dialog>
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

      <footer className="bg-slate-900 py-6 text-sm text-muted-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <div className="flex flex-wrap items-center gap-6">
            <Button
              type="button"
              variant="ghost"
              className="h-auto px-0 text-muted-foreground hover:text-foreground"
            >
              Privacy
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-auto px-0 text-muted-foreground hover:text-foreground"
            >
              Accessibility
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-auto px-0 text-muted-foreground hover:text-foreground"
            >
              Terms
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-auto px-0 text-muted-foreground hover:text-foreground"
            >
              Helpline
            </Button>
          </div>
          <div className="text-muted-foreground">© 2026 MetroScoot</div>
        </div>
      </footer>

      <Dialog open={showStationBlock} onOpenChange={setShowStationBlock}>
        <DialogContent className="max-w-md text-center">
          <DialogHeader>
            <DialogTitle>Station Locked</DialogTitle>
            <DialogDescription>You can’t switch stations during an active ride.</DialogDescription>
          </DialogHeader>
          <Button className="mt-2 w-full" onClick={() => setShowStationBlock(false)}>
            Got it
          </Button>
        </DialogContent>
      </Dialog>
      <GuestAuthDialog open={showGuestDialog} onClose={onCloseGuestDialog} />
    </div>
  );
};

export default HomePage;
