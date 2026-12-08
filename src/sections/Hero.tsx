import { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileDown, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

const WORDS = ['automation frameworks', 'internal test tools', 'AI-assisted testing', 'quality pipelines'];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block align-bottom">
      <span key={WORDS[i]} className="word-in text-gradient inline-block">
        {WORDS[i]}
      </span>
    </span>
  );
}

function CountUp({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const target = match ? parseInt(match[2], 10) : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {match[1]}
      {n}
      {match[3]}
    </span>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div aria-hidden className="drift pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/[0.08] blur-3xl" />
      <div aria-hidden className="drift-slow pointer-events-none absolute bottom-0 left-[-10%] h-[380px] w-[380px] rounded-full bg-[#3DD6C4]/[0.06] blur-3xl" />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <h1 className="rise text-4xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-6xl" style={{ animationDelay: '120ms' }}>
            Hi, I’m Dheeraj.
            <br />
            <span className="text-text-secondary">I build </span>
            <RotatingWord />
            <br className="hidden sm:block" />
            <span className="text-text-secondary"> that help teams ship with confidence.</span>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-text-secondary" style={{ animationDelay: '240ms' }}>
            {PROFILE.intro}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '360ms' }}>
            <a href="#work" className="btn-primary group">
              See my work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={PROFILE.contact.resume} download className="btn-ghost">
              <FileDown className="h-4 w-4" /> Download résumé
            </a>
          </div>

          <p className="rise mt-8 flex items-center gap-2 text-sm text-text-muted" style={{ animationDelay: '480ms' }}>
            <MapPin className="h-4 w-4" /> {PROFILE.location}
          </p>
        </div>

        <div className="rise mx-auto w-full max-w-sm lg:max-w-none" style={{ animationDelay: '200ms' }}>
          <div className="float relative">
            <div className="relative overflow-hidden rounded-[1.65rem] bg-line p-[2px]">
              <div aria-hidden className="spin-slow absolute inset-[-40%] bg-[conic-gradient(from_0deg,transparent_0deg,#C5F467_50deg,transparent_110deg,transparent_360deg)]" />
              <img
                src="/images/profile/dheeraj-portrait-close.jpg"
                alt="Portrait of Dheeraj Vemula"
                className="relative aspect-[4/5] w-full rounded-3xl object-cover object-[60%_30%]"
                width={480}
                height={600}
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-page relative mt-24">
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="bg-background p-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl font-semibold text-accent sm:text-4xl">
                <CountUp value={stat.value} />
              </dd>
              <dd className="mt-1 text-sm text-text-secondary">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
