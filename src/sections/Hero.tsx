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
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const metadataBarRef = useRef<HTMLDivElement>(null);
  const portraitColRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.1 }
      )
        .fromTo(
          nameRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.2'
        )
        .fromTo(
          paragraphRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          ctaGroupRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          metadataBarRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )
        .fromTo(
          portraitColRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' },
          '-=0.5'
        );

      // Scroll-driven camera push on hero portrait
      gsap.to(portraitColRef.current, {
        scale: 1.08,
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[96vh] flex items-center pt-36 pb-24 overflow-hidden hero-glow"
    >
      {/* Subtle Studio Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Atmospheric accent ambient light */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-accent/[0.04] rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Technical Coordinates (Desktop) */}
      <div className="hidden 2xl:flex absolute top-36 right-16 flex-col items-end gap-1 font-mono text-[10px] text-[#727D7B] select-none pointer-events-none">
        <span className="text-accent font-semibold">COORDINATES: 17.3850° N, 78.4867° E</span>
        <span>PORTFOLIO REDESIGN // GRAPHITE SIGNAL SPEC</span>
        <span className="text-[#A0AAA7]">IDENTITY: ENGINEERING SOLUTIONS ARCHITECT</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Headline & Identity */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            
            {/* Small Eyebrow */}
            <div ref={eyebrowRef} className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent font-semibold">
                {PROFILE_DATA.eyebrow}
              </p>
            </div>

            {/* Name & Headline */}
            <div className="space-y-4">
              <h2
                ref={nameRef}
                className="text-base sm:text-lg md:text-xl font-mono uppercase tracking-[0.2em] text-[#A0AAA7] font-medium"
              >
                {PROFILE_DATA.name}
              </h2>

              {/* Large Display Headline */}
              <h1
                ref={headlineRef}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-[#F2F4F1] leading-[0.98] font-display"
              >
                <span>I BUILD TOOLS THAT </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2F4F1] via-[#E2E6E1] to-accent">
                  MOVE ENGINEERING FORWARD.
                </span>
              </h1>
            </div>

            {/* Supporting Paragraph */}
            <p
              ref={paragraphRef}
              className="text-base sm:text-lg md:text-xl text-[#A0AAA7] max-w-2xl leading-relaxed font-normal"
            >
              {PROFILE_DATA.heroSupporting}
            </p>

            {/* CTAs */}
            <div
              ref={ctaGroupRef}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onExploreWork}
                className="px-7 py-4 rounded-xs bg-accent hover:bg-accent-hover text-[#17200C] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-[0_0_20px_rgba(197,244,103,0.35)] flex items-center gap-2 group"
              >
                <span>EXPLORE SELECTED WORK</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                href={PROFILE_DATA.contact.resumeUrl}
                download="Dheeraj_Vemula_Resume.pdf"
                className="px-6 py-4 rounded-xs bg-[#121619] hover:bg-[#1A2024] border border-[#2A3335] hover:border-accent text-[#F2F4F1] hover:text-accent font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2"
                aria-label="Download Dheeraj Vemula Résumé PDF"
              >
                <FileDown className="w-4 h-4 text-accent" />
                <span>DOWNLOAD RÉSUMÉ</span>
              </a>

              <button
                onClick={onConnect}
                className="px-4 py-4 text-xs font-mono text-[#A0AAA7] hover:text-accent flex items-center gap-1.5 transition-colors group"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Hero Metadata Bar */}
            <div
              ref={metadataBarRef}
              className="pt-8 border-t border-[#2A3335] flex flex-wrap items-center gap-6 sm:gap-10 text-xs font-mono text-[#A0AAA7]"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-[#F2F4F1] font-semibold">12+ YEARS ENTERPRISE & QE</span>
              </div>
              <div className="text-[#3D494B] hidden sm:block">•</div>
              <div>
                <span className="text-[#727D7B]">LOCATION: </span>
                <span className="text-[#F2F4F1] font-semibold">{PROFILE_DATA.location}</span>
              </div>
              <div className="text-[#3D494B] hidden sm:block">•</div>
              <div>
                <span className="text-[#727D7B]">FOCUS: </span>
                <span className="text-accent font-semibold">AI TOOLS · SYSTEMS · DEVELOPER PRODUCTIVITY</span>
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
