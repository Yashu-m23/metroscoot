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
}

const MIN_PRICE = 0;
const MAX_PRICE = 5000;

export const LaptopPlpView = ({ title, filters, products }: LaptopPlpViewProps) => {
  const [selected, setSelected] = useState<Record<string, Set<string>>>({});
  const [sortKey, setSortKey] = useState<LaptopSortKey>('price-asc');
  const [selectedMin, setSelectedMin] = useState(MIN_PRICE);
  const [selectedMax, setSelectedMax] = useState(MAX_PRICE);
  const [skip, setSkip] = useState(0);
  const limit = 20;

  const filteredProducts = useMemo(() => {
    const matchesFilters = (product: LaptopProduct) => {
      const matchesGroup = (groupId: string, value: string) => {
        const selectedSet = selected[groupId];
        if (!selectedSet || selectedSet.size === 0) return true;
        return selectedSet.has(value.toLowerCase().replace(/\s+/g, ''));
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

      return (
        matchesGroup('brand', brandKey) &&
        matchesGroup('ram', ramKey) &&
        matchesGroup('storage', storageKey) &&
        matchesGroup('processor', processorKey) &&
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
  }, [products, selected, selectedMin, selectedMax, sortKey]);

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
    setSkip(0);
  };

  const handleMinChange = (value: number) => {
    setSelectedMin(Math.min(value, selectedMax - 50));
    setSkip(0);
  };

  const handleMaxChange = (value: number) => {
    setSelectedMax(Math.max(value, selectedMin + 50));
    setSkip(0);
  };

  const totalCount = filteredProducts.length;
  const pagedProducts = filteredProducts.slice(skip, skip + limit);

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
        <p className="mt-1 text-sm text-text-tertiary">{filteredProducts.length} products found</p>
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
              setSkip(0);
            }}
          />
          <LaptopProductGrid
            items={pagedProducts}
            onProductClick={() => {
              // placeholder
            }}
          />
          <Pagination
            totalCount={totalCount}
            skip={skip}
            limit={limit}
            onPageChange={page => setSkip((page - 1) * limit)}
          />
        </div>
      </div>
    </div>
  );
};

export default LaptopPlpView;
