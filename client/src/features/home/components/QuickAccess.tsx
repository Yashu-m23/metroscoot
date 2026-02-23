import boxIconUrl from '@/assets/icons/box.svg';
import clockIconUrl from '@/assets/icons/clock.svg';
import cartIconUrl from '@/assets/icons/cart.svg';
import { QuickAccessCard } from './QuickAccessCard';

interface QuickAccessProps {
  items: {
    id: string;
    title: string;
    icon: string;
    items: { label: string; meta?: string; price?: string; status?: string }[];
    linkText?: string;
    emptyMessage?: string;
  }[];
}

const iconMap: Record<string, string> = {
  box: boxIconUrl,
  clock: clockIconUrl,
  cart: cartIconUrl,
};

export const QuickAccess = ({ items }: QuickAccessProps) => {
  return (
    <section className="pt-12">
      <h2 className="text-xl font-semibold text-text-primary">Quick Access</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-3 md:grid-cols-2">
        {items.map(card => (
          <QuickAccessCard
            key={card.id}
            title={card.title}
            icon={<img src={iconMap[card.icon]} alt="" aria-hidden="true" className="h-5 w-5" />}
            items={card.items}
            linkText={card.linkText}
            emptyMessage={card.emptyMessage}
          />
        ))}
      </div>
    </section>
  );
};

export default QuickAccess;
