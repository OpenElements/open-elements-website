'use client';

import HeroSection from './HeroSection';
import BusinessAreasSection from './BusinessAreasSection';
import EudiploTeaserSection from './EudiploTeaserSection';
import MetricsSection from './MetricsSection';
import DistinguishSection from './DistinguishSection';
import ValuesSection from './ValuesSection';
import ContactSection from './ContactSection';

export default function LandingPage() {
  return (
    <div className="bg-white text-blue">
      <HeroSection />
      <BusinessAreasSection />
      <EudiploTeaserSection />
      <MetricsSection />
      <DistinguishSection />
      <ValuesSection />
      <ContactSection />
    </div>
  );
}
