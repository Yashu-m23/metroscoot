import type { LaptopProduct } from '../types';
import { LaptopProductCard } from './LaptopProductCard';

interface LaptopProductGridProps {
  items: LaptopProduct[];
  onProductClick?: (id: string) => void;
}

export const LaptopProductGrid = ({ items, onProductClick }: LaptopProductGridProps) => {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map(item => (
        <LaptopProductCard key={item.id} item={item} onClick={onProductClick} />
      ))}
    </div>
  );
};

export default LaptopProductGrid;
