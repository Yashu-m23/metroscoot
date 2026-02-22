import chevronLeftUrl from '@/assets/icons/chevron-left.svg';
import chevronRightUrl from '@/assets/icons/chevron-right.svg';
import { IconCircleButton } from '@/design-system';
import type { PromoSlide } from '../types';

interface PromoSliderProps {
  slides: PromoSlide[];
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

export const PromoSlider = ({ slides, activeIndex, onPrev, onNext }: PromoSliderProps) => {
  const slide = slides[activeIndex];

  return (
    <section className="relative mt-10">
      <div className="relative h-[286px] overflow-hidden rounded-[16px] bg-[#1E2440] text-white">
        <img
          src={slide.image}
          alt={slide.headline}
          className="absolute right-0 top-0 h-full w-[55%] object-cover opacity-80"
        />
        <div className="relative h-full px-10 py-10">
          <p className="text-sm text-white/80">{slide.title}</p>
          <h3 className="mt-2 text-4xl font-semibold tracking-widest">{slide.headline}</h3>
          <p className="mt-2 text-xl text-white/80">{slide.subheadline}</p>
          <div className="mt-6 flex items-center gap-2">
            {slides.map((item, index) => (
              <span
                key={item.id}
                className={
                  index === activeIndex
                    ? 'h-2 w-8 rounded-full bg-white'
                    : 'h-2 w-2 rounded-full bg-white/60'
                }
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute left-4 top-1/2 -translate-y-1/2">
        <IconCircleButton size="lg" onClick={onPrev}>
          <img src={chevronLeftUrl} alt="" aria-hidden="true" className="h-6 w-6" />
        </IconCircleButton>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2">
        <IconCircleButton size="lg" onClick={onNext}>
          <img src={chevronRightUrl} alt="" aria-hidden="true" className="h-6 w-6" />
        </IconCircleButton>
      </div>
    </section>
  );
};

export default PromoSlider;
