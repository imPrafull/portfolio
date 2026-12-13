import AboutToolbox from './components/AboutToolbox';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Hero from './components/Hero';
import MobileActionBar from './components/MobileActionBar';
import Projects from './components/Projects';
import SectionTabs from './components/SectionTabs';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import useActiveSection from './hooks/useActiveSection';

function App() {
  const activeSection = useActiveSection();

  return (
    <>
      <SiteHeader activeSection={activeSection} />
      <main className="container">
        <Hero />
        <SectionTabs activeSection={activeSection} />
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

export default App;
