import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { electronicsCategoryData } from '../mockData';
import { CategoryView } from '../components/CategoryView';
import { LaptopPlpView } from '../components/LaptopPlpView';
import { useCategoryState } from '../hooks';
import { laptopFilters, laptopProducts } from '../laptopData';

const titleCase = (value: string) => {
  if (!value) return '';
  return value
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const CategoryContainer = () => {
  const { slug = 'electronics' } = useParams();
  const [searchParams] = useSearchParams();
  const subCategory = searchParams.get('sub');
  const isGuest = searchParams.get('guest') === '1';
  const state = useCategoryState(isGuest);

  const data = useMemo(() => {
    return {
      ...electronicsCategoryData,
      slug,
      title: titleCase(slug),
    };
  }, [slug]);

  return (
    <ShopShell
      isSidebarCollapsed={state.isSidebarCollapsed}
      expandedCategory={state.expandedCategory}
      onToggleCollapse={() => state.setIsSidebarCollapsed(!state.isSidebarCollapsed)}
      onToggleCategory={state.toggleCategory}
      footerCategories={footerCategories}
    >
      {slug === 'electronics' && subCategory === 'laptops' ? (
        <LaptopPlpView title="Laptops" filters={laptopFilters} products={laptopProducts} />
      ) : (
        <CategoryView
          data={data}
          favoriteIds={state.favoriteIds}
          onToggleFavorite={state.toggleFavorite}
        />
      )}
    </ShopShell>
  );
};

export default CategoryContainer;
