import laptopOutlineUrl from '@/assets/icons/laptop-outline.svg';

interface CategoryHeroProps {
  title: string;
  description: string;
  stats: string[];
}

export const CategoryHero = ({ title, description, stats }: CategoryHeroProps) => {
  return (
    <section className="relative overflow-hidden rounded-[16px] bg-gradient-to-r from-[#6B2BE6] via-[#7B31E4] to-[#8E34E6] px-12 py-10 text-white">
      <div className="max-w-[720px]">
        <h1 className="text-4xl font-semibold">Explore {title}</h1>
        <p className="mt-3 text-sm text-white/90">{description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-white/90">
          {stats.map(stat => (
            <span key={stat} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white" />
              {stat}
            </span>
          ))}
        </div>
      </div>
      <img
        src={laptopOutlineUrl}
        alt=""
        aria-hidden="true"
        className="absolute right-10 top-10 h-24 w-24 opacity-80"
      />
    </section>
  );
};

export default CategoryHero;
