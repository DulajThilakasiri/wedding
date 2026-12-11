import { useEffect, useRef } from 'react';

const COLORS = ['#EBCFC9', '#E2B7B0', '#D9A39C', '#F3E1DB', '#D8C29A'];

export default function Petals() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = 0;

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const make = (initial) => ({
      x0: Math.random() * w,
      y: initial ? Math.random() * h : -20 - Math.random() * h * 0.3,
      size: 7 + Math.random() * 8,
      vy: 22 + Math.random() * 28,
      sway: 18 + Math.random() * 30,
      ph: Math.random() * 6.28,
      sp: 0.5 + Math.random() * 0.8,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 1.2,
      flip: Math.random() * 6.28,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      alpha: 0.35 + Math.random() * 0.4,
      heart: Math.random() < 0.14,
    });
    const list = Array.from({ length: w < 700 ? 14 : 24 }, () => make(true));

    const drawPetal = (s) => {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.7, s * 0.7, 0, s);
      ctx.bezierCurveTo(-s * 0.7, s * 0.7, -s * 0.9, -s * 0.6, 0, -s);
      ctx.fill();
    };
    const drawHeart = (s) => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.6);
      ctx.bezierCurveTo(-s * 1.1, -s * 0.2, -s * 0.5, -s * 1, 0, -s * 0.35);
      ctx.bezierCurveTo(s * 0.5, -s * 1, s * 1.1, -s * 0.2, 0, s * 0.6);
      ctx.fill();
    };

    const frame = (t) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      ctx.clearRect(0, 0, w, h);
      list.forEach((p, i) => {
        p.y += p.vy * dt; p.ph += p.sp * dt; p.rot += p.vr * dt; p.flip += 1.6 * dt;
        if (p.y > h + 24) list[i] = make(false);
        ctx.save();
        ctx.translate(p.x0 + Math.sin(p.ph) * p.sway, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.heart) { drawHeart(p.size * 0.7); }
        else { ctx.scale(0.35 + 0.35 * Math.abs(Math.cos(p.flip)), 1); drawPetal(p.size); }
        ctx.restore();
      });
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}