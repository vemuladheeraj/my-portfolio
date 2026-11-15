import React from 'react';
import { LAB_PROJECTS } from '../data/labProjects';
import { StatusBadge } from '../components/StatusBadge';
import { FlaskConical, Lightbulb } from 'lucide-react';

export const EngineeringLab: React.FC = () => {
  return (
    <section id="lab" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                05 --- THE LAB
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Experiments beyond the day job.
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            Independent explorations into tools, protocols, and ideas that could make engineering workflows more capable. These are personal experiments, not employer deliverables.
          </p>
        </div>

        {/* Scope Notice Banner */}
        <div className="mb-14 p-4 bg-[#121619] border border-[#2A3335] rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#A0AAA7]">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-accent shrink-0" />
            <span>
              <strong className="text-[#F2F4F1]">Open Lab Notice:</strong> Personal prototypes and evaluations exploring developer velocity and browser runtime protocols.
            </span>
          </div>
          <span className="text-accent shrink-0">INDEPENDENT R&D</span>
        </div>

        {/* Lab Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LAB_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="lab-card bg-[#121619] border border-[#2A3335] hover:border-accent/60 rounded-xs p-6 sm:p-8 flex flex-col justify-between group transition-all duration-200"
            >
              <div>
                {/* Meta */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-accent uppercase tracking-widest font-semibold">
                    {project.category}
                  </span>
                  <StatusBadge label={project.statusBadge} variant="subtle" />
                </div>

                {/* Name */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#F2F4F1] tracking-tight font-display group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs font-mono text-[#727D7B] mt-1 mb-4">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#A0AAA7] leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Observations */}
                <div className="space-y-2 mb-6">
                  <span className="text-[10px] font-mono text-[#727D7B] uppercase tracking-widest block">
                    Engineering Insights:
                  </span>
                  {project.keyObservations.map((obs, oIdx) => (
                    <div
                      key={oIdx}
                      className="flex items-start gap-2.5 text-xs text-[#A0AAA7] leading-relaxed"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{obs}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Topic tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#2A3335]">
                  {project.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-xs bg-[#1A2024] text-[11px] font-mono text-[#A0AAA7] border border-[#2A3335]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Bottom Disclaimer */}
                <p className="text-[10px] font-mono text-[#727D7B] mt-3 italic">
                  {project.disclaimer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
