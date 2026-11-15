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
    <div className="border border-[#2A3335] bg-[#121619] rounded-xs p-4 sm:p-6 my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A3335] pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-accent" />
          <span className="text-xs font-mono uppercase tracking-wider text-[#A0AAA7] font-semibold">
            {title}
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#727D7B]">
          Select step to inspect execution phase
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
              className={`relative text-left p-3 rounded-xs border transition-all duration-200 flex flex-col justify-between group focus:outline-none focus:ring-1 focus:ring-accent ${
                isSelected
                  ? 'bg-[#1A2024] border-accent shadow-[0_0_12px_rgba(197,244,103,0.18)] ring-1 ring-accent'
                  : 'bg-[#0B0D0F] border-[#2A3335] hover:border-accent/40 hover:bg-[#1A2024]/50'
              }`}
            >
              {/* Step counter */}
              <div className="flex items-center justify-between w-full mb-2">
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-xs ${
                    isSelected
                      ? 'bg-accent text-[#17200C] font-bold'
                      : 'bg-[#121619] text-[#727D7B] group-hover:text-[#A0AAA7]'
                  }`}
                >
                  0{s.step}
                </span>
                {idx < steps.length - 1 && (
                  <ChevronRight
                    className={`hidden lg:block w-3.5 h-3.5 ${
                      isSelected ? 'text-accent' : 'text-[#3D494B]'
                    }`}
                  />
                )}
              </div>

              {/* Title */}
              <div>
                <p
                  className={`text-xs font-semibold leading-tight mb-1 ${
                    isSelected ? 'text-accent font-display' : 'text-[#F2F4F1] font-display'
                  }`}
                >
                  {s.title}
                </p>
                <p className="text-[10px] font-mono text-[#727D7B] line-clamp-1">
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
        <div className="bg-[#1A2024] border border-[#2A3335] rounded-xs p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-in fade-in duration-200">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-accent font-semibold">
                PHASE 0{activeStepData.step} / 0{steps.length}
              </span>
              <span className="text-[#3D494B]">•</span>
              <h4 className="text-sm font-semibold text-[#F2F4F1] font-display">
                {activeStepData.title}
              </h4>
            </div>
            <p className="text-xs text-[#A0AAA7] leading-relaxed max-w-2xl">
              {activeStepData.description}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2 text-xs font-mono text-accent bg-accent/10 px-3 py-1.5 rounded-xs border border-accent/25">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Active Pipeline Stage</span>
          </div>
        </div>
      )}
    </div>
  );
};
