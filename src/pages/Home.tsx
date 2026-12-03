import Seo from '../components/Seo';
import Hero from '../sections/Hero';
import AboutSection from '../sections/AboutSection';
import Platform from '../sections/Platform';
import Features from '../sections/Features';
import TeamSection from '../sections/TeamSection';
import HowItWorks from '../sections/HowItWorks';
import Solutions from '../sections/Solutions';
import AIConcepts from '../sections/AIConcepts';
import Pricing from '../sections/Pricing';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import { ContactSection, Maps } from '../sections/Contact';
import { site } from '../config/site';

const ld = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Avenquo Associates', url: site.url, foundingDate: '2023-09-22', founder: { '@type': 'Person', name: site.founder } },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Avenquo', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: 'Engineering design and simulation management platform.' },
];

export default function Home() {
  return (
    <>
      <Seo title="Avenquo — Engineering Design & Simulation Management" description="Organize engineering projects, design assets, simulation configurations and results in one connected workspace." jsonLd={ld} />
      <Hero /><AboutSection /><Platform /><Features /><TeamSection /><HowItWorks /><Solutions /><AIConcepts />
      <Pricing /><Testimonials /><FAQ /><ContactSection /><Maps />
    </>
  );
}
