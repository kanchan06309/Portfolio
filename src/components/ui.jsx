import { motion, useReducedMotion } from 'framer-motion';

/** Fade/slide-in on scroll. Respects prefers-reduced-motion. */
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const a = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <Reveal className={`flex flex-col ${a} max-w-2xl mb-12 md:mb-16`}>
      {eyebrow && (
        <span className="font-mono text-xs tracking-[0.25em] uppercase text-rose-glow/90 mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-rose-glow" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-gradient-to-l from-transparent to-rose-glow" />}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-text">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-text-muted text-base md:text-lg leading-relaxed">{subtitle}</p>}
    </Reveal>
  );
}

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

/**
 * Pill button. Renders <a> when href is given, <button> otherwise.
 * When `disabled`, renders a non-interactive span with a tooltip — never a dead link.
 */
export function Button({ href, children, variant = 'primary', disabled, disabledLabel, className = '', ...rest }) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950';
  const styles = {
    primary:
      'text-white bg-gradient-to-r from-rose-glow via-violet-glow to-electric bg-[length:200%_100%] bg-left hover:bg-right shadow-[0_0_24px_-4px_rgba(230,107,167,.65)] hover:shadow-[0_0_36px_-2px_rgba(230,107,167,.85)]',
    ghost:
      'text-text glass hover:border-rose-glow/60 hover:shadow-[0_0_24px_-6px_rgba(230,107,167,.6)]',
    subtle: 'text-text-muted hover:text-text border border-white/10 hover:border-white/25 bg-white/[0.03]',
  };
  if (disabled) {
    return (
      <span
        className={`${base} ${styles.subtle} cursor-not-allowed opacity-55 ${className}`}
        title={disabledLabel}
        aria-disabled="true"
      >
        {children}
      </span>
    );
  }
  const cls = `${base} ${styles[variant]} ${className}`;
  if (href) {
    const external = /^https?:|^mailto:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external && !href.startsWith('mailto:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
