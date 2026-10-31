import React, { useState, useRef } from 'react';
import { Camera, ShieldCheck, Cpu, Sparkles, RefreshCw } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PortraitPlaceholderProps {
  className?: string;
}

type HeroVariant = 'close' | 'stance';

export const PortraitPlaceholder: React.FC<PortraitPlaceholderProps> = ({
  className = '',
}) => {
  // 'close' = "This" (new close-up portrait focus)
  // 'stance' = "That" (arms crossed executive studio stance)
  const [activeVariant, setActiveVariant] = useState<HeroVariant>('close');
  const [loadedImages, setLoadedImages] = useState<{ [key: string]: boolean }>({});
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleImageLoad = (key: string) => {
    setLoadedImages((prev) => ({ ...prev, [key]: true }));
  };

  const toggleVariant = () => {
    setActiveVariant((prev) => (prev === 'close' ? 'stance' : 'close'));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 6, y: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion
          ? 'none'
          : `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.18s ease-out, border-color 0.3s ease',
      }}
      className={`relative group overflow-hidden border border-border-subtle/80 bg-gradient-to-b from-[#1F232B] via-[#1A1D24] to-[#15171C] hover:border-accent/50 shadow-2xl rounded-sm will-change-transform ${className}`}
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

      {/* Foreground Cybernetic Laser Scan Line */}
      <div className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-40 animate-cyber-scan pointer-events-none z-20" />

      {/* Top Camera Metadata Bar & Interactive "This or That" Switcher */}
      <div className="relative z-20 w-full flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-text-muted border-b border-border-subtle/60 px-4 py-2.5 bg-[#17191E]/95 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 text-accent font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>{activeVariant === 'close' ? 'CLOSE FOCUS' : 'EXECUTIVE STANCE'}</span>
        </div>

        {/* Interactive "This or That" Pill Switcher */}
        <div className="flex items-center bg-[#121417] p-0.5 rounded border border-border-subtle/80">
          <button
            type="button"
            onClick={() => setActiveVariant('close')}
            className={`px-2.5 py-1 text-[10px] font-mono rounded-xs font-semibold tracking-wider transition-all ${
              activeVariant === 'close'
                ? 'bg-accent text-[#17191D] shadow-[0_0_10px_rgba(163,230,53,0.35)]'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            THIS
          </button>
          <button
            type="button"
            onClick={() => setActiveVariant('stance')}
            className={`px-2.5 py-1 text-[10px] font-mono rounded-xs font-semibold tracking-wider transition-all ${
              activeVariant === 'stance'
                ? 'bg-accent text-[#17191D] shadow-[0_0_10px_rgba(163,230,53,0.35)]'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            THAT
          </button>
        </div>
      </div>

      {/* Portrait Image Canvas with Dual-Frame Crossfade */}
      <div className="relative w-full aspect-[4/5] min-h-[420px] sm:min-h-[460px] overflow-hidden select-none bg-[#15171C] flex items-center justify-center">
        
        {/* Frame 1: "THIS" - Close Focus Portrait */}
        <img
          src="/images/profile/dheeraj-portrait-close.jpg"
          alt="Dheeraj Vemula - Close Focus Portrait"
          onLoad={() => handleImageLoad('close')}
          className={`absolute inset-0 w-full h-full object-cover object-[center_18%] filter contrast-[1.08] brightness-[0.90] saturate-[0.92] group-hover:brightness-95 group-hover:saturate-100 group-hover:scale-[1.02] transition-all duration-700 ease-out ${
            activeVariant === 'close' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        />

        {/* Frame 2: "THAT" - Studio Stance Portrait */}
        <img
          src="/images/profile/dheeraj-portrait.jpg"
          alt="Dheeraj Vemula - Executive Studio Stance"
          onLoad={() => handleImageLoad('stance')}
          className={`absolute inset-0 w-full h-full object-cover object-top filter contrast-[1.08] brightness-[0.92] saturate-[0.95] group-hover:brightness-100 group-hover:saturate-105 group-hover:scale-[1.02] transition-all duration-700 ease-out ${
            activeVariant === 'stance' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        />

        {/* Loading Spinner Fallback */}
        {(!loadedImages['close'] && !loadedImages['stance']) && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#17191E] z-10">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        )}

        {/* Seamless Graphite Blending Gradients */}
        {/* 1. Deep bottom fade: melts portrait torso into the dark container base */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#15171C] via-[#15171C]/85 to-transparent z-10 pointer-events-none" />

        {/* 2. Top-down edge shadow: anchors the top hairline and frame */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#15171C]/80 via-[#15171C]/25 to-transparent z-10 pointer-events-none" />

        {/* 3. Perimeter vignette: softens left and right edges */}
        <div className="absolute inset-0 shadow-[inset_0_0_45px_rgba(21,23,28,0.85)] z-10 pointer-events-none" />

        {/* Quick Flip Toggle Button Overlay (appears on hover) */}
        <button
          type="button"
          onClick={toggleVariant}
          aria-label="Toggle between this and that hero portrait"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#121418]/80 hover:bg-accent hover:text-[#17191D] text-text-muted border border-border-subtle backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
          title="Toggle portrait (This / That)"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        {/* Floating Editorial Badge & Note (Centered near bottom) */}
        <div className="absolute bottom-5 inset-x-4 z-20">
          <div className="bg-[#14161B]/95 border border-border-subtle/80 group-hover:border-accent/40 px-4 py-3 rounded-sm backdrop-blur-md shadow-xl transition-colors">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-accent text-[11px] font-mono font-semibold tracking-wider uppercase">
                <Camera className="w-3.5 h-3.5" />
                <span>Editorial Asset · {activeVariant === 'close' ? 'Frame 01' : 'Frame 02'}</span>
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
              Verified identity preview asset · Toggle <strong>THIS / THAT</strong> above or swap with official studio shoot.
            </p>
          </div>
        </div>

      </div>

      {/* Verified Dossier Status Bar */}
      <div className="relative z-20 w-full px-4 py-3 border-t border-border-subtle/60 flex items-center justify-between text-[11px] font-mono text-text-secondary bg-[#17191E]/95">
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
      <div className="border-t border-border-subtle bg-[#121417] px-4 py-2 flex items-center justify-between text-[10px] font-mono text-text-muted">
        <span>ASSET_REF: {activeVariant === 'close' ? 'DV_HERO_01_CLOSE' : 'DV_HERO_02_STANCE'}</span>
        <span className="text-accent font-semibold">HYDERABAD, IN</span>
      </div>
    </div>
  );
};
