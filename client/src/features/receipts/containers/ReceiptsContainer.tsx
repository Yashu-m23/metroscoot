import ReceiptsPage from '../components/ReceiptsPage';
import { useReceipts, useSummary } from '../hooks/useReceipts';

export const ReceiptsContainer = () => {
  const receiptsQuery = useReceipts();
  const summaryQuery = useSummary();

  return (
    <ReceiptsPage
      summary={
        summaryQuery.data ?? {
          total_rides: 0,
          total_spent: 0,
          total_distance_meters: 0,
        }
      }
      rides={receiptsQuery.data?.rides ?? []}
    />
  );
};

export default ReceiptsContainer;
