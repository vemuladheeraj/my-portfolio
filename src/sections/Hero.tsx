import React, { useEffect, useRef } from 'react';
import { ArrowDown, FileDown, ArrowUpRight } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';
import { gsap } from '../animations/gsapInit';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroProps {
  onExploreWork: () => void;
  onConnect: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onConnect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const metaGroupRef = useRef<HTMLDivElement>(null);
  const portraitColRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.1 }
      )
        .fromTo(
          nameRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.3'
        )
        .fromTo(
          headlineLine1Ref.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          headlineLine2Ref.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          paragraphRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          ctaGroupRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          metaGroupRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          portraitColRef.current,
          { opacity: 0, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 0.9 },
          '-=0.7'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden hero-glow"
    >
      {/* Subtle Studio Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      {/* Decorative Technical Coordinates */}
      <div className="hidden xl:flex absolute top-32 right-12 flex-col items-end gap-1 font-mono text-[10px] text-text-muted select-none pointer-events-none">
        <span>LOC: 17.3850° N, 78.4867° E (HYD)</span>
        <span>SPEC: ARCHITECTURE · SDET · AI_QE</span>
        <span className="text-accent/60">STATUS: VERIFIED PRODUCTION GRADE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Identity */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            {/* Small Eyebrow */}
            <div ref={eyebrowRef} className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <p className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
                {PROFILE_DATA.eyebrow}
              </p>
            </div>

            {/* Name */}
            <div className="space-y-1">
              <h2
                ref={nameRef}
                className="text-sm sm:text-base font-mono uppercase tracking-[0.2em] text-text-secondary"
              >
                {PROFILE_DATA.name}
              </h2>

              {/* Large Animated Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-text-primary leading-[1.05]">
                <span ref={headlineLine1Ref} className="block">
                  ENGINEERING QUALITY.
                </span>
                <span
                  ref={headlineLine2Ref}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-text-primary via-[#E4E4E7] to-accent"
                >
                  BUILDING CONFIDENCE.
                </span>
              </h1>
            </div>

            {/* Supporting Paragraph */}
            <p
              ref={paragraphRef}
              className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed font-normal"
            >
              {PROFILE_DATA.supportingParagraph}
            </p>

            {/* CTAs */}
            <div
              ref={ctaGroupRef}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onExploreWork}
                className="px-6 py-3.5 rounded-sm bg-accent hover:bg-accent-hover text-[#17191D] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-[0_0_18px_rgba(163,230,53,0.35)] flex items-center gap-2 group"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                href={PROFILE_DATA.contact.resumeUrl}
                download="Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf"
                className="px-6 py-3.5 rounded-sm bg-[#202329] hover:bg-[#252A32] border border-border-subtle hover:border-accent text-text-primary hover:text-accent font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-accent" />
                <span>DOWNLOAD RESUME</span>
              </a>

              <button
                onClick={onConnect}
                className="px-4 py-3.5 text-xs font-mono text-text-secondary hover:text-accent flex items-center gap-1 transition-colors"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Experience & Credential Indicators */}
            <div
              ref={metaGroupRef}
              className="pt-6 border-t border-border-subtle grid grid-cols-2 sm:grid-cols-3 gap-4"
            >
              <div className="bg-[#1C1F25] border border-border-subtle/80 p-3 rounded-sm">
                <span className="block text-[10px] font-mono text-text-muted uppercase">
                  Specialization
                </span>
                <span className="text-xs font-mono font-semibold text-text-primary mt-0.5 block">
                  {PROFILE_DATA.title}
                </span>
              </div>

              <div className="bg-[#1C1F25] border border-border-subtle/80 p-3 rounded-sm">
                <span className="block text-[10px] font-mono text-text-muted uppercase">
                  Industry Tenure
                </span>
                <span className="text-xs font-mono font-semibold text-accent mt-0.5 block">
                  {PROFILE_DATA.experienceBadge}
                </span>
              </div>

              <div className="col-span-2 sm:col-span-1 bg-[#1C1F25] border border-border-subtle/80 p-3 rounded-sm">
                <span className="block text-[10px] font-mono text-text-muted uppercase">
                  Location
                </span>
                <span className="text-xs font-mono font-semibold text-text-primary mt-0.5 block">
                  {PROFILE_DATA.location}
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Portrait Asset Treatment */}
          <div
            ref={portraitColRef}
            className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-md">
              <PortraitPlaceholder />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
