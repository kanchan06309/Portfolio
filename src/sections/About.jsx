import { aboutCards } from '../data/site';
import { Reveal, Section, SectionHeading } from '../components/ui';
import Icon from '../components/Icon';

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 items-start">
        <div>
          <SectionHeading eyebrow="About" title="A Little About Me" align="left" />
          <Reveal className="space-y-5 text-text-muted leading-relaxed text-[1.05rem] -mt-4">
            <p>
              I&apos;m a <span className="text-text">Computer Science and Engineering student specializing in Data Science</span>,
              interested in building reliable software systems and solving real-world problems through technology.
            </p>
            <p>
              My primary focus is <span className="text-text">backend development, database management, and designing efficient APIs</span>.
              Alongside software engineering, I explore Data Analysis, Machine Learning, Generative AI, LLMs, and
              Retrieval-Augmented Generation.
            </p>
            <p>
              I enjoy understanding how systems work behind the scenes, experimenting with new technologies, and building
              projects that combine engineering with practical problem-solving.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:mt-24">
          {aboutCards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <div className="glass glow-border group h-full rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-rose-glow/25 to-electric/20 text-rose-glow ring-1 ring-white/10 transition-shadow group-hover:shadow-[0_0_18px_-2px_rgba(230,107,167,.6)]">
                  <Icon name={c.icon} size={18} />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted/80">{c.label}</div>
                <div className="mt-1.5 text-sm font-medium leading-snug text-text">{c.value}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
