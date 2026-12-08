import { Award } from 'lucide-react';
import { EXPERIENCE } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">12+ years across healthcare, finance and energy.</h2>
        </div>

        <ol className="mt-14 space-y-6">
          {EXPERIENCE.map((role) => (
            <li key={role.company} className="reveal card grid gap-6 p-7 sm:p-8 md:grid-cols-[220px_1fr]">
              <div>
                <p className="text-sm text-text-muted">{role.period}</p>
                <h3 className="mt-1 text-xl font-semibold text-text-primary">{role.company}</h3>
                <p className="mt-1 text-sm text-text-secondary">{role.title}</p>
                {role.award && (
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    <Award className="h-3.5 w-3.5" /> {role.award}
                  </p>
                )}
                {role.note && <p className="mt-3 text-xs text-text-muted">{role.note}</p>}
              </div>
              <div>
                <p className="text-text-primary">{role.summary}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-secondary">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
