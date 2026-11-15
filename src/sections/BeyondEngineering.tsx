import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CRICKET_DATA } from '../data/cricket';
import type { CricketGalleryItem } from '../data/cricket';
import { Camera, Maximize2, X } from 'lucide-react';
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
        { opacity: 0, scale: 0.92, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: galleryRef.current,
            start: 'top 85%',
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
        const prevIndex =
          (currentIndex - 1 + CRICKET_DATA.gallery.length) % CRICKET_DATA.gallery.length;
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

  return (
    <section
      id="beyond-engineering"
      ref={sectionRef}
      className="py-32 border-t border-[#2A3335] bg-[#0B0D0F] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                PERSONAL
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#F2F4F1] font-display">
              {CRICKET_DATA.headline}
            </h2>
          </div>
          <p className="text-sm font-mono text-[#A0AAA7] max-w-md leading-relaxed">
            Competitive leather-ball cricket, team captaincy, and the parallels between match temperament and engineering under pressure.
          </p>
        </div>

        {/* Narrative & Team Dossier Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#F2F4F1] leading-relaxed font-display">
              {CRICKET_DATA.intro}
            </p>

            <blockquote className="border-l-2 border-accent pl-5 py-2 my-4 text-base italic text-[#A0AAA7]">
              "{CRICKET_DATA.reflection}"
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {CRICKET_DATA.roles.map((r) => (
                <div
                  key={r.role}
                  className="p-4 bg-[#121619] border border-[#2A3335] rounded-xs space-y-1.5"
                >
                  <span className="text-xs font-mono text-accent uppercase tracking-wider font-bold block">
                    {r.role}
                  </span>
                  <p className="text-xs text-[#F2F4F1] font-medium font-mono">
                    {r.focus}
                  </p>
                  <p className="text-[11px] text-[#A0AAA7] leading-relaxed pt-1">
                    {r.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Profile Box */}
          <div className="lg:col-span-5">
            <div className="p-6 bg-[#121619] border border-[#2A3335] rounded-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#2A3335]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#F2F4F1] font-bold">
                  Cricket Profile
                </span>
                <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-xs border border-accent/25">
                  LEATHER-BALL CRICKET
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <span className="text-[#727D7B] block mb-1">TEAM NAME</span>
                  <p className="text-lg font-bold text-[#F2F4F1] font-sans">
                    {CRICKET_DATA.team.name}
                  </p>
                </div>

                <div className="border-t border-[#2A3335] pt-4">
                  <span className="text-[#727D7B] block mb-1">ROLES</span>
                  <p className="text-sm font-semibold text-accent font-sans">
                    {CRICKET_DATA.team.role}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {CRICKET_DATA.team.rolesList.map((rl) => (
                      <span
                        key={rl}
                        className="px-2 py-0.5 rounded-xs bg-[#1A2024] text-[11px] text-[#A0AAA7] border border-[#2A3335]"
                      >
                        {rl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#2A3335] pt-4">
                  <span className="text-[#727D7B] block mb-1">TEAM ENVIRONMENT</span>
                  <p className="text-xs text-[#A0AAA7] leading-relaxed">
                    {CRICKET_DATA.team.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Authentic Photo Gallery */}
        <div className="mb-6 flex items-center justify-between pb-3 border-b border-[#2A3335]">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-accent" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#F2F4F1] font-bold">
              Editorial Match Gallery
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#727D7B]">
            Authentic match photography · Click to expand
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
              className="cricket-card group relative bg-[#121619] border border-[#2A3335] hover:border-accent/60 rounded-xs overflow-hidden cursor-pointer transition-all duration-300 flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0B0D0F]">
                <img
                  src={photo.imageSrc}
                  alt={photo.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121619] via-transparent to-transparent opacity-80" />

                {/* Shutter metadata overlay */}
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 text-[9px] font-mono rounded-xs bg-[#0B0D0F]/85 text-accent border border-[#2A3335] backdrop-blur-sm">
                    {photo.category}
                  </span>
                </div>

                <div className="absolute top-2.5 right-2.5 p-1 rounded-xs bg-[#0B0D0F]/70 text-[#A0AAA7] group-hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 space-y-1 bg-[#121619] flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#F2F4F1] font-display group-hover:text-accent transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-[#A0AAA7] line-clamp-2 mt-1 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#727D7B] block pt-2 border-t border-[#2A3335] mt-3">
                  {photo.shutterMetadata}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0D0F]/95 backdrop-blur-md">
            <div className="relative max-w-4xl w-full bg-[#121619] border border-[#2A3335] rounded-xs overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between p-4 border-b border-[#2A3335] bg-[#0B0D0F]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-accent uppercase font-bold">
                    {selectedPhoto.category}
                  </span>
                  <span className="text-[#3D494B]">•</span>
                  <span className="text-xs font-mono text-[#F2F4F1]">
                    {selectedPhoto.title}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="p-1.5 text-[#A0AAA7] hover:text-[#F2F4F1] rounded-xs hover:bg-[#1A2024]"
                  aria-label="Close photo"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative max-h-[70vh] flex items-center justify-center bg-[#0B0D0F]">
                <img
                  src={selectedPhoto.imageSrc}
                  alt={selectedPhoto.imageAlt}
                  className="max-h-[70vh] max-w-full object-contain"
                />
              </div>

              <div className="p-4 bg-[#121619] border-t border-[#2A3335] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <p className="text-[#A0AAA7]">
                  {selectedPhoto.caption}
                </p>
                <span className="font-mono text-[#727D7B] shrink-0">
                  {selectedPhoto.shutterMetadata}
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
