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
import { Experience } from './sections/Experience';
import { FeaturedCaseStudies } from './sections/FeaturedCaseStudies';
import { EngineeringLab } from './sections/EngineeringLab';
import { Achievements } from './sections/Achievements';
import { Journal } from './sections/Journal';
import { BeyondEngineering } from './sections/BeyondEngineering';
import { Contact } from './sections/Contact';

const SECTIONS = [
  'hero',
  'about',
  'expertise',
  'experience',
  'work',
  'lab',
  'journal',
  'contact',
];

export function App() {
  const { scrollTo } = useSmoothScroll();
  const activeSection = useActiveSection(SECTIONS, 0.25);

  const handleNavigate = (sectionId: string) => {
    scrollTo(`#${sectionId}`, { offset: -60 });
  };

  return (
    <div className="bg-[#17191D] text-[#F4F4F5] min-h-screen flex flex-col selection:bg-[#A3E635] selection:text-[#17191D] overflow-x-hidden w-full relative">
      {/* Dynamic Interactive Neural/Constellation Background Canvas */}
      <InteractiveBackground />

      {/* High-Precision Interactive Magnetic Electric-Lime Custom Cursor */}
      <CustomCursor />

      {/* Pinned Top Reading Progress */}
      <ScrollProgress />

      {/* Primary Fixed Navigation (Focused on Professional Content) */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content Sections */}
      <main className="flex-1 w-full overflow-x-hidden relative z-10">
        <Hero
          onExploreWork={() => handleNavigate('work')}
          onConnect={() => handleNavigate('contact')}
        />
        <About />
        <Expertise />
        <Experience />
        <FeaturedCaseStudies />
        <EngineeringLab />
        <Achievements />
        <Journal />
        <BeyondEngineering />
        <Contact />
      </main>

      {/* Foreground Studio Telemetry HUD Dock */}
      <ForegroundHUD activeSection={activeSection} />

      {/* Premium Studio Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
