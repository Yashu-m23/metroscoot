import { Button } from '@/design-system';

export const ImpactBanner = () => {
  return (
    <section className="pt-10">
      <div className="relative h-[320px] overflow-hidden rounded-[16px]">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80"
          alt="Impact"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative flex h-full flex-col items-center justify-center px-8 text-center text-white">
          <h3 className="text-2xl font-semibold">
            We&apos;re on a Mission To Clean Up the Industry
          </h3>
          <p className="mt-2 text-sm text-white/80">
            Read about our progress in our latest Impact Report.
          </p>
          <Button
            className="mt-6 w-[190px] rounded-[8px] !bg-white !text-black hover:!bg-white"
            size="sm"
          >
            LEARN MORE
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ImpactBanner;
