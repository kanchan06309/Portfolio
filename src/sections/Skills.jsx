import { aiGroups, skillCategories } from '../data/skills';
import { Reveal, Section, SectionHeading } from '../components/ui';
import Icon, { isBrand } from '../components/Icon';

function LogoTile({ name, icon, color }) {
  return (
    <li
      className="group relative flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-2 py-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.05]"
      style={{ '--c': color }}
    >
      <span
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${color}66, 0 0 22px -6px ${color}` }}
        aria-hidden="true"
      />
      <Icon name={icon} size={26} style={{ color }} className="transition-transform duration-300 group-hover:scale-110" />
      <span className="text-[12px] font-medium text-text/90">{name}</span>
    </li>
  );
}

function Chip({ name, icon, color }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 text-[13px] text-text/90 transition-colors hover:border-rose-glow/50 hover:bg-white/[0.06]">
      <Icon name={icon} size={14} style={{ color: color || '#B9AFC5' }} />
      {name}
    </li>
  );
}

function PanelHeader({ icon, title, blurb, accent }) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl ring-1 ring-white/10"
        style={{ background: `linear-gradient(135deg, ${accent}40, transparent)`, color: accent, boxShadow: `0 0 24px -8px ${accent}` }}
      >
        <Icon name={icon} size={20} />
      </div>
      <div>
        <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
        {blurb && <p className="mt-1 text-sm text-text-muted">{blurb}</p>}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Technical Skills"
        title={<>The Engineering <span className="text-gradient">Toolkit</span></>}
        subtitle="Backend systems first, data and AI close behind — the tools and concepts I actually work with."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 0.1}>
            <article className="glass glow-border h-full rounded-[1.75rem] p-6 sm:p-7">
              <PanelHeader {...cat} />
              <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
                {cat.tools.map((t) => (
                  <LogoTile key={t.name} {...t} />
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.concepts.map((c) => (
                  <Chip key={c.name} {...c} />
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <article className="glass glow-border relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rose-glow/15 blur-3xl" aria-hidden="true" />
          <PanelHeader
            icon="Sparkles"
            title="AI / ML & Intelligent Systems"
            blurb="From cleaning a dataset to grounding an LLM in your own documents."
            accent="#628BFF"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {aiGroups.map((g) => {
              const logos = g.items.filter((it) => it.color);
              const concepts = g.items.filter((it) => !it.color);
              return (
                <div
                  key={g.title}
                  className={`rounded-3xl border border-white/[0.07] bg-ink-950/40 p-5 ${g.wide ? 'md:row-span-2' : ''}`}
                >
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: g.accent, boxShadow: `0 0 10px ${g.accent}` }} />
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: g.accent }}>
                      {g.title}
                    </h4>
                  </div>
                  {logos.length > 0 && (
                    <ul className="mb-3 flex flex-wrap gap-2">
                      {logos.map((it) => (
                        <li
                          key={it.name}
                          className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[13px] font-medium transition-all hover:-translate-y-0.5"
                          style={{ boxShadow: 'none' }}
                          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 18px -6px ${it.color}, inset 0 0 0 1px ${it.color}55`)}
                          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                        >
                          <Icon name={it.icon} size={isBrand(it.icon) ? 17 : 16} style={{ color: it.color }} />
                          {it.name}
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="flex flex-wrap gap-2">
                    {concepts.map((it) => (
                      <Chip key={it.name} {...it} color={g.accent} />
                    ))}
                  </ul>
                  {g.wide && (
                    <div className="mt-6 hidden md:block" aria-hidden="true">
                      <RagFlow />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>
      </Reveal>
    </Section>
  );
}

/** Small decorative RAG pipeline diagram inside the GenAI group. */
function RagFlow() {
  const steps = ['Docs', 'Embed', 'Vector DB', 'Retrieve', 'LLM'];
  return (
    <div className="rounded-2xl border border-dashed border-white/10 p-4">
      <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted/70">rag pipeline</div>
      <div className="flex items-center gap-1.5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-1.5 flex-1 min-w-0">
            <span
              className="flex-1 truncate rounded-lg px-2 py-1.5 text-center font-mono text-[10.5px] text-text/90 ring-1 ring-white/10"
              style={{ background: `linear-gradient(135deg, rgba(230,107,167,${0.08 + i * 0.05}), rgba(98,139,255,${0.05 + i * 0.04}))` }}
            >
              {s}
            </span>
            {i < steps.length - 1 && <span className="text-rose-glow/70 text-xs">→</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
