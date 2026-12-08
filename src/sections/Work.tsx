import { Check } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export function Work() {
  return (
    <section id="work" className="section border-t border-line">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Test tools and frameworks I’ve built at work.</h2>
          <p className="mt-4 text-text-secondary">
            Enterprise projects described at an architectural level — internal details are kept confidential.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <article key={project.id} className="reveal card flex flex-col p-7 transition-colors hover:border-border-strong sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-text-muted">0{i + 1}</span>
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{project.tag}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-text-primary sm:text-2xl">{project.title}</h3>

              <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="font-medium text-text-primary">Problem</dt>
                  <dd className="mt-1 text-text-secondary">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-medium text-text-primary">What I built</dt>
                  <dd className="mt-1 text-text-secondary">{project.solution}</dd>
                </div>
              </dl>

              <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-text-muted" aria-label="How it works">
                {project.steps.map((step, idx) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="rounded-md border border-line bg-surface-raised px-2 py-1 text-text-secondary">{step}</span>
                    {idx < project.steps.length - 1 && <span aria-hidden>→</span>}
                  </li>
                ))}
              </ol>

              <ul className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex gap-2.5 text-text-primary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {o}
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-6 text-xs text-text-muted">{project.stack.join(' · ')}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
