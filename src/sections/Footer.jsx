import { ArrowUp } from 'lucide-react';
import { site } from '../data/site';
import SocialLinks from '../components/SocialLinks';

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/[0.07]">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-rose-glow/70 to-transparent" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="text-center md:text-left">
          <div className="font-display text-2xl font-semibold tracking-tight text-gradient inline-block">{site.name}</div>
          <p className="mt-2 max-w-sm text-sm text-text-muted">{site.footerLine}</p>
          <p className="mt-6 font-mono text-xs text-text-muted/70">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialLinks size="sm" withEmail />
          <a
            href="#home"
            aria-label="Back to top"
            className="group grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-rose-glow to-violet-glow text-white shadow-[0_0_22px_-4px_rgba(230,107,167,.8)] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <ArrowUp size={18} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
