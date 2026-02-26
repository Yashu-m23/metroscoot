import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfilePage from '../components/ProfilePage';
import { useProfile } from '../hooks/useProfile';
import { useStations } from '@/features/explore/hooks/useStations';
import { useCurrentRide } from '@/features/home/hooks/useCurrentRide';
import { useSelectedStation } from '@/hooks/useSelectedStation';
import { getAuthToken, clearAuthToken } from '@/utils/authToken';
import { getUserName, setUserName } from '@/utils/userProfile';
import { findScooterById } from '@/utils/scooterSearch';

export const ProfileContainer = () => {
  const navigate = useNavigate();
  const token = getAuthToken();
  const profileQuery = useProfile();
  const { ride } = useCurrentRide();
  const stationsQuery = useStations();
  const stations = useMemo(() => stationsQuery.data ?? [], [stationsQuery.data]);
  const { selectedStationId, setSelectedStationId } = useSelectedStation();
  const storedName = getUserName();
  const userInitial = storedName?.trim()?.charAt(0)?.toUpperCase();

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  useEffect(() => {
    if (profileQuery.data?.name) {
      setUserName(profileQuery.data.name);
    }
  }, [profileQuery.data?.name]);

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
    <ProfilePage
      stations={stations}
      selectedStationId={selectedStationId}
      onSelectStation={id => setSelectedStationId(Number(id))}
      onGoHome={() => navigate('/')}
      onGoToRide={() => navigate('/my-ride')}
      onGoToExplore={() => navigate('/explore')}
      onGoToProfile={() => navigate('/profile')}
      onGoToReceipts={() => navigate('/receipts')}
      onLogout={() => {
        clearAuthToken();
        navigate('/');
      }}
      onSearchScooter={handleSearchScooter}
      isGuest={!token}
      hasActiveRide={Boolean(ride)}
      userInitial={userInitial}
      profile={profileQuery.data ?? null}
      isLoading={profileQuery.isLoading}
      isUnauthorized={profileQuery.error?.message === 'UNAUTHORIZED'}
      onGoToLogin={() => navigate('/login')}
    />
  );
};

export default ProfileContainer;
