import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useActiveSection } from './hooks/useActiveSection';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InteractiveBackground } from './components/InteractiveBackground';
import { CustomCursor } from './components/CustomCursor';
import { ForegroundHUD } from './components/ForegroundHUD';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Expertise } from './sections/Expertise';
import { FeaturedCaseStudies } from './sections/FeaturedCaseStudies';
import { Experience } from './sections/Experience';
import { EngineeringLab } from './sections/EngineeringLab';
import { Achievements } from './sections/Achievements';
import { Journal } from './sections/Journal';
import { BeyondEngineering } from './sections/BeyondEngineering';
import { Contact } from './sections/Contact';

const SECTIONS = [
  'hero',
  'about',
  'capabilities',
  'expertise',
  'work',
  'experience',
  'lab',
  'recognition',
  'notes',
  'journal',
  'beyond-engineering',
  'contact',
];

export function App() {
  const { scrollTo } = useSmoothScroll();
  const activeSection = useActiveSection(SECTIONS, 0.25);

  const handleNavigate = (sectionId: string) => {
    // Handle aliases
    const targetId = sectionId === 'capabilities' ? 'capabilities' : sectionId;
    scrollTo(`#${targetId}`, { offset: -60 });
  };

  return (
    <div className="bg-[#0B0D0F] text-[#F2F4F1] min-h-screen flex flex-col selection:bg-accent selection:text-[#17200C] overflow-x-hidden w-full relative">
      {/* Dynamic Interactive Neural/Constellation Background Canvas */}
      <InteractiveBackground />

      {/* High-Precision Interactive Magnetic Electric-Lime Custom Cursor */}
      <CustomCursor />

      {/* Pinned Top Reading Progress */}
      <ScrollProgress />

      {/* Primary Fixed Navigation */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content Sections adhering to IA Specification */}
      <main className="flex-1 w-full overflow-x-hidden relative z-10">
        {/* 1. Hero */}
        <Hero
          onExploreWork={() => handleNavigate('work')}
          onConnect={() => handleNavigate('contact')}
        />

        {/* 2. Short introduction / positioning */}
        <About />

        {/* 3. Capability pillars */}
        <Expertise />

        {/* 4. Selected engineering work */}
        <FeaturedCaseStudies />

        {/* 5. Career timeline */}
        <Experience />

        {/* 6. Independent engineering lab */}
        <EngineeringLab />

        {/* 7. Recognition and impact */}
        <Achievements />

        {/* 8. Notes / writing */}
        <Journal />

        {/* 9. Beyond engineering */}
        <BeyondEngineering />

        {/* 10. Contact */}
        <Contact />
      </main>

      {/* Foreground Telemetry HUD Dock */}
      <ForegroundHUD activeSection={activeSection} />

      {/* 11. Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
