import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ReceiptsPage from '../components/ReceiptsPage';
import { useReceipts, useSummary } from '../hooks/useReceipts';
import { useStations } from '@/features/explore/hooks/useStations';
import { useSelectedStation } from '@/hooks/useSelectedStation';
import { useCurrentRide } from '@/features/home/hooks/useCurrentRide';
import { getAuthToken, clearAuthToken } from '@/utils/authToken';
import { getUserName } from '@/utils/userProfile';
import { findScooterById } from '@/utils/scooterSearch';

export const ReceiptsContainer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [page, setPage] = useState(1);
  const limit = 10;
  const token = getAuthToken();
  const { ride } = useCurrentRide();
  const stationsQuery = useStations();
  const stations = useMemo(() => stationsQuery.data ?? [], [stationsQuery.data]);
  const { selectedStationId, setSelectedStationId } = useSelectedStation();
  const receiptsQuery = useReceipts(page, limit);
  const summaryQuery = useSummary();
  const userName = getUserName();
  const userInitial = userName?.trim()?.charAt(0)?.toUpperCase();
  const isUnauthorized =
    receiptsQuery.error?.message === 'UNAUTHORIZED' ||
    summaryQuery.error?.message === 'UNAUTHORIZED';
  const highlightRideId = (location.state as { highlightRideId?: number } | null)?.highlightRideId;

  const handleSearchScooter = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    try {
      const scooter = await findScooterById(trimmed);
      if (!scooter) {
        window.alert('Scooter not found.');
        return;
      }
      setSelectedStationId(scooter.station_id);
      navigate('/explore', {
        state: { highlightScooterId: scooter.id, stationId: scooter.station_id },
      });
    } catch {
      window.alert('Unable to search for scooter.');
    }
  };

  return (
    <ReceiptsPage
      stations={stations}
      selectedStationId={selectedStationId}
      onSelectStation={id => setSelectedStationId(Number(id))}
      onGoHome={() => navigate('/')}
      onGoToRide={() => navigate('/my-ride')}
      onGoToExplore={() => navigate('/explore')}
      onGoToProfile={() => {
        if (!token) {
          navigate('/signup');
          return;
        }
        navigate('/profile');
      }}
      onGoToReceipts={() => navigate('/receipts')}
      onLogout={() => {
        clearAuthToken();
        navigate('/');
      }}
      onSearchScooter={handleSearchScooter}
      isGuest={!token}
      hasActiveRide={Boolean(ride)}
      userInitial={userInitial}
      rides={receiptsQuery.data?.rides ?? []}
      total={receiptsQuery.data?.total ?? 0}
      page={page}
      limit={limit}
      onPageChange={setPage}
      summary={
        summaryQuery.data ?? {
          total_rides: 0,
          total_spent: 0,
          total_distance_meters: 0,
        }
      }
      currentRide={ride}
      isLoading={receiptsQuery.isLoading || summaryQuery.isLoading}
      isError={Boolean(receiptsQuery.error)}
      isUnauthorized={Boolean(isUnauthorized || !token)}
      onRetry={() => receiptsQuery.refetch()}
      highlightRideId={highlightRideId}
      onClearHighlight={() => navigate('/receipts', { replace: true })}
    />
  );
};

export default ReceiptsContainer;
