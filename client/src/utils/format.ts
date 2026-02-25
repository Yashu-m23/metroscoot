export const formatCurrencyINR = (value: number) => `₹${value.toFixed(2)}`;

export const formatDuration = (seconds: number) => {
  const clamped = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
};

export const formatKm = (meters: number) => `${(meters / 1000).toFixed(2)} km`;

export const formatDateTime = (value?: string | null) => {
  if (!value) return '—';
  const hasTimezone = /([zZ]|[+-]\d{2}:\d{2})$/.test(value);
  const date = new Date(hasTimezone ? value : `${value}Z`);
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};
