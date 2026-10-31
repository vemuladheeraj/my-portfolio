import React from 'react';
import { LAB_PROJECTS } from '../data/labProjects';
import { StatusBadge } from '../components/StatusBadge';
import { FlaskConical, ArrowUpRight, Lightbulb } from 'lucide-react';
import { GitHubIcon } from '../components/SocialIcons';

export const EngineeringLab: React.FC = () => {
  return (
    <section id="lab" className="py-24 border-t border-border-subtle bg-[#16181E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 05 — R&D & Open Prototypes
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Curiosity Builds Better Engineers.
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            Personal experimentation testbeds, browser protocol investigations, and developer velocity tools built outside enterprise production hours.
          </p>
        </div>

        {/* Disclaimer Banner clearly distinguishing personal vs employer work */}
        <div className="mb-10 p-4 bg-[#1E222A] border border-border-subtle rounded-sm flex items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-5 h-5 text-accent shrink-0" />
            <p className="text-xs font-mono text-text-secondary">
              <strong className="text-text-primary">Scope Notice:</strong> Projects in this laboratory represent personal technical exploration, architectural prototypes, and modern tooling research, distinct from commercial employer engagements.
            </p>
          </div>
          <span className="shrink-0 hidden md:inline-block text-[11px] font-mono text-accent bg-accent/10 px-2 py-1 rounded border border-accent/20">
            Open Exploration
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LAB_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-[#1C2028] border border-border-subtle rounded-sm p-6 sm:p-7 flex flex-col justify-between hover:border-accent/40 transition-all duration-200 group"
            >
              <div>
                {/* Header Meta */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-accent font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <StatusBadge label={project.status} variant="subtle" />
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-text-primary tracking-tight group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs font-mono text-text-muted mt-1 mb-4">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Insights Bullet Points */}
                <div className="space-y-1.5 mb-6 bg-[#16181F] p-3.5 rounded-sm border border-border-subtle/80">
                  <span className="text-[10px] font-mono text-text-muted uppercase block mb-1">
                    Key Laboratory Takeaways:
                  </span>
                  {project.keyInsights.map((insight, iIdx) => (
                    <div
                      key={iIdx}
                      className="flex items-start gap-2 text-xs text-text-secondary"
                    >
                      <Lightbulb className="w-3 h-3 text-accent shrink-0 mt-0.5" />
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-xs bg-[#242933] border border-border-subtle text-[11px] font-mono text-text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Bottom Bar: Action link with clearly identified placeholder */}
                <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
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
