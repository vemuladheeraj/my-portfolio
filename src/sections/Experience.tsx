import React, { useState } from 'react';
import { EXPERIENCES } from '../data/experience';
import { StatusBadge } from '../components/StatusBadge';
import { Calendar, MapPin, ChevronDown, ChevronUp, Check, Award } from 'lucide-react';

export const Experience: React.FC = () => {
  // Keep first open by default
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
    <section id="experience" className="py-24 border-t border-border-subtle bg-[#17191D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 03 — Career Trajectory
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Professional Experience
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            12 uninterrupted years of enterprise quality engineering, framework architecture, and automated delivery across Fortune 500 organizations.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-border-subtle ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {EXPERIENCES.map((exp) => {
            const isExpanded = !!expandedIds[exp.id];
            return (
              <div key={exp.id} className="relative group">
                {/* Timeline node bullet centered on border-l */}
                <div
                  className={`absolute -left-[33px] sm:-left-[49px] top-2 w-4 h-4 rounded-full border-2 transition-all duration-200 z-10 ${
                    exp.isCurrent
                      ? 'bg-accent border-[#17191D] shadow-[0_0_10px_#A3E635]'
                      : 'bg-[#202329] border-border-strong group-hover:border-accent'
                  }`}
                />

                {/* Experience Card */}
                <div className="bg-[#1C1F26] border border-border-subtle rounded-sm p-6 sm:p-8 transition-all duration-200 hover:border-border-strong">
                  {/* Top Bar */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border-subtle pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                          {exp.company}
                        </span>
                        {exp.isCurrent && (
                          <StatusBadge label="Current Role" variant="accent" />
                        )}
                        {exp.highlightMetric && (
                          <span className="text-xs font-mono text-accent bg-accent/10 border border-accent/30 px-2 py-0.5 rounded">
                            {exp.highlightMetric}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-mono font-semibold text-text-secondary">
                        {exp.designation}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-text-muted">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-text-muted" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-text-secondary leading-relaxed mt-4">
                    {exp.summary}
                  </p>

                  {/* Key Highlights / Achievements */}
                  {exp.keyAchievements.length > 0 && (
                    <div className="mt-4 p-4 bg-[#181B22] border border-border-subtle rounded-sm">
                      <span className="text-[11px] font-mono text-accent uppercase font-bold tracking-wider block mb-2">
                        Key Accomplishments
                      </span>
                      <ul className="space-y-1.5">
                        {exp.keyAchievements.map((ach, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-start gap-2 text-xs text-text-primary"
                          >
                            <Award className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Expand / Collapse Button for Full Technical Responsibilities */}
                  <div className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between">
                    <button
                      onClick={() => toggleExpand(exp.id)}
                      className="flex items-center gap-2 text-xs font-mono text-accent hover:text-accent-hover font-semibold transition-colors focus:outline-none"
                    >
                      <span>
                        {isExpanded
                          ? 'Collapse Technical Deliverables'
                          : `View All ${exp.responsibilities.length} Verified Deliverables`}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    <div className="hidden sm:flex flex-wrap gap-1.5">
                      {exp.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-xs bg-[#22262E] text-[10px] font-mono text-text-muted border border-border-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                      {exp.technologies.length > 4 && (
                        <span className="px-2 py-0.5 text-[10px] font-mono text-text-muted">
                          +{exp.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Expanded Detail Tray */}
                  {isExpanded && (
                    <div className="mt-5 pt-4 border-t border-border-subtle space-y-4 animate-in fade-in duration-200">
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-3">
                          Verified Responsibilities & Architectural Scope
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {exp.responsibilities.map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed bg-[#17191F] p-3 rounded-sm border border-border-subtle/80"
                            >
                              <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <span className="text-[11px] font-mono text-text-muted block mb-2">
                          All Associated Technologies:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-sm bg-[#22262F] text-xs font-mono text-text-primary border border-border-subtle"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
