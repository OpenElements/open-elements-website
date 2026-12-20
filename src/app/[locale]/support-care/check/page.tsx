import Image from 'next/image';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import CraCheckForm from '@/components/support-care/check/CraCheckForm';

interface CraCheckPageProps {
  params: Promise<{
    locale: string;
  }>;
}

const ASSETS = '/support-care/check';
const LOGOS = '/support-care/component-logos';

const HERO_CHECKS = [
  'vulnerabilities',
  'endOfSupport',
  'singleMaintainer',
  'sbomMaturity',
] as const;

const MAINTAINER_LOGOS = [
  { src: `${LOGOS}/apache-maven.svg`, alt: 'Apache Maven', width: 134 },
  { src: `${LOGOS}/junit.svg`, alt: 'JUnit', width: 120 },
  { src: `${ASSETS}/apache-log4j.svg`, alt: 'Apache Log4j', width: 82 },
  { src: `${LOGOS}/apache-commons.svg`, alt: 'Apache Commons', width: 78 },
  { src: `${LOGOS}/eclipse-temurin.svg`, alt: 'Eclipse Temurin', width: 159 },
] as const;

const FIGURES = [
  { value: '7', key: 'areas' },
  { value: '12', key: 'sources' },
  { value: '< 5 min', key: 'time' },
] as const;

const STEP_KEYS = ['upload', 'confirm', 'receive'] as const;

const TIMELINE = [
  { key: 'reporting', border: 'border-rose' },
  { key: 'obligations', border: 'border-rose' },
  { key: 'fines', border: 'border-green' },
] as const;

const PRIVACY_KEYS = ['noCode', 'eu', 'deleted', 'coordinates'] as const;

const FAQ_KEYS = [
  'free',
  'gradle',
  'otherTools',
  'funding',
  'conformity',
] as const;

const FAQ_LINKS: Partial<Record<(typeof FAQ_KEYS)[number], string>> = {
  gradle: 'https://github.com/CycloneDX/cyclonedx-gradle-plugin#quick-start',
  otherTools: 'https://cyclonedx.org/tool-center/',
  funding: 'https://www.sovereign.tech/programs/resilience',
};

const CYCLONEDX_MAVEN_DOCS =
  'https://cyclonedx.github.io/cyclonedx-maven-plugin/';

// Shared style fragments (container matches the design: max. 1280 px incl. 64 px padding)
const wrap = 'max-w-[1280px] mx-auto px-4 md:px-16';
const kicker =
  'm-0 mb-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-[#3E9279]';
const h2Class =
  'm-0 mb-[0.5em] text-[24px] md:text-[32px] font-bold leading-tight text-blue';
const fine = 'mt-3 mb-0 text-[13px] text-[#55544f]';
const linkClass = 'text-blue underline hover:text-[#3E9279]';
const codeClass =
  'rounded bg-white px-1.5 py-0.5 font-mono text-sm [overflow-wrap:anywhere]';
const pill =
  'inline-block rounded-full bg-sky px-7 py-3.5 text-lg font-bold leading-7 text-white no-underline transition-colors hover:bg-[#2496EF]';

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}>
      {children}
    </a>
  );
}

function CheckMark() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-[7px] left-0 h-2.5 w-4 -rotate-45 border-b-[3px] border-l-[3px] border-green"
    />
  );
}

export async function generateMetadata({
  params,
}: CraCheckPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'craCheck' });
  const url =
    locale === 'de'
      ? 'https://open-elements.com/de/support-care/check'
      : 'https://open-elements.com/support-care/check';

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    keywords: [
      'Cyber Resilience Act',
      'CRA',
      'SBOM',
      'CycloneDX',
      'SPDX',
      'Java',
      'Open Source',
      'Support & Care',
    ],
    alternates: {
      canonical: url,
      languages: {
        en: 'https://open-elements.com/support-care/check',
        de: 'https://open-elements.com/de/support-care/check',
      },
    },
    openGraph: {
      type: 'website',
      url,
      title: t('metaTitle'),
      description: t('metaDescription'),
      siteName: 'Open Elements',
      images: [
        {
          url: '/open-graph/support-care.png',
          width: 1200,
          height: 630,
          alt: 'Open Elements Support & Care',
        },
      ],
      locale: locale === 'de' ? 'de_DE' : 'en_US',
    },
  };
}

