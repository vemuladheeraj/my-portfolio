import React, { useState, useEffect } from 'react';
import { Activity, Terminal, ChevronDown, ChevronUp } from 'lucide-react';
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
      aria-label="Engineering System HUD"
    >
      <div className="bg-[#121619]/95 border border-[#2A3335] hover:border-accent/50 rounded-xs backdrop-blur-md shadow-2xl transition-all duration-300">
        {/* Header bar / Minimal Pill */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-3 py-1.5 flex items-center gap-3 cursor-pointer text-[#A0AAA7] hover:text-[#F2F4F1] transition-colors"
        >
          <div className="flex items-center gap-1.5 text-accent font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>SOLUTIONS ARCHITECTURE</span>
          </div>

          <div className="h-3 w-[1px] bg-[#2A3335]" />

          <div className="flex items-center gap-1.5">
            <span className="text-[#A0AAA7] uppercase">
              SECTION: <span className="text-[#F2F4F1] font-bold">[{activeSection.toUpperCase()}]</span>
            </span>
          </div>

          <div className="h-3 w-[1px] bg-[#2A3335]" />

          <div className="flex items-center gap-1 text-[#727D7B]">
            <Activity className="w-3 h-3 text-accent" />
            <span>{scrollSpeed > 0 ? `${scrollSpeed} PX/F` : 'ONLINE'}</span>
          </div>

          <button
            type="button"
            aria-label={isExpanded ? 'Collapse HUD' : 'Expand HUD'}
            className="text-[#A0AAA7] hover:text-accent ml-1 transition-colors"
          >
            {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>
        </div>

        {/* Expanded Telemetry Drawer */}
        {isExpanded && (
          <div className="px-3 pb-2.5 pt-1.5 border-t border-[#2A3335] space-y-1.5 text-[9px] text-[#A0AAA7] animate-in fade-in duration-150">
            <div className="flex items-center justify-between gap-6">
              <span>PRIMARY FOCUS:</span>
              <span className="text-accent font-medium">AI · TOOLS · AUTOMATION SYSTEMS</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>CORE ARCHITECTURE:</span>
              <span className="text-[#F2F4F1] font-medium">C# / .NET · SELENIUM · PLAYWRIGHT · REST</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>R&D STATUS:</span>
              <span className="text-[#A0AAA7] flex items-center gap-1">
                <Terminal className="w-2.5 h-2.5 text-accent" />
                ACTIVE EXPERIMENTATION & PROTOTYPES
              </span>
            </div>
            <div className="flex items-center justify-between gap-6 pt-1 border-t border-[#2A3335]/70 text-[#727D7B]">
              <span>LOCATION:</span>
              <span className="text-accent/90">HYDERABAD, IN (17.3850° N, 78.4867° E)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
