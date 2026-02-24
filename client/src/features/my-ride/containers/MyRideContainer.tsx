import { useNavigate } from 'react-router-dom';
import MyRidePage from '../components/MyRidePage';
import { useMyRide } from '../hooks/useMyRide';
import { getAuthToken } from '@/utils/authToken';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export const MyRideContainer = () => {
  const navigate = useNavigate();
  const token = getAuthToken();
  const { data } = useMyRide();
  const ride = data?.ride ?? null;

  const callRideAction = async (path: string) => {
    if (!token || !ride) return;
    await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  return (
    <MyRidePage
      ride={ride}
      onPause={() => callRideAction(`/rides/${ride?.id}/pause`)}
      onResume={() => callRideAction(`/rides/${ride?.id}/resume`)}
      onEnd={async () => {
        await callRideAction(`/rides/${ride?.id}/end`);
        navigate('/receipts');
      }}
    />
  );
};

export default MyRideContainer;
