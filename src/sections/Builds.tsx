import { ArrowUpRight, Film, LineChart, Lock, ShieldCheck, Users } from 'lucide-react';
import { GitHubIcon } from '../components/SocialIcons';
import { CameraWall, ExpensePhone } from '../components/Mockups';
import { FEATURED_BUILDS, GITHUB_USER, MORE_BUILDS, repoUrl, type FeaturedBuild, type SmallBuild } from '../data/builds';

const ICONS = { shield: ShieldCheck, chart: LineChart, users: Users, film: Film };

function Visual({ build }: { build: FeaturedBuild }) {
  if (build.visual === 'phone') return <ExpensePhone />;
  if (build.visual === 'cameras') return <CameraWall />;
  return (
    <div className="group/img relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
      <img
        src={build.image}
        alt={build.imageAlt}
        loading="lazy"
        className="aspect-[16/9] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover/img:scale-[1.06]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  );
}

function Featured({ build, index }: { build: FeaturedBuild; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article
      className="spotlight reveal relative grid items-center gap-10 overflow-hidden rounded-3xl border border-line bg-surface p-7 sm:p-10 lg:grid-cols-2 lg:gap-14"
      style={{ ['--glow' as string]: build.accent }}
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <p className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: build.accent }}>
          {build.kicker}
        </p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">{build.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-text-secondary">{build.pitch}</p>
        <ul className="mt-6 space-y-2.5">
          {build.points.map((p) => (
            <li key={p} className="flex gap-3 text-sm text-text-primary">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: build.accent }} />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {build.stack.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
        <div className="mt-8">
          {build.repo ? (
            <a href={repoUrl(build.repo)} target="_blank" rel="noreferrer" className="btn-ghost">
              <GitHubIcon /> View code <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-text-muted">
              <Lock className="h-4 w-4" /> Source code is private
            </span>
          )}
        </div>
      </div>
      <div className={flip ? 'lg:order-1' : ''}>
        <Visual build={build} />
      </div>
    </article>
  );
}

function SmallCard({ build, delay }: { build: SmallBuild; delay: number }) {
  const Icon = ICONS[build.icon];
  const body = (
    <>
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </span>
        {build.repo && (
          <ArrowUpRight className="h-5 w-5 text-text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        )}
      </div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-text-muted">{build.kicker}</p>
      <h4 className="mt-1 text-lg font-semibold text-text-primary">{build.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{build.description}</p>
    </>
  );
  const cls =
    'spotlight reveal group relative block overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/40';
  return build.repo ? (
    <a href={repoUrl(build.repo)} target="_blank" rel="noreferrer" className={cls} style={{ transitionDelay: `${delay}ms` }}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Builds() {
  return (
    <section id="builds" className="section border-t border-line">
      <div className="container-page">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Side projects · Open source</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
              What I build <span className="text-gradient">for fun.</span>
            </h2>
            <p className="mt-4 text-lg text-text-secondary">
              Outside my day job, I build apps, games and tools in my own time and share them on GitHub. These are personal projects, not work for any employer.
            </p>
          </div>
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" className="btn-ghost">
            <GitHubIcon /> GitHub
          </a>
        </div>

        <div className="mt-14 space-y-8">
          {FEATURED_BUILDS.map((b, i) => (
            <Featured key={b.id} build={b} index={i} />
          ))}
        </div>

        <h3 className="reveal mt-20 text-sm font-semibold uppercase tracking-wider text-text-muted">More side projects</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_BUILDS.map((b, i) => (
            <SmallCard key={b.title} build={b} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
