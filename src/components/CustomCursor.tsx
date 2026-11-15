import React, { useEffect, useState, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'link' | 'card' | 'text'>('default');
  const [clickRipple, setClickRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Position references for smooth interpolation (lerp)
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on desktop with fine mouse pointer and when reduced motion is not preferred
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isTouchDevice || prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisible) setIsVisible(true);

      // Direct placement for snappy dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      // Check hovered element type to adapt cursor mode
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest('.cricket-card') ||
        target.closest('.case-study-card') ||
        target.closest('.lab-card')
      ) {
        setCursorMode('card');
      } else if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea')
      ) {
        setCursorMode('link');
      } else if (
        target.closest('h1') ||
        target.closest('h2') ||
        target.closest('p')
      ) {
        setCursorMode('default');
      } else {
        setCursorMode('default');
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setClickRipple({ x: e.clientX, y: e.clientY, id: Date.now() });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth lerp loop for the trailing ring
    const updateRing = () => {
      const ease = 0.18;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animFrameId.current = requestAnimationFrame(updateRing);
    };

    animFrameId.current = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isVisible, prefersReducedMotion]);

  if (prefersReducedMotion || !isVisible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      aria-hidden="true"
    >
      {/* Precision Center Pinpoint Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-accent pointer-events-none will-change-transform transition-opacity duration-200 shadow-[0_0_8px_#C5F467] ${
          cursorMode === 'card' ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Trailing Fluid Magnetic Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none will-change-transform flex items-center justify-center transition-all duration-300 ease-out ${
          cursorMode === 'card'
            ? 'w-16 h-16 -ml-8 -mt-8 rounded-full bg-accent text-[#17200C] font-mono text-[9px] font-black uppercase tracking-wider shadow-[0_0_20px_rgba(197,244,103,0.5)] scale-100'
            : cursorMode === 'link'
            ? 'w-10 h-10 -ml-5 -mt-5 rounded-full border-2 border-accent bg-accent/15 scale-110 shadow-[0_0_12px_rgba(197,244,103,0.3)]'
            : 'w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border border-accent/60 bg-transparent scale-100'
        }`}
      >
        {cursorMode === 'card' && (
          <span className="animate-fade-in select-none">VIEW</span>
        )}
      </div>

      {/* Click Shockwave Ripple */}
      {clickRipple && (
        <span
          key={clickRipple.id}
          style={{ left: clickRipple.x, top: clickRipple.y }}
          className="fixed -ml-4 -mt-4 w-8 h-8 rounded-full border-2 border-accent animate-ping pointer-events-none opacity-80"
          onAnimationEnd={() => setClickRipple(null)}
        />
      )}
    </div>
  );
};
