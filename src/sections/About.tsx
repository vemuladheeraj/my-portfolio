import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { MapPin, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
              01 --- THE ENGINEER
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
            {PROFILE_DATA.aboutTitle}
          </h2>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          
          {/* Main Biography Column (Editorial Prose) */}
          <div className="lg:col-span-7 space-y-8 text-[#A0AAA7] leading-relaxed text-base sm:text-lg">
            <p className="font-medium text-[#F2F4F1] text-lg sm:text-xl md:text-2xl leading-relaxed border-l-2 border-accent pl-6 py-1 font-display">
              {PROFILE_DATA.aboutParagraphs[0]}
            </p>

            {PROFILE_DATA.aboutParagraphs.slice(1).map((para, idx) => (
              <p key={idx} className="text-[#A0AAA7] leading-relaxed">
                {para}
              </p>
            ))}

            {/* Pull Quote */}
            <div className="pt-6 border-t border-[#2A3335]">
              <span className="text-[11px] font-mono text-accent uppercase tracking-widest font-semibold block mb-3">
                Core Engineering Philosophy
              </span>
              <blockquote className="text-xl sm:text-2xl font-display italic text-[#F2F4F1] leading-snug">
                "{PROFILE_DATA.philosophy}"
              </blockquote>
            </div>
          </div>

          {/* Side Technical Dossier */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#121619] border border-[#2A3335] rounded-xs p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#2A3335]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#F2F4F1] font-bold">
                  Engineer Dossier
                </span>
                <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-xs border border-accent/25">
                  12+ YRS ENTERPRISE
                </span>
              </div>

              <div className="space-y-6 text-sm font-mono">
                <div className="border-b border-[#2A3335] pb-5">
                  <span className="text-[#727D7B] text-xs block mb-1">CAREER SPAN</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-accent font-sans">12+ Years</span>
                    <span className="text-[#A0AAA7] text-xs">(August 2014 – Present)</span>
                  </div>
                </div>

                <div className="border-b border-[#2A3335] pb-5">
                  <span className="text-[#727D7B] text-xs block mb-1">PRIMARY POSITIONING</span>
                  <p className="text-[#F2F4F1] font-medium text-sm font-sans">
                    {PROFILE_DATA.title}
                  </p>
                  <p className="text-xs text-accent mt-1">
                    {PROFILE_DATA.supportingDescriptor}
                  </p>
                </div>

                <div className="border-b border-[#2A3335] pb-5">
                  <span className="text-[#727D7B] text-xs block mb-2">CORE DISCIPLINES</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Internal Tools',
                      'Applied AI Workflows',
                      'Enterprise Automation',
                      'Developer Productivity',
                      'C# / .NET Architecture',
                      'Browser Diagnostics',
                    ].map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-xs bg-[#1A2024] text-[11px] font-mono text-[#A0AAA7] border border-[#2A3335]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[#727D7B] text-xs block mb-1">LOCATION & AVAILABILITY</span>
                  <div className="flex items-center gap-2 text-[#F2F4F1]">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>{PROFILE_DATA.location} · Open to Engineering Collaboration</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Summary Pill */}
            <div className="p-4 bg-[#121619] border border-[#2A3335] rounded-xs flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <p className="text-xs text-[#A0AAA7] leading-relaxed">
                <strong className="text-[#F2F4F1]">Engineering Mindset:</strong> Moving beyond single-purpose scripts to build reusable platforms, intelligent tools, and automation systems that make teams more autonomous.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
