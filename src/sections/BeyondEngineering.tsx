import React, { useRef, useEffect } from 'react';
import { CRICKET_DATA } from '../data/cricket';
import { StatusBadge } from '../components/StatusBadge';
import { Sparkles, Camera, Users, Zap, Eye, Compass, Trophy } from 'lucide-react';
import { gsap } from '../animations/gsapInit';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const BeyondEngineering: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cricket-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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

  const renderCricketArt = (category: string) => {
    switch (category) {
      case 'Wicketkeeping':
        return (
          <svg className="w-20 h-20 text-accent/80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="38" y1="20" x2="38" y2="85" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="50" y1="20" x2="50" y2="85" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="62" y1="20" x2="62" y2="85" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="34" y1="18" x2="66" y2="18" stroke="#F4F4F5" strokeWidth="3" strokeLinecap="round" />
            <path d="M22 65C22 50 30 45 42 45C42 55 35 70 22 75Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" />
            <path d="M78 65C78 50 70 45 58 45C58 55 65 70 78 75Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" />
          </svg>
        );
      case 'Batting':
        return (
          <svg className="w-20 h-20 text-accent/80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M60 15L68 23L45 75C43 78 38 78 35 75L28 68C25 65 25 60 28 58L60 15Z" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.12" />
            <line x1="64" y1="19" x2="80" y2="7" stroke="#F4F4F5" strokeWidth="4" strokeLinecap="round" />
            <line x1="68" y1="16" x2="72" y2="12" stroke="currentColor" strokeWidth="2" />
            <line x1="72" y1="13" x2="76" y2="9" stroke="currentColor" strokeWidth="2" />
            <circle cx="28" cy="30" r="9" stroke="#F4F4F5" strokeWidth="2" fill="#202329" />
            <path d="M22 28C24 33 32 33 34 28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
          </svg>
        );
      case 'Team Leadership':
        return (
          <svg className="w-20 h-20 text-accent/80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="15" width="50" height="70" rx="3" stroke="#383C43" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
            <line x1="25" y1="30" x2="75" y2="30" stroke="currentColor" strokeWidth="2" />
            <line x1="25" y1="70" x2="75" y2="70" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="4" fill="currentColor" />
            <circle cx="35" cy="24" r="3" fill="#F4F4F5" />
            <circle cx="65" cy="76" r="3" fill="#F4F4F5" />
            <circle cx="20" cy="50" r="3" fill="currentColor" />
            <circle cx="80" cy="50" r="3" fill="currentColor" />
          </svg>
        );
      case 'Match Day':
      default:
        return (
          <svg className="w-20 h-20 text-accent/80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1" />
            <path d="M50 16C50 16 34 32 34 50C34 68 50 84 50 84" stroke="#F4F4F5" strokeWidth="2.5" strokeDasharray="3 3" />
            <path d="M50 16C50 16 66 32 66 50C66 68 50 84 50 84" stroke="#F4F4F5" strokeWidth="2.5" strokeDasharray="3 3" />
            <line x1="50" y1="16" x2="50" y2="84" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        );
    }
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

        {/* Editorial Photo Gallery with Placeholder Upload Frames */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-border-subtle/60">
            <div>
              <h3 className="text-lg font-bold text-text-primary font-mono uppercase tracking-wider flex items-center gap-2">
                <Camera className="w-4 h-4 text-accent" />
                <span>Editorial Match Gallery & Field Journal</span>
              </h3>
              <p className="text-xs text-text-muted font-mono mt-1">
                Curated frames reserved for match-day photography and Eleven Chargers fixtures.
              </p>
            </div>
            <span className="text-[11px] font-mono text-text-muted bg-[#202329] px-2.5 py-1 rounded border border-border-subtle self-start sm:self-auto">
              Ready for Photo Assets
            </span>
          </div>

          <div
            ref={galleryRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {CRICKET_DATA.gallery.map((photo) => (
              <div
                key={photo.id}
                className="cricket-card bg-[#1C2027] border border-border-subtle/80 rounded-sm p-5 relative group hover:border-accent/50 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[320px]"
              >
                {/* Technical Corner Brackets */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-accent/60 pointer-events-none" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-accent/60 pointer-events-none" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-accent/60 pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-accent/60 pointer-events-none" />

                {/* Top Category Badge */}
                <div className="flex items-center justify-between mb-3 z-10">
                  <span className="text-[10px] font-mono text-accent uppercase font-semibold">
                    {photo.category}
                  </span>
                  <span className="text-[10px] font-mono text-text-muted">
                    FRAME #{photo.id.replace('photo-', '')}
                  </span>
                </div>

                {/* Central Editorial Schematic Illustration */}
                <div className="flex-1 flex flex-col items-center justify-center p-4 text-center my-3 select-none bg-[#16181F]/70 rounded-xs border border-border-subtle/40 group-hover:border-accent/30 transition-colors">
                  {renderCricketArt(photo.category)}

                  {/* Clearly visible placeholder notice */}
                  <div className="mt-3 px-2 py-1 bg-[#17191D]/90 border border-accent/30 rounded-xs">
                    <p className="text-[10px] font-mono text-text-primary font-medium">
                      {photo.technicalNote}
                    </p>
                  </div>
                </div>

                {/* Caption & Metadata Footer */}
                <div className="pt-3 border-t border-border-subtle/60 space-y-1 z-10">
                  <h5 className="text-xs font-bold text-text-primary tracking-tight">
                    {photo.title}
                  </h5>
                  <p className="text-[11px] text-text-secondary leading-snug line-clamp-2">
                    {photo.caption}
                  </p>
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
    </section>
  );
};
