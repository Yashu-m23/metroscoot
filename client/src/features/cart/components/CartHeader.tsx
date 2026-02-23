import { Breadcrumbs } from '@/features/category/components/Breadcrumbs';

interface CartHeaderProps {
  itemCount: number;
}

export const CartHeader = ({ itemCount }: CartHeaderProps) => {
  return (
    <div className="space-y-3">
      <Breadcrumbs
        title="Shopping Cart"
        trail={[{ label: 'Home', to: '/' }, { label: 'Shopping Cart' }]}
      />
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-text-primary">Shopping Cart</h1>
        <p className="text-sm text-text-tertiary">{itemCount} item(s) in your cart</p>
      </div>
    </div>
  );
};

export default CartHeader;
