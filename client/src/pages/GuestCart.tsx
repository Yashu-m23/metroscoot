import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CartContainer } from '@/features/cart';

export const GuestCart = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('guest') === '1') return;

    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('guest', '1');
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams]);

  return <CartContainer />;
};

export default GuestCart;
