export function EnglishLeftBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMinYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-eng-glow-l" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Fountain pen + ink flourish */}
      <g transform="translate(106 96) rotate(-42)" stroke="var(--quiz-stroke)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <rect x="-12" y="-76" width="24" height="96" rx="10" fill="rgba(251,191,36,0.06)" />
        <line x1="-12" y1="-44" x2="12" y2="-44" />
        <line x1="-12" y1="-34" x2="12" y2="-34" />
        <line x1="0" y1="-70" x2="0" y2="-44" strokeWidth="1.8" />
        <path d="M-10 20 L0 64 L10 20 Z" fill="rgba(251,191,36,0.10)" />
        <line x1="0" y1="20" x2="0" y2="48" />
        <circle cx="0" cy="48" r="2.2" fill="var(--quiz-accent)" stroke="none" />
      </g>
      <path d="M16 146 C 36 164, 72 128, 108 156 C 142 182, 168 172, 198 184" stroke="var(--quiz-stroke-soft)" strokeWidth="1.1" />

      {/* Stack of 3 classic books */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25" strokeLinejoin="round">
        <path d="M8 214 L78 196 L112 212 L42 232 Z" fill="rgba(251,191,36,0.05)" />
        <path d="M8 214 V230 L42 248 V232" />
        <path d="M42 248 L112 228 V212" />
        <path d="M12 238 L86 220 L122 238 L48 258 Z" fill="rgba(251,191,36,0.04)" />
        <path d="M12 238 V256 L48 276 V258" />
        <path d="M48 276 L122 256 V238" />
        <path d="M6 266 L84 248 L120 266 L42 286 Z" fill="rgba(251,191,36,0.06)" />
        <path d="M6 266 V286 L42 306 V286" />
        <path d="M42 306 L120 286 V266" />
      </g>

      {/* Floating typography glyphs (no standalone A/B/C/D) */}
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic">
        <text x="148" y="242" fontSize="22">Aa</text>
        <text x="188" y="276" fontSize="20">Bb</text>
        <text x="150" y="306" fontSize="18">Cc</text>
        <text x="206" y="310" fontSize="14">abc</text>
      </g>

      {/* Open book with radiating words */}
      <g transform="translate(36 376) rotate(-14)" stroke="var(--quiz-stroke)" strokeWidth="1.25" strokeLinejoin="round">
        <path d="M0 0 Q 32 -12 64 2 Q 96 -12 128 0 L120 62 Q 92 50 64 62 Q 36 50 8 62 Z" fill="rgba(251,191,36,0.06)" />
        <line x1="64" y1="2" x2="64" y2="62" stroke="var(--quiz-accent)" />
        <line x1="14" y1="16" x2="52" y2="12" strokeWidth="0.9" opacity="0.65" />
        <line x1="16" y1="28" x2="52" y2="24" strokeWidth="0.9" opacity="0.65" />
        <line x1="18" y1="40" x2="50" y2="36" strokeWidth="0.9" opacity="0.65" />
        <line x1="76" y1="12" x2="112" y2="16" strokeWidth="0.9" opacity="0.65" />
        <line x1="76" y1="24" x2="110" y2="28" strokeWidth="0.9" opacity="0.65" />
        <line x1="76" y1="36" x2="108" y2="40" strokeWidth="0.9" opacity="0.65" />
        <circle cx="64" cy="-6" r="14" fill="var(--quiz-accent)" stroke="none" opacity="0.16" filter="url(#quiz-eng-glow-l)" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic" fontSize="14">
        <text x="12" y="458">and</text>
        <text x="10" y="476">words</text>
        <text x="20" y="494">read</text>
      </g>

      {/* Speech bubbles: Keep it up! / Break a leg */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <rect x="40" y="514" width="128" height="36" rx="16" fill="rgba(251,191,36,0.06)" />
        <path d="M62 550 L54 562 L76 550" fill="rgba(251,191,36,0.06)" />
        <rect x="92" y="574" width="132" height="36" rx="16" fill="rgba(251,191,36,0.05)" />
        <path d="M120 610 L114 622 L134 610" fill="rgba(251,191,36,0.05)" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13.5" fontWeight="500">
        <text x="64" y="537">Keep it up!</text>
        <text x="116" y="597">Break a leg</text>
      </g>
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic" fontSize="18">
        <text x="176" y="502">X</text>
        <text x="206" y="528">Z</text>
        <text x="134" y="652">%</text>
      </g>

      {/* Big Ben outline */}
      <g transform="translate(26 648)" stroke="var(--quiz-stroke)" strokeWidth="1.15" strokeLinejoin="round">
        <path d="M32 0 L18 46 H46 Z" fill="rgba(251,191,36,0.06)" />
        <line x1="32" y1="-16" x2="32" y2="0" />
        <rect x="14" y="46" width="36" height="42" fill="rgba(251,191,36,0.05)" />
        <circle cx="32" cy="67" r="12" fill="none" stroke="var(--quiz-accent)" />
        <line x1="32" y1="67" x2="32" y2="59" strokeWidth="1.2" />
        <line x1="32" y1="67" x2="39" y2="69" strokeWidth="1.2" />
        <rect x="16" y="88" width="32" height="114" fill="rgba(251,191,36,0.04)" />
        <line x1="24" y1="96" x2="24" y2="194" strokeWidth="0.8" opacity="0.6" />
        <line x1="32" y1="96" x2="32" y2="194" strokeWidth="0.8" opacity="0.6" />
        <line x1="40" y1="96" x2="40" y2="194" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* British telephone booth outline */}
      <g transform="translate(106 700)" stroke="var(--quiz-stroke)" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M4 22 Q 34 -4 64 22 Z" fill="rgba(251,191,36,0.06)" />
        <rect x="6" y="22" width="56" height="128" rx="3" fill="rgba(251,191,36,0.04)" />
        <rect x="14" y="34" width="40" height="86" />
        <line x1="27" y1="34" x2="27" y2="120" strokeWidth="0.85" />
        <line x1="41" y1="34" x2="41" y2="120" strokeWidth="0.85" />
        <line x1="14" y1="56" x2="54" y2="56" strokeWidth="0.85" />
        <line x1="14" y1="78" x2="54" y2="78" strokeWidth="0.85" />
        <line x1="14" y1="100" x2="54" y2="100" strokeWidth="0.85" />
      </g>
    </svg>
  )
}

