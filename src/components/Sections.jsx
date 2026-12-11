import { useEffect, useRef, useState } from 'react';
import { WEDDING, GALLERY_PHOTOS, GALLERY_PLACEHOLDER_COUNT } from '../config.js';
import { Divider, Bloom } from './Botanical.jsx';

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setShown(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Hero() {
  const d = (ms) => ({ '--d': `${ms}ms` });
  return (
    <header className="hero">
      <div className="hero__frame">
        <p className="hero__message intro" style={d(0)}>
          Together with our families, we joyfully invite you to celebrate our wedding.
        </p>
        <h1 className="hero__names intro" style={d(120)}>
          <span>{WEDDING.groom}</span><span className="amp" aria-hidden="true">&amp;</span><span>{WEDDING.bride}</span>
        </h1>
        <Divider className="intro" style={d(220)} />
        <p className="hero__date intro" style={d(300)}>{WEDDING.dateDisplay}</p>
        <p className="hero__time intro" style={d(360)}>{WEDDING.time}</p>
        <p className="hero__venue intro" style={d(440)}>
          <strong>{WEDDING.venueName}</strong><br />{WEDDING.venueLocation}
        </p>
        <a className="hero__cue intro" style={d(520)} href="#countdown" aria-label="Scroll down"><span /></a>
      </div>
    </header>
  );
}

const TARGET = new Date(WEDDING.targetISO).getTime();
const secondsLeft = () => Math.max(0, Math.floor((TARGET - Date.now()) / 1000));

export function Countdown() {
  const [secs, setSecs] = useState(secondsLeft);
  useEffect(() => {
    const tick = () => setSecs(secondsLeft());
    const id = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick); };
  }, []);
  const units = [
    ['Days', Math.floor(secs / 86400)],
    ['Hours', Math.floor((secs % 86400) / 3600)],
    ['Minutes', Math.floor((secs % 3600) / 60)],
    ['Seconds', secs % 60],
  ];
  return (
    <section className="section section--cream" id="countdown">
      <Reveal className="container center">
        <h2 className="title">A Beautiful Day Awaits</h2>
        <div className="countdown" role="timer" aria-label={`${units[0][1]} days, ${units[1][1]} hours, ${units[2][1]} minutes to go`}>
          {units.map(([label, v]) => (
            <div className="unit" key={label}>
              <span className="unit__num">{String(v).padStart(2, '0')}</span>
              <span className="unit__label">{label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function Gallery() {
  // Photos come from GALLERY_PHOTOS in src/config.js. Add yours there — placeholders vanish automatically.
  const items = GALLERY_PHOTOS.length ? GALLERY_PHOTOS : Array.from({ length: GALLERY_PLACEHOLDER_COUNT }, () => null);
  return (
    <section className="section">
      <Reveal className="container center">
        <h2 className="title">Our Moments</h2>
        <Divider />
        <div className="gallery">
          {items.map((p, i) => (
            <figure className="gallery__item" key={p ? p.src : i}>
              {p ? (
                <img src={p.src} alt={p.alt || ''} loading="lazy" decoding="async" />
              ) : (
                <div className="gallery__ph"><Bloom /><span>Photograph coming soon</span></div>
              )}
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function Venue() {
  return (
    <section className="section section--cream">
      <Reveal className="container center venue">
        <h2 className="title">Venue</h2>
        <div className="venue__map">
  <iframe
    title={`Map showing ${WEDDING.venueName}`}
    src={WEDDING.mapEmbedUrl}
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
        <Divider />
        <p className="venue__name">{WEDDING.venueName}</p>
        <p className="venue__line">{WEDDING.venueLocation}</p>
        
        <a className="btn" href={WEDDING.directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Divider />
      <p className="footer__love">With love, {WEDDING.groom} &amp; {WEDDING.bride}</p>
      <p className="footer__thanks">Thank you for being part of our special day.</p>
    </footer>
  );
}
