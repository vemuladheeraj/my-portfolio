import React, { useState } from 'react';
import { SELECTED_PROJECTS, LOW_CODE_ENABLEMENT } from '../data/caseStudies';
import type { CaseStudy } from '../data/caseStudies';
import { WorkflowDiagram } from '../components/WorkflowDiagram';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';

export const FeaturedCaseStudies: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="work" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                03 --- SELECTED ENGINEERING
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Practical solutions to real engineering friction.
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            A selection of enterprise engineering contributions and technical solutions. Employer work is described at an architectural level to respect confidentiality.
          </p>
        </div>

        {/* Confidentiality Notice Banner */}
        <div className="mb-14 p-4 bg-[#121619] border border-[#2A3335] rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#A0AAA7]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-accent shrink-0" />
            <span>
              <strong className="text-[#F2F4F1]">Confidentiality Notice:</strong> Specific proprietary AI models, private endpoints, client data, and internal infrastructure remain protected and are abstracted architecturally.
            </span>
          </div>
          <span className="text-accent shrink-0">ARCHITECTURAL ABSTRACTION</span>
        </div>

        {/* 3 Primary Projects Grid / List */}
        <div className="space-y-16">
          {SELECTED_PROJECTS.map((study) => (
            <article
              key={study.id}
              className="case-study-card bg-[#121619] border border-[#2A3335] hover:border-accent/50 rounded-xs p-6 sm:p-8 lg:p-10 transition-all duration-300 relative group"
            >
              {/* Top Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2A3335]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                    PROJECT {study.number}
                  </span>
                  <span className="text-[#3D494B]">•</span>
                  <span className="font-mono text-xs text-[#A0AAA7] uppercase">
                    {study.category}
                  </span>
                  <span className="text-[#3D494B]">•</span>
                  <StatusBadge label={study.statusBadge} variant={study.isFlagship ? 'accent' : 'subtle'} />
                </div>

                <button
                  onClick={() => setSelectedCaseStudy(study)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs bg-[#1A2024] border border-[#2A3335] hover:border-accent text-xs font-mono text-[#F2F4F1] hover:text-accent transition-colors shadow-sm focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  <span>Explore case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Main Content Body */}
              <div className="py-8 space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#F2F4F1] tracking-tight font-display group-hover:text-accent transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-base sm:text-lg font-mono text-accent mt-2">
                    {study.headline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#A0AAA7] leading-relaxed max-w-4xl">
                  {study.summary}
                </p>

                {/* Problem & Approach Split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="p-5 bg-[#1A2024] border border-[#2A3335] rounded-xs space-y-2">
                    <span className="text-[11px] font-mono text-accent uppercase tracking-wider font-semibold block">
                      The Problem
                    </span>
                    <p className="text-xs sm:text-sm text-[#A0AAA7] leading-relaxed">
                      {study.problem}
                    </p>
                  </div>

                  <div className="p-5 bg-[#1A2024] border border-[#2A3335] rounded-xs space-y-2">
                    <span className="text-[11px] font-mono text-accent uppercase tracking-wider font-semibold block">
                      The Engineering Approach
                    </span>
                    <p className="text-xs sm:text-sm text-[#A0AAA7] leading-relaxed">
                      {study.approach}
                    </p>
                  </div>
                </div>

                {/* Embedded Diagram Previews */}
                <div className="case-study-diagram-wrap pt-2">
                  {study.pipeline && (
                    <WorkflowDiagram
                      steps={study.pipeline}
                      title={`${study.title} --- Pipeline`}
                    />
                  )}
                  {study.workflow && (
                    <WorkflowDiagram
                      steps={study.workflow}
                      title={`${study.title} --- Workflow`}
                    />
                  )}
                  {study.architectureLayers && (
                    <ArchitectureDiagram />
                  )}
                </div>

                {/* Outcomes Summary */}
                <div className="pt-4 border-t border-[#2A3335] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#727D7B] uppercase tracking-wider block">
                      Engineering Outcome:
                    </span>
                    <p className="text-xs font-mono text-[#F2F4F1]">
                      {study.outcomes[0]}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedCaseStudy(study)}
                    className="self-start md:self-auto text-xs font-mono text-accent hover:underline flex items-center gap-1"
                  >
                    <span>View full architectural details</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Technologies Bottom Bar */}
              <div className="pt-4 border-t border-[#2A3335] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-xs bg-[#1A2024] text-[11px] font-mono text-[#A0AAA7] border border-[#2A3335]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-mono text-[#727D7B]">
                  Confidential details abstracted
                </span>
              </div>
            </article>
          ))}

          {/* Project 04 / Impact Card: Low-Code Automation Enablement */}
          <article className="bg-[#121619] border border-dashed border-[#2A3335] hover:border-accent/60 rounded-xs p-6 sm:p-8 lg:p-10 transition-all duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2A3335]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                  PROJECT 04 // IMPACT SPOTLIGHT
                </span>
                <span className="text-[#3D494B]">•</span>
                <span className="font-mono text-xs text-[#A0AAA7] uppercase">
                  {LOW_CODE_ENABLEMENT.category}
                </span>
                <span className="text-[#3D494B]">•</span>
                <StatusBadge label={LOW_CODE_ENABLEMENT.statusBadge} variant="subtle" />
              </div>

              <button
                onClick={() => setSelectedCaseStudy(LOW_CODE_ENABLEMENT)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs bg-[#1A2024] border border-[#2A3335] hover:border-accent text-xs font-mono text-[#F2F4F1] hover:text-accent transition-colors"
              >
                <span>Explore case study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="py-6 space-y-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#F2F4F1] tracking-tight font-display">
                  {LOW_CODE_ENABLEMENT.title}
                </h3>
                <p className="text-base font-mono text-accent mt-1">
                  {LOW_CODE_ENABLEMENT.headline}
                </p>
              </div>

              <p className="text-sm text-[#A0AAA7] leading-relaxed max-w-4xl">
                {LOW_CODE_ENABLEMENT.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#1A2024] border border-[#2A3335] rounded-xs space-y-1">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-wider block font-semibold">
                    The Problem
                  </span>
                  <p className="text-xs text-[#A0AAA7] leading-relaxed">
                    {LOW_CODE_ENABLEMENT.problem}
                  </p>
                </div>
                <div className="p-4 bg-[#1A2024] border border-[#2A3335] rounded-xs space-y-1">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-wider block font-semibold">
                    The Enablement Approach
                  </span>
                  <p className="text-xs text-[#A0AAA7] leading-relaxed">
                    {LOW_CODE_ENABLEMENT.approach}
                  </p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#2A3335]">
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Reported Outcome: {LOW_CODE_ENABLEMENT.outcomes[0]}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {LOW_CODE_ENABLEMENT.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-xs bg-[#1A2024] text-[10px] font-mono text-[#A0AAA7] border border-[#2A3335]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Interactive Case Study Modal */}
        {selectedCaseStudy && (
          <Modal
            isOpen={!!selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
            title={selectedCaseStudy.title}
            subtitle={selectedCaseStudy.headline}
            badge={`PROJECT ${selectedCaseStudy.number} // ${selectedCaseStudy.category}`}
          >
            <div className="space-y-8">
              {/* Overview */}
              <div>
                <h4 className="text-xs font-mono text-accent uppercase tracking-wider font-bold mb-2">
                  System Architecture Overview
                </h4>
                <p className="text-sm text-[#A0AAA7] leading-relaxed">
                  {selectedCaseStudy.summary}
                </p>
              </div>

              {/* Problem & Approach */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#0B0D0F] border border-[#2A3335] rounded-xs space-y-2">
                  <span className="text-xs font-mono text-accent uppercase tracking-wider font-bold block">
                    Engineering Friction / Problem
                  </span>
                  <p className="text-xs text-[#A0AAA7] leading-relaxed">
                    {selectedCaseStudy.problem}
                  </p>
                </div>

                <div className="p-5 bg-[#0B0D0F] border border-[#2A3335] rounded-xs space-y-2">
                  <span className="text-xs font-mono text-accent uppercase tracking-wider font-bold block">
                    Architectural Approach
                  </span>
                  <p className="text-xs text-[#A0AAA7] leading-relaxed">
                    {selectedCaseStudy.approach}
                  </p>
                </div>
              </div>

              {/* Diagrams */}
              {selectedCaseStudy.pipeline && (
                <div>
                  <h4 className="text-xs font-mono text-accent uppercase tracking-wider font-bold mb-2">
                    Execution Pipeline Architecture
                  </h4>
                  <WorkflowDiagram steps={selectedCaseStudy.pipeline} />
                </div>
              )}

              {selectedCaseStudy.workflow && (
                <div>
                  <h4 className="text-xs font-mono text-accent uppercase tracking-wider font-bold mb-2">
                    Event Telemetry Workflow
                  </h4>
                  <WorkflowDiagram steps={selectedCaseStudy.workflow} />
                </div>
              )}

              {selectedCaseStudy.architectureLayers && (
                <div>
                  <h4 className="text-xs font-mono text-accent uppercase tracking-wider font-bold mb-2">
                    Multi-Tier System Layers
                  </h4>
                  <ArchitectureDiagram />
                </div>
              )}

              {/* Engineering Themes & Outcomes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#0B0D0F] border border-[#2A3335] rounded-xs space-y-3">
                  <span className="text-xs font-mono text-accent uppercase tracking-wider font-bold block">
                    Engineering Themes
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#A0AAA7]">
                    {selectedCaseStudy.engineeringThemes.map((theme, tIdx) => (
                      <li key={tIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span>{theme}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-[#0B0D0F] border border-[#2A3335] rounded-xs space-y-3">
                  <span className="text-xs font-mono text-accent uppercase tracking-wider font-bold block">
                    Reported Outcomes & Value
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#A0AAA7]">
                    {selectedCaseStudy.outcomes.map((outcome, oIdx) => (
                      <li key={oIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Confidentiality Box */}
              <div className="p-4 bg-[#0B0D0F] border border-[#2A3335] rounded-xs flex items-start gap-3">
                <ShieldAlert className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-xs text-[#727D7B] leading-relaxed">
                  <strong className="text-[#A0AAA7]">Confidentiality Note: </strong>
                  {selectedCaseStudy.confidentialityNote}
                </p>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </section>
  );
};
