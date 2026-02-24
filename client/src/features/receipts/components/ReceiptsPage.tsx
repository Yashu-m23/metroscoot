import { Card, CardContent } from '@/design-system/ui/card';

interface ReceiptRide {
  id: number;
  scooter_id: string;
  ended_at?: string | null;
  total_cost: number;
}

interface ReceiptsPageProps {
  summary: { total_rides: number; total_spent: number; total_distance_meters: number };
  rides: ReceiptRide[];
}

export const ReceiptsPage = ({ summary, rides }: ReceiptsPageProps) => {
  return (
    <div className="min-h-screen bg-background px-6 py-16 text-foreground">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <Card className="rounded-3xl border-border bg-card shadow">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold">Summary</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div>Total rides: {summary.total_rides}</div>
                <div>Total spent: ₹ {summary.total_spent}</div>
                <div>Total distance: {summary.total_distance_meters} m</div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-card shadow">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold">Receipts</h3>
              <div className="mt-4 space-y-3">
                {rides.map(ride => (
                  <div
                    key={ride.id}
                    className="flex items-center justify-between rounded-2xl border border-border px-4 py-3 text-sm"
                  >
                    <div>
                      <div className="font-medium">Scooter {ride.scooter_id}</div>
                      <div className="text-xs text-muted-foreground">
                        {ride.ended_at ?? 'Ended'}
                      </div>
                    </div>
                    <div className="font-semibold">₹ {ride.total_cost}</div>
                  </div>
                ))}
                {rides.length === 0 ? (
                  <div className="text-sm text-muted-foreground">No receipts yet.</div>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReceiptsPage;
