export function GeodesyLeftBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMinYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-geo-glow-l" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Topographic contour isolines */}
      <g stroke="var(--quiz-stroke-soft)" strokeWidth="1.05">
        <path d="M-10 36 C 48 16, 128 24, 174 58 C 216 90, 224 148, 176 178 C 122 212, 34 198, -10 170" />
        <path d="M-10 58 C 44 38, 114 44, 154 74 C 188 100, 194 140, 154 164 C 110 190, 32 180, -10 156" />
        <path d="M-10 80 C 38 62, 98 66, 130 92 C 158 112, 160 138, 130 152 C 96 168, 32 162, -10 140" stroke="var(--quiz-stroke)" opacity="0.72" />
        <path d="M-10 104 C 30 88, 78 90, 102 108 C 120 122, 122 134, 100 142 C 74 152, 26 146, -10 128" stroke="var(--quiz-accent)" opacity="0.52" />
      </g>

      {/* Total station / theodolite on 3-legged tripod */}
      <g transform="translate(86 244)" stroke="var(--quiz-stroke)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Instrument head */}
        <rect x="-18" y="-34" width="36" height="44" rx="4" fill="rgba(34,211,238,0.08)" />
        <rect x="-26" y="-22" width="12" height="14" rx="2" fill="rgba(34,211,238,0.12)" />
        <line x1="-10" y1="-44" x2="10" y2="-44" strokeWidth="2" />
        <circle cx="0" cy="-14" r="7" stroke="var(--quiz-accent)" />
        <circle cx="0" cy="-14" r="2.6" fill="var(--quiz-accent)" stroke="none" />
        {/* Tripod base */}
        <line x1="-22" y1="10" x2="22" y2="10" strokeWidth="2.4" />
        <line x1="-12" y1="10" x2="-46" y2="146" />
        <line x1="0" y1="10" x2="0" y2="154" />
        <line x1="12" y1="10" x2="46" y2="146" />
      </g>

      {/* Triangulation benchmark triangle */}
      <g transform="translate(182 222)" stroke="var(--quiz-stroke)" strokeWidth="1.15">
        <polygon points="0,-12 12,10 -12,10" fill="rgba(34,211,238,0.08)" />
        <circle cx="0" cy="2" r="2" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* GPS satellite */}
      <g transform="translate(166 362) rotate(-26)" stroke="var(--quiz-stroke)" strokeWidth="1.2" strokeLinejoin="round">
        <rect x="-12" y="-16" width="24" height="32" rx="3" fill="rgba(34,211,238,0.10)" />
        <rect x="-56" y="-12" width="38" height="24" fill="rgba(52,211,153,0.08)" />
        <rect x="18" y="-12" width="38" height="24" fill="rgba(52,211,153,0.08)" />
        <line x1="-38" y1="-12" x2="-38" y2="12" strokeWidth="0.9" />
        <line x1="38" y1="-12" x2="38" y2="12" strokeWidth="0.9" />
        <line x1="-56" y1="0" x2="-18" y2="0" strokeWidth="0.9" />
        <line x1="18" y1="0" x2="56" y2="0" strokeWidth="0.9" />
        <circle cx="0" cy="22" r="5" fill="none" />
        <path d="M-12 32 Q 0 42 12 32" stroke="var(--quiz-accent)" opacity="0.78" />
        <path d="M-18 40 Q 0 54 18 40" stroke="var(--quiz-accent)" opacity="0.48" />
      </g>

      {/* Triangulation mesh network */}
      <g stroke="var(--quiz-accent)" strokeWidth="1.15" opacity="0.86">
        <polygon points="34,470 116,444 166,502 108,556 30,524" fill="rgba(34,211,238,0.06)" />
        <line x1="34" y1="470" x2="96" y2="496" />
        <line x1="116" y1="444" x2="96" y2="496" />
        <line x1="166" y1="502" x2="96" y2="496" />
        <line x1="108" y1="556" x2="96" y2="496" />
        <line x1="30" y1="524" x2="96" y2="496" />
        <circle cx="96" cy="496" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="96" cy="496" r="14" fill="var(--quiz-accent)" stroke="none" opacity="0.24" filter="url(#quiz-geo-glow-l)" />
        <circle cx="34" cy="470" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="116" cy="444" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="166" cy="502" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="108" cy="556" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="30" cy="524" r="3" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* Compass rose */}
      <g transform="translate(180 622)" stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <circle cx="0" cy="0" r="40" fill="rgba(34,211,238,0.04)" />
        <circle cx="0" cy="0" r="32" strokeDasharray="2 3" opacity="0.6" />
        <polygon points="0,-36 7,-7 36,0 7,7 0,36 -7,7 -36,0 -7,-7" fill="rgba(34,211,238,0.12)" />
        <text x="-4" y="-44" fill="var(--quiz-text)" stroke="none" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="11" fontWeight="600">N</text>
      </g>

      {/* Globe meridian / parallel grid */}
      <g transform="translate(70 710)" stroke="var(--quiz-stroke)" strokeWidth="1.05" opacity="0.82">
        <circle cx="0" cy="0" r="64" fill="rgba(34,211,238,0.05)" />
        <ellipse cx="0" cy="0" rx="26" ry="64" />
        <ellipse cx="0" cy="0" rx="48" ry="64" />
        <line x1="-64" y1="0" x2="64" y2="0" />
        <path d="M-55 -30 Q 0 -18 55 -30" />
        <path d="M-55 30 Q 0 18 55 30" />
        <g fill="var(--quiz-text)" stroke="none" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="10">
          <text x="58" y="-32">60°</text>
          <text x="68" y="-6">30°</text>
          <text x="70" y="20">0°</text>
        </g>
      </g>

      {/* Precision compass */}
      <g transform="translate(178 758) rotate(12)" stroke="var(--quiz-stroke)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="0" cy="0" r="8" fill="rgba(34,211,238,0.08)" />
        <path d="M-5 8 L-28 84 L-22 86 L-1 8" fill="rgba(34,211,238,0.06)" />
        <path d="M5 8 L28 84 L22 86 L1 8" fill="rgba(34,211,238,0.06)" />
        <path d="M-18 46 Q 0 56 18 46" />
      </g>
    </svg>
  )
}

