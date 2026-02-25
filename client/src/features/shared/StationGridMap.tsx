import { MapPin } from 'lucide-react';

interface GridDot {
  id: string;
  x: number;
  y: number;
  colorClass: string;
  isActiveRide?: boolean;
  isUnavailable?: boolean;
}

interface StationGridMapProps {
  dots: GridDot[];
  stationName?: string;
  onDotClick?: (id: string) => void;
  activeDotId?: string | null;
  showLegend?: boolean;
}

export const StationGridMap = ({
  dots,
  stationName,
  onDotClick,
  activeDotId,
  showLegend = true,
}: StationGridMapProps) => {
  return (
    <div className="rounded-xl border border-border bg-muted/40 p-4">
      <div className="relative h-[300px] w-full rounded-lg bg-[linear-gradient(90deg,rgba(148,163,184,0.25)_1px,transparent_1px),linear-gradient(180deg,rgba(148,163,184,0.25)_1px,transparent_1px)] bg-[size:28px_28px]">
        <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
          <MapPin className="h-5 w-5" />
        </div>
        {dots.map(dot => {
          const isSelected = activeDotId === dot.id || dot.isActiveRide;
          return (
            <div
              key={dot.id}
              role={onDotClick ? 'button' : undefined}
              tabIndex={onDotClick ? 0 : undefined}
              onClick={() => onDotClick?.(dot.id)}
              onKeyDown={event => {
                if (!onDotClick) return;
                if (event.key === 'Enter' || event.key === ' ') {
                  onDotClick(dot.id);
                }
              }}
              className={`absolute flex h-3 w-3 items-center justify-center rounded-full border border-white shadow transition ${dot.colorClass} ${
                dot.isUnavailable ? 'opacity-40' : 'opacity-100'
              } ${isSelected ? 'ring-4 ring-primary/40' : ''} ${
                dot.isActiveRide ? 'h-4 w-4 ring-4 ring-emerald-400/60' : ''
              }`}
              style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
            >
              {dot.isActiveRide ? (
                <span className="absolute -top-2 -right-2 h-2 w-2 rounded-full bg-emerald-500 shadow" />
              ) : null}
            </div>
          );
        })}
      </div>
      {showLegend ? (
        <div className="mt-4 flex items-center justify-center gap-6 text-xs text-foreground/70">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            &gt;60%
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            &gt;20%
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            &lt;20%
          </div>
        </div>
      ) : null}
      {stationName ? (
        <div className="mt-3 text-center text-xs text-foreground/60">{stationName}</div>
      ) : null}
    </div>
  );
};

export default StationGridMap;
