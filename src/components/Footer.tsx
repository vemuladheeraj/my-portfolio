import React from 'react';
import { ArrowUp, Mail, ShieldAlert } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './SocialIcons';
import { PROFILE_DATA } from '../data/profile';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border-subtle bg-[#14161A] text-text-secondary pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-border-subtle">
          {/* Col 1: Identity & Positioning */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-sm bg-[#202329] border border-border-subtle flex items-center justify-center">
                <span className="font-mono text-xs font-bold text-accent">DV</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-text-primary tracking-tight">
                  {PROFILE_DATA.name}
                </h3>
                <p className="text-xs font-mono text-accent">
                  {PROFILE_DATA.title}
                </p>
              </div>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed max-w-md">
              "{PROFILE_DATA.philosophy}"
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-text-muted">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>Based in {PROFILE_DATA.location} · 12+ Years Enterprise QE</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              {[
                { label: 'About Beyond Automation', id: 'about' },
                { label: 'Engineering Capabilities', id: 'expertise' },
                { label: 'Career Timeline', id: 'experience' },
                { label: 'Featured Work & Case Studies', id: 'work' },
                { label: 'Engineering Lab & R&D', id: 'lab' },
                { label: 'Technical Journal Ideas', id: 'journal' },
                { label: 'Beyond Engineering & Sport', id: 'beyond-engineering' },
                { label: 'Get in Touch', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-accent transition-colors"
                  >
                    → {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Verified Channels */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-4">
              Direct Channels
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors group"
                >
                  <Mail className="w-4 h-4 text-accent" />
                  <span className="font-mono text-[11px] truncate">
                    {PROFILE_DATA.contact.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors group"
                >
                  <LinkedInIcon className="w-4 h-4 text-accent" />
                  <span className="font-mono text-[11px]">linkedin.com/in/dheerajvemula</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.githubPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors group"
                >
                  <GitHubIcon className="w-4 h-4 text-accent" />
                  <span className="font-mono text-[11px]">github.com (placeholder profile)</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 p-2.5 bg-[#1B1E24] border border-border-subtle rounded-sm">
              <span className="text-[10px] font-mono text-text-muted leading-tight block">
                Phone number withheld publicly for privacy. Verified direct inquiries welcome via email and LinkedIn.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Legal/Confidentiality Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-text-muted">
          <div className="flex items-center gap-2 text-[11px]">
            <ShieldAlert className="w-3.5 h-3.5 text-accent/80 shrink-0" />
            <span>
              Confidentiality Notice: Proprietary client and employer implementations are represented at an architectural level.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} Dheeraj Vemula</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 hover:text-accent transition-colors text-[11px] py-1 px-2 rounded bg-[#202329] border border-border-subtle"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
