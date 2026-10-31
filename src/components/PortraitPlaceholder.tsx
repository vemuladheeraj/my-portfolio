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
      className={`relative group overflow-hidden border border-border-subtle/80 bg-gradient-to-b from-[#1F232B] via-[#1A1D24] to-[#15171C] transition-all duration-500 hover:border-accent/40 shadow-2xl ${className}`}
    >
      {/* Corner crosshair accents */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-accent/70 z-20 pointer-events-none" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-accent/70 z-20 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-accent/70 z-20 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-accent/70 z-20 pointer-events-none" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none z-10" />

      {/* Radial soft lime spotlight */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      {/* Canvas container */}
      <div className="relative w-full min-h-[440px] sm:min-h-[480px] flex flex-col items-center justify-between p-8 text-center select-none z-20">
        
        {/* Top Camera Metadata Bar */}
        <div className="w-full flex items-center justify-between text-[10px] font-mono text-text-muted border-b border-border-subtle/60 pb-3">
          <span className="flex items-center gap-1.5 text-accent/90">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            STUDIO APERTURE
          </span>
          <span>85mm f/1.4 · ISO 100</span>
        </div>

        {/* Center Editorial Silhouette Visual */}
        <div className="my-auto flex flex-col items-center justify-center space-y-5">
          <div className="relative">
            {/* Ambient halo ring */}
            <div className="w-36 h-36 rounded-full border border-border-strong flex items-center justify-center bg-[#17191E]/80 backdrop-blur-sm group-hover:border-accent/40 transition-colors">
              <div className="w-28 h-28 rounded-full border border-dashed border-accent/40 flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-text-muted group-hover:text-accent transition-colors duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>
            {/* Status dot badge */}
            <div className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-accent border-2 border-[#17191D] flex items-center justify-center shadow-[0_0_8px_#A3E635]" />
          </div>

          {/* Placeholder Banner with Editorial Styling */}
          <div className="bg-[#14161B]/95 border border-accent/40 px-4 py-3 rounded-sm backdrop-blur-md shadow-xl max-w-[280px]">
            <div className="flex items-center justify-center gap-1.5 text-accent text-xs font-mono font-semibold tracking-wider uppercase mb-1">
              <Camera className="w-3.5 h-3.5" />
              <span>Editorial Asset</span>
            </div>
            <p className="text-xs font-mono text-text-primary font-medium">
              Replace with professional portrait
            </p>
            <p className="text-[10px] text-text-muted mt-1 leading-snug">
              Frame formatted for 4:5 executive studio portrait.
            </p>
          </div>
        </div>

        {/* Bottom Verified Dossier Footer */}
        <div className="w-full pt-3 border-t border-border-subtle/60 flex items-center justify-between text-[11px] font-mono text-text-secondary">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            <span>Verified Profile</span>
          </div>
          <div className="flex items-center gap-1.5 text-text-muted">
            <Cpu className="w-3.5 h-3.5" />
            <span>12+ YRS SDET</span>
          </div>
        </div>

      </div>

      {/* Bottom coordinate bar */}
      <div className="border-t border-border-subtle bg-[#121417] px-4 py-2 flex items-center justify-between text-[10px] font-mono text-text-muted">
        <span>ASSET_REF: DV_PORTRAIT_01</span>
        <span className="text-accent font-semibold">HYDERABAD, IN</span>
      </div>
    </div>
  );
};
