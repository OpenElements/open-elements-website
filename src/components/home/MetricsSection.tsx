import { useTranslations } from 'next-intl';
import { metricKeys } from './data';

export default function MetricsSection() {
  const t = useTranslations('homeLanding');

  return (
    <section className="container-box pb-14 lg:pb-20">
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {metricKeys.map((key, index) => {
          const cardStyles = [
            'bg-[#6EA6E3] text-white',
            'bg-[#C5DEF3] text-blue',
            'bg-[#9EC5EC] text-blue',
            'bg-[#C9E4D9] text-blue',
          ];
          return (
            <div
              key={key}
              className={`relative overflow-hidden rounded-3xl ${cardStyles[index]} px-8 py-10 sm:px-10 sm:py-12`}>
              {/* Tri-color left border */}
              <div className="absolute left-0 top-0 flex h-full w-1.25 flex-col">
                <span className="flex-1 bg-green" />
                <span className="flex-1 bg-rose" />
                <span className="flex-1 bg-[#4A87D6]" />
              </div>
              <p className="text-5xl font-light leading-none sm:text-6xl lg:text-7xl">
                {t(`metrics.${key}.value`)}
              </p>
              <p
                className={`mt-6 max-w-52 text-xs font-bold uppercase leading-5 tracking-[0.15em] ${index === 0 ? 'text-white/60' : 'text-blue/60'}`}>
                {t(`metrics.${key}.label`)}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
