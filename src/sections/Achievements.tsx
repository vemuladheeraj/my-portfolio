import React from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { Award } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="recognition" className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                06 --- RECOGNITION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              Impact recognized by the teams I worked with.
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            Honors and reported productivity improvements from collaborative enterprise engineering delivery.
          </p>
        </div>

        {/* 3-Column Split Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2A3335] border-t border-b border-[#2A3335] py-12">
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
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-black font-display text-accent tracking-tighter block leading-none">
                    {item.metric}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#727D7B] mt-2 block">
                    {item.metricLabel}
                  </span>
                </div>

                <div className="space-y-1.5 my-6">
                  <span className="text-xs font-mono text-accent font-semibold block uppercase tracking-wider">
                    {item.organization}
                  </span>
                  <h3 className="text-xl font-bold text-[#F2F4F1] font-display">
                    {item.award}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A0AAA7] leading-relaxed pt-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#2A3335] flex items-start gap-2.5 text-xs font-mono text-[#727D7B]">
                <Award className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="leading-snug">{item.context}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Context Note */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-[#727D7B]">
            Employer recognitions and velocity gains documented across professional engineering tenure.
          </p>
        </div>

      </div>
    </section>
  );
};
