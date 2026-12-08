import { useActiveSection } from './hooks/useActiveSection';
import { useReveal } from './hooks/useReveal';
import { useMotion } from './hooks/useMotion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Builds } from './sections/Builds';
import { Work } from './sections/Work';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

const SECTIONS = ['hero', 'about', 'work', 'experience', 'builds', 'contact'];

export function App() {
  const activeSection = useActiveSection(SECTIONS, 0.3);
  useReveal();
  useMotion();

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div id="scroll-progress" aria-hidden className="fixed inset-x-0 top-0 z-[70] h-0.5 bg-accent" />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Builds />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
