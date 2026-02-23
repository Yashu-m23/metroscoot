import { useMemo, useState } from 'react';
import type { LaptopFilterGroup, LaptopProduct, LaptopSortKey } from '../types';
import { Breadcrumbs } from './Breadcrumbs';
import { LaptopFilters } from './LaptopFilters';
import { LaptopSortBar } from './LaptopSortBar';
import { LaptopProductGrid } from './LaptopProductGrid';
import Pagination from './Pagination';

interface LaptopPlpViewProps {
  title: string;
  filters: LaptopFilterGroup[];
  products: LaptopProduct[];
  favoriteIds?: Set<string>;
  onToggleFavorite?: (id: string) => void;
  totalCount: number;
  skip: number;
  limit: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  error?: string | null;
  onProductClick: (id: string) => void;
}

const MIN_PRICE = 0;
const MAX_PRICE = 5000;

export const LaptopPlpView = ({
  title,
  filters,
  products,
  favoriteIds,
  onToggleFavorite,
  totalCount,
  skip,
  limit,
  onPageChange,
  isLoading = false,
  error = null,
  onProductClick,
}: LaptopPlpViewProps) => {
  const [selected, setSelected] = useState<Record<string, Set<string>>>({});
  const [sortKey, setSortKey] = useState<LaptopSortKey>('price-asc');
  const [selectedMin, setSelectedMin] = useState(MIN_PRICE);
  const [selectedMax, setSelectedMax] = useState(MAX_PRICE);

  const filteredProducts = useMemo(() => {
    const matchesFilters = (product: LaptopProduct) => {
      const matchesGroup = (groupId: string, value: string) => {
        const selectedSet = selected[groupId];
        if (!selectedSet || selectedSet.size === 0) return true;
        return selectedSet.has(value.toLowerCase().replace(/\s+/g, ''));
      };

      const matchesOption = (groupId: string, keywords?: string[]) => {
        const selectedSet = selected[groupId];
        if (!selectedSet || selectedSet.size === 0) return true;
        if (!keywords || keywords.length === 0) return true;
        const haystack = `${product.title} ${product.description ?? ''}`.toLowerCase();
        return keywords.some(keyword => haystack.includes(keyword));
      };

      const brandKey = product.brand.toLowerCase();
      const ramKey = product.ram.toLowerCase();
      const storageKey = product.storage.toLowerCase().includes('1tb')
        ? '1tb'
        : product.storage.toLowerCase().includes('2tb')
          ? '2tb'
          : product.storage.toLowerCase().includes('512')
            ? '512gb'
            : '256gb';
      const processorKey = product.processor.toLowerCase().includes('intel')
        ? `intel-${product.processor.toLowerCase().includes('i9') ? 'i9' : product.processor.toLowerCase().includes('i7') ? 'i7' : 'i5'}`
        : product.processor.toLowerCase().includes('ryzen 7')
          ? 'ryzen-7'
          : 'ryzen-5';
      const ratingKey = product.rating >= 4 ? '4-up' : product.rating >= 3 ? '3-up' : '2-up';
      const stockKey = product.outOfStock ? 'out-of-stock' : 'in-stock';

      return (
        matchesGroup('brand', brandKey) &&
        matchesGroup('ram', ramKey) &&
        matchesGroup('storage', storageKey) &&
        matchesGroup('processor', processorKey) &&
        matchesGroup('rating', ratingKey) &&
        matchesGroup('stock', stockKey) &&
        matchesOption(
          'feature',
          filters
            .find(group => group.id === 'feature')
            ?.options.filter(option => selected['feature']?.has(option.id))
            .flatMap(option => option.keywords ?? [])
        ) &&
        product.price >= selectedMin &&
        product.price <= selectedMax
      );
    };

    const sorted = [...products].filter(matchesFilters).sort((a, b) => {
      if (sortKey === 'price-asc') return a.price - b.price;
      if (sortKey === 'price-desc') return b.price - a.price;
      return b.reviews - a.reviews;
    });

    return sorted;
  }, [filters, products, selected, selectedMin, selectedMax, sortKey]);

  const handleToggle = (groupId: string, optionId: string) => {
    setSelected(prev => {
      const next = { ...prev };
      const group = new Set(next[groupId] ?? []);
      if (group.has(optionId)) {
        group.delete(optionId);
      } else {
        group.add(optionId);
      }
      next[groupId] = group;
      return next;
    });
    onPageChange(1);
  };

  const handleMinChange = (value: number) => {
    setSelectedMin(Math.min(value, selectedMax - 50));
    onPageChange(1);
  };

  const handleMaxChange = (value: number) => {
    setSelectedMax(Math.max(value, selectedMin + 50));
    onPageChange(1);
  };

  const pagedProducts = filteredProducts;

  return (
    <div className="mx-auto max-w-[1182px] px-6 py-4">
      <Breadcrumbs
        title={title}
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Electronics', to: '/category/electronics' },
          { label: title },
        ]}
      />
      <div className="mt-4">
        <h1 className="text-2xl font-semibold text-text-primary">{title}</h1>
        <p className="mt-1 text-sm text-text-tertiary">{totalCount} products found</p>
      </div>
      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        <div className="w-full max-w-[205px]">
          <LaptopFilters
            groups={filters}
            selected={selected}
            onToggle={handleToggle}
            minPrice={MIN_PRICE}
            maxPrice={MAX_PRICE}
            selectedMin={selectedMin}
            selectedMax={selectedMax}
            onMinChange={handleMinChange}
            onMaxChange={handleMaxChange}
          />
        </div>
        <div className="flex-1 space-y-6">
          <LaptopSortBar
            sortKey={sortKey}
            onChange={key => {
              setSortKey(key);
              onPageChange(1);
            }}
          />
          {isLoading ? (
            <div className="rounded-[12px] border border-border bg-white p-6 text-sm text-text-tertiary">
              Loading products...
            </div>
          ) : null}
          {error ? (
            <div className="rounded-[12px] border border-border bg-white p-6 text-sm text-text-tertiary">
              {error}
            </div>
          ) : null}
          <LaptopProductGrid
            items={pagedProducts}
            onProductClick={onProductClick}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
          <Pagination
            totalCount={totalCount}
            skip={skip}
            limit={limit}
            onPageChange={onPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default LaptopPlpView;
