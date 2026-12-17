import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { projects } from '../data/projects';
import { Button, Reveal, Section, SectionHeading } from '../components/ui';
import ProjectVisual from '../components/ProjectVisual';
import Icon from '../components/Icon';

function LinkPair({ p, compact }) {
  const size = compact ? 'px-4 py-2 text-xs' : '';
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="ghost"
        className={size}
        href={p.github || undefined}
        disabled={!p.github}
        disabledLabel="Repository link coming soon"
        aria-label={p.github ? `${p.name} source code on GitHub` : undefined}
      >
        <Icon name="github" size={14} /> {p.github ? 'Code' : 'Code · soon'}
      </Button>
      <Button
        variant="ghost"
        className={size}
        href={p.demo || undefined}
        disabled={!p.demo}
        disabledLabel="Live demo coming soon"
        aria-label={p.demo ? `${p.name} live demo` : undefined}
      >
        <ExternalLink size={14} aria-hidden="true" /> {p.demo ? 'Live Demo' : 'Demo · soon'}
      </Button>
    </div>
  );
}

function ProjectCard({ p, index, onOpen }) {
  return (
    <Reveal delay={(index % 2) * 0.1}>
      <article className="group glass glow-border relative flex h-full flex-col overflow-hidden rounded-[2rem] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(230,107,167,.55)]">
        <div className="relative m-2.5 aspect-[16/10] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10">
          <ProjectVisual project={p} />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1 font-mono text-[10.5px] text-text/90 backdrop-blur-md">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-6 pb-6 pt-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: p.accent }}>
            {p.category}
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{p.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">{p.description}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-text/85">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <LinkPair p={p} compact />
            <button
              type="button"
              onClick={() => onOpen(p)}
              className="inline-flex items-center gap-1.5 rounded-full px-1 text-sm font-medium text-rose-glow transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow"
            >
              View Details <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectModal({ p, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-ink-950/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="glass glow-border relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-ink-900/90"
        initial={{ y: 40, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 40, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="group relative m-2.5 aspect-[16/8] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10">
          <ProjectVisual project={p} />
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink-950/70 text-text backdrop-blur-md hover:border-rose-glow/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow"
        >
          <X size={18} />
        </button>
        <div className="px-6 sm:px-8 pb-8 pt-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: p.accent }}>{p.category}</div>
          <h3 id="project-title" className="mt-2 font-display text-3xl font-semibold tracking-tight">{p.name}</h3>
          <p className="mt-3 leading-relaxed text-text-muted">{p.description}</p>

          <h4 className="mt-7 mb-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">Features</h4>
          <ul className="grid gap-2 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-text/90">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-rose-glow/20 text-rose-glow">
                  <Check size={11} strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <h4 className="mt-7 mb-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">Tech Stack</h4>
          <ul className="flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-text/90">{s}</li>
            ))}
          </ul>

          <div className="mt-8">
            <LinkPair p={p} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Projects"
        title={<>Things I&apos;ve <span className="text-gradient">Built</span></>}
        subtitle="A collection of projects, experiments, and ideas brought to life through code."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} index={i} onOpen={setOpen} />
        ))}
      </div>
      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
}
