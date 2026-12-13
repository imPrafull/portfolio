import MobileActionBar from '@/components/layout/MobileActionBar';
import SectionTabs from '@/components/layout/SectionTabs';
import SiteFooter from '@/components/layout/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';
import AboutToolbox from '@/components/sections/AboutToolbox';
import Contact from '@/components/sections/Contact';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import profileImg from '@/assets/profile-pic.jpg';
import { PROFILE } from '@/data/profile';
import { SITE_URL } from '@/lib/site';

// Rebuild the static page daily so the copyright year stays current.
export const revalidate = 86400;

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  jobTitle: PROFILE.title,
  url: SITE_URL,
  image: new URL(profileImg.src, SITE_URL).href,
  address: PROFILE.location,
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, '\\u003c') }}
      />
      <SiteHeader />
      <main className="container">
        <Hero />
        <SectionTabs />
        <Experience />
        <Projects />
        <AboutToolbox />
        <Contact />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
