import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CRICKET_DATA } from '../data/cricket';
import type { CricketGalleryItem } from '../data/cricket';
import { StatusBadge } from '../components/StatusBadge';
import {
  Sparkles,
  Camera,
  Users,
  Zap,
  Eye,
  Compass,
  Trophy,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { gsap } from '../animations/gsapInit';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const BeyondEngineering: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // State for interactive photo lightbox inspection
  const [selectedPhoto, setSelectedPhoto] = useState<CricketGalleryItem | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Zoom-in entrance for the gallery cards
      gsap.fromTo(
        '.cricket-card',
        { opacity: 0, scale: 0.88, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top 85%',
          },
        }
      );

      // Scroll-driven camera zoom scrub on inner match photos
      gsap.fromTo(
        '.cricket-card img',
        { scale: 1.22 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Lightbox keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!selectedPhoto) return;

      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      } else if (e.key === 'ArrowRight') {
        const currentIndex = CRICKET_DATA.gallery.findIndex((p) => p.id === selectedPhoto.id);
        const nextIndex = (currentIndex + 1) % CRICKET_DATA.gallery.length;
        setSelectedPhoto(CRICKET_DATA.gallery[nextIndex]);
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = CRICKET_DATA.gallery.findIndex((p) => p.id === selectedPhoto.id);
        const prevIndex = (currentIndex - 1 + CRICKET_DATA.gallery.length) % CRICKET_DATA.gallery.length;
        setSelectedPhoto(CRICKET_DATA.gallery[prevIndex]);
      }
    },
    [selectedPhoto]
  );

  useEffect(() => {
    if (selectedPhoto) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedPhoto, handleKeyDown]);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = CRICKET_DATA.gallery.findIndex((p) => p.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % CRICKET_DATA.gallery.length;
    setSelectedPhoto(CRICKET_DATA.gallery[nextIndex]);
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = CRICKET_DATA.gallery.findIndex((p) => p.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + CRICKET_DATA.gallery.length) % CRICKET_DATA.gallery.length;
    setSelectedPhoto(CRICKET_DATA.gallery[prevIndex]);
  };

  return (
    <section
      id="beyond-engineering"
      ref={sectionRef}
      className="py-32 border-t border-border-subtle/80 bg-[#16181D] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                {CRICKET_DATA.eyebrow}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              {CRICKET_DATA.sectionTitle}
            </h2>
          </div>
          <p className="text-sm font-mono text-text-secondary max-w-md leading-relaxed">
            The mindset, discipline, and competitive spirit developed on the pitch that informs leadership in quality engineering.
          </p>
        </div>

        {/* Hero Editorial Concept Banner */}
        <div className="border-t border-b border-border-subtle/80 py-12 mb-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                <Trophy className="w-3.5 h-3.5" />
                <span>Athletic Passion · Leather-Ball Cricket</span>
              </span>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight">
                "{CRICKET_DATA.headline}"
              </h3>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
                {CRICKET_DATA.supportingText}
              </p>

              <blockquote className="text-sm font-serif italic text-text-muted border-l-2 border-accent pl-4 py-0.5">
                "{CRICKET_DATA.personalQuote}"
              </blockquote>
            </div>

            {/* Team Callout Card: Eleven Chargers */}
            <div className="lg:col-span-4">
              <div className="bg-[#1C2028] border border-border-subtle/80 p-6 sm:p-7 rounded-sm space-y-4 hover:border-accent/40 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
                    Squad Affiliation
                  </span>
                  <StatusBadge label={CRICKET_DATA.team.format} variant="accent" />
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-text-primary font-mono tracking-tight">
                    {CRICKET_DATA.team.name}
                  </h4>
                  <p className="text-xs font-mono text-accent font-semibold mt-1">
                    {CRICKET_DATA.team.role}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {CRICKET_DATA.team.description}
                </p>

                <div className="pt-3 border-t border-border-subtle/60 flex items-center justify-between text-[11px] font-mono text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-accent" />
                    Weekend Leagues
                  </span>
                  <span>Captaincy & Tactics</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Roles Breakdown (Wicketkeeping, Batting, Captaincy) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {CRICKET_DATA.roles.map((item, idx) => (
            <div
              key={idx}
              className="border-t border-border-subtle/80 pt-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest">
                    ROLE 0{idx + 1}
                  </span>
                  {idx === 0 && <Eye className="w-4 h-4 text-accent" />}
                  {idx === 1 && <Zap className="w-4 h-4 text-accent" />}
                  {idx === 2 && <Compass className="w-4 h-4 text-accent" />}
                </div>

                <h4 className="text-xl font-bold text-text-primary mb-1">
                  {item.role}
                </h4>
                <p className="text-xs font-mono text-text-muted mb-3">
                  {item.focus}
                </p>

                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle/40 flex items-center justify-between text-[10px] font-mono text-text-muted">
                <span>DISCIPLINE</span>
                <span className="text-accent/90">ELEVEN CHARGERS</span>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Photo Gallery with Real Blended Match Photographs */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-border-subtle/60">
            <div>
              <h3 className="text-lg font-bold text-text-primary font-mono uppercase tracking-wider flex items-center gap-2">
                <Camera className="w-4 h-4 text-accent" />
                <span>Editorial Match Gallery & Field Journal</span>
              </h3>
              <p className="text-xs text-text-muted font-mono mt-1">
                Authentic match photography featuring Dheeraj Vemula and Eleven Chargers fixtures.
              </p>
            </div>
            <span className="text-[11px] font-mono text-accent bg-[#1F242C] px-3 py-1 rounded border border-border-subtle flex items-center gap-1.5 self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Verified Match Photography
            </span>
          </div>

          <div
            ref={galleryRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {CRICKET_DATA.gallery.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="cricket-card group relative bg-[#181B21] border border-border-subtle/80 hover:border-accent/60 rounded-sm overflow-hidden cursor-pointer transition-all duration-500 flex flex-col min-h-[420px] shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                {/* Technical Corner Crosshairs */}
                <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-accent/70 z-20 pointer-events-none" />
                <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-accent/70 z-20 pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-accent/70 z-20 pointer-events-none" />
                <div className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-accent/70 z-20 pointer-events-none" />

                {/* Top Overlay Bar */}
                <div className="absolute top-0 inset-x-0 pt-3.5 px-4 pb-8 bg-gradient-to-b from-[#16181D]/90 via-[#16181D]/40 to-transparent z-10 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-wider bg-[#16181D]/80 backdrop-blur-sm px-2 py-0.5 rounded border border-border-subtle/40">
                    {photo.category}
                  </span>
                  <span className="text-[10px] font-mono text-text-muted bg-[#16181D]/80 backdrop-blur-sm px-2 py-0.5 rounded border border-border-subtle/40">
                    FRAME #{photo.id.replace('photo-', '')}
                  </span>
                </div>

                {/* Image Canvas with Filmic Tone Grading & Edge Blends */}
                <div className="relative w-full flex-1 overflow-hidden bg-[#14161B]">
                  <img
                    src={photo.imageSrc}
                    alt={photo.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center filter contrast-[1.06] brightness-[0.88] saturate-[0.88] group-hover:brightness-100 group-hover:saturate-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />

                  {/* Top-down edge blend */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#16181D]/70 to-transparent pointer-events-none" />

                  {/* Deep bottom fade blend: smoothly fades into the dark card bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#16181D] via-[#16181D]/85 via-50% to-transparent pointer-events-none" />

                  {/* Soft Perimeter Vignette */}
                  <div className="absolute inset-0 shadow-[inset_0_0_35px_rgba(22,24,29,0.75)] pointer-events-none" />

                  {/* Hover Inspect Icon Prompt */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="bg-[#121418]/90 text-accent font-mono text-xs uppercase px-3 py-1.5 rounded-sm border border-accent/40 shadow-xl backdrop-blur-sm flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect Frame</span>
                    </span>
                  </div>
                </div>

                {/* Bottom Content & Shutter Metadata Overlay */}
                <div className="relative z-10 px-4 pb-4 pt-1 bg-[#16181D] border-t border-border-subtle/40 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-accent/90">
                    <span className="truncate max-w-[170px]">{photo.shutterMetadata}</span>
                    <span className="text-text-muted text-[9px]">ELEVEN CHARGERS</span>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-text-primary tracking-tight group-hover:text-accent transition-colors">
                      {photo.title}
                    </h5>
                    <p className="text-[11px] text-text-secondary leading-snug line-clamp-2 mt-1">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle Engineering & Cricket Parallels (Open, Ruled Grid) */}
        <div className="border-t border-border-subtle/80 pt-10">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="w-4 h-4 text-accent" />
            <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary font-bold">
              Cognitive Parallels: Pitch Dynamics ⇄ Quality Engineering
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CRICKET_DATA.parallels.map((p, pIdx) => (
              <div key={pIdx} className="space-y-2">
                <span className="text-xs font-bold text-accent font-mono uppercase tracking-wider block">
                  0{pIdx + 1}. {p.title}
                </span>

                <div className="flex items-center gap-2 text-xs font-mono text-text-muted py-1">
                  <span className="text-text-primary font-medium">{p.cricketAspect}</span>
                  <span className="text-accent">→</span>
                  <span className="text-text-primary font-medium">{p.engineeringAspect}</span>
                </div>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Full Resolution Photo Inspection */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#17191E] border border-border-subtle/80 rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 z-30 p-2 rounded-sm bg-[#121417]/80 hover:bg-[#1E222A] text-text-secondary hover:text-text-primary border border-border-subtle transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left/Main: Full Image Display with Subtle Edge Vignette */}
            <div className="relative md:w-3/5 bg-black flex items-center justify-center overflow-hidden min-h-[300px] md:min-h-[500px]">
              <img
                src={selectedPhoto.imageSrc}
                alt={selectedPhoto.imageAlt}
                className="w-full h-full object-contain max-h-[70vh] filter contrast-[1.04]"
              />

              {/* Navigation Arrows */}
              <button
                onClick={handlePrevPhoto}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#121418]/70 hover:bg-accent hover:text-[#17191D] text-text-primary border border-border-subtle transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextPhoto}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#121418]/70 hover:bg-accent hover:text-[#17191D] text-text-primary border border-border-subtle transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Editorial Metadata & Tactical Commentary */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border-subtle/80 bg-[#17191E] overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-accent uppercase font-semibold">
                    {selectedPhoto.category}
                  </span>
                  <span className="text-xs font-mono text-text-muted">
                    FRAME #{selectedPhoto.id.replace('photo-', '')}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                  {selectedPhoto.title}
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedPhoto.caption}
                </p>

                <div className="pt-4 border-t border-border-subtle/60 space-y-3">
                  <div className="text-xs font-mono text-text-muted">
                    <span className="block text-[10px] uppercase tracking-wider text-text-muted mb-0.5">CAMERA METADATA</span>
                    <span className="text-text-primary font-medium">{selectedPhoto.shutterMetadata}</span>
                  </div>

                  <div className="text-xs font-mono text-text-muted">
                    <span className="block text-[10px] uppercase tracking-wider text-text-muted mb-0.5">TEAM</span>
                    <span className="text-accent font-semibold">Eleven Chargers · Leather-Ball Cricket</span>
                  </div>

                  <div className="text-xs font-mono text-text-muted">
                    <span className="block text-[10px] uppercase tracking-wider text-text-muted mb-0.5">ATHLETIC DISCIPLINE</span>
                    <span className="text-text-secondary">Wicketkeeping, batting composure & tactical field captaincy.</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border-subtle/60 mt-6 flex items-center justify-between text-[11px] font-mono text-text-muted">
                <span>PRESS ESC TO CLOSE</span>
                <span className="text-accent font-medium">← → KEYS TO BROWSE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
