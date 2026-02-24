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
      <div className="min-h-screen bg-slate-50 px-6 py-20 text-center">
        <h2 className="text-xl font-semibold">No Active Ride</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-6 shadow">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white">
              {ride.status}
            </span>
            <span className="text-sm text-slate-500">Ride ID: {ride.id}</span>
          </div>
          <div className="text-lg font-semibold">Scooter: {ride.scooter_id}</div>
          <div className="text-sm text-slate-500">
            Current cost: ₹ {ride.current_cost ?? ride.total_cost}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onPause}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              data-testid="pause-btn"
            >
              Pause
            </button>
            <button
              type="button"
              onClick={onResume}
              className="rounded-full bg-slate-700 px-4 py-2 text-sm font-semibold text-white"
              data-testid="resume-btn"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={onEnd}
              className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white"
              data-testid="end-btn"
            >
              End Ride
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyRidePage;
