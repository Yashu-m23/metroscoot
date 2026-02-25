import { useMemo } from 'react';
import HomeHeroMap from './HomeHeroMap';
import RideStatusCard from './RideStatusCard';
import GuestAuthDialog from './GuestAuthDialog';
import { Button } from '@/design-system/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/design-system/ui/dialog';
import { AppFooter, AppHeader } from '@/layouts';
import type { CurrentRide } from '../hooks/useCurrentRide';

interface HomePageProps {
  stations: { id: number | string; name: string }[];
  selectedStationId: string | number | null;
  onSelectStation: (id: string | number) => void;
  onGoHome: () => void;
  onSearchScooter: (query: string) => void;
  hasActiveRide: boolean;
  isGuest: boolean;
  isRideLoading: boolean;
  ride: CurrentRide | null;
  onStartRide: () => void;
  onGoToRide: () => void;
  onGoToExplore: () => void;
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
  onGoHome,
  onSearchScooter,
  hasActiveRide,
  isGuest,
  isRideLoading,
  ride,
  onStartRide,
  onGoToRide,
  onGoToExplore,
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
      <AppHeader
        stations={stationOptions}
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
        enableShadowOnScroll
        blockStationSwitch={hasActiveRide}
      />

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

      <AppFooter />

      <GuestAuthDialog open={showGuestDialog} onClose={onCloseGuestDialog} />
    </div>
  );
};

export default HomePage;
