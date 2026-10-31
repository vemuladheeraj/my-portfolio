import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { Compass, GraduationCap, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-border-subtle bg-[#17191D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
              // 01 — Philosophy & Background
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
            Beyond Automation. Engineering Quality.
          </h2>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Main Biography Column (Editorial Prose) */}
          <div className="lg:col-span-7 space-y-6 text-text-secondary leading-relaxed text-base sm:text-lg">
            <p className="font-normal text-text-primary text-lg sm:text-xl leading-relaxed border-l-2 border-accent pl-4">
              I'm Dheeraj Vemula, a QA Automation Architect and SDET with 12 years of experience in software quality engineering, test automation, and automation architecture.
            </p>

            <p>
              My professional journey has involved designing scalable automation frameworks, developing reusable engineering solutions, and driving automation initiatives across enterprise applications.
            </p>

            <p>
              My core expertise lies in C#, Selenium, NUnit, API automation, and quality engineering strategy. Over the years, I've also focused on simplifying repetitive testing activities through no-code automation and intelligent engineering solutions.
            </p>

            <p>
              More recently, I've been exploring AI-driven test engineering, including building an AI-powered automation agent that translates test requirements into executable UI automation.
            </p>

            <p>
              I enjoy solving complex engineering problems, experimenting with emerging technologies, and building solutions that make software testing more efficient, reliable, and scalable.
            </p>

            {/* Engineering Philosophy Callout Box */}
            <div className="mt-8 p-6 bg-[#1F2228] border border-border-subtle rounded-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent font-semibold mb-2">
                <Compass className="w-4 h-4" />
                <span>Core Engineering Philosophy</span>
              </div>
              <blockquote className="text-base sm:text-lg font-medium text-text-primary italic">
                "{PROFILE_DATA.philosophy}"
              </blockquote>
            </div>
          </div>

          {/* Side Editorial Dossier */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Metrics Card */}
            <div className="bg-[#1C1F25] border border-border-subtle p-6 rounded-sm space-y-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary font-bold border-b border-border-subtle pb-3">
                Architect Dossier
              </h3>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className="text-text-muted block text-[11px] mb-1">TOTAL EXPERIENCE</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-accent">12 Years</span>
                    <span className="text-text-secondary">(2014 – Present)</span>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-3">
                  <span className="text-text-muted block text-[11px] mb-1">PRIMARY SPECIALIZATION</span>
                  <p className="text-text-primary font-medium">
                    Enterprise Automation Architecture · SDET
                  </p>
                </div>

                <div className="border-t border-border-subtle pt-3">
                  <span className="text-text-muted block text-[11px] mb-1">EDUCATION</span>
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-text-primary font-medium">{PROFILE_DATA.education.degree}</p>
                      <p className="text-[11px] text-text-muted mt-0.5">
                        {PROFILE_DATA.education.note}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-3">
                  <span className="text-text-muted block text-[11px] mb-1">LOCATION</span>
                  <p className="text-text-primary font-medium">Hyderabad, India</p>
                </div>
              </div>
            </div>

            {/* Core Pillars */}
            <div className="bg-[#1C1F25] border border-border-subtle p-6 rounded-sm space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-text-primary font-bold mb-3">
                Core Engineering Tenets
              </h4>

              <div className="space-y-3">
                {[
                  {
                    title: 'Scalability Over Scripts',
                    desc: 'Prioritizing architectural resilience, thread safety, and reusability over quick disposable test scripts.',
                  },
                  {
                    title: 'Democratized Quality',
                    desc: 'Enabling manual testers through no-code abstractions to participate directly in automated execution.',
                  },
                  {
                    title: 'AI as an Intelligent Lever',
                    desc: 'Applying agentic pipelines and computer vision where DOM maintenance causes friction.',
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className="p-3 bg-[#17191D] border border-border-subtle rounded-sm">
                    <div className="flex items-center gap-1.5 text-accent text-xs font-semibold mb-1 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-snug">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
