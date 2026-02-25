import { AppFooter, AppHeader } from '@/layouts';
import { Avatar, AvatarFallback } from '@/design-system/ui/avatar';
import { Card, CardContent } from '@/design-system/ui/card';
import { Button } from '@/design-system/ui/button';

interface StationOption {
  id: number | string;
  name: string;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

interface ProfilePageProps {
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
  profile: UserProfile | null;
  isLoading: boolean;
  isUnauthorized: boolean;
  onGoToLogin: () => void;
}

export const ProfilePage = ({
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
  profile,
  isLoading,
  isUnauthorized,
  onGoToLogin,
}: ProfilePageProps) => {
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

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 pt-24 pb-16">
        <div className="mb-6 space-y-2">
          <h1 className="text-2xl font-semibold">Profile</h1>
          <p className="text-sm text-muted-foreground">Your account details</p>
        </div>

        {isUnauthorized ? (
          <Card className="rounded-3xl border-border bg-card text-center">
            <CardContent className="space-y-4 p-8">
              <div className="text-lg font-semibold">Log in to view profile</div>
              <p className="text-sm text-muted-foreground">
                Please sign in to access your account details.
              </p>
              <Button className="w-full" onClick={onGoToLogin}>
                Go to Login
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="mx-auto w-full max-w-md rounded-3xl border-border bg-card text-center shadow">
            <CardContent className="space-y-4 p-8">
              <div className="flex justify-center">
                <Avatar size="lg" className="bg-primary text-primary-foreground">
                  <AvatarFallback className="text-lg font-semibold">
                    {userInitial ?? 'M'}
                  </AvatarFallback>
                </Avatar>
              </div>
              {isLoading ? (
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="h-4 w-32 animate-pulse rounded-full bg-muted" />
                  <div className="h-4 w-40 animate-pulse rounded-full bg-muted" />
                  <div className="h-4 w-28 animate-pulse rounded-full bg-muted" />
                </div>
              ) : (
                <div className="space-y-2 text-sm">
                  <div className="text-base font-semibold">{profile?.name ?? '—'}</div>
                  <div className="text-muted-foreground">{profile?.email ?? '—'}</div>
                  <div className="text-muted-foreground">{profile?.phone ?? '—'}</div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>

      <div className="mt-auto">
        <AppFooter />
      </div>
    </div>
  );
};

export default ProfilePage;
