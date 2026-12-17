import { useState } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from 'lucide-react';
import { site } from '../data/site';
import { Reveal, Section, SectionHeading } from '../components/ui';
import Icon from '../components/Icon';
import { getSocials } from '../components/SocialLinks';

// Contact form backend: Web3Forms (free, no server needed). Set VITE_WEB3FORMS_KEY in .env.
// Without a key, the form falls back to opening the visitor's email app (if site.email is set).
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look right.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-glow" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '', botcheck: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', msg: '' }); // idle | sending | sent | mailto | error

  const set = (k) => (ev) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) return;
    if (values.botcheck) return; // honeypot

    if (!WEB3FORMS_KEY) {
      if (site.email) {
        const body = `${values.message}\n\n— ${values.name} (${values.email})`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
        setStatus({ state: 'mailto', msg: 'Your email app should open with this message ready — just hit send there.' });
      } else {
        setStatus({ state: 'error', msg: 'The contact form isn’t connected yet. Please reach out via the links on this page.' });
      }
      return;
    }

    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: values.name,
          email: values.email,
          subject: `[Portfolio] ${values.subject}`,
          message: values.message,
          from_name: 'Portfolio Contact Form',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus({ state: 'sent', msg: 'Message sent — thank you! I’ll get back to you soon.' });
        setValues({ name: '', email: '', subject: '', message: '', botcheck: '' });
      } else {
        throw new Error(data.message || 'Send failed');
      }
    } catch {
      setStatus({
        state: 'error',
        msg: site.email
          ? `Sorry, the message couldn’t be sent. Please email me directly at ${site.email}.`
          : 'Sorry, the message couldn’t be sent. Please try again in a moment.',
      });
    }
  }

  const socials = getSocials();
  const sending = status.state === 'sending';
  const aria = (k) => ({ 'aria-invalid': Boolean(errors[k]), 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title={<>Let&apos;s Build Something <span className="text-gradient">Together</span></>}
        subtitle="Have an interesting opportunity, project idea, or just want to connect? Feel free to reach out."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <aside className="glass glow-border flex h-full flex-col rounded-[2rem] p-7">
            <h3 className="font-display text-xl font-semibold">Reach me directly</h3>
            <p className="mt-2 text-sm text-text-muted">I usually reply within a couple of days.</p>
            <ul className="mt-6 space-y-3">
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition-colors hover:border-rose-glow/50">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-glow/15 text-rose-glow"><Mail size={18} /></span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Email</span>
                      <span className="block truncate text-sm text-text">{site.email}</span>
                    </span>
                  </a>
                </li>
              )}
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition-colors hover:border-rose-glow/50">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-glow/15 text-violet-glow"><Icon name={s.icon} size={18} /></span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{s.label}</span>
                      <span className="block truncate text-sm text-text">{s.href.replace(/^https?:\/\/(www\.)?/, '')}</span>
                    </span>
                  </a>
                </li>
              ))}
              {!site.email && socials.length === 0 && (
                <li className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-text-muted">
                  Contact links will appear here once they’re added.
                </li>
              )}
            </ul>
          </aside>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass glow-border rounded-[2rem] p-7 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" className="field" placeholder="Your name" value={values.name} onChange={set('name')} {...aria('name')} />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@company.com" value={values.email} onChange={set('email')} {...aria('email')} />
              </Field>
            </div>
            <div className="mt-5">
              <Field id="subject" label="Subject" error={errors.subject}>
                <input id="subject" name="subject" className="field" placeholder="What’s this about?" value={values.subject} onChange={set('subject')} {...aria('subject')} />
              </Field>
            </div>
            <div className="mt-5">
              <Field id="message" label="Message" error={errors.message}>
                <textarea id="message" name="message" rows={6} className="field resize-y" placeholder="Tell me a bit about it…" value={values.message} onChange={set('message')} {...aria('message')} />
              </Field>
            </div>
            {/* honeypot — hidden from humans */}
            <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" value={values.botcheck} onChange={set('botcheck')} aria-hidden="true" />

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-glow via-violet-glow to-electric bg-[length:200%_100%] bg-left px-7 py-3 text-sm font-medium text-white shadow-[0_0_24px_-4px_rgba(230,107,167,.65)] transition-all duration-300 hover:bg-right hover:shadow-[0_0_36px_-2px_rgba(230,107,167,.85)] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                {sending ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />}
                {sending ? 'Sending…' : 'Send Message'}
              </button>
              <div aria-live="polite" className="min-h-[1.25rem] text-sm">
                {status.state === 'sent' && (
                  <span className="flex items-center gap-2 text-green-400"><CircleCheck size={16} aria-hidden="true" /> {status.msg}</span>
                )}
                {status.state === 'mailto' && (
                  <span className="flex items-center gap-2 text-text-muted"><Mail size={16} aria-hidden="true" /> {status.msg}</span>
                )}
                {status.state === 'error' && (
                  <span className="flex items-center gap-2 text-rose-glow"><CircleAlert size={16} aria-hidden="true" /> {status.msg}</span>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
