import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { productDetail, ratingBreakdown, reviews, recentlyViewed } from '../mockData';
import { useProductState } from '../hooks/useProductState';
import { useCategoryState } from '@/features/category/hooks';
import { useSearchParams } from 'react-router-dom';
import ProductView from '../components/ProductView';

export const ProductContainer = () => {
  const [searchParams] = useSearchParams();
  const stockOverride = searchParams.get('stock');
  const stockStatus =
    stockOverride === 'low'
      ? 'low'
      : stockOverride === 'out'
        ? 'out'
        : stockOverride === 'in'
          ? 'in'
          : productDetail.inStock
            ? 'in'
            : 'out';
  const resolvedProduct = {
    ...productDetail,
    inStock: stockStatus !== 'out',
  };
  const state = useProductState(resolvedProduct);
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
        product={resolvedProduct}
        stockStatus={stockStatus}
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
          state.setSelectedColor(resolvedProduct.colors.find(color => color.id === id)!)
        }
        onAddToCart={() => state.setShowToast(true)}
        onCloseToast={() => state.setShowToast(false)}
      />
    </ShopShell>
  );
};

export default ProductContainer;
