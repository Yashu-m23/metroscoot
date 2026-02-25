import { useEffect, useMemo, useRef, useState } from 'react';
import type { OobPhase } from './useGeofenceSimulation';

interface UseScooterAnimationParams {
  phase: OobPhase;
  isPaused: boolean;
}

interface ScooterPosition {
  x: number;
  y: number;
}

export const useScooterAnimation = ({ phase, isPaused }: UseScooterAnimationParams) => {
  const [position, setPosition] = useState<ScooterPosition>({ x: 50, y: 50 });
  const phaseRef = useRef<OobPhase>(phase);
  const pausedRef = useRef(isPaused);

  const pathPoints = useMemo(
    () => [
      { x: 25, y: 35 },
      { x: 45, y: 30 },
      { x: 60, y: 45 },
      { x: 40, y: 55 },
      { x: 30, y: 50 },
    ],
    []
  );

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    let frameId: number;
    let t = 0;
    let returningStep = 0;

    const tick = () => {
      if (pausedRef.current) {
        frameId = window.requestAnimationFrame(tick);
        return;
      }

      const currentPhase = phaseRef.current;

      t += 0.004;

      if (currentPhase === 'IN_BOUNDS') {
        const index = Math.floor(t) % pathPoints.length;
        const nextIndex = (index + 1) % pathPoints.length;
        const progress = t - Math.floor(t);
        const start = pathPoints[index];
        const end = pathPoints[nextIndex];
        const x = start.x + (end.x - start.x) * progress;
        const y = start.y + (end.y - start.y) * progress;
        setPosition({ x, y });
      }

      if (currentPhase === 'OUT_OF_BOUNDS') {
        setPosition({ x: 105, y: 40 });
      }

      if (currentPhase === 'RETURNING') {
        returningStep += 1;
        const progress = Math.min(returningStep / 90, 1);
        if (progress < 1) {
          const x = 105 - 55 * progress;
          const y = 40 + 15 * progress;
          setPosition({ x, y });
        } else {
          const index = Math.floor(t) % pathPoints.length;
          const nextIndex = (index + 1) % pathPoints.length;
          const innerProgress = t - Math.floor(t);
          const start = pathPoints[index];
          const end = pathPoints[nextIndex];
          const x = start.x + (end.x - start.x) * innerProgress;
          const y = start.y + (end.y - start.y) * innerProgress;
          setPosition({ x, y });
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [pathPoints]);

  return position;
};

export default useScooterAnimation;
