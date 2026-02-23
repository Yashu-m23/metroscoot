import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useCategoryState } from '@/features/category/hooks';
import { useCompareState } from '../hooks';
import CompareHeader from '../components/CompareHeader';
import CompareCard from '../components/CompareCard';
import CompareTable from '../components/CompareTable';
import CompareActions from '../components/CompareActions';
import { compareProducts, compareSpecs } from '../mockData';
import AddToCartToast from '@/features/product/components/AddToCartToast';

export const CompareContainer = () => {
  const categoryState = useCategoryState();
  const { highlightDifferences, setHighlightDifferences, showToast, setShowToast } =
    useCompareState();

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
      <div className="mx-auto max-w-[1185px] space-y-6">
        <div className="relative">
          <AddToCartToast isOpen={showToast} onClose={() => setShowToast(false)} />
        </div>
        <CompareHeader />
        <div className="rounded-[12px] border border-border bg-white p-[1px]">
          <div className="grid grid-cols-[200px_repeat(3,minmax(0,1fr))]">
            <div className="border-b border-r border-border" />
            {compareProducts.map(product => (
              <div key={product.id} className="border-b border-r border-border p-4 last:border-r-0">
                <CompareCard
                  product={product}
                  onRemove={() => {
                    // placeholder
                  }}
                  onAddToCart={() => setShowToast(true)}
                />
              </div>
            ))}
          </div>
          <CompareTable rows={compareSpecs} highlightDifferences={highlightDifferences} />
          <div className="flex items-center gap-2 px-4 py-4 text-sm text-text-tertiary">
            <input
              id="highlight-differences"
              type="checkbox"
              checked={highlightDifferences}
              onChange={event => setHighlightDifferences(event.target.checked)}
              className="h-4 w-4 accent-[#F59E0B]"
            />
            <label htmlFor="highlight-differences">Highlighted rows show differences</label>
          </div>
        </div>
        <CompareActions />
      </div>
    </ShopShell>
  );
};

export default CompareContainer;
