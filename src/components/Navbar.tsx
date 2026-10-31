import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'work' },
  { label: 'Engineering Lab', id: 'lab' },
  { label: 'Journal', id: 'journal' },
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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#17191D]/90 backdrop-blur-md border-b border-border-subtle py-3 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Monogram */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="w-8 h-8 rounded-sm bg-[#202329] border border-border-subtle group-hover:border-accent flex items-center justify-center transition-colors">
            <span className="font-mono text-xs font-bold text-accent">DV</span>
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-text-primary group-hover:text-accent transition-colors">
              DHEERAJ VEMULA
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-text-muted">
              QA AUTOMATION ARCHITECT
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`relative px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors ${
                  isActive
                    ? 'text-accent font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-[#202329]/60'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PROFILE_DATA.contact.resumeUrl}
            download="Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-border-subtle hover:border-accent bg-[#202329] text-xs font-mono text-text-primary hover:text-accent transition-all duration-200"
          >
            <FileDown className="w-3.5 h-3.5 text-accent" />
            <span>RESUME</span>
          </a>

          <button
            onClick={() => handleLinkClick('contact')}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-sm bg-accent hover:bg-accent-hover text-[#17191D] text-xs font-mono font-bold tracking-wide transition-all shadow-sm hover:shadow-[0_0_12px_rgba(163,230,53,0.3)]"
          >
            <span>CONNECT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-sm border border-border-subtle bg-[#202329] text-text-secondary hover:text-text-primary focus:outline-none"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1A1D23] border-b border-border-subtle px-4 pt-3 pb-6 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left px-3 py-2.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-accent/10 text-accent font-bold border-l-2 border-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-[#22262F]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-border-subtle flex flex-col gap-2.5">
            <a
              href={PROFILE_DATA.contact.resumeUrl}
              download="Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf"
              className="flex items-center justify-center gap-2 py-2 rounded-sm border border-border-subtle bg-[#202329] text-xs font-mono text-text-primary hover:text-accent"
            >
              <FileDown className="w-4 h-4 text-accent" />
              <span>DOWNLOAD RESUME</span>
            </a>
            <button
              onClick={() => handleLinkClick('contact')}
              className="flex items-center justify-center gap-1.5 py-2 rounded-sm bg-accent text-[#17191D] font-mono text-xs font-bold"
            >
              <span>CONNECT WITH DHEERAJ</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
