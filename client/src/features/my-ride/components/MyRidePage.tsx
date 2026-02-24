import { Badge } from '@/design-system/ui/badge';
import { Button } from '@/design-system/ui/button';
import { Card, CardContent } from '@/design-system/ui/card';

interface RideSummary {
  id: number;
  scooter_id: string;
  status: 'ACTIVE' | 'PAUSED' | 'ENDED';
  current_cost?: number | null;
  total_cost: number;
}

interface MyRidePageProps {
  ride: RideSummary | null;
  onPause: () => void;
  onResume: () => void;
  onEnd: () => void;
}

export const MyRidePage = ({ ride, onPause, onResume, onEnd }: MyRidePageProps) => {
  if (!ride) {
    return (
      <div className="min-h-screen bg-background px-6 py-20 text-center text-foreground">
        <h2 className="text-xl font-semibold">No Active Ride</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-6 py-16 text-foreground">
      <Card className="mx-auto max-w-2xl rounded-3xl border-border bg-card shadow">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Badge className="rounded-full px-4 py-2 text-xs font-semibold">{ride.status}</Badge>
              <span className="text-sm text-muted-foreground">Ride ID: {ride.id}</span>
            </div>
            <div className="text-lg font-semibold">Scooter: {ride.scooter_id}</div>
            <div className="text-sm text-muted-foreground">
              Current cost: ₹ {ride.current_cost ?? ride.total_cost}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                type="button"
                onClick={onPause}
                className="rounded-full"
                data-testid="pause-btn"
              >
                Pause
              </Button>
              <Button
                type="button"
                onClick={onResume}
                variant="secondary"
                className="rounded-full"
                data-testid="resume-btn"
              >
                Resume
              </Button>
              <Button
                type="button"
                onClick={onEnd}
                variant="destructive"
                className="rounded-full"
                data-testid="end-btn"
              >
                End Ride
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MyRidePage;
