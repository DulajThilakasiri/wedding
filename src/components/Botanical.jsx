const leaf = 'M0 0 C3 -4.5 9 -5 14 0 C9 5 3 4.5 0 0Z';

export function Divider({ className = '', style }) {
  const half = [140, 158, 176, 194, 210].map((x, i) => (
    <path key={x} d={leaf} transform={`translate(${x} ${19 - i * 0.2}) rotate(${i % 2 ? 38 : -38}) scale(${1.1 - i * 0.1})`} />
  ));
  return (
    <svg className={`divider ${className}`} style={style} viewBox="0 0 240 40" aria-hidden="true">
      <g fill="currentColor" opacity=".75">
        <g>{half}</g>
        <g transform="translate(240 0) scale(-1 1)">{half}</g>
        <path d="M120 14 L124 20 L120 26 L116 20Z" />
      </g>
      <path d="M128 20 Q170 15 222 20 M112 20 Q70 15 18 20" fill="none" stroke="currentColor" strokeWidth=".8" />
    </svg>
  );
}

export function Bloom({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" fill="currentColor">
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <ellipse key={r} cx="20" cy="11" rx="4" ry="8" opacity=".5" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="2.6" />
    </svg>
  );
}
