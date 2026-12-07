import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import type { ProductKind } from './data';

const areas: {
  key: ProductKind;
  logo: string;
  logoAlt: string;
  logoClassName: string;
  tagClassName: string;
  highlighted?: boolean;
}[] = [
  {
    key: 'supportCare',
    logo: '/illustrations/landing-page/home-support-care-logo.svg',
    logoAlt: 'Support & Care',
    logoClassName: 'h-9',
    tagClassName: 'bg-green-100',
  },
  {
    key: 'digitalTrust',
    logo: '/illustrations/landing-page/home-digital-trust-logo.svg',
    logoAlt: 'Digital Trust by Open Elements',
    logoClassName: 'my-[-6px] h-12',
    tagClassName: 'bg-sky-100',
    highlighted: true,
  },
  {
    key: 'labs',
    logo: '/illustrations/landing-page/home-labs-logo.svg',
    logoAlt: 'Open Elements Labs',
    logoClassName: 'h-9',
    tagClassName: 'bg-yellow-100',
  },
];

export default function BusinessAreasSection() {
  const t = useTranslations('homeLanding');

  return (
    <section id="business-areas" aria-labelledby="business-areas-title">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-4 pb-12 pt-16 sm:px-8 lg:pb-16 lg:pt-22">
        <div className="flex flex-col gap-3">
          <h2
            id="business-areas-title"
            className="text-[28px] font-extrabold leading-tight text-blue sm:text-[44px]">
            {t('business.title')}
          </h2>
          <p className="max-w-160 text-lg leading-[1.55]">
            {t('business.intro')}
          </p>
        </div>

        <div className="flex flex-wrap items-stretch gap-6">
          {areas.map(area => {
            const tags = t.raw(`business.areas.${area.key}.tags`) as string[];

            return (
              <article
                key={area.key}
                className={`relative flex min-w-0 flex-[1_1_320px] flex-col gap-4 rounded-2xl p-8 ${
                  area.highlighted
                    ? 'border-2 border-blue'
                    : 'border border-[#e8e6dc]'
                }`}>
                {area.highlighted && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-yellow px-3 py-1.5 text-xs font-extrabold tracking-[0.06em] text-blue">
                    {t(`business.areas.${area.key}.badge`)}
                  </span>
                )}
                <Image
                  src={area.logo}
                  alt={area.logoAlt}
                  width={260}
                  height={56}
                  unoptimized
                  className={`${area.logoClassName} w-auto max-w-full self-start`}
                />
                <span className="text-sm font-bold text-[#3E9279]">
                  {t(`business.areas.${area.key}.kicker`)}
                </span>
                <h3 className="text-2xl font-bold leading-tight text-blue">
                  {t(`business.areas.${area.key}.headline`)}
                </h3>
                <p className="text-base leading-[1.6]">
                  {t(`business.areas.${area.key}.body`)}
                </p>
                <ul
                  className={`flex flex-wrap gap-2 ${area.highlighted ? '' : 'mt-auto'}`}>
                  {tags.map(tag => (
                    <li
                      key={tag}
                      className={`rounded-full px-3 py-1.5 text-[13px] ${area.tagClassName}`}>
                      {tag}
                    </li>
                  ))}
                  {area.key === 'supportCare' && (
                    <li className="rounded-full bg-yellow px-3 py-1.5 text-[13px] font-bold text-blue">
                      {t('business.areas.supportCare.newTag')}
                    </li>
                  )}
                </ul>
                {area.highlighted && (
                  <Link
                    href="/eudiplo"
                    className="mt-auto rounded-sm text-[15px] font-bold text-blue transition-colors hover:text-[#3E9279] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2">
                    {t('business.areas.digitalTrust.link')}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
