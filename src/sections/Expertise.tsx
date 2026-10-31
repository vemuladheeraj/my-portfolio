import React, { useState } from 'react';
import { EXPERTISE_DOMAINS } from '../data/expertise';
import { StatusBadge } from '../components/StatusBadge';
import { Layers, Bot, Cpu, FlaskConical, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const Expertise: React.FC = () => {
  const [activeDomainId, setActiveDomainId] = useState<string>(EXPERTISE_DOMAINS[0].id);

  const activeDomain = EXPERTISE_DOMAINS.find((d) => d.id === activeDomainId) || EXPERTISE_DOMAINS[0];

  const getDomainIcon = (id: string) => {
    switch (id) {
      case 'automation-architecture':
        return Layers;
      case 'ai-driven-testing':
        return Bot;
      case 'quality-strategy':
        return Cpu;
      case 'engineering-experiments':
      default:
        return FlaskConical;
    }
  };

  return (
    <section id="expertise" className="py-24 border-t border-border-subtle bg-[#15171B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 02 — Technical Domains
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Engineering Capabilities
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            Four specialized disciplines developed across 12 years of enterprise automation engineering and modern experimentation.
          </p>
        </div>

        {/* Domain Selection Tabs (Desktop & Mobile Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {EXPERTISE_DOMAINS.map((domain) => {
            const Icon = getDomainIcon(domain.id);
            const isActive = activeDomainId === domain.id;
            return (
              <button
                key={domain.id}
                onClick={() => setActiveDomainId(domain.id)}
                className={`text-left p-5 rounded-sm border transition-all duration-200 relative group flex flex-col justify-between min-h-[130px] ${
                  isActive
                    ? 'bg-[#1E222A] border-accent shadow-[0_0_15px_rgba(163,230,53,0.15)] ring-1 ring-accent'
                    : 'bg-[#181B21] border-border-subtle hover:border-text-secondary/50 hover:bg-[#1C1F27]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-mono font-bold ${
                        isActive ? 'text-accent' : 'text-text-muted group-hover:text-text-secondary'
                      }`}
                    >
                      DOMAIN {domain.number}
                    </span>
                    <Icon
                      className={`w-5 h-5 ${
                        isActive ? 'text-accent' : 'text-text-muted group-hover:text-text-primary'
                      }`}
                    />
                  </div>
                  <h3
                    className={`text-sm sm:text-base font-bold leading-tight ${
                      isActive ? 'text-text-primary' : 'text-text-secondary'
                    }`}
                  >
                    {domain.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] font-mono text-text-muted">
                    {domain.subtitle}
                  </span>
                  {isActive && (
                    <ChevronRight className="w-4 h-4 text-accent" />
                  )}
                </div>

                {isActive && (
                  <div className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-accent" />
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Domain Capability Cluster */}
        <div className="bg-[#1A1D24] border border-border-subtle rounded-sm p-6 sm:p-8 lg:p-10 transition-all duration-300">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border-subtle mb-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-accent font-bold uppercase tracking-wider">
                  DOMAIN {activeDomain.number} · DEEP DIVE
                </span>
                {activeDomain.badge && (
                  <StatusBadge label={activeDomain.badge} variant="warning" />
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary mt-1 tracking-tight">
                {activeDomain.title}
              </h3>
              <p className="text-sm text-text-secondary mt-2 max-w-3xl leading-relaxed">
                {activeDomain.description}
              </p>
            </div>
          </div>

          {/* Important Context Note (e.g. for Playwright experimentation) */}
          {activeDomain.importantNote && (
            <div className="mb-8 p-4 bg-[#23271A] border border-accent/40 rounded-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-mono uppercase font-bold text-accent tracking-wider block mb-0.5">
                  Scope & Verification Transparency
                </span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {activeDomain.importantNote}
                </p>
              </div>
            </div>
          )}

          {/* Capability Grid */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-4">
              Key Engineering Competencies
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeDomain.capabilities.map((cap) => (
                <div
                  key={cap.name}
                  className="bg-[#16181F] border border-border-subtle hover:border-accent/40 p-4 rounded-sm transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <h5 className="text-xs font-bold text-text-primary leading-tight">
                      {cap.name}
                    </h5>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed pl-6">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Cluster */}
          <div className="border-t border-border-subtle pt-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3">
              Core Tech Stack & Verified Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeDomain.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-sm bg-[#22262F] border border-border-subtle hover:border-accent/50 text-xs font-mono text-text-primary transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
