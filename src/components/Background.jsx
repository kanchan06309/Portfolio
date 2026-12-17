import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Fixed atmospheric backdrop: grid, drifting gradient light, and a light particle field. */
export default function Background() {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const colors = ['230,107,167', '166,108,218', '98,139,255'];
    let particles = [];

    const resize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      const count = Math.min(60, Math.floor(window.innerWidth / 24));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.4 + 0.4) * dpr,
        vy: -(Math.random() * 0.15 + 0.05) * dpr,
        vx: (Math.random() - 0.5) * 0.08 * dpr,
        a: Math.random() * 0.5 + 0.2,
        c: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.shadowBlur = 8 * dpr;
        ctx.shadowColor = `rgba(${p.c},0.8)`;
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduce]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1B1029_0%,#100B1B_60%)]" />
      <div className="absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full bg-rose-glow/20 blur-[140px] animate-drift" />
      <div className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-electric/15 blur-[150px] animate-drift [animation-delay:-6s]" />
      <div className="absolute bottom-[-12rem] left-1/4 h-[30rem] w-[30rem] rounded-full bg-violet-glow/20 blur-[140px] animate-drift [animation-delay:-12s]" />
      <div className="absolute inset-0 grid-bg" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(16,11,27,.85)_100%)]" />
    </div>
  );
}