export default async function CraCheckPage({ params }: CraCheckPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'craCheck' });

  const code = (chunks: ReactNode) => (
    <code className={codeClass}>{chunks}</code>
  );
  const check = <span className="font-bold text-[#3E9279]">&#10003;</span>;
  const dash = <span className="text-[#b0aea5]">&#8211;</span>;
  const yes = (
    <td className="px-1.5 py-2 md:px-3.5 md:py-3 border-b border-[#e8e6dc] align-top">
      {check}
      <span className="sr-only">{t('compare.included')}</span>
    </td>
  );
  const no = (
    <td className="px-1.5 py-2 md:px-3.5 md:py-3 border-b border-[#e8e6dc] align-top">
      <span aria-hidden="true">{dash}</span>
      <span className="sr-only">{t('compare.notIncluded')}</span>
    </td>
  );
  const cell = (content: ReactNode, className = '') => (
    <td
      className={`px-1.5 py-2 md:px-3.5 md:py-3 border-b border-[#e8e6dc] align-top hyphens-auto ${className}`}>
      {content}
    </td>
  );
  const rowHead = (content: ReactNode) => (
    <th
      scope="row"
      className="px-1.5 py-2 md:px-3.5 md:py-3 border-b border-[#e8e6dc] text-left align-top font-normal hyphens-auto">
      {content}
    </th>
  );

  return (
    <div className="bg-gray text-[17px] leading-[1.55] text-[#111]">
      {/* 1 Hero with upload */}
      <section className="pt-16 pb-14 md:pt-20">
        <div
          className={`${wrap} grid items-start gap-10 md:grid-cols-[1.05fr_1fr]`}>
          <div>
            <nav
              aria-label={t('breadcrumb.label')}
              className="mt-2 mb-[22px] flex items-center gap-2 text-sm text-[#55544f]">
              <Link
                href="/support-care"
                className="font-bold text-blue no-underline hover:text-[#3E9279] hover:underline">
                {t('breadcrumb.parent')}
              </Link>
              <span aria-hidden="true">&#8250;</span>
              <span aria-current="page">{t('breadcrumb.current')}</span>
            </nav>
            <p className={kicker}>{t('hero.kicker')}</p>
            <h1 className="m-0 mb-[0.5em] text-[30px] sm:text-[40px] lg:text-5xl font-bold leading-tight text-blue">
              {t('hero.title')}
            </h1>
            <p className="m-0 mb-5 text-[19px] text-[#333]">{t('hero.lead')}</p>
            <ul className="m-0 mb-2 list-none p-0">
              {HERO_CHECKS.map(key => (
                <li key={key} className="relative my-1.5 pl-7">
                  <CheckMark />
                  {t(`hero.checks.${key}`)}
                </li>
              ))}
            </ul>
          </div>

          <CraCheckForm />
        </div>
      </section>

      {/* 2 Trust bar */}
      <div className="bg-white py-[22px]">
        <div
          className={`${wrap} flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5`}>
          <span className="text-sm text-[#55544f]">
            {t('trust.maintainersOf')}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-[34px] gap-y-3.5">
            {MAINTAINER_LOGOS.map(logo => (
              <Image
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                title={logo.alt}
                width={logo.width}
                height={34}
                className="h-[34px] w-auto max-w-[180px] object-contain"
              />
            ))}
          </div>
        </div>
        <div
          className={`${wrap} mt-3.5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5`}>
          <span className="text-sm text-[#55544f]">
            {t('trust.foundingMember')}
          </span>
          <Image
            src={`${ASSETS}/orc-wg.svg`}
            alt="Open Regulatory Compliance Working Group (ORC WG)"
            title="ORC WG"
            width={79}
            height={44}
            className="h-11 w-auto"
          />
          <span className="text-sm text-[#55544f]">{t('trust.fundedBy')}</span>
          <Image
            src={`${ASSETS}/sovereign-tech-agency.svg`}
            alt="Sovereign Tech Agency"
            title="Sovereign Tech Agency"
            width={98}
            height={30}
            className="h-[30px] w-auto"
          />
        </div>
      </div>

      {/* 3 What you get */}
      <section className="py-16">
        <div className={`${wrap} grid items-center gap-10 md:grid-cols-2`}>
          <div>
            <p className={kicker}>{t('example.kicker')}</p>
            <h2 className={h2Class}>{t('example.title')}</h2>
            <p className="m-0">{t('example.text')}</p>
            <div className="my-5 grid grid-cols-2 gap-3 md:grid-cols-3">
              {FIGURES.map(figure => (
                <div
                  key={figure.key}
                  className="rounded-[10px] border border-[#e8e6dc] bg-white p-3.5">
                  <b className="block text-[28px] text-blue">{figure.value}</b>
                  <span className="text-sm text-[#55544f]">
                    {t(`example.figures.${figure.key}`)}
                  </span>
                </div>
              ))}
            </div>
            <p className={fine}>{t('example.sources')}</p>
          </div>
          <Image
            src={`${ASSETS}/report-example.png`}
            alt={t('example.imageAlt')}
            width={910}
            height={1287}
            sizes="(min-width: 768px) 576px, 100vw"
            className="h-auto w-full rounded-lg border border-[#e8e6dc] shadow-[0_10px_30px_rgba(2,1,68,0.12)]"
          />
        </div>
      </section>

      {/* 4 How it works */}
      <section className="bg-white py-16">
        <div className={wrap}>
          <h2 className={h2Class}>{t('steps.title')}</h2>
          <ol className="m-0 mt-6 grid list-none gap-5 p-0 md:grid-cols-3">
            {STEP_KEYS.map((key, index) => (
              <li
                key={key}
                className="rounded-xl border border-[#e8e6dc] bg-white p-[22px]">
                <span
                  aria-hidden="true"
                  className="mb-2.5 grid size-[34px] place-items-center rounded-full bg-blue font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="m-0 mb-[0.5em] text-[19px] font-bold leading-tight text-blue">
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="m-0">
                  {t.rich(`steps.${key}.text`, {
                    code: chunks => (
                      <code className={`${codeClass} bg-gray`}>{chunks}</code>
                    ),
                    docs: chunks => (
                      <ExternalLink href={CYCLONEDX_MAVEN_DOCS}>
                        {chunks}
                      </ExternalLink>
                    ),
                    faq: chunks => (
                      <a href="#faq" className={linkClass}>
                        {chunks}
                      </a>
                    ),
                  })}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 Why now */}
      <section className="py-16">
        <div className={wrap}>
          <p className={kicker}>{t('whyNow.kicker')}</p>
          <h2 className={h2Class}>{t('whyNow.title')}</h2>
          <p className="m-0">{t('whyNow.text')}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TIMELINE.map(item => (
              <div
                key={item.key}
                className={`border-l-4 py-1 pl-4 ${item.border}`}>
                <b className="block text-lg text-blue">
                  {t(`whyNow.${item.key}.when`)}
                </b>
                {t(`whyNow.${item.key}.what`)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Short report vs. full assessment */}
      <section className="bg-white py-16">
        <div className={wrap}>
          <h2 className={h2Class}>{t('compare.title')}</h2>
          <div className="mt-6 overflow-x-auto">
            <table
              lang={locale}
              className="w-full border-collapse overflow-hidden rounded-xl bg-white text-[13px] md:text-[17px]">
              <thead>
                <tr className="bg-blue text-left text-white">
                  <td className="px-1.5 py-2 md:px-3.5 md:py-3" />
                  {(['short', 'full', 'expert'] as const).map(key => (
                    <th
                      key={key}
                      scope="col"
                      className="px-1.5 py-2 md:px-3.5 md:py-3 font-medium hyphens-auto">
                      {t(`compare.${key}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {rowHead(t('compare.rows.overview'))}
                  {yes}
                  {yes}
                  {yes}
                </tr>
                <tr>
                  {rowHead(t('compare.rows.workPackages'))}
                  {cell(t('compare.workPackagesShort'))}
                  {cell(
                    t('compare.workPackagesFull'),
                    'font-bold text-[#3E9279]',
                  )}
                  {cell(
                    t('compare.workPackagesExpert'),
                    'font-bold text-[#3E9279]',
                  )}
                </tr>
                <tr>
                  {rowHead(t('compare.rows.vulnerabilities'))}
                  {no}
                  {yes}
                  {yes}
                </tr>
                <tr>
                  {rowHead(t('compare.rows.upstream'))}
                  {no}
                  {yes}
                  {yes}
                </tr>
                <tr>
                  {rowHead(t('compare.rows.review'))}
                  {no}
                  {no}
                  {yes}
                </tr>
                <tr>
                  {rowHead(t('compare.rows.price'))}
                  {cell(t('compare.priceShort'), 'font-bold text-blue')}
                  {cell(t('compare.priceFull'), 'font-bold text-blue')}
                  {cell(t('compare.priceExpert'), 'font-bold text-blue')}
                </tr>
              </tbody>
            </table>
          </div>
          <p className={fine}>{t('compare.fine')}</p>
        </div>
      </section>

      {/* 7 Privacy */}
      <section id="privacy" className="scroll-mt-24 py-16">
        <div className={wrap}>
          <h2 className={h2Class}>{t('privacy.title')}</h2>
          <div className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {PRIVACY_KEYS.map(key => (
              <div key={key} className="border-l-[3px] border-sky pl-4">
                <b>{t(`privacy.${key}.title`)}</b>
                <br />
                {t.rich(`privacy.${key}.text`, { code })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16">
        <div className={wrap}>
          <h2 className={h2Class}>{t('faq.title')}</h2>
          {FAQ_KEYS.map(key => (
            <details
              key={key}
              className="my-2.5 rounded-[10px] border border-[#e8e6dc] bg-white px-[18px] py-3.5">
              <summary className="cursor-pointer font-bold text-blue">
                {t(`faq.${key}.q`)}
              </summary>
              <p className="mt-3 mb-0">
                {t.rich(`faq.${key}.a`, {
                  code: chunks => (
                    <code className={`${codeClass} bg-gray`}>{chunks}</code>
                  ),
                  link: chunks => (
                    <ExternalLink href={FAQ_LINKS[key] ?? ''}>
                      {chunks}
                    </ExternalLink>
                  ),
                  contact: chunks => (
                    <Link href="/contact" className={linkClass}>
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="bg-blue py-14 text-center text-white">
        <div className={wrap}>
          <Image
            src={`${ASSETS}/support-and-care-logo-white.svg`}
            alt={t('cta.logoAlt')}
            width={220}
            height={48}
            className="mx-auto mb-5 block h-12 w-auto"
          />
          <h2 className="m-0 mb-[0.5em] text-[24px] md:text-[32px] font-bold leading-tight text-white">
            {t('cta.title')}
          </h2>
          <p className="mt-0 mb-6">{t('cta.text')}</p>
          <a href="#check" className={pill}>
            {t('cta.button')}
          </a>
        </div>
      </section>

      {/* Trademark notice */}
      <div className="bg-white py-6">
        <div className={wrap}>
          <p className="m-0 text-xs leading-[18px] text-[#55544f]">
            {t('trust.trademarks')}
          </p>
        </div>
      </div>
    </div>
  );
}
