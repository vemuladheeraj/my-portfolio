import React, { useState } from 'react';
import { CAPABILITY_PILLARS } from '../data/expertise';
import { Wrench, Bot, Layers, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Expertise: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>(CAPABILITY_PILLARS[0].id);

  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === activePillarId) || CAPABILITY_PILLARS[0];

  const getPillarIcon = (id: string) => {
    switch (id) {
      case 'engineering-tools':
        return Wrench;
      case 'ai-intelligent-systems':
        return Bot;
      case 'software-automation-architecture':
        return Layers;
      case 'quality-delivery-engineering':
      default:
        return ShieldCheck;
    }
  };

  return (
    <section id="capabilities" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative">
      {/* Anchor bridge for backwards compatibility with tests / links */}
      <span id="expertise" className="sr-only">Capabilities</span>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                02 --- WHAT I WORK ON
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Four connected engineering disciplines.
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            Bridging architecture, implementation, automation, and developer productivity across the engineering lifecycle.
          </p>
        </div>

        {/* 4 Pillars Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Pillar Selector Nav */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-mono text-[#727D7B] uppercase tracking-widest block mb-4">
              Select Discipline
            </span>

            {CAPABILITY_PILLARS.map((pillar) => {
              const Icon = getPillarIcon(pillar.id);
              const isActive = activePillarId === pillar.id;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`w-full text-left p-5 rounded-xs transition-all duration-200 relative group flex items-start gap-4 border focus:outline-none focus:ring-1 focus:ring-accent ${
                    isActive
                      ? 'bg-[#121619] border-accent shadow-lg text-[#F2F4F1]'
                      : 'bg-[#0B0D0F] border-[#2A3335] hover:border-accent/40 hover:bg-[#121619]/60 text-[#A0AAA7]'
                  }`}
                >
                  <div
                    className={`p-2 rounded-xs border transition-colors ${
                      isActive
                        ? 'bg-[#1A2024] border-accent text-accent'
                        : 'bg-[#121619] border-[#2A3335] text-[#727D7B] group-hover:text-[#F2F4F1]'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                  </div>

                  <div className="space-y-1">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-widest block ${
                        isActive ? 'text-accent font-semibold' : 'text-[#727D7B]'
                      }`}
                    >
                      PILLAR 0{pillar.number}
                    </span>
                    <h3
                      className={`text-base font-bold tracking-tight font-display ${
                        isActive ? 'text-[#F2F4F1]' : 'text-[#A0AAA7] group-hover:text-[#F2F4F1]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#727D7B] font-mono line-clamp-1">
                      {pillar.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Deep-Dive Canvas for Active Pillar */}
          <div className="lg:col-span-8 bg-[#121619] border border-[#2A3335] rounded-xs p-8 sm:p-10 lg:p-12 relative overflow-hidden transition-all duration-300">
            {/* Subtle corner light */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/[0.04] rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              {/* Header */}
              <div className="border-b border-[#2A3335] pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                    DISCIPLINE 0{activePillar.number}
                  </span>
                  <span className="text-[#3D494B]">•</span>
                  <span className="font-mono text-xs text-[#A0AAA7] uppercase">
                    {activePillar.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#F2F4F1] tracking-tight font-display mb-3">
                  {activePillar.title}
                </h3>
                <p className="text-base text-[#A0AAA7] leading-relaxed max-w-2xl">
                  {activePillar.description}
                </p>
              </div>

              {/* Focus Areas Pills */}
              <div>
                <span className="text-[11px] font-mono text-[#727D7B] uppercase tracking-wider block mb-3">
                  Focus Areas:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activePillar.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 text-xs font-mono text-[#F2F4F1] bg-[#1A2024] border border-[#2A3335] rounded-xs"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specific Engineering Capabilities */}
              <div className="space-y-4 pt-2">
                <span className="text-[11px] font-mono text-[#727D7B] uppercase tracking-wider block">
                  Engineered Capabilities & Real-World Implementations:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activePillar.capabilities.map((cap, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-4 bg-[#1A2024] border border-[#2A3335] rounded-xs hover:border-accent/40 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                        <h4 className="text-xs font-bold text-[#F2F4F1] font-display">
                          {cap.name}
                        </h4>
                      </div>
                      <p className="text-xs text-[#A0AAA7] leading-relaxed">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-6 border-t border-[#2A3335]">
                <span className="text-[11px] font-mono text-[#727D7B] uppercase tracking-wider block mb-3">
                  Technical Stack & Protocols:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activePillar.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono text-accent bg-accent/10 border border-accent/25 rounded-xs"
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
