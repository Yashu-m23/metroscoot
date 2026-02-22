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
  const state = useHomeState();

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
