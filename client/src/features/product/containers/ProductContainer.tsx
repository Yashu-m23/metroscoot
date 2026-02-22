import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { productDetail, ratingBreakdown, reviews, recentlyViewed } from '../mockData';
import { useProductState } from '../hooks/useProductState';
import { useCategoryState } from '@/features/category/hooks';
import ProductView from '../components/ProductView';

export const ProductContainer = () => {
  const state = useProductState(productDetail);
  const categoryState = useCategoryState();

  return (
    <ShopShell
      isSidebarCollapsed={categoryState.isSidebarCollapsed}
      expandedCategory={categoryState.expandedCategory}
      onToggleCollapse={() =>
        categoryState.setIsSidebarCollapsed(!categoryState.isSidebarCollapsed)
      }
      onToggleCategory={categoryState.toggleCategory}
      footerCategories={footerCategories}
    >
      <ProductView
        product={productDetail}
        breakdown={ratingBreakdown}
        reviews={reviews}
        recentlyViewed={recentlyViewed}
        selectedRam={state.selectedRam}
        selectedStorage={state.selectedStorage}
        selectedProcessor={state.selectedProcessor}
        selectedColorId={state.selectedColor.id}
        showToast={state.showToast}
        onSelectRam={state.setSelectedRam}
        onSelectStorage={state.setSelectedStorage}
        onSelectProcessor={state.setSelectedProcessor}
        onSelectColor={id =>
          state.setSelectedColor(productDetail.colors.find(color => color.id === id)!)
        }
        onAddToCart={() => state.setShowToast(true)}
        onCloseToast={() => state.setShowToast(false)}
      />
    </ShopShell>
  );
};

export default ProductContainer;
