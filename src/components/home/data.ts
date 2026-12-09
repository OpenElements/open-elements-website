export type ProductKind = 'supportCare' | 'digitalTrust' | 'labs';

export interface EngagementConfig {
  key: 'eclipse' | 'linux' | 'hiero' | 'decentralizedTrust' | 'orc' | 'asf';
  logo: string;
  logoClassName?: string;
}

export const metricKeys = [
  'downloads',
  'foundations',
  'champions',
  'cra',
] as const;

export const engagements: EngagementConfig[] = [
  {
    key: 'eclipse',
    logo: '/illustrations/logo-eclipse.svg',
    logoClassName: 'h-14 w-auto sm:h-16',
  },
  {
    key: 'linux',
    logo: '/illustrations/logos/logo-linux-foundation.svg',
    logoClassName: 'h-16 w-auto sm:h-20',
  },
  {
    key: 'hiero',
    logo: '/illustrations/logo-hiero.svg',
    logoClassName: 'h-14 w-auto sm:h-16',
  },
  {
    key: 'decentralizedTrust',
    logo: '/illustrations/landing-page/lfdt-stacked-color.svg',
    logoClassName: 'h-16 w-auto sm:h-20',
  },
  {
    key: 'orc',
    logo: '/illustrations/open_regulatory.svg',
    logoClassName: 'h-16 w-auto sm:h-20',
  },
  {
    key: 'asf',
    logo: '/support-care/foundation-logos/afs.svg',
    logoClassName: 'h-14 w-auto sm:h-16',
  },
];

export const valueKeys = ['openness', 'community', 'depth'] as const;
