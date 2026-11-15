import React, { useState, useRef } from 'react';
import { Camera, Cpu, Sparkles, RefreshCw, Terminal } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PortraitPlaceholderProps {
  className?: string;
}

type HeroVariant = 'close' | 'stance';

export const PortraitPlaceholder: React.FC<PortraitPlaceholderProps> = ({
  className = '',
}) => {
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
    setTilt({ x: -y * 5, y: x * 5 });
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
      className={`relative group overflow-hidden border border-[#2A3335] bg-[#121619] hover:border-accent/60 shadow-2xl rounded-sm will-change-transform ${className}`}
    >
      {/* Corner crosshair technical accents */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-accent/70 z-30 pointer-events-none" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-accent/70 z-30 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-accent/70 z-30 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-accent/70 z-30 pointer-events-none" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none z-10" />

      {/* Radial soft lime spotlight behind portrait */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/8 rounded-full blur-3xl pointer-events-none z-10" />

      {/* Cybernetic Laser Scan Line */}
      <div className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-40 animate-cyber-scan pointer-events-none z-20" />

      {/* Top Asset Metadata Bar & Interactive Frame Switcher */}
      <div className="relative z-20 w-full flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#A0AAA7] border-b border-[#2A3335] px-4 py-2.5 bg-[#0B0D0F]/95 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 text-accent font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>{activeVariant === 'close' ? 'PORTRAIT // CLOSE FOCUS' : 'PORTRAIT // STUDIO VIEW'}</span>
        </div>

        {/* Frame Toggle Switcher */}
        <div className="flex items-center bg-[#121619] p-0.5 rounded border border-[#2A3335]">
          <button
            type="button"
            onClick={() => setActiveVariant('close')}
            className={`px-2 py-0.5 text-[10px] font-mono rounded-xs font-semibold tracking-wider transition-all ${
              activeVariant === 'close'
                ? 'bg-accent text-[#17200C] shadow-[0_0_8px_rgba(197,244,103,0.35)]'
                : 'text-[#A0AAA7] hover:text-[#F2F4F1]'
            }`}
          >
            FRAME 01
          </button>
          <button
            type="button"
            onClick={() => setActiveVariant('stance')}
            className={`px-2 py-0.5 text-[10px] font-mono rounded-xs font-semibold tracking-wider transition-all ${
              activeVariant === 'stance'
                ? 'bg-accent text-[#17200C] shadow-[0_0_8px_rgba(197,244,103,0.35)]'
                : 'text-[#A0AAA7] hover:text-[#F2F4F1]'
            }`}
          >
            FRAME 02
          </button>
        </div>
      </div>

      {/* Portrait Image Canvas with Dual-Frame Crossfade */}
      <div className="relative w-full aspect-[4/5] min-h-[420px] sm:min-h-[460px] overflow-hidden select-none bg-[#0B0D0F] flex items-center justify-center">
        {/* Frame 1: Close Focus Portrait */}
        <img
          src="/images/profile/dheeraj-portrait-close.jpg"
          alt="Dheeraj Vemula - Close Focus Portrait"
          onLoad={() => handleImageLoad('close')}
          className={`absolute inset-0 w-full h-full object-cover object-[center_18%] filter contrast-[1.06] brightness-[0.92] saturate-[0.94] group-hover:brightness-95 group-hover:saturate-100 group-hover:scale-[1.02] transition-all duration-700 ease-out ${
            activeVariant === 'close' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        />

        {/* Frame 2: Studio View Portrait */}
        <img
          src="/images/profile/dheeraj-portrait.jpg"
          alt="Dheeraj Vemula - Executive Studio Portrait"
          onLoad={() => handleImageLoad('stance')}
          className={`absolute inset-0 w-full h-full object-cover object-top filter contrast-[1.06] brightness-[0.93] saturate-[0.95] group-hover:brightness-100 group-hover:saturate-100 group-hover:scale-[1.02] transition-all duration-700 ease-out ${
            activeVariant === 'stance' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        />

        {/* Loading Spinner Fallback */}
        {!loadedImages['close'] && !loadedImages['stance'] && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0B0D0F] z-10">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        )}

        {/* Graphite Blending Gradients */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#121619] via-[#121619]/85 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#121619]/80 via-[#121619]/25 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 shadow-[inset_0_0_45px_rgba(11,13,15,0.85)] z-10 pointer-events-none" />

        {/* Quick Flip Toggle Button Overlay */}
        <button
          type="button"
          onClick={toggleVariant}
          aria-label="Toggle between Frame 01 and Frame 02 portrait"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#0B0D0F]/80 hover:bg-accent hover:text-[#17200C] text-[#A0AAA7] border border-[#2A3335] backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
          title="Toggle portrait frame"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        {/* Floating Identity Annotation Card */}
        <div className="absolute bottom-5 inset-x-4 z-20">
          <div className="bg-[#121619]/95 border border-[#2A3335] group-hover:border-accent/40 px-4 py-3 rounded-xs backdrop-blur-md shadow-xl transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-accent text-[11px] font-mono font-semibold tracking-wider uppercase">
                <Camera className="w-3.5 h-3.5" />
                <span>Authentic Photography · {activeVariant === 'close' ? 'Frame 01' : 'Frame 02'}</span>
              </div>
              <span className="text-[10px] font-mono text-[#A0AAA7] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-accent" />
                DHEERAJ VEMULA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Focus Annotation Bar */}
      <div className="relative z-20 w-full px-4 py-2.5 border-t border-[#2A3335] flex items-center justify-between text-[11px] font-mono text-[#A0AAA7] bg-[#0B0D0F]/95">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-accent" />
          <span className="font-semibold text-[#F2F4F1]">Solutions Architect</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#A0AAA7]">
          <Cpu className="w-3.5 h-3.5 text-accent/80" />
          <span>12+ YRS SYSTEMS & AUTOMATION</span>
        </div>
      </div>

      {/* Bottom coordinate bar */}
      <div className="border-t border-[#2A3335] bg-[#0B0D0F] px-4 py-2 flex items-center justify-between text-[10px] font-mono text-[#727D7B]">
        <span>ENGINEERING IDENTITY: ARCHITECT</span>
        <span className="text-accent font-semibold">HYDERABAD, IN</span>
      </div>
    </div>
  );
};
