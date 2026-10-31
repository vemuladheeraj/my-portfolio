import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { GraduationCap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 border-t border-border-subtle/80 bg-[#17191D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
              // 01 — Philosophy & Background
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
            Beyond Automation. Engineering Quality.
          </h2>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          
          {/* Main Biography Column (Editorial Prose) */}
          <div className="lg:col-span-7 space-y-8 text-text-secondary leading-relaxed text-base sm:text-lg">
            <p className="font-medium text-text-primary text-xl sm:text-2xl leading-relaxed border-l-2 border-accent pl-6 py-1">
              I'm Dheeraj Vemula, a QA Automation Architect and SDET with 12 years of experience in software quality engineering, test automation, and automation architecture.
            </p>

            <p className="text-text-secondary leading-relaxed">
              My professional journey has involved designing scalable automation frameworks, developing reusable engineering solutions, and driving automation initiatives across enterprise applications.
            </p>

            <p className="text-text-secondary leading-relaxed">
              My core expertise lies in C#, Selenium, NUnit, API automation, and quality engineering strategy. Over the years, I've also focused on simplifying repetitive testing activities through no-code automation and intelligent engineering solutions.
            </p>

            <p className="text-text-secondary leading-relaxed">
              More recently, I've been exploring AI-driven test engineering, including building an AI-powered automation agent that translates test requirements into executable UI automation.
            </p>

            <p className="text-text-secondary leading-relaxed">
              I enjoy solving complex engineering problems, experimenting with emerging technologies, and building solutions that make software testing more efficient, reliable, and scalable.
            </p>

            {/* Philosophy Callout: Open, Unboxed Editorial Blockquote */}
            <div className="pt-6">
              <span className="text-[11px] font-mono text-accent uppercase tracking-widest font-semibold block mb-3">
                Core Engineering Philosophy
              </span>
              <blockquote className="text-xl sm:text-2xl font-serif italic text-text-primary leading-snug">
                "{PROFILE_DATA.philosophy}"
              </blockquote>
            </div>
          </div>

          {/* Side Editorial Dossier (Minimal, Ruled Lines Instead of Cards) */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Dossier Metadata List */}
            <div className="border-t border-border-subtle/80 pt-6 space-y-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted font-bold">
                Architect Dossier
              </h3>

              <div className="space-y-6 text-sm font-mono">
                <div className="border-b border-border-subtle/60 pb-5">
                  <span className="text-text-muted text-xs block mb-1">TOTAL EXPERIENCE</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-accent font-sans">12 Years</span>
                    <span className="text-text-secondary text-xs">(2014 – Present)</span>
                  </div>
                </div>

                <div className="border-b border-border-subtle/60 pb-5">
                  <span className="text-text-muted text-xs block mb-1">PRIMARY SPECIALIZATION</span>
                  <p className="text-text-primary font-medium text-sm">
                    Enterprise Automation Architecture · SDET
                  </p>
                </div>

                <div className="border-b border-border-subtle/60 pb-5">
                  <span className="text-text-muted text-xs block mb-1">EDUCATION</span>
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-text-primary font-medium">{PROFILE_DATA.education.degree}</p>
                      <p className="text-xs text-text-muted mt-1 leading-normal">
                        {PROFILE_DATA.education.note}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-text-muted text-xs block mb-1">LOCATION</span>
                  <p className="text-text-primary font-medium">Hyderabad, India</p>
                </div>
              </div>
            </div>

            {/* Core Tenets (Open Numbered Editorial List) */}
            <div className="border-t border-border-subtle/80 pt-6 space-y-6">
              <h4 className="font-mono text-xs uppercase tracking-widest text-text-muted font-bold">
                Core Engineering Tenets
              </h4>

              <div className="space-y-6">
                {[
                  {
                    num: '01',
                    title: 'Scalability Over Scripts',
                    desc: 'Prioritizing architectural resilience, thread safety, and reusability over quick disposable test scripts.',
                  },
                  {
                    num: '02',
                    title: 'Democratized Quality',
                    desc: 'Enabling manual testers through no-code abstractions to participate directly in automated execution.',
                  },
                  {
                    num: '03',
                    title: 'AI as an Intelligent Lever',
                    desc: 'Applying agentic pipelines and computer vision where DOM maintenance causes friction.',
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <span className="font-mono text-sm font-bold text-accent shrink-0 pt-0.5">
                      {pillar.num}
                    </span>
                    <div className="space-y-1">
                      <h5 className="text-sm font-bold text-text-primary">
                        {pillar.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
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
