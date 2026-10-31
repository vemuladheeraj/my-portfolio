import React, { useState } from 'react';
import { Camera, ShieldCheck, Cpu, Sparkles } from 'lucide-react';

interface PortraitPlaceholderProps {
  className?: string;
}

export const PortraitPlaceholder: React.FC<PortraitPlaceholderProps> = ({
  className = '',
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className={`relative group overflow-hidden border border-border-subtle/80 bg-gradient-to-b from-[#1F232B] via-[#1A1D24] to-[#15171C] transition-all duration-500 hover:border-accent/40 shadow-2xl rounded-sm ${className}`}
    >
      {/* Corner crosshair accents */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-accent/70 z-30 pointer-events-none" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-accent/70 z-30 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-accent/70 z-30 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-accent/70 z-30 pointer-events-none" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none z-10" />

      {/* Radial soft lime spotlight behind portrait */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none z-10" />

      {/* Top Camera Metadata Bar */}
      <div className="relative z-20 w-full flex items-center justify-between text-[10px] font-mono text-text-muted border-b border-border-subtle/60 px-5 py-3 bg-[#17191E]/90 backdrop-blur-sm">
        <span className="flex items-center gap-1.5 text-accent/90 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          STUDIO APERTURE · PREVIEW
        </span>
        <span className="text-text-muted">85mm f/1.4 · ISO 100</span>
      </div>

      {/* Portrait Image Canvas with Sophisticated Tone Blending */}
      <div className="relative w-full aspect-[4/5] min-h-[420px] sm:min-h-[460px] overflow-hidden select-none bg-[#15171C] flex items-center justify-center">
        
        {/* Real Profile Photograph */}
        <img
          src="/images/profile/dheeraj-portrait.jpg"
          alt="Dheeraj Vemula - QA Automation Architect & SDET"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover object-top filter contrast-[1.08] brightness-[0.92] saturate-[0.95] group-hover:brightness-100 group-hover:saturate-105 group-hover:scale-[1.02] transition-all duration-700 ease-out ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Loading Skeleton fallback */}
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#17191E]">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        )}

        {/* Seamless Graphite Blending Gradients */}
        {/* 1. Deep bottom fade: melts portrait torso into the dark container */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#15171C] via-[#15171C]/85 to-transparent z-10 pointer-events-none" />

        {/* 2. Top-down edge shadow: anchors the top of the photo */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#15171C]/75 via-[#15171C]/25 to-transparent z-10 pointer-events-none" />

        {/* 3. Perimeter vignette: softens left and right edges */}
        <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(21,23,28,0.85)] z-10 pointer-events-none" />

        {/* Floating Editorial Badge & Note (Centered near bottom) */}
        <div className="absolute bottom-5 inset-x-4 z-20">
          <div className="bg-[#14161B]/95 border border-border-subtle/80 group-hover:border-accent/40 px-4 py-3 rounded-sm backdrop-blur-md shadow-xl transition-colors">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-accent text-[11px] font-mono font-semibold tracking-wider uppercase">
                <Camera className="w-3.5 h-3.5" />
                <span>Editorial Preview</span>
              </div>
              <span className="text-[10px] font-mono text-accent/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-accent" />
                DHEERAJ VEMULA
              </span>
            </div>

            {/* Test 08 Target String */}
            <p className="text-xs font-mono text-text-primary font-bold tracking-tight">
              Replace with professional portrait
            </p>

            <p className="text-[10px] text-text-muted font-mono mt-0.5 leading-snug">
              Verified identity preview asset · Studio shoot will seamlessly swap here.
            </p>
          </div>
        </div>

      </div>

      {/* Verified Dossier Status Bar */}
      <div className="relative z-20 w-full px-5 py-3 border-t border-border-subtle/60 flex items-center justify-between text-[11px] font-mono text-text-secondary bg-[#17191E]/95">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-accent" />
          <span className="font-semibold text-text-primary">Verified Profile</span>
        </div>
        <div className="flex items-center gap-1.5 text-text-muted">
          <Cpu className="w-3.5 h-3.5 text-accent/80" />
          <span>12+ YRS SDET</span>
        </div>
      </div>

      {/* Bottom coordinate bar */}
      <div className="border-t border-border-subtle bg-[#121417] px-5 py-2 flex items-center justify-between text-[10px] font-mono text-text-muted">
        <span>ASSET_REF: DV_PORTRAIT_01</span>
        <span className="text-accent font-semibold">HYDERABAD, IN</span>
      </div>
    </div>
  );
};
