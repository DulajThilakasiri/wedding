import { useEffect, useRef, useState } from 'react';
import { WEDDING } from '../config.js';
import { Divider } from './Botanical.jsx';

const OPEN_MS = 3000;

const blob = (() => {
  const n = 22;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = 91 + Math.sin(i * 2.7) * 2.6 + Math.cos(i * 5.3) * 2.1 + Math.sin(i * 1.3 + 1) * 1.8;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  });
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const s = mid(pts[n - 1], pts[0]);
  let d = `M${s[0].toFixed(1)} ${s[1].toFixed(1)}`;
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % n]);
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  });
  return d + 'Z';
})();

const wreath = Array.from({ length: 9 }, (_, k) => {
  const a = ((100 + (k / 8) * 150) * Math.PI) / 180;
  const R = 56;
  return { x: 100 + R * Math.cos(a), y: 100 + R * Math.sin(a), rot: (a * 180) / Math.PI + 90 + (k % 2 ? 40 : -40), s: 1.15 - (k / 8) * 0.35 };
});

function WaxSeal() {
  const emblem = (
    <g>
      {[0, 1].map((side) => (
        <g key={side} transform={side ? 'translate(200 0) scale(-1 1)' : undefined}>
          {wreath.map((l, i) => (
            <path key={i} d="M0 0 C3 -4.5 9 -5 14 0 C9 5 3 4.5 0 0Z" transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`} />
          ))}
        </g>
      ))}
      <g transform="translate(100 42) scale(.5)">
        {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-8" rx="5" ry="9" transform={`rotate(${r})`} />)}
      </g>
      <text x="100" y="113" textAnchor="middle" fontSize="38" fontStyle="italic" fontFamily="'Cormorant Garamond', Georgia, serif">D&amp;S</text>
    </g>
  );
  return (
    <svg viewBox="0 0 200 200" className="seal-svg" aria-hidden="true">
      <defs>
        <radialGradient id="ws-g" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#CDB58C" /><stop offset=".55" stopColor="#A98F65" /><stop offset="1" stopColor="#7F6847" />
        </radialGradient>
        <g id="ws-e">{emblem}</g>
      </defs>
      <path d={blob} fill="url(#ws-g)" />
      <circle cx="100" cy="100" r="80" fill="none" stroke="#6F5A3B" strokeOpacity=".45" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="77.5" fill="none" stroke="#E2D2B0" strokeOpacity=".4" strokeWidth="1" />
      <use href="#ws-e" x="-.9" y="-.9" fill="#E6D7B6" opacity=".7" />
      <use href="#ws-e" x=".9" y=".9" fill="#5E4A2F" opacity=".7" />
      <use href="#ws-e" fill="#A58B61" />
      <ellipse cx="72" cy="58" rx="42" ry="26" fill="#fff" opacity=".12" transform="rotate(-28 72 58)" />
    </svg>
  );
}

export default function Envelope({ onOpenStart, onOpened }) {
  const [opening, setOpening] = useState(false);
  const started = useRef(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    if (started.current) return;
    started.current = true;
    setOpening(true);
    onOpenStart?.();
    timer.current = setTimeout(() => onOpened?.(), OPEN_MS + 40);
  };

  return (
    <section className={`envelope ${opening ? 'is-opening' : ''}`} onClick={open} aria-label="Wedding invitation envelope">
      <div className="envelope__back" />
      <div className="envelope__glow" aria-hidden="true" />
      <div className="envelope__letter" aria-hidden="true"><span>D&amp;S</span></div>
      <svg className="envelope__folds" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="fl" x1="0" x2="1"><stop offset="0" stopColor="#E7DBC5" /><stop offset="1" stopColor="#F0E7D6" /></linearGradient>
          <linearGradient id="fr" x1="1" x2="0"><stop offset="0" stopColor="#E7DBC5" /><stop offset="1" stopColor="#F0E7D6" /></linearGradient>
          <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EADFCB" /><stop offset="1" stopColor="#F3ECDD" /></linearGradient>
        </defs>
        <g stroke="rgba(113,98,79,.22)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <polygon points="0,0 50,55 0,100" fill="url(#fl)" vectorEffect="non-scaling-stroke" />
          <polygon points="100,0 50,55 100,100" fill="url(#fr)" vectorEffect="non-scaling-stroke" />
          <polygon points="0,100 100,100 50,55" fill="url(#fb)" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div className="envelope__deco" aria-hidden="true"><span className="envelope__frame" /></div>
      <p className="envelope__address">
  <span>{WEDDING.groom} &amp; {WEDDING.bride}</span>
  <Divider className="env-divider" />
 
</p>
      <div className="envelope__flap" aria-hidden="true"><div className="envelope__flap-paper" /></div>
      <div className="seal-flash" aria-hidden="true">
  {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <i key={a} style={{ '--a': `${a}deg` }} />)}
</div>
      <div className="envelope__seal">
        <button type="button" className="seal-button" aria-label="Open our invitation"><WaxSeal /> <span className="seal-shine" /> 
        </button>
        <p className="envelope__hint">Touch to Open</p>
      </div>
    </section>
  );
}