export function EnglishRightBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMaxYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-eng-glow-r" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Quill feather + flowing ink ribbons */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M168 20 C 122 52, 86 112, 74 188 C 118 156, 152 104, 168 20 Z" fill="rgba(251,191,36,0.07)" />
        <path d="M168 20 C 134 86, 102 142, 62 214" stroke="var(--quiz-accent)" strokeWidth="1.5" />
        <path d="M138 56 L124 72 M122 86 L104 104 M104 118 L86 138" strokeWidth="0.9" opacity="0.7" />
        <circle cx="116" cy="96" r="22" fill="var(--quiz-accent)" stroke="none" opacity="0.14" filter="url(#quiz-eng-glow-r)" />
        {/* Ribbons */}
        <path d="M36 226 C 84 198, 128 242, 182 214 C 210 198, 228 206, 250 194" strokeWidth="1.2" />
        <path d="M22 252 C 74 222, 124 274, 180 244 C 214 226, 232 232, 254 218" strokeWidth="1" opacity="0.75" />
      </g>

      {/* Simplified world map silhouette + flight path + airplane */}
      <g transform="translate(20 318)" stroke="var(--quiz-stroke)" strokeWidth="1.15" fill="rgba(251,191,36,0.05)">
        <path d="M18 32 C 30 16, 56 12, 68 24 C 74 32, 64 46, 52 52 C 42 58, 48 74, 38 78 C 28 74, 24 58, 18 46 Z" />
        <path d="M98 18 C 122 8, 162 12, 186 24 C 206 32, 214 52, 194 64 C 174 74, 146 66, 126 78 C 110 88, 92 78, 90 58 C 88 40, 88 26, 98 18 Z" />
        <path d="M162 84 C 180 80, 198 86, 202 98 C 194 112, 174 112, 162 102 Z" />
        <path d="M52 38 Q 108 -10 168 42" fill="none" stroke="var(--quiz-accent)" strokeDasharray="4 4" strokeWidth="1.3" />
        {/* Plane silhouette */}
        <path d="M166 42 L178 36 L174 44 L182 48 L170 48 L164 56 L165 46 L158 43 Z" fill="var(--quiz-accent)" stroke="none" opacity="0.88" />
      </g>

      {/* Grammar flowchart: Subject + Verb + Object */}
      <g transform="translate(22 468)" stroke="var(--quiz-stroke)" strokeWidth="1.2" strokeLinejoin="round">
        <rect x="64" y="0" width="90" height="28" rx="6" fill="rgba(251,191,36,0.08)" />
        <path d="M109 28 V42 H36 V56 M109 42 V56 M109 42 H182 V56" strokeWidth="1.1" />
        <rect x="4" y="56" width="64" height="28" rx="6" fill="rgba(251,191,36,0.05)" />
        <rect x="82" y="56" width="54" height="28" rx="6" fill="rgba(251,191,36,0.05)" />
        <rect x="150" y="56" width="64" height="28" rx="6" fill="rgba(251,191,36,0.05)" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="11.5" textAnchor="middle">
        <text x="131" y="486" fontWeight="600">Grammar</text>
        <text x="58" y="542">Subject</text>
        <text x="96" y="542">+</text>
        <text x="131" y="542">Verb</text>
        <text x="165" y="542">+</text>
        <text x="204" y="542">Object</text>
      </g>

      {/* Dictionary excerpt */}
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif">
        <text x="36" y="618" fontSize="16" fontWeight="600">Dictionary</text>
        <text x="36" y="636" fontSize="11.5" fontStyle="italic">definition, or meaning</text>
        <text x="36" y="662" fontSize="14">vocabulary</text>
        <text x="36" y="678" fontSize="11" fontStyle="italic">phrase · idiom · syntax</text>
        <text x="210" y="622" fontSize="28" fontStyle="italic">?</text>
        <text x="220" y="676" fontSize="24">;</text>
      </g>

      {/* Double dialogue bubbles */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25">
        <ellipse cx="142" cy="744" rx="46" ry="28" fill="rgba(251,191,36,0.06)" />
        <path d="M116 767 L106 782 L130 770" fill="rgba(251,191,36,0.06)" />
        <circle cx="126" cy="744" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="142" cy="744" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="158" cy="744" r="3" fill="var(--quiz-accent)" stroke="none" />
        <ellipse cx="206" cy="726" rx="34" ry="22" fill="rgba(251,191,36,0.04)" />
        <path d="M222 745 L234 756 L210 747" fill="rgba(251,191,36,0.04)" />
      </g>
    </svg>
  )
}
