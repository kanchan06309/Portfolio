import { CalendarCheck, KeyRound, Link2, Zap, Bot, User, Plane, ArrowRight } from 'lucide-react';

/** Layered, illustration-style thumbnails for project cards (no stock images needed). */

function Frame({ accent, children }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(120% 90% at 20% 0%, ${accent}55 0%, transparent 55%), radial-gradient(90% 80% at 100% 100%, #628BFF40 0%, transparent 60%), linear-gradient(160deg, #241536, #120C1F)` }}
      />
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">{children}</div>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/90 to-transparent" />
    </div>
  );
}

const card = 'absolute rounded-xl border border-white/10 bg-[#1B1029]/75 backdrop-blur-md shadow-[0_18px_40px_-18px_rgba(0,0,0,.8)]';

function Booking({ accent }) {
  const slots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
  const taken = [1, 4];
  const picked = 5;
  return (
    <Frame accent={accent}>
      <div className={`${card} left-[7%] top-[13%] w-[56%] p-3`}>
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] text-text-muted">
          <CalendarCheck size={12} className="text-rose-glow" /> available slots
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {slots.map((s, i) => (
            <span
              key={s}
              className={`rounded-md py-1 text-center font-mono text-[9.5px] ${
                i === picked
                  ? 'bg-rose-glow text-white shadow-[0_0_14px_rgba(230,107,167,.8)]'
                  : taken.includes(i)
                  ? 'bg-white/[0.03] text-text-muted/40 line-through'
                  : 'bg-white/[0.06] text-text/80'
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className={`${card} right-[6%] top-[46%] w-[32%] p-3`}>
        <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] text-text-muted">
          <KeyRound size={12} className="text-electric" /> OTP
        </div>
        <div className="flex gap-1">
          {'4821'.split('').map((d, i) => (
            <span key={i} className="grid h-6 flex-1 place-items-center rounded bg-white/[0.07] font-mono text-[11px] text-text">{d}</span>
          ))}
        </div>
      </div>
      <div className={`${card} left-[10%] bottom-[14%] px-3 py-2 font-mono text-[10px] text-text/90`}>
        <span className="text-green-400">201</span> booking confirmed ✉
      </div>
    </Frame>
  );
}

function Shortener({ accent }) {
  return (
    <Frame accent={accent}>
      <div className={`${card} left-[7%] top-[18%] w-[74%] px-3 py-2.5 font-mono text-[10px] text-text-muted truncate`}>
        https://example.com/articles/2026/backend/how-caching-works?ref=…
      </div>
      <div className="absolute left-[40%] top-[40%] text-electric">
        <ArrowRight size={20} className="rotate-90" />
      </div>
      <div className={`${card} right-[9%] top-[52%] flex items-center gap-2 px-3.5 py-2.5 border-electric/40 shadow-[0_0_24px_-6px_#628BFF]`}>
        <Link2 size={14} className="text-electric" />
        <span className="font-mono text-[12px] text-text">sho.rt/<span className="text-rose-glow">k4n</span></span>
      </div>
      <div className={`${card} left-[10%] bottom-[16%] flex items-center gap-1.5 px-3 py-2 font-mono text-[10px]`}>
        <Zap size={12} className="text-[#FF4438]" /> <span className="text-text/90">cache</span> <span className="text-green-400">HIT</span>
        <span className="text-text-muted">→ 302</span>
      </div>
    </Frame>
  );
}

function Chat({ accent }) {
  return (
    <Frame accent={accent}>
      <div className={`${card} right-[8%] top-[14%] flex max-w-[60%] items-start gap-2 rounded-2xl rounded-tr-sm px-3 py-2`}>
        <span className="text-[11px] text-text/90">Explain dependency injection in FastAPI</span>
        <User size={13} className="mt-0.5 shrink-0 text-text-muted" />
      </div>
      <div className={`${card} left-[8%] top-[38%] flex w-[64%] items-start gap-2 rounded-2xl rounded-tl-sm px-3 py-2.5 border-violet-glow/40`}>
        <Bot size={14} className="mt-0.5 shrink-0 text-violet-glow" />
        <div className="space-y-1.5 w-full">
          <div className="h-1.5 w-[90%] rounded-full bg-white/20" />
          <div className="h-1.5 w-[75%] rounded-full bg-white/15" />
          <div className="h-1.5 w-[55%] rounded-full bg-white/10" />
        </div>
      </div>
      <div className={`${card} left-[8%] right-[8%] bottom-[12%] flex items-center justify-between rounded-full px-3.5 py-2`}>
        <span className="font-mono text-[10px] text-text-muted">Ask anything…</span>
        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-rose-glow to-violet-glow" />
      </div>
    </Frame>
  );
}

function Flights({ accent }) {
  return (
    <Frame accent={accent}>
      <div className={`${card} left-[7%] top-[14%] w-[62%] p-3`}>
        <div className="mb-1 font-mono text-[10px] text-text-muted">fare trend</div>
        <svg viewBox="0 0 120 44" className="w-full">
          <defs>
            <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E66BA7" stopOpacity=".45" />
              <stop offset="1" stopColor="#E66BA7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 30 L15 26 L30 32 L45 18 L60 22 L75 12 L90 20 L105 8 L120 14 L120 44 L0 44Z" fill="url(#fl)" />
          <path d="M0 30 L15 26 L30 32 L45 18 L60 22 L75 12 L90 20 L105 8 L120 14" fill="none" stroke="#E66BA7" strokeWidth="1.4" />
          <circle cx="30" cy="32" r="2.2" fill="#628BFF" />
        </svg>
      </div>
      <div className={`${card} right-[7%] top-[30%] w-[30%] p-2.5 space-y-1.5`}>
        {[70, 92, 55].map((v, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="h-1.5 rounded-full" style={{ width: `${v}%`, background: i === 2 ? '#628BFF' : '#A66CDA' }} />
          </div>
        ))}
      </div>
      <div className={`${card} left-[14%] bottom-[14%] flex items-center gap-2 px-3 py-2 font-mono text-[10.5px] text-text/90`}>
        BHO <Plane size={13} className="text-electric" /> BLR
      </div>
    </Frame>
  );
}

const visuals = { booking: Booking, shortener: Shortener, chat: Chat, flights: Flights };

export default function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }
  const V = visuals[project.visual] || Chat;
  return <V accent={project.accent} />;
}
