import { experience } from '../data/experience';
import { Reveal, Section, SectionHeading } from '../components/ui';
import Icon from '../components/Icon';

const typeMeta = {
  internship: { label: 'Internship', icon: 'Briefcase', color: '#E66BA7' },
  work: { label: 'Professional', icon: 'Briefcase', color: '#E66BA7' },
  research: { label: 'Research', icon: 'Telescope', color: '#628BFF' },
  'open-source': { label: 'Open Source', icon: 'GitBranch', color: '#A66CDA' },
  collaboration: { label: 'Collaboration', icon: 'Network', color: '#628BFF' },
  project: { label: 'Independent Projects', icon: 'CodeXml', color: '#E66BA7' },
};

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title={<>Experience &amp; <span className="text-gradient">Contributions</span></>}
        subtitle="Open-source work, independent engineering, and collaborations."
      />

      <ol className="relative mx-auto max-w-3xl">
        <span
          className="absolute left-[19px] sm:left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-rose-glow via-violet-glow to-transparent"
          aria-hidden="true"
        />
        {experience.map((e, i) => {
          const m = typeMeta[e.type] || typeMeta.project;
          const isAnchor = e.link?.startsWith('#');
          return (
            <Reveal as="li" key={`${e.organization}-${i}`} delay={i * 0.08} className="relative pl-14 sm:pl-16 pb-10 last:pb-0">
              <span
                className="absolute left-0 top-1 grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-2xl glass ring-1 ring-white/10"
                style={{ color: m.color, boxShadow: `0 0 24px -6px ${m.color}` }}
                aria-hidden="true"
              >
                <Icon name={m.icon} size={18} />
              </span>
              <div className="glass glow-border rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-0.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="rounded-full px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.15em]" style={{ color: m.color, background: `${m.color}1f` }}>
                    {m.label}
                  </span>
                  {e.duration && <span className="font-mono text-xs text-text-muted">{e.duration}</span>}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{e.role}</h3>
                <div className="mt-0.5 text-sm text-text-muted">
                  {e.link ? (
                    <a
                      href={e.link}
                      {...(isAnchor ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                      className="text-text/90 underline decoration-rose-glow/40 underline-offset-4 hover:decoration-rose-glow"
                    >
                      {e.organization}
                    </a>
                  ) : (
                    e.organization
                  )}
                </div>
                {e.responsibilities?.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {e.responsibilities.map((r) => (
                      <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-glow" />
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
                {e.achievements?.length > 0 && (
                  <ul className="mt-4 space-y-1.5">
                    {e.achievements.map((a) => (
                      <li key={a} className="flex gap-2 text-sm text-text/90">
                        <Icon name="Award" size={15} className="mt-0.5 shrink-0 text-electric" /> {a}
                      </li>
                    ))}
                  </ul>
                )}
                {e.technologies?.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {e.technologies.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-text/85">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
