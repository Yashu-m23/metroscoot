import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useCategoryState } from '@/features/category/hooks';
import { useWishlistState } from '@/features/wishlist/hooks';
import { useCompareState } from '../hooks';
import CompareHeader from '../components/CompareHeader';
import CompareCard from '../components/CompareCard';
import CompareTable from '../components/CompareTable';
import CompareActions from '../components/CompareActions';
import { compareProducts as defaultCompareProducts, compareSpecs } from '../mockData';
import type { CompareProduct } from '../mockData';
import AddToCartToast from '@/features/product/components/AddToCartToast';
import { useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useProductsQuery } from '@/features/products';
import { useQuery } from '@tanstack/react-query';
import { listSubCategories } from '@/api-sdk/sdk.gen';

export const CompareContainer = () => {
  const wishlistState = useWishlistState();
  const categoryState = useCategoryState(wishlistState);
  const [searchParams] = useSearchParams();
  const subcategory = searchParams.get('sub') || 'laptops';
  const [compareProducts, setCompareProducts] = useState(defaultCompareProducts);
  const [skip, setSkip] = useState(0);
  const limit = 20;
  const subCategoriesQuery = useQuery({
    queryKey: ['subcategories'],
    queryFn: async () => {
      const response = await listSubCategories();
      return response.data;
    },
  });
  const resolvedSubcategoryId = useMemo(() => {
    if (!subcategory || !subCategoriesQuery.data) return null;
    const normalized = subcategory.toLowerCase();
    const match = subCategoriesQuery.data.find(
      item => item.name.toLowerCase().replace(/\s+/g, '-') === normalized
    );
    return match?.id ?? null;
  }, [subcategory, subCategoriesQuery.data]);
  const productsQuery = useProductsQuery({
    skip,
    limit,
    subcategoryId: resolvedSubcategoryId ?? null,
  });
  const { highlightDifferences, setHighlightDifferences, showToast, setShowToast } =
    useCompareState();
  const productOptions = useMemo<CompareProduct[]>(() => {
    if (!productsQuery.data) return [];
    return productsQuery.data.items.map(item => ({
      id: item.id.toString(),
      title: item.name,
      image: item.image_url || '',
      price: item.price,
      rating: item.rating ?? 0,
      reviewCount: item.review_count ?? 0,
      oldPrice: item.original_price ?? item.price,
      discountLabel:
        item.original_price && item.original_price > item.price
          ? `${Math.round(((item.original_price - item.price) / item.original_price) * 100)}% OFF`
          : 'Best Value',
    }));
  }, [productsQuery.data]);
  const gridTemplate = `200px repeat(${Math.max(compareProducts.length, 1)}, minmax(0, 1fr))`;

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
        <CompareHeader
          title={subcategory.replace(/-/g, ' ')}
          subcategoryHref={`/category/electronics?sub=${subcategory}`}
        />
        <div className="rounded-[12px] border border-border bg-white p-[1px]">
          {compareProducts.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-text-tertiary">
              No products selected for comparison yet.
            </div>
          ) : (
            <>
              <div className="grid" style={{ gridTemplateColumns: gridTemplate }}>
                <div className="border-b border-r border-border" />
                {compareProducts.map(product => (
                  <div
                    key={product.id}
                    className="border-b border-r border-border p-4 last:border-r-0"
                  >
                    <CompareCard
                      product={product}
                      onRemove={() => {
                        setCompareProducts(prev => prev.filter(item => item.id !== product.id));
                      }}
                      onAddToCart={() => setShowToast(true)}
                    />
                  </div>
                ))}
              </div>
              <CompareTable
                rows={compareSpecs}
                highlightDifferences={highlightDifferences}
                columnCount={compareProducts.length}
              />
            </>
          )}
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
        <CompareActions
          subcategory={subcategory}
          onAddMore={() => {
            const nextProduct = productOptions.find(
              item => !compareProducts.some(added => added.id === item.id)
            );
            if (!nextProduct) return;
            setCompareProducts(prev => [
              ...prev,
              {
                id: nextProduct.id,
                title: nextProduct.title,
                image: nextProduct.image,
                price: nextProduct.price,
                rating: nextProduct.rating,
                reviewCount: nextProduct.reviewCount,
                oldPrice: nextProduct.oldPrice,
                discountLabel: nextProduct.discountLabel,
              },
            ]);
          }}
          onReset={() => setCompareProducts([])}
          onPageChange={page => setSkip((page - 1) * limit)}
          skip={skip}
          limit={limit}
        />
      </div>
    </ShopShell>
  );
};

export default CompareContainer;
