import React from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { ShieldCheck } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section className="py-32 border-t border-border-subtle/80 bg-[#17191D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                // 06 — Verified Recognition
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              Demonstrated Impact
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            Formal honors and quantifiable velocity gains earned across enterprise automation leadership engagements.
          </p>
        </div>

        {/* Editorial 3-Column Split Display (Open, Separated by Vertical Hairlines) */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-subtle/80 border-t border-b border-border-subtle/80 py-12">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between py-8 md:py-0 ${
                idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'
              }`}
            >
              <div>
                {/* Large Display Metric */}
                <div className="mb-4">
                  <span className="text-6xl sm:text-7xl font-black font-sans text-accent tracking-tighter block leading-none">
                    {item.metric}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-text-muted mt-2 block">
                    {item.metricLabel}
                  </span>
                </div>

                <div className="space-y-1.5 my-6">
                  <span className="text-xs font-mono text-accent font-semibold block uppercase tracking-wider">
                    {item.organization}
                  </span>
                  <h3 className="text-xl font-bold text-text-primary">
                    {item.award}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed pt-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border-subtle/40 flex items-start gap-2.5 text-xs font-mono text-text-muted">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="leading-snug">{item.context}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Verification Note */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-text-muted">
            All recognitions backed by formal employer evaluation records and verified performance citations.
          </p>
        </div>

      </div>
    </section>
  );
};
