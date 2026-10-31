import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ForegroundHUDProps {
  activeSection: string;
}

export const ForegroundHUD: React.FC<ForegroundHUDProps> = ({ activeSection }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let lastScrollY = window.scrollY;
    let timer: number;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const speed = Math.abs(currentScrollY - lastScrollY);
      setScrollSpeed(Math.min(Math.round(speed), 99));
      lastScrollY = currentScrollY;

      clearTimeout(timer);
      timer = window.setTimeout(() => setScrollSpeed(0), 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className="hidden md:flex fixed bottom-5 left-5 z-40 font-mono text-[10px] select-none"
      aria-label="Studio Telemetry HUD"
    >
      <div className="bg-[#14161B]/90 border border-border-subtle/80 hover:border-accent/50 rounded-sm backdrop-blur-md shadow-2xl transition-all duration-300">
        
        {/* Header bar / Minimal Pill */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-3 py-1.5 flex items-center gap-3 cursor-pointer text-text-muted hover:text-text-primary transition-colors"
        >
          <div className="flex items-center gap-1.5 text-accent font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>QE ENGINE</span>
          </div>

          <div className="h-3 w-[1px] bg-border-subtle" />

          <div className="flex items-center gap-1.5">
            <span className="text-text-secondary uppercase">
              SECTION: <span className="text-text-primary font-bold">[{activeSection.toUpperCase()}]</span>
            </span>
          </div>

          <div className="h-3 w-[1px] bg-border-subtle" />

          <div className="flex items-center gap-1 text-text-muted">
            <Activity className="w-3 h-3 text-accent" />
            <span>{scrollSpeed > 0 ? `${scrollSpeed} PX/F` : 'IDLE'}</span>
          </div>

          <button
            type="button"
            aria-label={isExpanded ? 'Collapse HUD' : 'Expand HUD'}
            className="text-text-muted hover:text-accent ml-1 transition-colors"
          >
            {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>
        </div>

        {/* Expanded Telemetry Drawer */}
        {isExpanded && (
          <div className="px-3 pb-2.5 pt-1 border-t border-border-subtle/60 space-y-1.5 text-[9px] text-text-muted animate-fade-in">
            <div className="flex items-center justify-between gap-6">
              <span>TEST FRAMEWORK:</span>
              <span className="text-accent font-medium">C# · NUNIT · SELENIUM 4</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>AI AGENT STATUS:</span>
              <span className="text-text-primary font-medium">AUTONOMOUS RUNNER ACTIVE</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>STUDIO METRICS:</span>
              <span className="text-text-secondary flex items-center gap-1">
                <ShieldCheck className="w-2.5 h-2.5 text-accent" />
                100% PASSING TEST SUITE
              </span>
            </div>
            <div className="flex items-center justify-between gap-6 pt-1 border-t border-border-subtle/40 text-text-muted">
              <span>BASE LOCATION:</span>
              <span className="text-accent/90">HYDERABAD, IN (17.3850° N, 78.4867° E)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
