import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';

export default function EudiploTeaserSection() {
  const t = useTranslations('homeLanding');

  return (
    <section
      aria-label={t('business.teaser.label')}
      className="px-4 pb-16 sm:px-8 lg:pb-22">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 rounded-3xl bg-blue px-6 py-8 sm:p-14">
        <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-5">
          <span className="self-start rounded-full bg-green px-3.5 py-1.5 text-[13px] font-extrabold tracking-[0.06em] text-blue">
            {t('business.teaser.badge')}
          </span>
          <h2 className="text-[28px] font-extrabold leading-[1.15] text-white sm:text-[40px]">
            {t('business.teaser.title')}
          </h2>
          <p className="max-w-155 text-lg leading-[1.6] text-white">
            {t('business.teaser.body')}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <Link
              href="/eudiplo"
              className="inline-flex min-h-11 items-center rounded-full bg-green px-7 py-3.5 text-base font-bold text-blue transition-colors hover:bg-green-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue">
              {t('business.teaser.cta')}
            </Link>
            <Link
              href="/eudiplo#demos"
              className="self-center rounded-sm px-1 py-3 text-base font-bold text-white underline underline-offset-4 hover:text-green focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              {t('business.teaser.demos')}
            </Link>
          </div>
        </div>
        <div className="flex flex-[1_1_260px] justify-center">
          <div className="flex size-60 items-center justify-center overflow-hidden rounded-full bg-white sm:size-75">
            <Image
              src="/illustrations/landing-page/connected-community-europe.svg"
              alt=""
              aria-hidden="true"
              width={3334}
              height={2500}
              unoptimized
              className="w-52.5 h-auto sm:w-65"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
