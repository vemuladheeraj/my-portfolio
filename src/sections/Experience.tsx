import React, { useState } from 'react';
import { EXPERIENCES } from '../data/experience';
import { StatusBadge } from '../components/StatusBadge';
import { Calendar, MapPin, ChevronDown, ChevronUp, Check, Award, Sparkles } from 'lucide-react';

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

  const getCompanyAesthetic = (id: string) => {
    switch (id) {
      case 'optum':
        return {
          pill: 'Enterprise Consulting & AI QE',
          accentBorder: 'border-l-accent',
          tagColor: 'text-accent',
        };
      case 'wells-fargo':
        return {
          pill: 'Fintech & Process Automation',
          accentBorder: 'border-l-amber-400',
          tagColor: 'text-amber-400',
        };
      case 'accenture':
      default:
        return {
          pill: 'Core Engineering Foundation',
          accentBorder: 'border-l-blue-400',
          tagColor: 'text-blue-400',
        };
    }
  };

  return (
    <section id="experience" className="py-32 border-t border-border-subtle/80 bg-[#17191D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                // 03 — Career Trajectory
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              Professional Experience
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            12 uninterrupted years of enterprise quality engineering, framework architecture, and automated delivery across global organizations.
          </p>
        </div>

        {/* Editorial Career Chronicle */}
        <div className="space-y-16">
          {EXPERIENCES.map((exp) => {
            const isExpanded = !!expandedIds[exp.id];
            const aesthetic = getCompanyAesthetic(exp.id);

            return (
              <div
                key={exp.id}
                className={`border-l-2 ${aesthetic.accentBorder} pl-6 sm:pl-10 relative group transition-all duration-300`}
              >
                {/* Year Marker & Company Meta */}
                <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 pb-4 border-b border-border-subtle/60">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
                        {exp.company}
                      </h3>
                      <span className="text-[11px] font-mono text-text-muted bg-[#202329] px-2.5 py-0.5 rounded border border-border-subtle/80">
                        {aesthetic.pill}
                      </span>
                      {exp.isCurrent && (
                        <StatusBadge label="Current Role" variant="accent" />
                      )}
                    </div>
                    
                    <p className="text-base sm:text-lg font-mono text-text-secondary font-medium">
                      {exp.designation}
                    </p>
                    {exp.payrollNote && (
                      <p className="text-xs font-mono text-text-muted italic">
                        {exp.payrollNote}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-6 text-xs font-mono text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Role Summary */}
                <p className="text-base text-text-secondary leading-relaxed mt-5 max-w-4xl">
                  {exp.summary}
                </p>

                {/* Measurable Impact Highlight Bar */}
                {exp.highlightMetric && (
                  <div className="my-5 p-4 bg-[#1C2028] border border-border-subtle/80 rounded-sm flex items-center justify-between gap-4 max-w-2xl">
                    <span className="text-xs font-mono uppercase tracking-widest text-text-muted">
                      Key Quantifiable Metric:
                    </span>
                    <span className={`text-xs sm:text-sm font-mono font-bold ${aesthetic.tagColor}`}>
                      {exp.highlightMetric}
                    </span>
                  </div>
                )}

                {/* Key Accomplishments (Open Editorial List) */}
                {exp.keyAchievements.length > 0 && (
                  <div className="my-6 space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-text-muted block mb-3">
                      Distinguished Honors & Deliverables
                    </span>
                    <div className="space-y-2">
                      {exp.keyAchievements.map((ach, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2.5 text-sm text-text-primary">
                          <Award className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span className="leading-snug">{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Toggle Button for Full Technical Scope */}
                <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                  <button
                    onClick={() => toggleExpand(exp.id)}
                    className="flex items-center gap-2 text-xs font-mono text-accent hover:text-accent-hover font-semibold transition-colors focus:outline-none"
                  >
                    <span>
                      {isExpanded
                        ? 'Collapse Detailed Scope'
                        : `View All ${exp.responsibilities.length} Verified Scope Deliverables`}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-xs bg-[#1C2028] text-[11px] font-mono text-text-muted border border-border-subtle/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Technical Responsibilities Drawer */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-border-subtle/60 space-y-6 animate-in fade-in duration-200">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold">
                      Verified Technical Deliverables & Architect Scope
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <div
                          key={rIdx}
                          className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed bg-[#191D24] p-3.5 rounded-sm border border-border-subtle/60"
                        >
                          <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>

                    {/* AI-Driven Test Engineering Focus */}
                    {exp.aiInitiatives && exp.aiInitiatives.length > 0 && (
                      <div className="space-y-3 pt-3 border-t border-border-subtle/60">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-accent" />
                          <h5 className="text-xs font-mono uppercase tracking-widest text-accent font-bold">
                            AI-Driven Test Engineering Focus
                          </h5>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                          {exp.aiInitiatives.map((ai, aIdx) => (
                            <div
                              key={aIdx}
                              className="flex items-start gap-2.5 text-xs text-text-primary leading-relaxed bg-[#1A1E26] p-4 rounded-sm border border-accent/30"
                            >
                              <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                              <span>{ai}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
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
