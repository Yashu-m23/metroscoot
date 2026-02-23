import type { CategoryPageData } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { CategoryHero } from './CategoryHero';
import { SubcategorySection } from './SubcategorySection';
import { CategoryFeaturedProducts } from './CategoryFeaturedProducts';
import { CategorySupportBanner } from './CategorySupportBanner';

interface CategoryViewProps {
  data: CategoryPageData;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onProductClick: (id: string) => void;
  onSubcategoryClick?: (item: CategoryPageData['subcategories'][number]) => void;
  viewAllHref: string;
  totalCount: number;
  skip: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export const CategoryView = ({
  data,
  favoriteIds,
  onToggleFavorite,
  onProductClick,
  onSubcategoryClick,
  viewAllHref,
  totalCount,
  skip,
  limit,
  onPageChange,
}: CategoryViewProps) => {
  return (
    <div className="mx-auto max-w-[1189px] px-6 py-4">
      <Breadcrumbs title={data.title} />
      <div className="mt-6">
        <CategoryHero
          title={data.title}
          description={data.heroDescription}
          stats={data.heroStats}
        />
      </div>
      <SubcategorySection
        items={data.subcategories}
        onItemClick={onSubcategoryClick}
        viewAllHref={viewAllHref}
      />
      <CategoryFeaturedProducts
        items={data.featuredProducts}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onProductClick={onProductClick}
        viewAllHref={viewAllHref}
        totalCount={totalCount}
        skip={skip}
        limit={limit}
        onPageChange={onPageChange}
      />
      <CategorySupportBanner />
    </div>
  );
};

export default CategoryView;
