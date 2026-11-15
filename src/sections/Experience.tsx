import React, { useState } from 'react';
import { EXPERIENCES } from '../data/experience';
import { StatusBadge } from '../components/StatusBadge';
import { Calendar, MapPin, ChevronDown, ChevronUp, Check, Award } from 'lucide-react';

export const Experience: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    optum: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="experience" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                04 --- CAREER
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Experience across enterprise engineering.
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            A career shaped by enterprise delivery, automation engineering, workflow improvement, and practical problem-solving.
          </p>
        </div>

        {/* Timeline List */}
        <div className="space-y-12">
          {EXPERIENCES.map((exp) => {
            const isExpanded = !!expandedIds[exp.id];

            return (
              <div
                key={exp.id}
                className="border-l-2 border-accent pl-6 sm:pl-10 relative group transition-all duration-300"
              >
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 pb-4 border-b border-[#2A3335]">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl sm:text-3xl font-black text-[#F2F4F1] tracking-tight font-display">
                        {exp.company}
                      </h3>
                      {exp.isCurrent && (
                        <StatusBadge label="Present Engagement" variant="accent" />
                      )}
                    </div>
                    
                    <p className="text-base sm:text-lg font-mono text-[#F2F4F1] font-medium">
                      {exp.designation}
                    </p>
                    {exp.payrollNote && (
                      <p className="text-xs font-mono text-[#727D7B] italic">
                        Employment Note: {exp.payrollNote}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-6 text-xs font-mono text-[#A0AAA7]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <div className="py-4">
                  <p className="text-sm sm:text-base text-[#A0AAA7] leading-relaxed max-w-4xl">
                    {exp.summary}
                  </p>
                </div>

                {/* Toggle details button */}
                <button
                  onClick={() => toggleExpand(exp.id)}
                  className="flex items-center gap-2 text-xs font-mono text-accent hover:underline mb-4 focus:outline-none"
                >
                  <span>{isExpanded ? 'Hide responsibilities & impact' : 'View responsibilities & impact'}</span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="space-y-6 pt-2 pb-6 animate-in fade-in duration-200">
                    {/* Responsibilities */}
                    <div className="p-6 bg-[#121619] border border-[#2A3335] rounded-xs space-y-3">
                      <span className="text-xs font-mono text-accent uppercase tracking-wider font-bold block">
                        Core Engineering Deliverables & Architecture:
                      </span>
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-3 text-xs sm:text-sm text-[#A0AAA7] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Selected Impact */}
                    <div className="p-6 bg-[#121619] border border-[#2A3335] rounded-xs space-y-3">
                      <div className="flex items-center gap-2 text-accent">
                        <Award className="w-4 h-4" />
                        <span className="text-xs font-mono uppercase tracking-wider font-bold">
                          Selected Impact & Outcomes:
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {exp.selectedImpact.map((imp, iIdx) => (
                          <div
                            key={iIdx}
                            className="p-3 bg-[#1A2024] border border-[#2A3335] rounded-xs flex items-start gap-2.5 text-xs text-[#F2F4F1] leading-relaxed"
                          >
                            <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{imp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-[11px] font-mono text-[#A0AAA7] bg-[#121619] border border-[#2A3335] rounded-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
