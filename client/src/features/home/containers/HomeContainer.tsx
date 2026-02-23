import { useSearchParams } from 'react-router-dom';
import { HomeView } from '../components';
import { useHomeState } from '../hooks';
import {
  featuredProducts,
  trendingProducts,
  categoryCards,
  promoSlides,
  quickAccess,
  footerCategories,
} from '../mockData';

/**
 * Container component for Home
 */
export const HomeContainer = () => {
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const state = useHomeState(isGuest);

  return (
    <HomeView
      featuredProducts={featuredProducts}
      trendingProducts={trendingProducts}
      categoryCards={categoryCards}
      promoSlides={promoSlides}
      quickAccess={quickAccess}
      footerCategories={footerCategories}
      state={state}
    />
  );
};

export default HomeContainer;
