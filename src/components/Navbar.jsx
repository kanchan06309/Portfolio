import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks, site } from '../data/site';

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-5">
      <nav
        aria-label="Primary"
        className={`glass glow-border mx-auto flex max-w-6xl items-center justify-between rounded-full pl-4 pr-2 py-2 transition-shadow duration-500 ${
          scrolled ? 'shadow-[0_10px_40px_-12px_rgba(230,107,167,.35)]' : ''
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow" aria-label={`${site.name} — home`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-rose-glow via-violet-glow to-electric font-display text-sm font-bold text-white shadow-[0_0_18px_-2px_rgba(230,107,167,.7)]">
            {site.shortName}
          </span>
          <span className="hidden sm:block font-display font-semibold tracking-tight">{site.name}</span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow ${
                  active === l.id ? 'text-text' : 'text-text-muted hover:text-text'
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] border border-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-glow to-violet-glow px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_22px_-4px_rgba(230,107,167,.8)] transition-shadow hover:shadow-[0_0_32px_-2px_rgba(230,107,167,.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <Sparkles size={15} aria-hidden="true" /> Let&apos;s Connect
          </a>
          <button
            type="button"
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass glow-border lg:hidden mx-auto mt-3 max-w-6xl rounded-3xl p-3"
          >
            <ul className="grid gap-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-sm ${
                      active === l.id ? 'bg-white/[0.07] text-text' : 'text-text-muted hover:bg-white/[0.04] hover:text-text'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="sm:hidden pt-1">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl bg-gradient-to-r from-rose-glow to-violet-glow px-4 py-3 text-center text-sm font-medium text-white"
                >
                  Let&apos;s Connect
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
