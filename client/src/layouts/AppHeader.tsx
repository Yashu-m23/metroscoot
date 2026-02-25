import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown, Search, AlertTriangle } from 'lucide-react';
import { Button } from '@/design-system/ui/button';
import { Input } from '@/design-system/ui/input';
import { Avatar, AvatarFallback } from '@/design-system/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/design-system/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/design-system/ui/dialog';
import MetroBikeIcon from '@/assets/icons/metro-bike.svg';

export interface StationOption {
  id: string | number;
  name: string;
}

interface AppHeaderProps {
  stations: StationOption[];
  selectedStationId: string | number | null;
  onSelectStation: (id: string | number) => void;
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
  enableShadowOnScroll?: boolean;
  blockStationSwitch?: boolean;
}

export const AppHeader = ({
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
  enableShadowOnScroll = false,
  blockStationSwitch = false,
}: AppHeaderProps) => {
  const location = useLocation();
  const [searchValue, setSearchValue] = useState('');
  const [showStationBlock, setShowStationBlock] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [oobActive, setOobActive] = useState(false);
  const oobStorageKey = 'metroscoot:oob_active';

  const selectedStationName = useMemo(() => {
    if (selectedStationId === null) return null;
    return stations.find(option => option.id === selectedStationId)?.name ?? null;
  }, [selectedStationId, stations]);

  useEffect(() => {
    if (!enableShadowOnScroll) return;
    const handleScroll = () => setScrolled(window.scrollY > 6);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [enableShadowOnScroll]);

  useEffect(() => {
    const checkOob = () => {
      setOobActive(window.localStorage.getItem(oobStorageKey) === 'true');
    };
    checkOob();
    const interval = window.setInterval(checkOob, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-background/95 backdrop-blur transition-shadow ${
          enableShadowOnScroll && scrolled ? 'shadow-[0_6px_20px_rgba(15,23,42,0.08)]' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              role="button"
              tabIndex={0}
              onClick={onGoHome}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  onGoHome();
                }
              }}
              className="flex cursor-pointer items-center gap-2 text-lg font-semibold text-foreground transition hover:text-foreground/80"
            >
              <img src={MetroBikeIcon} alt="MetroScoot" className="h-6 w-6" />
              <span>MetroScoot</span>
            </div>
            <div className="ml-4 hidden md:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="rounded-full border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm"
                    data-testid="header-station-select"
                  >
                    {selectedStationName ?? 'Select Station'}
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {stations.map(option => (
                    <DropdownMenuItem
                      key={option.id}
                      onClick={() => {
                        if (blockStationSwitch) {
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
              onClick={onGoToExplore}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  onGoToExplore();
                }
              }}
              className={`cursor-pointer transition hover:text-foreground ${
                location.pathname === '/explore' ? 'font-semibold text-foreground' : ''
              }`}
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
              className={`relative flex cursor-pointer items-center gap-2 transition hover:text-foreground ${
                location.pathname === '/my-ride' ? 'font-semibold text-foreground' : ''
              }`}
            >
              <span>My Ride</span>
              {hasActiveRide ? <span className="h-2 w-2 rounded-full bg-emerald-500" /> : null}
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="relative hidden max-w-xs flex-1 md:block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchValue}
                onChange={event => setSearchValue(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') {
                    onSearchScooter(searchValue);
                  }
                }}
                placeholder="Search Scooter ID"
                className="h-10 rounded-full bg-muted px-10 text-sm"
              />
            </div>
            {isGuest ? (
              <Button
                variant="ghost"
                className="h-10 w-10 rounded-full p-0"
                onClick={onGoToProfile}
              >
                <Avatar size="md" className="bg-muted text-muted-foreground">
                  <AvatarFallback>👤</AvatarFallback>
                </Avatar>
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 w-10 rounded-full p-0">
                    <Avatar size="md" className="bg-primary text-primary-foreground">
                      <AvatarFallback className="font-semibold">
                        {userInitial ?? 'M'}
                      </AvatarFallback>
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

      {oobActive ? (
        <div className="sticky top-[72px] z-30 bg-background/95">
          <div className="mx-auto w-full max-w-6xl px-6 pb-4">
            <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 shadow-sm">
              <AlertTriangle className="h-4 w-4" />
              Out of bounds. Return to the Metro Hub to avoid auto-end.
            </div>
          </div>
        </div>
      ) : null}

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
    </>
  );
};

export default AppHeader;
