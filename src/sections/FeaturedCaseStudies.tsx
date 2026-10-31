import React, { useState, useEffect, useRef } from 'react';
import { CASE_STUDIES } from '../data/caseStudies';
import type { CaseStudy } from '../data/caseStudies';
import { WorkflowDiagram } from '../components/WorkflowDiagram';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { ArrowUpRight, CheckCircle2, ShieldAlert, Terminal, Sparkles } from 'lucide-react';
import { gsap } from '../animations/gsapInit';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const FeaturedCaseStudies: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.case-study-diagram-wrap').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.90, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="work" ref={sectionRef} className="py-32 border-t border-border-subtle/80 bg-[#14161B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                // 04 — Flagship Engineering
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              Featured Case Studies
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            Architectural solutions tackling high-friction quality hurdles: from autonomous AI agents to enterprise multi-tier frameworks.
          </p>
        </div>

        {/* Case Studies Container */}
        <div className="space-y-24">
          {CASE_STUDIES.map((study) => {
            const isFlagshipAI = study.id === 'ai-automation-agent';

            return (
              <article
                key={study.id}
                className={`case-study-card relative border-t border-border-subtle/80 pt-12 transition-all duration-300 ${
                  isFlagshipAI ? 'case-study-glow' : ''
                }`}
              >
                {/* Top Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">
                      CASE STUDY 0{study.number}
                    </span>
                    <span className="text-border-strong">•</span>
                    <StatusBadge label={study.badge} variant={isFlagshipAI ? 'accent' : 'subtle'} />
                    {isFlagshipAI && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/30 font-semibold">
                        <Sparkles className="w-3 h-3 text-accent" />
                        FLAGSHIP ARCHITECTURE
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedCaseStudy(study)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#1E222A] border border-border-subtle hover:border-accent text-xs font-mono text-text-primary hover:text-accent transition-colors shadow-sm"
                  >
                    <span>FULL ARCHITECTURAL SPEC</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Main Title & Editorial Headline */}
                <div className="space-y-3 mb-10">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight">
                    {study.title}
                  </h3>
                  <p className="text-lg sm:text-xl font-mono text-accent font-medium">
                    "{study.headline}"
                  </p>
                  <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-4xl pt-2">
                    {study.summary}
                  </p>
                </div>

                {/* Narrative Grid: Challenge vs Strategy */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                  <div className="border-l-2 border-rose-500/80 pl-6 space-y-2">
                    <span className="text-[11px] font-mono text-rose-400 uppercase tracking-widest font-bold block">
                      The Engineering Challenge
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {study.problem}
                    </p>
                  </div>

                  <div className="border-l-2 border-accent pl-6 space-y-2">
                    <span className="text-[11px] font-mono text-accent uppercase tracking-widest font-bold block">
                      Architectural Strategy
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {study.approach}
                    </p>
                  </div>
                </div>

                {/* Custom Architectural Visualization Area with Scroll-Zoom Dynamics */}
                <div className="case-study-diagram-wrap my-10 will-change-transform">
                  {study.id === 'enterprise-automation-framework' ? (
                    <ArchitectureDiagram />
                  ) : (
                    <WorkflowDiagram
                      steps={study.workflow}
                      title={`${study.title} — End-to-End Pipeline`}
                    />
                  )}
                </div>

                {/* Outcomes & Technology Specs */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-border-subtle/60">
                  {/* Validated Outcomes */}
                  <div className="lg:col-span-8 space-y-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold block">
                      Validated Engineering Outcomes
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {study.outcomes.map((out, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{out}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technology Chips */}
                  <div className="lg:col-span-4 space-y-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-text-muted block">
                      Technologies & Protocols
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {study.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-sm bg-[#1C2028] border border-border-subtle/80 text-[11px] font-mono text-text-primary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Confidentiality Notice */}
                {study.confidentialityNote && (
                  <div className="mt-8 pt-4 border-t border-border-subtle/40 flex items-start gap-2 text-[11px] font-mono text-text-muted">
                    <ShieldAlert className="w-3.5 h-3.5 text-accent/70 shrink-0 mt-0.5" />
                    <span>{study.confidentialityNote}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Detailed Modal Deep Dive */}
        {selectedCaseStudy && (
          <Modal
            isOpen={!!selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
            title={selectedCaseStudy.title}
            subtitle={selectedCaseStudy.headline}
            badge={`CASE STUDY 0${selectedCaseStudy.number} · DETAILED ARCHITECTURAL SPEC`}
          >
            <div className="space-y-8">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-accent font-bold mb-2">
                  Executive Summary
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedCaseStudy.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#17191E] p-5 rounded-sm border border-border-subtle/80">
                  <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider block mb-2">
                    Problem Breakdown
                  </span>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {selectedCaseStudy.problem}
                  </p>
                </div>
                <div className="bg-[#17191E] p-5 rounded-sm border border-border-subtle/80">
                  <span className="text-xs font-mono text-accent font-bold uppercase tracking-wider block mb-2">
                    Architectural Remedy
                  </span>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {selectedCaseStudy.approach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold mb-4">
                  Verified Implementation Details
                </h4>
                <div className="space-y-2.5">
                  {selectedCaseStudy.engineeringDetails.map((det, dIdx) => (
                    <div
                      key={dIdx}
                      className="p-3.5 bg-[#191D24] border border-border-subtle/80 rounded-sm flex items-start gap-3 text-xs text-text-secondary"
                    >
                      <Terminal className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{det}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold mb-4">
                  Pipeline Steps & Verifications
                </h4>
                <div className="space-y-2.5">
                  {selectedCaseStudy.workflow.map((st) => (
                    <div
                      key={st.step}
                      className="p-3.5 bg-[#17191E] border border-border-subtle/80 rounded-sm flex items-start justify-between gap-4"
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
