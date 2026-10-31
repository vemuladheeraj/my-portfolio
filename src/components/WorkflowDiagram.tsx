import React, { useState } from 'react';
import type { WorkflowStep } from '../data/caseStudies';
import { ChevronRight, Activity, CheckCircle2 } from 'lucide-react';

interface WorkflowDiagramProps {
  steps: WorkflowStep[];
  title?: string;
  themeColor?: string;
}

export const WorkflowDiagram: React.FC<WorkflowDiagramProps> = ({
  steps,
  title = 'Execution Flow Pipeline',
}) => {
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const activeStepData = steps.find((s) => s.step === selectedStep) || steps[0];

  return (
    <div className="border border-border-subtle bg-[#1A1D23] rounded-sm p-4 sm:p-6 my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-accent" />
          <span className="text-xs font-mono uppercase tracking-wider text-text-secondary font-semibold">
            {title}
          </span>
        </div>
        <span className="text-[11px] font-mono text-text-muted">
          Click any step to inspect pipeline phase
        </span>
      </div>

      {/* Interactive Workflow Node Sequence */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
        {steps.map((s, idx) => {
          const isSelected = selectedStep === s.step;
          return (
            <button
              key={s.step}
              onClick={() => setSelectedStep(s.step)}
              className={`relative text-left p-3 rounded-sm border transition-all duration-200 flex flex-col justify-between group ${
                isSelected
                  ? 'bg-[#222730] border-accent shadow-[0_0_12px_rgba(163,230,53,0.15)] ring-1 ring-accent'
                  : 'bg-[#1C1F26] border-border-subtle hover:border-text-secondary/40 hover:bg-[#20242D]'
              }`}
            >
              {/* Step counter */}
              <div className="flex items-center justify-between w-full mb-2">
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isSelected
                      ? 'bg-accent text-[#17191D] font-bold'
                      : 'bg-[#282D36] text-text-muted group-hover:text-text-secondary'
                  }`}
                >
                  0{s.step}
                </span>
                {idx < steps.length - 1 && (
                  <ChevronRight
                    className={`hidden lg:block w-3.5 h-3.5 ${
                      isSelected ? 'text-accent' : 'text-border-strong'
                    }`}
                  />
                )}
              </div>

              {/* Title */}
              <div>
                <p
                  className={`text-xs font-semibold leading-tight mb-1 ${
                    isSelected ? 'text-accent' : 'text-text-primary'
                  }`}
                >
                  {s.title}
                </p>
                <p className="text-[10px] text-text-muted line-clamp-1">
                  {s.subtext}
                </p>
              </div>

              {/* Active marker indicator */}
              {isSelected && (
                <div className="absolute -bottom-[1px] left-2 right-2 h-[2px] bg-accent" />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Step Deep Dive Inspector */}
      {activeStepData && (
        <div className="bg-[#20242D] border border-border-subtle rounded-sm p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-in fade-in duration-200">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-accent font-semibold">
                PHASE 0{activeStepData.step} / 0{steps.length}
              </span>
              <span className="text-border-strong">•</span>
              <h4 className="text-sm font-semibold text-text-primary">
                {activeStepData.title}
              </h4>
              <span className="text-xs text-text-muted">({activeStepData.subtext})</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed max-w-2xl">
              {activeStepData.description}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2 text-xs font-mono text-accent bg-accent/10 border border-accent/30 px-3 py-1.5 rounded-sm">
            <CheckCircle2 className="w-4 h-4 text-accent" />
            <span>Deterministic Stage</span>
          </div>
        </div>
      )}
    </div>
  );
};
