export interface RideSession {
  ride_id: number;
  station_id: number;
  scooter_id: string;
  last_known_status: string;
  cached_at: string;
}

const SESSION_KEY = 'metroscoot.session';

export const getRideSession = (): RideSession | null => {
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as RideSession;
  } catch {
    return null;
  }
};

export const setRideSession = (session: RideSession) => {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const clearRideSession = () => {
  window.localStorage.removeItem(SESSION_KEY);
};
