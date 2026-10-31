import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/caseStudies';
import type { CaseStudy } from '../data/caseStudies';
import { WorkflowDiagram } from '../components/WorkflowDiagram';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { ArrowUpRight, CheckCircle2, ShieldAlert, Terminal } from 'lucide-react';

export const FeaturedCaseStudies: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="work" className="py-24 border-t border-border-subtle bg-[#14161B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 04 — Flagship Engineering
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Featured Case Studies
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            Architectural solutions tackling high-friction quality hurdles: from autonomous AI agents to enterprise multi-tier frameworks.
          </p>
        </div>

        {/* Case Studies Container */}
        <div className="space-y-16">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="bg-[#1C2027] border border-border-subtle rounded-sm p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-accent/50 relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Header Meta */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6 mb-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-bold text-accent">
                    CASE STUDY {study.number}
                  </span>
                  <span className="text-border-strong">•</span>
                  <StatusBadge label={study.badge} variant="accent" />
                </div>

                <button
                  onClick={() => setSelectedCaseStudy(study)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#242933] border border-border-subtle hover:border-accent text-xs font-mono text-text-primary hover:text-accent transition-colors"
                >
                  <span>FULL ARCHITECTURAL SPEC</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Title & Headline */}
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-text-primary tracking-tight">
                  {study.title}
                </h3>
                <p className="text-base sm:text-lg text-accent font-mono mt-1 font-medium">
                  "{study.headline}"
                </p>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed mt-4 max-w-4xl">
                  {study.summary}
                </p>
              </div>

              {/* Problem & Approach Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <div className="p-5 bg-[#171A21] border border-border-subtle rounded-sm">
                  <span className="text-[11px] font-mono text-rose-400 uppercase font-bold tracking-wider block mb-2">
                    The Engineering Challenge
                  </span>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {study.problem}
                  </p>
                </div>

                <div className="p-5 bg-[#171A21] border border-border-subtle rounded-sm">
                  <span className="text-[11px] font-mono text-accent uppercase font-bold tracking-wider block mb-2">
                    Architectural Strategy
                  </span>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {study.approach}
                  </p>
                </div>
              </div>

              {/* Dedicated Diagram Integration */}
              <div className="my-8">
                {study.id === 'enterprise-automation-framework' ? (
                  <ArchitectureDiagram />
                ) : (
                  <WorkflowDiagram
                    steps={study.workflow}
                    title={`${study.title} — End-to-End Pipeline`}
                  />
                )}
              </div>

              {/* Outcomes & Technology Bar */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-border-subtle">
                {/* Outcomes */}
                <div className="lg:col-span-8 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold block mb-2">
                    Validated Engineering Outcomes
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {study.outcomes.map((out, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-text-secondary bg-[#171A21] p-3 rounded-sm border border-border-subtle"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Pills */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-text-muted block mb-2">
                    Technologies & Modules
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {study.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-sm bg-[#222731] border border-border-subtle text-[11px] font-mono text-text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Confidentiality Notice */}
              {study.confidentialityNote && (
                <div className="mt-6 pt-4 border-t border-border-subtle/60 flex items-start gap-2 text-[11px] font-mono text-text-muted">
                  <ShieldAlert className="w-3.5 h-3.5 text-accent/70 shrink-0 mt-0.5" />
                  <span>{study.confidentialityNote}</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Detailed Modal Deep Dive */}
        {selectedCaseStudy && (
          <Modal
            isOpen={!!selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
            title={selectedCaseStudy.title}
            subtitle={selectedCaseStudy.headline}
            badge={`CASE STUDY ${selectedCaseStudy.number} · DETAILED SPECIFICATION`}
          >
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent font-bold mb-2">
                  Executive Summary
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedCaseStudy.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#17191E] p-4 rounded-sm border border-border-subtle">
                  <span className="text-xs font-mono text-rose-400 font-bold uppercase block mb-1">
                    Problem Breakdown
                  </span>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {selectedCaseStudy.problem}
                  </p>
                </div>
                <div className="bg-[#17191E] p-4 rounded-sm border border-border-subtle">
                  <span className="text-xs font-mono text-accent font-bold uppercase block mb-1">
                    Architectural Remedy
                  </span>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {selectedCaseStudy.approach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-3">
                  Technical Implementation Details
                </h4>
                <div className="space-y-2">
                  {selectedCaseStudy.engineeringDetails.map((det, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-3 bg-[#191D24] border border-border-subtle rounded-sm flex items-start gap-2.5 text-xs text-text-secondary"
                    >
                      <Terminal className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{det}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-text-primary font-bold mb-3">
                  Pipeline Steps & Verifications
                </h4>
                <div className="space-y-2">
                  {selectedCaseStudy.workflow.map((st) => (
                    <div
                      key={st.step}
                      className="p-3 bg-[#17191E] border border-border-subtle rounded-sm flex items-start justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono font-bold text-accent">
                            0{st.step}.
                          </span>
                          <span className="text-xs font-semibold text-text-primary">
                            {st.title}
                          </span>
                          <span className="text-[11px] text-text-muted font-mono">
                            ({st.subtext})
                          </span>
                        </div>
                        <p className="text-xs text-text-secondary mt-1">
                          {st.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#16181D] border border-accent/20 rounded-sm text-xs font-mono text-text-muted">
                {selectedCaseStudy.confidentialityNote}
              </div>
            </div>
          </Modal>
        )}

      </div>
    </section>
  );
};
