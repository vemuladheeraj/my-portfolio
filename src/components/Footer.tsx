import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './SocialIcons';
import { PROFILE_DATA } from '../data/profile';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2A3335] bg-[#0B0D0F] text-[#A0AAA7] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#2A3335]">
          {/* Col 1: Identity & Positioning */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xs bg-[#121619] border border-[#2A3335] flex items-center justify-center">
                <span className="font-mono text-xs font-bold text-accent">DV</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-[#F2F4F1] tracking-tight font-display">
                  {PROFILE_DATA.name}
                </h3>
                <p className="text-xs font-mono text-accent">
                  {PROFILE_DATA.title}
                </p>
                <p className="text-[11px] font-mono text-[#A0AAA7]">
                  {PROFILE_DATA.supportingDescriptor}
                </p>
              </div>
            </div>

            <p className="text-sm font-medium text-[#F2F4F1] italic leading-relaxed max-w-md pt-1">
              "{PROFILE_DATA.brandLine}"
            </p>

            <p className="text-xs text-[#A0AAA7] leading-relaxed max-w-md">
              {PROFILE_DATA.positioningStatement}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#727D7B]">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>{PROFILE_DATA.location} · 12+ Years Across Enterprise Engineering</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F2F4F1] font-bold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              {[
                { label: '01 // The Engineer', id: 'about' },
                { label: '02 // Capabilities', id: 'capabilities' },
                { label: '03 // Selected Work', id: 'work' },
                { label: '04 // Career', id: 'experience' },
                { label: '05 // The Lab', id: 'lab' },
                { label: '06 // Recognition', id: 'recognition' },
                { label: '07 // Thinking in Public', id: 'notes' },
                { label: 'Personal // Cricket', id: 'beyond-engineering' },
                { label: '08 // Let\'s Connect', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-accent/60">→</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Channels */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F2F4F1] font-bold mb-4">
              Connect
            </h4>
            <ul className="space-y-3 text-xs font-mono">
              <li>
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="flex items-center gap-2 text-[#A0AAA7] hover:text-accent transition-colors group"
                >
                  <Mail className="w-4 h-4 text-accent" />
                  <span className="truncate">{PROFILE_DATA.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#A0AAA7] hover:text-accent transition-colors group"
                >
                  <LinkedInIcon className="w-4 h-4 text-accent" />
                  <span>linkedin.com/in/dheerajvemula</span>
                </a>
              </li>
              {PROFILE_DATA.contact.githubUrl && (
                <li>
                  <a
                    href={PROFILE_DATA.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#A0AAA7] hover:text-accent transition-colors group"
                  >
                    <GitHubIcon className="w-4 h-4 text-accent" />
                    <span>github.com/vemuladheeraj</span>
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-8 pt-4 border-t border-[#2A3335]">
              <span className="text-[10px] font-mono text-[#727D7B] block uppercase tracking-wider mb-2">
                Document Links
              </span>
              <a
                href={PROFILE_DATA.contact.resumeUrl}
                download="Dheeraj_Vemula_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:underline"
              >
                <span>Download Résumé (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#727D7B]">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {currentYear} {PROFILE_DATA.name}.</span>
            <span>All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-[#A0AAA7]">Hyderabad, India</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[11px] text-[#A0AAA7]">Graphite / Signal Design System</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xs border border-[#2A3335] bg-[#121619] hover:bg-[#1A2024] text-[#A0AAA7] hover:text-accent transition-colors flex items-center gap-1 text-[11px]"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
