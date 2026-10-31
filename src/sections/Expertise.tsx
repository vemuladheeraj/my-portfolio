import React, { useState } from 'react';
import { EXPERTISE_DOMAINS } from '../data/expertise';
import { StatusBadge } from '../components/StatusBadge';
import { Layers, Bot, Cpu, FlaskConical, CheckCircle2, AlertCircle } from 'lucide-react';

export const Expertise: React.FC = () => {
  const [activeDomainId, setActiveDomainId] = useState<string>(EXPERTISE_DOMAINS[0].id);

  const activeDomain =
    EXPERTISE_DOMAINS.find((d) => d.id === activeDomainId) || EXPERTISE_DOMAINS[0];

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
    <section id="expertise" className="py-32 border-t border-border-subtle/80 bg-[#15171B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                // 02 — Technical Domains
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              Engineering Capabilities
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            Four specialized disciplines developed across 12 years of enterprise automation engineering and modern experimentation.
          </p>
        </div>

        {/* Editorial 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Domain Selector Menu */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-mono text-text-muted uppercase tracking-widest block mb-4">
              Select Core Discipline
            </span>

            {EXPERTISE_DOMAINS.map((domain) => {
              const Icon = getDomainIcon(domain.id);
              const isActive = activeDomainId === domain.id;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomainId(domain.id)}
                  className={`w-full text-left p-5 rounded-sm transition-all duration-300 relative group flex items-start gap-4 ${
                    isActive
                      ? 'bg-[#1D2129] border-l-2 border-accent text-text-primary shadow-lg'
                      : 'hover:bg-[#181B22] border-l-2 border-transparent text-text-secondary'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 mt-0.5 transition-colors ${
                      isActive ? 'text-accent' : 'text-text-muted group-hover:text-text-primary'
                    }`}
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono uppercase tracking-widest ${
                        isActive ? 'text-accent font-semibold' : 'text-text-muted'
                      }`}>
                        DOMAIN {domain.number}
                      </span>
                    </div>
                    <h3 className={`text-base font-bold tracking-tight ${
                      isActive ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'
                    }`}>
                      {domain.title}
                    </h3>
                    <p className="text-xs text-text-muted font-mono">
                      {domain.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Deep-Dive Canvas */}
          <div className="lg:col-span-8 bg-[#1A1D24] border border-border-subtle/80 rounded-sm p-8 sm:p-10 lg:p-12 relative overflow-hidden transition-all duration-300">
            {/* Ambient subtle glow based on domain */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header of Active Domain */}
            <div className="pb-8 border-b border-border-subtle/60 mb-8 space-y-3 relative z-10">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                  DISCIPLINE 0{activeDomain.number} ARCHITECTURE
                </span>
                {activeDomain.badge && (
                  <StatusBadge label={activeDomain.badge} variant="warning" />
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text-primary tracking-tight">
                {activeDomain.title}
              </h3>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
                {activeDomain.description}
              </p>
            </div>

            {/* Important Scope Transparency Note */}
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

            {/* Capabilities Open Grid */}
            <div className="space-y-6 mb-10">
              <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold">
                Key Engineering Competencies
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeDomain.capabilities.map((cap) => (
                  <div key={cap.name} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                      <h5 className="text-sm font-bold text-text-primary">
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

            {/* Curated Technology Stack (Clean Inline List, Not a Cluttered Badge Cloud) */}
            <div className="pt-6 border-t border-border-subtle/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-text-muted block mb-2">
                  Verified Technologies & Frameworks
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {activeDomain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-sm bg-[#16181F] border border-border-subtle/80 text-xs font-mono text-text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
