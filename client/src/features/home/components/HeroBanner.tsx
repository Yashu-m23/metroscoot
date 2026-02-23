import { Button } from '@/design-system';

interface HeroBannerProps {
  onExplore?: () => void;
}

export const HeroBanner = ({ onExplore }: HeroBannerProps) => {
  return (
    <div className="relative h-[500px] overflow-hidden rounded-[16px] bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 text-white">
      <img
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80"
        alt="Electronics"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="relative h-full px-12 py-16">
        <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-1 text-xs uppercase tracking-[0.2em]">
          Electronics
        </span>
        <h1 className="mt-6 text-4xl font-semibold">Electronics</h1>
        <p className="mt-2 max-w-lg text-sm text-white/80">
          Get ready for summer with our exclusive collection of styles
        </p>
        <div className="mt-6">
          <Button className="rounded-[8px]" size="md" onClick={onExplore}>
            Explore Electronics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
