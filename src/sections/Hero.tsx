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
  const metricsBarRef = useRef<HTMLDivElement>(null);
  const portraitColRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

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
          { opacity: 0, y: 35, scale: 0.90, filter: 'blur(8px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          headlineLine2Ref.current,
          { opacity: 0, y: 35, scale: 0.90, filter: 'blur(8px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.9 },
          '-=0.7'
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
          metricsBarRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          portraitColRef.current,
          { opacity: 0, scale: 0.82, filter: 'blur(10px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.15, ease: 'back.out(1.15)' },
          '-=0.8'
        );

      // Scroll-driven camera push/zoom on the hero portrait and headline depth
      gsap.to(portraitColRef.current, {
        scale: 1.15,
        y: -35,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to([headlineLine1Ref.current, headlineLine2Ref.current], {
        scale: 0.94,
        opacity: 0.35,
        y: -25,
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
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Atmospheric glow orb */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Technical Coordinates (Desktop) */}
      <div className="hidden 2xl:flex absolute top-36 right-16 flex-col items-end gap-1 font-mono text-[10px] text-text-muted select-none pointer-events-none">
        <span className="text-accent/80 font-semibold">COORDINATES: 17.3850° N, 78.4867° E</span>
        <span>PORTFOLIO SPEC: ENTERPRISE AUTOMATION & AI QE</span>
        <span className="text-text-muted">SYSTEM STATUS: ALL CYCLES VERIFIED</span>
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
            <div className="space-y-3">
              <h2
                ref={nameRef}
                className="text-sm sm:text-base md:text-lg font-mono uppercase tracking-[0.25em] text-text-secondary font-medium"
              >
                {PROFILE_DATA.name}
              </h2>

              {/* Large Animated Headline */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-text-primary leading-[0.98]">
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
              className="text-lg sm:text-xl text-text-secondary max-w-2xl leading-relaxed font-normal"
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
                className="px-7 py-4 rounded-sm bg-accent hover:bg-accent-hover text-[#17191D] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-md hover:shadow-[0_0_20px_rgba(163,230,53,0.35)] flex items-center gap-2 group"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                href={PROFILE_DATA.contact.resumeUrl}
                download="Dheeraj_Vemula_QA_Automation_Architect_Resume.pdf"
                className="px-6 py-4 rounded-sm bg-[#1E222A] hover:bg-[#252A34] border border-border-subtle hover:border-accent text-text-primary hover:text-accent font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-accent" />
                <span>DOWNLOAD RESUME</span>
              </a>

              <button
                onClick={onConnect}
                className="px-4 py-4 text-xs font-mono text-text-secondary hover:text-accent flex items-center gap-1.5 transition-colors group"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Streamlined Executive Ticker Bar */}
            <div
              ref={metricsBarRef}
              className="pt-8 border-t border-border-subtle/80 flex flex-wrap items-center gap-6 sm:gap-10 text-xs font-mono text-text-secondary"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-text-primary font-semibold">{PROFILE_DATA.title}</span>
              </div>
              <div className="text-border-strong hidden sm:block">•</div>
              <div>
                <span className="text-text-muted">TENURE: </span>
                <span className="text-accent font-semibold">{PROFILE_DATA.experienceBadge}</span>
              </div>
              <div className="text-border-strong hidden sm:block">•</div>
              <div>
                <span className="text-text-muted">LOCATION: </span>
                <span className="text-text-primary font-semibold">{PROFILE_DATA.location}</span>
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
