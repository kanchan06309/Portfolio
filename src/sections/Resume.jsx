import { Download, Eye, FileText } from 'lucide-react';
import { site } from '../data/site';
import { Button, Reveal, Section } from '../components/ui';
import { useResume } from '../components/useResume';

function DocThumb() {
  return (
    <div className="relative mx-auto w-full max-w-[17rem]" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-rose-glow/30 via-violet-glow/20 to-electric/30 blur-2xl" />
      <div className="absolute inset-0 translate-x-4 translate-y-3 rotate-6 rounded-2xl border border-white/10 bg-white/[0.04]" />
      <div className="relative aspect-[1/1.3] -rotate-2 rounded-2xl border border-white/15 bg-gradient-to-b from-[#2A1B3F] to-[#1B1029] p-5 shadow-[0_30px_60px_-25px_rgba(0,0,0,.9)] transition-transform duration-500 group-hover:rotate-0 group-hover:-translate-y-1">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-rose-glow to-electric" />
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-white/70" />
            <div className="h-1.5 w-16 rounded-full bg-rose-glow/70" />
          </div>
        </div>
        {[['w-full', 'w-11/12', 'w-4/5'], ['w-full', 'w-3/4'], ['w-11/12', 'w-full', 'w-2/3']].map((block, b) => (
          <div key={b} className="mt-5 space-y-1.5">
            <div className="mb-2 h-1.5 w-12 rounded-full bg-electric/70" />
            {block.map((w, i) => (
              <div key={i} className={`h-1.5 ${w} rounded-full bg-white/15`} />
            ))}
          </div>
        ))}
        <div className="mt-5 flex flex-wrap gap-1">
          {[10, 14, 8, 12, 9].map((w, i) => (
            <span key={i} className="h-3 rounded-full bg-violet-glow/30" style={{ width: `${w * 4}px` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Resume() {
  const state = useResume();
  const ready = state === 'ready';
  return (
    <Section id="resume">
      <Reveal>
        <div className="group glass glow-border relative overflow-hidden rounded-[2.25rem] p-8 sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-rose-glow/20 blur-3xl" aria-hidden="true" />
          <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-rose-glow/90">Resume</span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
                My <span className="text-gradient">Resume</span>
              </h2>
              <p className="mt-4 max-w-md text-text-muted text-lg leading-relaxed">
                Interested in my technical background, projects, and experience? Take a look at my resume.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={ready ? site.resumePath : undefined}
                  download={site.resumeFileName}
                  disabled={!ready}
                  disabledLabel="Resume will be available soon"
                >
                  <Download size={16} aria-hidden="true" /> Download Resume
                </Button>
                <Button
                  variant="ghost"
                  href={ready ? site.resumePath : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  disabled={!ready}
                  disabledLabel="Resume will be available soon"
                >
                  <Eye size={16} aria-hidden="true" /> View Resume
                </Button>
              </div>
              {state === 'missing' && (
                <p className="mt-4 flex items-center gap-2 text-xs text-text-muted/80">
                  <FileText size={13} aria-hidden="true" /> Updated resume coming soon.
                </p>
              )}
            </div>
            <DocThumb />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
