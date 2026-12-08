import { PROFILE, SKILL_GROUPS } from '../data/profile';

export function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div className="reveal">
          <p className="eyebrow">About</p>
          <h2 className="section-title">From writing tests to building the tools around them.</h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            {PROFILE.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="reveal space-y-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="card p-6">
              <h3 className="text-sm font-semibold text-text-primary">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
