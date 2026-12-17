import { Mail } from 'lucide-react';
import Icon from './Icon';
import { site } from '../data/site';

export function getSocials() {
  return [
    { key: 'github', label: 'GitHub', href: site.socials.github, icon: 'github' },
    { key: 'linkedin', label: 'LinkedIn', href: site.socials.linkedin, icon: 'linkedin' },
    { key: 'leetcode', label: 'LeetCode', href: site.socials.leetcode, icon: 'leetcode' },
  ].filter((s) => s.href);
}

/** Round icon buttons. Only renders links that are configured in src/data/site.js. */
export default function SocialLinks({ withEmail = false, size = 'md' }) {
  const items = getSocials();
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  if (!items.length && !(withEmail && site.email)) return null;
  return (
    <ul className="flex items-center gap-3">
      {items.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className={`glass grid ${dim} place-items-center rounded-full text-text-muted transition-all hover:text-text hover:border-rose-glow/60 hover:shadow-[0_0_20px_-4px_rgba(230,107,167,.7)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow`}
          >
            <Icon name={s.icon} size={18} />
          </a>
        </li>
      ))}
      {withEmail && site.email && (
        <li>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className={`glass grid ${dim} place-items-center rounded-full text-text-muted transition-all hover:text-text hover:border-rose-glow/60 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-glow`}
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  );
}
