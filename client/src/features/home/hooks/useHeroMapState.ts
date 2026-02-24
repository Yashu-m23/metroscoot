import { useMemo, useState } from 'react';

export interface HeroStationPoint {
  id: string | number;
  name: string;
  x: number;
  y: number;
  focusTransform: string;
}

const defaultTransforms = [
  'translate(4%, 3%) scale(1.08)',
  'translate(-4%, 2%) scale(1.08)',
  'translate(2%, -3%) scale(1.08)',
];

export const useHeroMapState = (stations: { id: number | string; name: string }[]) => {
  const [focusedStationId, setFocusedStationId] = useState<string | number | null>(null);

  const stationPoints = useMemo<HeroStationPoint[]>(() => {
    if (stations.length > 0) {
      return stations.slice(0, 3).map((station, index) => ({
        id: station.id,
        name: station.name,
        x: [18, 52, 78][index] ?? 50,
        y: [28, 42, 65][index] ?? 50,
        focusTransform: defaultTransforms[index] ?? 'scale(1.08)',
      }));
    }

    return [
      { id: 'a', name: 'Metro Hub A', x: 18, y: 28, focusTransform: defaultTransforms[0] },
      { id: 'b', name: 'Metro Hub B', x: 52, y: 42, focusTransform: defaultTransforms[1] },
      { id: 'c', name: 'Metro Hub C', x: 78, y: 65, focusTransform: defaultTransforms[2] },
    ];
  }, [stations]);

  const focusedStation = stationPoints.find(point => point.id === focusedStationId) ?? null;
  const mapTransform = focusedStation?.focusTransform ?? 'scale(1)';

  return {
    stationPoints,
    focusedStationId,
    setFocusedStationId,
    mapTransform,
  };
};
