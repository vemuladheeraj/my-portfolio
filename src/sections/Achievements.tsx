import React from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { ShieldCheck } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section className="py-24 border-t border-border-subtle bg-[#17191D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                // 06 — Verified Recognition
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary">
              Demonstrated Impact
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md">
            Formal honors and quantifiable velocity gains earned across enterprise automation leadership engagements.
          </p>
        </div>

        {/* Achievement Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="bg-[#1C2027] border border-border-subtle rounded-sm p-6 sm:p-8 flex flex-col justify-between hover:border-accent/40 transition-all duration-200"
            >
              <div>
                {/* Metric Display */}
                <div className="flex items-baseline justify-between border-b border-border-subtle pb-5 mb-5">
                  <span className="text-4xl sm:text-5xl font-extrabold font-mono text-accent">
                    {item.metric}
                  </span>
                  <span className="text-xs font-mono text-text-muted uppercase tracking-wider text-right">
                    {item.metricLabel}
                  </span>
                </div>

                <span className="text-xs font-mono text-accent font-semibold block mb-1">
                  {item.organization}
                </span>

                <h3 className="text-lg font-bold text-text-primary mb-3">
                  {item.award}
                </h3>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle/80 bg-[#16181F] p-4 rounded-sm mt-4">
                <div className="flex items-start gap-2 text-xs font-mono text-text-muted leading-tight">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>{item.context}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Note */}
        <div className="mt-8 text-center">
          <p className="text-[11px] font-mono text-text-muted">
            All recognitions backed by formal employer evaluation records and verified performance citations.
          </p>
        </div>

      </div>
    </section>
  );
};
