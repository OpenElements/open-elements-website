export const PROJECTS = [
  {
    project: 'maven',
    name: 'Apache Maven',
    logo: '/support-care/component-logos/apache-maven.svg',
    teamLabelKey: 'supportAndCare',
    tabLabel: null,
  },
  {
    project: 'junit',
    name: 'JUnit',
    logo: '/support-care/component-logos/junit.svg',
    teamLabelKey: 'supportAndCare',
    tabLabel: null,
  },
  {
    project: 'hiero',
    name: 'Hiero',
    logo: '/illustrations/logo-hiero.svg',
    teamLabelKey: 'openElements',
    tabLabel: null,
  },
  {
    project: 'sovereign-tech-resilience',
    name: 'Sovereign Tech Resilience',
    logo: '/illustrations/logos/sovereign-tech-resilience.svg',
    teamLabelKey: 'openElements',
    // The logo is only an icon, so the tab also shows the name (on two lines).
    tabLabel: 'Sovereign Tech\nResilience',
  },
] as const;

export function getProject(project: string) {
  return PROJECTS.find(p => p.project === project);
}
