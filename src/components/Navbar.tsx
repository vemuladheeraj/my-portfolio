import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, ArrowUpRight } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Capabilities', id: 'capabilities' },
  { label: 'Selected Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Lab', id: 'lab' },
  { label: 'Notes', id: 'notes' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  // Map legacy or alternate section IDs
  const isItemActive = (itemId: string) => {
    if (activeSection === itemId) return true;
    if (itemId === 'capabilities' && activeSection === 'expertise') return true;
    if (itemId === 'notes' && activeSection === 'journal') return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0D0F]/92 backdrop-blur-md border-b border-[#2A3335] py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Monogram & Title */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus:ring-1 focus:ring-accent rounded-sm p-1"
        >
          <div className="w-8 h-8 rounded-xs bg-[#121619] border border-[#2A3335] group-hover:border-accent flex items-center justify-center transition-colors">
            <span className="font-mono text-xs font-bold text-accent">DV</span>
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-[#F2F4F1] group-hover:text-accent transition-colors font-display">
              {PROFILE_DATA.name.toUpperCase()}
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-[#A0AAA7] uppercase tracking-wider">
              {PROFILE_DATA.title}
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`relative px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded-xs transition-colors focus:outline-none focus:ring-1 focus:ring-accent ${
                  active
                    ? 'text-accent font-semibold'
                    : 'text-[#A0AAA7] hover:text-[#F2F4F1] hover:bg-[#121619]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Primary Header Action: Resume */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PROFILE_DATA.contact.resumeUrl}
            download="Dheeraj_Vemula_Resume.pdf"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs border border-[#2A3335] hover:border-accent bg-[#121619] hover:bg-[#1A2024] text-xs font-mono text-[#F2F4F1] hover:text-accent transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-accent"
            aria-label="Download Dheeraj Vemula Résumé PDF"
          >
            <FileDown className="w-3.5 h-3.5 text-accent" />
            <span>RESUME</span>
          </a>

          <button
            onClick={() => handleLinkClick('contact')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs bg-accent hover:bg-accent-hover text-[#17200C] text-xs font-mono font-bold tracking-wider transition-all shadow-sm hover:shadow-[0_0_12px_rgba(197,244,103,0.35)]"
          >
            <span>CONNECT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={PROFILE_DATA.contact.resumeUrl}
            download="Dheeraj_Vemula_Resume.pdf"
            className="sm:hidden flex items-center gap-1 px-2.5 py-1 rounded-xs border border-[#2A3335] bg-[#121619] text-[11px] font-mono text-accent"
            aria-label="Resume"
          >
            <FileDown className="w-3 h-3" />
            <span>CV</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            className="p-2 rounded-xs border border-[#2A3335] bg-[#121619] text-[#A0AAA7] hover:text-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0D0F]/98 border-b border-[#2A3335] px-4 pt-3 pb-6 space-y-2 animate-in fade-in duration-200">
          <div className="text-[10px] font-mono text-[#727D7B] uppercase tracking-widest px-3 py-1">
            Menu Navigation
          </div>
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider rounded-xs flex items-center justify-between transition-colors ${
                  active
                    ? 'bg-[#121619] text-accent font-semibold border-l-2 border-accent'
                    : 'text-[#A0AAA7] hover:text-[#F2F4F1] hover:bg-[#121619]'
                }`}
              >
                <span>{item.label}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
              </button>
            );
          })}

          <div className="pt-4 border-t border-[#2A3335] flex items-center gap-3">
            <a
              href={PROFILE_DATA.contact.resumeUrl}
              download="Dheeraj_Vemula_Resume.pdf"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xs border border-[#2A3335] bg-[#121619] text-xs font-mono text-accent"
            >
              <FileDown className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </a>
            <button
              onClick={() => handleLinkClick('contact')}
              className="flex-1 py-2.5 rounded-xs bg-accent text-[#17200C] text-xs font-mono font-bold text-center"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
