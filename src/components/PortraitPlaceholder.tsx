import React from 'react';
import { Camera, ShieldCheck, Cpu } from 'lucide-react';

interface PortraitPlaceholderProps {
  className?: string;
}

export const PortraitPlaceholder: React.FC<PortraitPlaceholderProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`relative group overflow-hidden border border-border-subtle bg-[#1C1F25] transition-all duration-300 hover:border-accent/50 ${className}`}
    >
      {/* Corner crosshairs / technical brackets */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent/60 z-20 pointer-events-none" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent/60 z-20 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent/60 z-20 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent/60 z-20 pointer-events-none" />

      {/* Grid texture overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none z-10" />

      {/* Abstract Architectural SVG Visual */}
      <div className="relative w-full h-full min-h-[340px] flex flex-col items-center justify-center p-6 text-center select-none">
        {/* Abstract Schematic Graphics */}
        <svg
          className="w-48 h-48 text-border-strong group-hover:text-accent/40 transition-colors duration-500 mb-4"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Concentric test telemetry circles */}
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="36" stroke="#A3E635" strokeWidth="1.5" strokeOpacity="0.4" />
          
          {/* Axis markers */}
          <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />

          {/* Node points representing architecture components */}
          <circle cx="100" cy="42" r="4" fill="#A3E635" />
          <circle cx="158" cy="100" r="4" fill="#A3E635" />
          <circle cx="100" cy="158" r="4" fill="#A3E635" />
          <circle cx="42" cy="100" r="4" fill="#A3E635" />
          
          {/* Center core */}
          <rect x="86" y="86" width="28" height="28" rx="4" fill="#202329" stroke="#A3E635" strokeWidth="1.5" />
          <path d="M94 100L98 104L106 96" stroke="#A3E635" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Clear Placeholder Notice Banner */}
        <div className="z-20 bg-[#17191D]/90 border border-accent/40 px-3.5 py-2 rounded-sm backdrop-blur-sm shadow-lg max-w-[280px]">
          <div className="flex items-center justify-center gap-2 text-accent text-xs font-mono font-medium tracking-wide uppercase mb-1">
            <Camera className="w-3.5 h-3.5" />
            <span>Editorial Placeholder</span>
          </div>
          <p className="text-[11px] font-mono text-text-primary leading-tight font-medium">
            Replace with professional portrait
          </p>
          <p className="text-[10px] text-text-muted mt-1 leading-snug">
            Asset reserved for owner's verified studio headshot.
          </p>
        </div>

        {/* Technical Sub-label */}
        <div className="mt-4 flex items-center gap-3 text-[11px] font-mono text-text-secondary z-20">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-accent" />
            Verified Profile
          </span>
          <span className="text-border-strong">•</span>
          <span className="flex items-center gap-1">
            <Cpu className="w-3 h-3 text-text-muted" />
            SDET / QA Architect
          </span>
        </div>
      </div>

      {/* Bottom technical coordinate bar */}
      <div className="border-t border-border-subtle bg-[#17191D] px-3 py-1.5 flex items-center justify-between text-[10px] font-mono text-text-muted">
        <span>DV_ASSET_PORTRAIT_ID#01</span>
        <span className="text-accent/80 font-semibold">12 YRS EXP</span>
      </div>
    </div>
  );
};
