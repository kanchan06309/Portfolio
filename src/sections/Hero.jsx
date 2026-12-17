import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { site } from '../data/site';
import { Button } from '../components/ui';
import SocialLinks from '../components/SocialLinks';
import Icon from '../components/Icon';
import { useResume } from '../components/useResume';

const nodes = [
  { label: 'PostgreSQL', icon: 'postgres', color: '#4169E1', x: 82, y: 22 },
  { label: 'Redis', icon: 'redis', color: '#FF4438', x: 86, y: 66 },
  { label: 'Docker', icon: 'docker', color: '#2496ED', x: 14, y: 70 },
  { label: 'LLM / RAG', icon: 'BrainCircuit', color: '#E66BA7', x: 12, y: 26 },
];

function SystemGraphic() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden="true">
      {/* halo */}
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-rose-glow/40 via-violet-glow/30 to-electric/40 blur-3xl" />

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E66BA7" />
            <stop offset=".5" stopColor="#A66CDA" />
            <stop offset="1" stopColor="#628BFF" />
          </linearGradient>
          <radialGradient id="core" cx=".4" cy=".35" r=".7">
            <stop offset="0" stopColor="#fff" stopOpacity=".95" />
            <stop offset=".25" stopColor="#F3A6CD" />
            <stop offset=".65" stopColor="#A66CDA" />
            <stop offset="1" stopColor="#3B2470" />
          </radialGradient>
        </defs>
        {/* orbits */}
        <g className={reduce ? '' : 'origin-center animate-[spin_60s_linear_infinite]'} style={{ transformOrigin: '50px 50px' }}>
          <ellipse cx="50" cy="50" rx="40" ry="40" fill="none" stroke="url(#ring)" strokeOpacity=".35" strokeWidth=".3" strokeDasharray="1 2" />
        </g>
        <ellipse cx="50" cy="50" rx="30" ry="30" fill="none" stroke="url(#ring)" strokeOpacity=".5" strokeWidth=".35" />
        <ellipse cx="50" cy="50" rx="44" ry="16" fill="none" stroke="#628BFF" strokeOpacity=".35" strokeWidth=".3" transform="rotate(-24 50 50)" />
        <ellipse cx="50" cy="50" rx="44" ry="16" fill="none" stroke="#E66BA7" strokeOpacity=".3" strokeWidth=".3" transform="rotate(30 50 50)" />
        {/* data lines */}
        {nodes.map((n) => (
          <line
            key={n.label}
            x1="50" y1="50" x2={n.x} y2={n.y}
            stroke={n.color} strokeOpacity=".55" strokeWidth=".35" strokeDasharray="1.2 1.6"
          >
            {!reduce && <animate attributeName="stroke-dashoffset" from="0" to="-11" dur="2.4s" repeatCount="indefinite" />}
          </line>
        ))}
        {/* core */}
        <circle cx="50" cy="50" r="13" fill="url(#core)" />
        <circle cx="50" cy="50" r="13" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth=".3" />
        <text x="50" y="49" textAnchor="middle" fontSize="3.2" fontFamily="JetBrains Mono, monospace" fill="#fff" fontWeight="500">/api</text>
        <text x="50" y="53.5" textAnchor="middle" fontSize="2.2" fontFamily="JetBrains Mono, monospace" fill="#fff" fillOpacity=".75">v1</text>
      </svg>

      {nodes.map((n, i) => (
        <div key={n.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
        >
          <div className="animate-floaty" style={{ animationDelay: `${-i * 1.4}s` }}>
            <div className="glass glow-border flex items-center gap-2 rounded-2xl px-3 py-2 shadow-[0_8px_30px_-10px_rgba(0,0,0,.6)]">
              <Icon name={n.icon} size={16} style={{ color: n.color }} />
              <span className="font-mono text-[10px] sm:text-[11px] text-text/90 whitespace-nowrap">{n.label}</span>
            </div>
          </div>
        </motion.div>
        </div>
      ))}

      {/* request card */}
      <div className="absolute left-1/2 bottom-[-16%] sm:bottom-[-6%] w-[92%] sm:w-[78%] -translate-x-1/2">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="glass glow-border rounded-2xl px-4 py-3 font-mono text-[11px] leading-relaxed shadow-[0_20px_50px_-20px_rgba(230,107,167,.5)]">
          <div className="mb-1.5 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-glow/80" />
            <span className="h-2 w-2 rounded-full bg-violet-glow/80" />
            <span className="h-2 w-2 rounded-full bg-electric/80" />
          </div>
          <span className="text-electric">@app</span><span className="text-text-muted">.post(</span><span className="text-rose-glow">&quot;/bookings&quot;</span><span className="text-text-muted">)</span>
          <br />
          <span className="text-violet-glow">async def</span> <span className="text-text">create_booking</span><span className="text-text-muted">(slot: SlotIn, user=Depends(auth)):</span>
        </div>
      </motion.div>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const resume = useResume();
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-x-clip pt-28 pb-16 scroll-mt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {site.availability.show && (
            <motion.div {...fade(0)} className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs text-text-muted">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulseDot" />
              {site.availability.text}
            </motion.div>
          )}
          <motion.h1 {...fade(0.08)} className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.2rem] font-bold tracking-tight">
            Hi, I&apos;m <span className="text-gradient">Kanchan Uikey.</span>
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-5 font-mono text-sm sm:text-base text-text/90 tracking-wide">
            <span className="text-rose-glow">{'>'}</span> {site.role}
          </motion.p>
          <motion.p {...fade(0.24)} className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-text-muted">
            {site.tagline}
          </motion.p>
          <motion.p {...fade(0.3)} className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted/80">
            {site.intro}
          </motion.p>
          <motion.div {...fade(0.38)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects">
              Explore My Work <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              href={resume === 'ready' ? site.resumePath : undefined}
              download={site.resumeFileName}
              disabled={resume !== 'ready'}
              disabledLabel="Resume will be available soon"
            >
              <Download size={16} aria-hidden="true" /> Download Resume
            </Button>
          </motion.div>
          <motion.div {...fade(0.46)} className="mt-9">
            <SocialLinks />
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="px-8 pb-16 sm:px-10 sm:pb-8 lg:px-0 lg:pb-0"
        >
          <SystemGraphic />
        </motion.div>
      </div>
    </section>
  );
}
