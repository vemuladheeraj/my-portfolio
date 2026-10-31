import React from 'react';
import { LAB_PROJECTS } from '../data/labProjects';
import { StatusBadge } from '../components/StatusBadge';
import { FlaskConical, ArrowUpRight, Lightbulb } from 'lucide-react';
import { GitHubIcon } from '../components/SocialIcons';

export const EngineeringLab: React.FC = () => {
  return (
    <section id="lab" className="py-32 border-t border-border-subtle/80 bg-[#16181E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                // 05 — R&D & Open Prototypes
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              Curiosity Builds Better Engineers.
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            Personal experimentation testbeds, browser protocol investigations, and developer velocity tools built outside enterprise production hours.
          </p>
        </div>

        {/* Clean Scope Notice Bar */}
        <div className="mb-14 pb-4 border-b border-border-subtle/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-text-muted">
          <div className="flex items-center gap-2 text-text-secondary">
            <FlaskConical className="w-4 h-4 text-accent shrink-0" />
            <span>
              <strong className="text-text-primary">Scope Notice:</strong> Independent technical exploration and prototypes, separate from enterprise employer engagements.
            </span>
          </div>
          <span className="text-accent/90">OPEN LAB TESTBEDS</span>
        </div>

        {/* Projects Grid (Open, Sophisticated) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {LAB_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="lab-card border-t border-border-subtle/80 pt-6 flex flex-col justify-between group hover:border-accent/60 transition-colors"
            >
              <div>
                {/* Header Meta */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-accent uppercase tracking-widest font-semibold">
                    {project.category}
                  </span>
                  <StatusBadge label={project.status} variant="subtle" />
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold text-text-primary tracking-tight group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs font-mono text-text-muted mt-1 mb-4">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Insights List */}
                <div className="space-y-2 mb-6">
                  <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest block">
                    Key Laboratory Observations:
                  </span>
                  {project.keyInsights.map((insight, iIdx) => (
                    <div
                      key={iIdx}
                      className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-xs bg-[#1A1D24] text-[11px] font-mono text-text-secondary border border-border-subtle/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Bottom Bar: Action link with clearly identified placeholder */}
                <div className="pt-4 border-t border-border-subtle/40 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-text-muted">
                    {project.disclaimer}
                  </span>

                  <a
                    href={project.githubPlaceholder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:text-accent-hover font-semibold transition-colors shrink-0 ml-2"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>View Spec</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