export function GeodesyRightBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMaxYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-geo-glow-r" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id="quiz-geo-laser" x1="20" y1="224" x2="176" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Earth wireframe globe */}
      <g transform="translate(194 94)" stroke="var(--quiz-stroke)" strokeWidth="1.15">
        <circle cx="0" cy="0" r="82" fill="rgba(34,211,238,0.06)" />
        <ellipse cx="0" cy="0" rx="36" ry="82" />
        <ellipse cx="0" cy="0" rx="62" ry="82" />
        <line x1="-82" y1="0" x2="82" y2="0" />
        <path d="M-74 -34 Q 0 -18 74 -34" />
        <path d="M-74 34 Q 0 18 74 34" />
        <path d="M-36 -28 C -20 -42, 4 -36, 12 -18 C 18 -2, -2 12, -16 8 C -30 4, -44 -14, -36 -28 Z" fill="rgba(52,211,153,0.18)" stroke="none" />
      </g>

      {/* Satellite emitting laser cone */}
      <polygon points="34,220 120,148 164,186" fill="url(#quiz-geo-laser)" opacity="0.48" />
      <line x1="34" y1="220" x2="146" y2="162" stroke="var(--quiz-accent)" strokeWidth="1.6" filter="url(#quiz-geo-glow-r)" />
      <g transform="translate(26 226) rotate(-32)" stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <rect x="-8" y="-12" width="16" height="24" rx="2" fill="rgba(34,211,238,0.12)" />
        <rect x="-32" y="-8" width="22" height="16" fill="rgba(52,211,153,0.10)" />
        <rect x="10" y="-8" width="22" height="16" fill="rgba(52,211,153,0.10)" />
      </g>

      {/* Benchmark + triangulation triangle */}
      <g transform="translate(148 274)" stroke="var(--quiz-stroke)" strokeWidth="1.3">
        <polygon points="0,-16 18,12 -18,12" fill="rgba(34,211,238,0.08)" />
        <circle cx="0" cy="3" r="2.6" fill="var(--quiz-accent)" stroke="none" />
      </g>
      <g stroke="var(--quiz-accent)" strokeWidth="1.25">
        <polygon points="88,342 36,412 142,402" fill="rgba(52,211,153,0.06)" />
        <line x1="88" y1="342" x2="90" y2="442" strokeDasharray="3 3" />
        <line x1="36" y1="412" x2="90" y2="442" />
        <line x1="142" y1="402" x2="90" y2="442" />
        <circle cx="88" cy="342" r="3.4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="36" cy="412" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="142" cy="402" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="90" cy="442" r="3" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* Vertical graduated leveling staff (рейка) */}
      <g transform="translate(196 346)" stroke="var(--quiz-stroke)" strokeWidth="1.3">
        <rect x="0" y="0" width="24" height="162" rx="2" fill="rgba(34,211,238,0.06)" />
        {[18, 36, 54, 72, 90, 108, 126, 144].map((y, idx) => (
          <line key={y} x1="0" y1={y} x2={idx % 2 === 0 ? 15 : 10} y2={y} strokeWidth={idx % 2 === 0 ? 1.8 : 1.1} />
        ))}
      </g>

      {/* 3D X / Y / Z / E coordinate axes */}
      <g transform="translate(106 592)" stroke="var(--quiz-stroke)" strokeWidth="1.25" strokeLinecap="round">
        <line x1="0" y1="0" x2="0" y2="-48" />
        <line x1="0" y1="0" x2="42" y2="-28" />
        <line x1="0" y1="0" x2="46" y2="18" />
        <line x1="0" y1="0" x2="-40" y2="26" />
        <circle cx="0" cy="0" r="3.2" fill="var(--quiz-accent)" stroke="none" />
        <g fill="var(--quiz-text)" stroke="none" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="11.5" fontWeight="600">
          <text x="-4" y="-56">Z</text>
          <text x="46" y="-26">Y</text>
          <text x="50" y="24">E</text>
          <text x="-52" y="34">X</text>
        </g>
      </g>

      {/* Bottom topographic contour isolines */}
      <g stroke="var(--quiz-stroke-soft)" strokeWidth="1.05">
        <path d="M18 762 C 66 710, 148 688, 260 698" />
        <path d="M44 790 C 86 736, 158 712, 260 722" />
        <path d="M74 820 C 110 762, 174 736, 260 748" stroke="var(--quiz-stroke)" opacity="0.76" />
        <path d="M110 848 C 138 794, 192 764, 260 778" stroke="var(--quiz-accent)" opacity="0.54" />
      </g>
    </svg>
  )
}
