/**
 * Conceptual 50 ml Monarcha Aromas spray bottle, drawn in SVG for the hero.
 * Modeled on the real packaging (square glass, black cap, white butterfly label).
 * Clearly a demonstration render — swap for studio photography when available.
 */
export function Bottle({ liquid, name, id }: { liquid: string; name: string; id: string }) {
  const g = `b-${id}`;
  return (
    <svg viewBox="0 0 300 440" className="h-full w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]" role="img" aria-label={`Monarcha Aromas 50 ml spray inspired by ${name} (conceptual render)`}>
      <defs>
        <linearGradient id={`${g}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.18" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="0.8" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`${g}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={liquid} stopOpacity="0.65" />
          <stop offset="1" stopColor={liquid} stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${g}-cap`} x1="0" x2="1">
          <stop offset="0" stopColor="#2a2a2a" />
          <stop offset="0.35" stopColor="#0c0c0c" />
          <stop offset="0.7" stopColor="#1b1b1b" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={`${g}-metal`} x1="0" x2="1">
          <stop offset="0" stopColor="#8a6a35" />
          <stop offset="0.45" stopColor="#f3dca4" />
          <stop offset="1" stopColor="#7a5a28" />
        </linearGradient>
      </defs>
      {/* cap */}
      <rect x="102" y="8" width="96" height="92" rx="10" fill={`url(#${g}-cap)`} />
      <rect x="110" y="14" width="10" height="80" rx="4" fill="#fff" opacity="0.12" />
      {/* collar */}
      <rect x="112" y="98" width="76" height="16" rx="3" fill={`url(#${g}-metal)`} />
      {/* glass body */}
      <rect x="36" y="112" width="228" height="312" rx="26" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
      {/* liquid */}
      <rect x="48" y="150" width="204" height="262" rx="18" fill={`url(#${g}-liq)`} className="transition-[fill] duration-1000" />
      {/* label */}
      <rect x="78" y="210" width="144" height="150" rx="4" fill="#f8f5ef" />
      <rect x="84" y="216" width="132" height="138" rx="2" fill="none" stroke="#111" strokeWidth="1" />
      <image href="/brand/logo-black.png" x="98" y="222" width="104" height="89" preserveAspectRatio="xMidYMid meet" />
      <text x="150" y="327" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#222">Inspired by</text>
      <text x="150" y="342" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10.5" fill="#111">
        {name.length > 24 ? name.slice(0, 23) + '…' : name}
      </text>
      {/* reflections */}
      <rect x="36" y="112" width="228" height="312" rx="26" fill={`url(#${g}-glass)`} />
      <path d="M58 136 q-6 120 0 260" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M244 160 q4 80 0 150" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}
