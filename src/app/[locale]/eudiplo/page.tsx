import Image from 'next/image';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

interface EudiploPageProps {
  params: Promise<{
    locale: string;
  }>;
}

const ASSETS = '/support-care/eudiplo';
const EUDIPLO_URL = 'https://eudiplo.dev';
const EUDIPLO_GITHUB_URL = 'https://github.com/EUDIPLO/eudiplo';
const PARADYM_URL = 'https://paradym.id/products/paradym-mobile-wallet';
const GOVSTACK_URL = 'https://www.govstack.global';
const DEMO_OVERVIEW_URL = 'https://eudi.solutions';
const DEMO_GOV_URL = 'https://gov.eudi.solutions';
const DEMO_NEON_URL = 'https://neon-nights.eudi.solutions';
const DEMO_PEARLS_URL = 'https://pearls.eudi.solutions';

const TECH_TAGS = [
  'OID4VCI',
  'OID4VP',
  'SD-JWT VC',
  'mDOC (ISO 18013-5)',
  'Token Status List',
];

const FEATURE_KEYS = ['issuance', 'conformance', 'docker', 'license'] as const;

const OFFER_ITEMS = [
  { key: 'support', icon: 'technical-support.svg' },
  { key: 'integration', icon: 'integration.svg' },
  { key: 'development', icon: 'development.svg' },
  { key: 'security', icon: 'security.svg' },
] as const;

const WHY_US_KEYS = [
  'contributors',
  'standards',
  'governance',
  'openSource',
] as const;

const STEPS = [
  { key: 'intro', border: 'border-green' },
  { key: 'scope', border: 'border-sky' },
  { key: 'start', border: 'border-yellow' },
] as const;

const FAQ_KEYS = ['cost', 'hosting', 'fork', 'languages'] as const;

// Shared style fragments
const sectionInner = 'max-w-[1240px] mx-auto px-4 sm:px-8';
const h2Class =
  'm-0 font-extrabold text-[28px] sm:text-[40px] leading-tight text-blue';
const linkClass =
  'text-blue font-bold underline underline-offset-2 hover:text-[#3E9279] transition-colors';
const pillPrimary =
  'inline-flex items-center justify-center min-h-11 rounded-full bg-green px-7 py-3.5 text-base font-bold text-blue no-underline transition-colors hover:bg-green-200';

function ExternalLink({
  href,
  children,
  className = linkClass,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}>
      {children}
    </a>
  );
}

