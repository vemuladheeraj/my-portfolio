import { useEffect, useState } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'builds', label: 'Side projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-background/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <a href="#hero" className="font-display text-lg font-semibold tracking-tight text-text-primary">
          Dheeraj<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? 'true' : undefined}
              className={`text-sm transition-colors ${
                activeSection === link.id ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href={PROFILE.contact.resume} download className="btn-ghost !py-2 !px-4">
            <FileDown className="h-4 w-4" /> Résumé
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-text-primary md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="container-page flex flex-col gap-1 pb-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-base text-text-secondary hover:bg-surface hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
          <a href={PROFILE.contact.resume} download className="btn-primary mt-3 justify-center">
            <FileDown className="h-4 w-4" /> Download résumé
          </a>
        </div>
      )}
    </header>
  );
}
