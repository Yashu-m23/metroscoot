import { useMemo } from 'react';
import { MapPin } from 'lucide-react';
import { useHeroMapState } from '../hooks/useHeroMapState';

interface HomeHeroMapProps {
  stations: { id: number | string; name: string }[];
  isLoading: boolean;
}

const roadPaths = [
  'M 40 80 C 160 40, 260 120, 380 80 S 600 40, 720 100',
  'M 120 200 C 200 160, 320 240, 440 200 S 660 160, 820 230',
  'M 60 320 L 260 320 C 360 320, 460 260, 560 260 S 760 300, 900 260',
  'M 180 420 C 280 380, 420 460, 560 420 S 760 360, 900 420',
];

export const HomeHeroMap = ({ stations, isLoading }: HomeHeroMapProps) => {
  const { stationPoints, focusedStationId, setFocusedStationId, mapTransform } =
    useHeroMapState(stations);

  const scooterDots = useMemo(
    () =>
      roadPaths.map((path, index) => ({
        id: `dot-${index}`,
        path,
        duration: 14 + index * 3,
      })),
    []
  );

  const extraScooters = focusedStationId
    ? [
        { id: 'extra-1', offset: 10 },
        { id: 'extra-2', offset: 35 },
        { id: 'extra-3', offset: 62 },
      ]
    : [];

  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-slate-900 pb-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1f2937_0%,#0f172a_60%)]" />
      <div className="absolute inset-0 opacity-25">
        <div className="h-full w-full bg-[linear-gradient(90deg,rgba(148,163,184,0.2)_1px,transparent_1px),linear-gradient(180deg,rgba(148,163,184,0.2)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <div className="relative mx-auto flex h-[70vh] max-h-[620px] w-full items-center justify-center px-6">
        <div
          className="relative h-full w-full max-w-6xl transition-transform duration-700 ease-out"
          style={{ transform: mapTransform }}
        >
          <svg viewBox="0 0 960 520" className="absolute inset-0 h-full w-full" fill="none">
            {roadPaths.map(path => (
              <path
                key={path}
                d={path}
                stroke="rgba(148,163,184,0.45)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
          </svg>

          {scooterDots.map(dot => (
            <span
              key={dot.id}
              className="scooter-dot"
              style={{
                offsetPath: `path('${dot.path}')`,
                animationDuration: `${dot.duration}s`,
              }}
            />
          ))}

          {focusedStationId
            ? extraScooters.map(extra => (
                <span
                  key={extra.id}
                  className="scooter-dot scooter-dot--accent"
                  style={{
                    offsetPath: `path('${roadPaths[1]}')`,
                    animationDuration: `${12 + extra.offset}s`,
                    animationDelay: `${extra.offset / 10}s`,
                  }}
                />
              ))
            : null}

          {stationPoints.map(point => {
            const isFocused = focusedStationId === point.id;
            const isDimmed = focusedStationId && !isFocused;
            return (
              <div
                key={point.id}
                role="button"
                tabIndex={0}
                onClick={() => setFocusedStationId(isFocused ? null : point.id)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    setFocusedStationId(isFocused ? null : point.id);
                  }
                }}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-sm font-medium text-slate-100 transition"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-lg transition ${
                    isFocused
                      ? 'bg-emerald-500/80 shadow-[0_0_16px_rgba(16,185,129,0.6)]'
                      : 'bg-slate-800/70 shadow-[0_0_12px_rgba(59,130,246,0.35)]'
                  } ${isDimmed ? 'opacity-40' : 'opacity-100'} hover:scale-110`}
                >
                  <MapPin className="h-5 w-5 text-white" />
                </span>
                <span
                  className={`transition ${isDimmed ? 'opacity-40' : 'opacity-100'} ${isFocused ? 'text-emerald-200' : 'text-slate-200'}`}
                >
                  {point.name}
                </span>
              </div>
            );
          })}

          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center text-slate-300">
              Loading stations...
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default HomeHeroMap;