function DoubleArrow({ width }: { width: number }) {
  const end = width - 10;
  return (
    <svg
      width={width}
      height="16"
      viewBox={`0 0 ${width} 16`}
      aria-hidden="true"
      className="max-w-full max-sm:my-[52px] max-sm:rotate-90">
      <path
        d={`M10 8H${end}M10 8l7-6M10 8l7 6M${end} 8l-7-6M${end} 8l-7 6`}
        fill="none"
        stroke="#020144"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export async function generateMetadata({
  params,
}: EudiploPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'eudiplo' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    keywords: [
      'EUDIPLO',
      'EUDI Wallet',
      'OID4VCI',
      'OID4VP',
      'SD-JWT VC',
      'Open Source',
      'Support & Care',
    ],
    openGraph: {
      type: 'website',
      url:
        locale === 'de'
          ? 'https://open-elements.com/de/eudiplo'
          : 'https://open-elements.com/eudiplo',
      title: t('metaTitle'),
      description: t('metaDescription'),
      siteName: 'Open Elements',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
    },
  };
}

export default async function EudiploPage({ params }: EudiploPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'eudiplo' });

  const strong = (chunks: ReactNode) => (
    <strong className="text-blue">{chunks}</strong>
  );

  return (
    <div className="bg-white text-black">
      {/* Hero */}
      <section className="bg-blue">
        <div
          className={`${sectionInner} py-16 lg:py-[88px] flex flex-wrap items-center gap-14`}>
          <div className="flex flex-col gap-6 min-w-0 grow-[999] basis-[520px]">
            <span className="self-start rounded-full bg-green px-3.5 py-1.5 text-[13px] font-extrabold uppercase tracking-[0.06em] text-blue">
              {t('hero.badge')}
            </span>
            <h1 className="m-0 text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.08] text-white">
              {t('hero.title')}
            </h1>
            <p className="m-0 max-w-[640px] text-lg sm:text-xl leading-relaxed text-white">
              {t('hero.intro')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className={pillPrimary}>
                {t('hero.ctaPrimary')}
              </Link>
              <ExternalLink
                href={EUDIPLO_URL}
                className="inline-flex items-center justify-center min-h-11 rounded-full border-2 border-white px-[26px] py-3 text-base font-bold text-white no-underline transition-colors hover:bg-white hover:text-blue">
                {t('hero.ctaProject')}
              </ExternalLink>
              <a
                href="#demos"
                className="self-center px-1 py-3 text-base font-bold text-white no-underline hover:text-green">
                {t('hero.ctaDemos')}
              </a>
            </div>
          </div>
          <div className="flex justify-center grow basis-[260px]">
            <div className="flex size-64 sm:size-80 items-center justify-center rounded-full bg-green-100">
              <Image
                src={`${ASSETS}/wallet.svg`}
                alt=""
                aria-hidden="true"
                width={230}
                height={230}
                className="size-44 sm:size-[230px] translate-x-[10px] sm:translate-x-[14px]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Support & Care banner */}
      <section
        aria-label={t('banner.label')}
        className="hidden sm:block bg-green-100 border-b border-[#BEE3D8]">
        <div
          className={`${sectionInner} py-7 flex flex-wrap items-center gap-x-10 gap-y-6`}>
          <Link href="/support-care" className="flex shrink-0 items-center">
            <Image
              src={`${ASSETS}/support-care-logo.svg`}
              alt={t('banner.logoAlt')}
              width={204}
              height={44}
              className="h-11 w-auto"
            />
          </Link>
          <p className="m-0 min-w-0 grow basis-[520px] text-[17px] leading-normal">
            {t.rich('banner.text', { strong })}
          </p>
          <Link
            href="/support-care"
            className="shrink-0 text-[15px] font-bold text-blue underline hover:text-[#3E9279]">
            {t('banner.link')}
          </Link>
        </div>
      </section>

      {/* What is EUDIPLO */}
      <section>
        <div
          className={`${sectionInner} py-16 lg:py-[88px] flex flex-wrap gap-14`}>
          <div className="flex flex-col gap-4 min-w-0 grow basis-[420px]">
            <h2 className={h2Class}>{t('about.title')}</h2>
            <p className="m-0 text-lg leading-relaxed">{t('about.intro')}</p>
            <ul className="mt-2 flex flex-wrap gap-2 list-none p-0">
              {TECH_TAGS.map(tag => (
                <li
                  key={tag}
                  className="rounded-lg bg-sky-100 px-3 py-2 font-mono text-sm text-blue">
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <ExternalLink href={EUDIPLO_URL}>
                {t('about.moreLink')}
              </ExternalLink>
              <ExternalLink href={EUDIPLO_GITHUB_URL}>
                {t('about.githubLink')}
              </ExternalLink>
            </div>
          </div>
          <ul className="m-0 p-0 list-none min-w-0 grow basis-[420px] border-t border-[#e8e6dc]">
            {FEATURE_KEYS.map(key => (
              <li
                key={key}
                className="py-[18px] border-b border-[#e8e6dc] text-[17px] leading-normal">
                {t.rich(`about.features.${key}`, {
                  strong,
                  openwalletfoundation: chunks => (
                    <ExternalLink href="https://openwallet.foundation/">
                      {chunks}
                    </ExternalLink>
                  ),
                  lfdt: chunks => (
                    <ExternalLink href="https://www.lfdecentralizedtrust.org">
                      {chunks}
                    </ExternalLink>
                  ),
                })}
              </li>
            ))}
          </ul>
          <div className="flex basis-full justify-center">
            <Image
              src={`${ASSETS}/digital-identity-verification-cloud.svg`}
              alt=""
              aria-hidden="true"
              width={2730}
              height={1312}
              unoptimized
              sizes="(min-width: 900px) 900px, 100vw"
              className="block h-auto w-full max-w-[900px]"
            />
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section aria-label={t('architecture.label')}>
        <div
          className={`${sectionInner} pb-16 lg:pb-[88px] flex flex-col gap-7`}>
          <h3 className="m-0 text-2xl font-bold text-blue">
            {t('architecture.title')}
          </h3>
          <div className="flex flex-wrap items-stretch gap-4">
            {/* Wallet */}
            <div className="flex min-w-0 grow basis-[200px] flex-col items-center justify-center gap-3 rounded-2xl bg-sky-100 p-6 text-center">
              <Image
                src={`${ASSETS}/wallet.svg`}
                alt=""
                aria-hidden="true"
                width={72}
                height={72}
                className="size-[72px]"
              />
              <strong className="text-lg text-blue">
                {t('architecture.walletTitle')}
              </strong>
              <span className="text-[15px] leading-normal">
                {t('architecture.walletDesc')}
              </span>
            </div>

            {/* Wallet <-> EUDIPLO */}
            <div className="flex min-w-[120px] shrink grow-0 basis-[150px] max-sm:basis-full flex-col items-center justify-center gap-2 text-center">
              <DoubleArrow width={120} />
              <span className="font-mono text-[13px] text-blue">
                {t('architecture.walletProtocol')}
              </span>
              <span className="text-[13px]">
                {t('architecture.walletTransport')}
              </span>
            </div>

            {/* Your infrastructure */}
            <div className="relative flex min-w-0 grow-[3] basis-[560px] flex-wrap items-stretch gap-4 rounded-[20px] border-2 border-dashed border-green px-5 pt-9 pb-5">
              <span className="absolute -top-[13px] left-5 bg-white px-2.5 text-sm font-bold text-[#3E9279]">
                {t('architecture.infraLabel')}
              </span>

              <div className="flex min-w-0 grow basis-[220px] flex-col gap-2.5 rounded-2xl bg-blue p-6 text-white">
                <span className="self-start rounded-full bg-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-blue">
                  {t('architecture.badge')}
                </span>
                <strong className="text-xl">
                  {t('architecture.eudiploTitle')}
                </strong>
                <span className="text-[15px] leading-normal">
                  {t('architecture.eudiploDesc')}
                </span>
              </div>

              <div className="flex min-w-[110px] shrink grow-0 basis-[130px] max-sm:basis-full flex-col items-center justify-center gap-2 text-center">
                <DoubleArrow width={110} />
                <span className="font-mono text-[13px] text-blue">
                  {t('architecture.apiProtocol')}
                </span>
                <span className="text-[13px]">
                  {t('architecture.apiTransport')}
                </span>
              </div>

              <div className="flex min-w-0 grow basis-[200px] flex-col gap-2.5 rounded-2xl border border-[#e8e6dc] bg-[#F7F6F1] p-6">
                <strong className="text-xl text-blue">
                  {t('architecture.serviceTitle')}
                </strong>
                <span className="text-[15px] leading-normal">
                  {t('architecture.serviceDesc')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-yellow-50 px-6 py-[18px]">
            <strong className="text-base text-blue">
              {t('architecture.trustTitle')}
            </strong>
            <span className="min-w-0 grow basis-[400px] text-[15px] leading-normal">
              {t('architecture.trustDesc')}
            </span>
          </div>
          <p className="m-0 text-[15px] leading-normal">
            {t('architecture.privacy')}
          </p>
        </div>
      </section>

      {/* Live demos */}
      <section
        id="demos"
        aria-label={t('demos.label')}
        className="scroll-mt-4 bg-[#0E1530]">
        <div
          className={`${sectionInner} py-16 lg:py-[88px] flex flex-col gap-9`}>
          <div className="flex flex-col gap-3.5">
            <span className="self-start rounded-full bg-[#C9A45C] px-3.5 py-1.5 text-[13px] font-extrabold tracking-[0.06em] text-[#0E1530]">
              {t('demos.badge')}
            </span>
            <h2 className="m-0 text-[28px] sm:text-[40px] font-extrabold leading-[1.15] text-white">
              {t('demos.title')}
            </h2>
            <p className="m-0 text-lg leading-relaxed text-[#D8DCEA]">
              {t('demos.intro')}
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            <a
              href={DEMO_GOV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 grow basis-[320px] flex-col gap-3.5 rounded-[18px] border-b-[6px] border-[#1E3A7A] bg-white p-7 no-underline">
              <span className="text-[13px] font-bold text-[#3E9279]">
                {t('demos.gov.label')}
              </span>
              <h3 className="m-0 text-[26px] font-bold text-[#0E1530]">
                {t('demos.gov.title')}
              </h3>
              <span className="text-base leading-[1.55] text-[#1A1A1A]">
                {t('demos.gov.desc')}
              </span>
              <span className="mt-auto text-[15px] font-bold text-[#0E1530]">
                {t('demos.open')}
              </span>
            </a>
            <a
              href={DEMO_NEON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 grow basis-[320px] flex-col gap-3.5 rounded-[18px] bg-[linear-gradient(140deg,#0A0A12_55%,#3A1036)] p-7 no-underline">
              <span className="font-mono text-[13px] tracking-[0.08em] text-[#E9E3F0]">
                {t('demos.neon.label')}
              </span>
              <h3 className="m-0 text-[30px] font-extrabold text-[#F03FC0]">
                {t('demos.neon.title')}
              </h3>
              <span className="text-base leading-[1.55] text-[#E9E3F0]">
                {t('demos.neon.desc')}
              </span>
              <span className="mt-auto text-[15px] font-bold text-white">
                {t('demos.open')}
              </span>
            </a>
            <a
              href={DEMO_PEARLS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 grow basis-[320px] flex-col gap-3.5 rounded-[18px] bg-[#F4F0E8] p-7 no-underline">
              <span className="text-[13px] font-bold text-[#3E9279]">
                {t('demos.pearls.label')}
              </span>
              <h3 className="m-0 font-serif text-[30px] font-normal text-[#1F3A2E]">
                {t.rich('demos.pearls.title', {
                  em: chunks => <em>{chunks}</em>,
                })}
              </h3>
              <span className="text-base leading-[1.55] text-[#1A1A1A]">
                {t('demos.pearls.desc')}
              </span>
              <span className="mt-auto text-[15px] font-bold text-[#1F3A2E]">
                {t('demos.open')}
              </span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#2A3358] pt-6 text-[15px] leading-normal text-[#D8DCEA]">
            <span className="min-w-0 grow basis-[420px]">
              {t.rich('demos.footer', {
                paradym: chunks => (
                  <ExternalLink
                    href={PARADYM_URL}
                    className="font-bold text-white underline underline-offset-2 hover:text-green">
                    {chunks}
                  </ExternalLink>
                ),
              })}
            </span>
            <a
              href="#contact"
              className="shrink-0 font-bold text-white underline underline-offset-2 hover:text-green">
              {t('demos.walkthrough')}
            </a>
            <ExternalLink
              href={DEMO_OVERVIEW_URL}
              className="shrink-0 font-bold text-white underline underline-offset-2 hover:text-green">
              {t('demos.overview')}
            </ExternalLink>
          </div>
        </div>
      </section>

      {/* Why support */}
      <section className="bg-green-100">
        <div
          className={`${sectionInner} py-14 lg:py-[72px] flex flex-wrap items-center gap-12`}>
          <div className="flex min-w-0 grow basis-[420px] flex-col gap-4">
            <h2 className={h2Class}>{t('whySupport.title')}</h2>
            <p className="m-0 text-[19px] leading-[1.65]">
              {t('whySupport.text')}
            </p>
          </div>
          <div className="flex min-w-0 grow basis-[420px] justify-center">
            <div className="w-full max-w-[560px] rounded-[20px] bg-white p-3">
              <Image
                src={`${ASSETS}/app-integration.svg`}
                alt=""
                aria-hidden="true"
                width={3334}
                height={2500}
                unoptimized
                sizes="(min-width: 640px) 560px, 100vw"
                className="block h-auto w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section>
        <div
          className={`${sectionInner} pt-16 lg:pt-[88px] pb-16 flex flex-col gap-10`}>
          <h2 className={h2Class}>{t('offer.title')}</h2>
          <div className="flex flex-wrap gap-6">
            {OFFER_ITEMS.map(item => (
              <article
                key={item.key}
                className="flex min-w-0 grow basis-[220px] flex-col gap-3.5 rounded-2xl border border-[#e8e6dc] p-6">
                <Image
                  src={`${ASSETS}/${item.icon}`}
                  alt=""
                  aria-hidden="true"
                  width={72}
                  height={72}
                  className="size-[72px] self-center"
                />
                <h3 className="m-0 text-xl font-bold text-blue">
                  {t(`offer.${item.key}.title`)}
                </h3>
                <p className="m-0 text-base leading-relaxed">
                  {t.rich(`offer.${item.key}.desc`, {
                    link: chunks => (
                      <ExternalLink href="https://container.gov.de">
                        {chunks}
                      </ExternalLink>
                    ),
                  })}
                </p>
              </article>
            ))}
          </div>
          <p className="m-0 self-stretch rounded-xl bg-yellow-50 px-5 py-4 text-base leading-normal">
            {t.rich('offer.hosting', {
              strong,
              contact: chunks => (
                <a href="#contact" className={linkClass}>
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>
      </section>

      {/* Why Open Elements */}
      <section className="bg-[#F7F6F1]">
        <div
          className={`${sectionInner} py-16 lg:py-[88px] flex flex-col gap-10`}>
          <h2 className={h2Class}>{t('whyUs.title')}</h2>
          <div className="flex flex-wrap gap-x-14 gap-y-10">
            {WHY_US_KEYS.map((key, index) => (
              <div key={key} className="flex min-w-0 grow basis-[460px] gap-5">
                <span className="shrink-0 text-[28px] font-extrabold text-[#3E9279]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 text-xl font-bold text-blue">
                    {t(`whyUs.${key}.title`)}
                  </h3>
                  <p className="m-0 text-base leading-relaxed">
                    {t.rich(`whyUs.${key}.desc`, {
                      govstack: chunks => (
                        <ExternalLink href={GOVSTACK_URL}>
                          {chunks}
                        </ExternalLink>
                      ),
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we get started */}
      <section>
        <div
          className={`${sectionInner} py-16 lg:py-[88px] flex flex-col gap-10`}>
          <h2 className={h2Class}>{t('steps.title')}</h2>
          <ol className="m-0 flex list-none flex-wrap gap-6 p-0">
            {STEPS.map((step, index) => (
              <li
                key={step.key}
                className={`flex min-w-0 grow basis-[300px] flex-col gap-2 border-t-4 pt-5 ${step.border}`}>
                <span className="text-sm font-bold text-[#3E9279]">
                  {t('steps.stepLabel', { number: index + 1 })}
                </span>
                <strong className="text-xl text-blue">
                  {t(`steps.${step.key}.title`)}
                </strong>
                <span className="text-base leading-relaxed">
                  {t(`steps.${step.key}.desc`)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#e8e6dc]">
        <div
          className={`${sectionInner} py-16 lg:py-[88px] flex flex-col gap-8`}>
          <h2 className={h2Class}>{t('faq.title')}</h2>
          <div className="flex flex-col border-t border-[#e8e6dc]">
            {FAQ_KEYS.map(key => (
              <div
                key={key}
                className="flex flex-col gap-2 border-b border-[#e8e6dc] py-[22px]">
                <h3 className="m-0 text-lg font-bold text-blue">
                  {t(`faq.${key}.q`)}
                </h3>
                <p className="m-0 text-base leading-relaxed">
                  {t(`faq.${key}.a`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section id="contact" className="px-4 sm:px-8 pb-16 lg:pb-[88px]">
        <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-8 rounded-3xl bg-blue px-6 py-8 sm:p-14">
          <h2 className="m-0 min-w-0 grow basis-[480px] text-[28px] sm:text-4xl font-extrabold leading-tight text-white">
            {t('cta.title')}
          </h2>
          <Link href="/contact" className={pillPrimary}>
            {t('cta.button')}
          </Link>
        </div>
      </section>
    </div>
  );
}
