export function ChemistryLeftBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMinYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-chem-glow-l" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Conical flask + bubbles + vapor */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M72 56 L72 96 L30 166 Q 26 174 36 174 L126 174 Q 136 174 132 166 L90 96 L90 56" />
        <line x1="66" y1="56" x2="96" y2="56" strokeWidth="2" />
        <path d="M44 142 L118 142 L130 166 Q 134 174 126 174 L36 174 Q 28 174 32 166 Z" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
        <circle cx="62" cy="156" r="4" fill="var(--quiz-accent)" stroke="none" opacity="0.65" />
        <circle cx="88" cy="162" r="2.8" fill="var(--quiz-accent)" stroke="none" opacity="0.55" />
        <circle cx="76" cy="130" r="3" fill="var(--quiz-accent)" stroke="none" opacity="0.55" />
        <path d="M76 46 C 68 34, 86 24, 78 10" strokeWidth="1.1" opacity="0.55" />
        <path d="M88 44 C 98 30, 84 22, 92 8" strokeWidth="1" opacity="0.45" />
      </g>

      {/* Graduated beaker */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M156 80 L156 164 Q 156 172 164 172 L222 172 Q 230 172 230 164 L230 80" />
        <line x1="150" y1="80" x2="236" y2="80" />
        <path d="M156 118 Q 193 126 230 118 L230 164 Q 230 172 222 172 L164 172 Q 156 172 156 164 Z" fill="rgba(45,212,191,0.12)" stroke="var(--quiz-accent)" />
        <line x1="164" y1="100" x2="174" y2="100" strokeWidth="0.9" />
        <line x1="164" y1="112" x2="172" y2="112" strokeWidth="0.9" />
        <line x1="164" y1="126" x2="174" y2="126" strokeWidth="0.9" />
        <line x1="164" y1="140" x2="172" y2="140" strokeWidth="0.9" />
      </g>

      {/* Periodic table fragment (combined labels to avoid standalone text collisions) */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.1">
        <rect x="20" y="216" width="46" height="46" rx="4" fill="rgba(52,211,153,0.06)" />
        <rect x="68" y="216" width="46" height="46" rx="4" fill="rgba(52,211,153,0.06)" />
        <rect x="20" y="264" width="46" height="46" rx="4" fill="rgba(52,211,153,0.06)" />
        <rect x="68" y="264" width="46" height="46" rx="4" fill="rgba(52,211,153,0.06)" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="ui-sans-serif, system-ui, sans-serif" textAnchor="middle">
        <text x="43" y="244" fontSize="15" fontWeight="600">1 H</text>
        <text x="91" y="244" fontSize="15" fontWeight="600">6 C</text>
        <text x="43" y="292" fontSize="15" fontWeight="600">8 O</text>
        <text x="91" y="292" fontSize="15" fontWeight="600">7 N</text>
      </g>

      {/* Bohr atom with glowing nucleus */}
      <g transform="translate(182 292)" stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <ellipse cx="0" cy="0" rx="58" ry="20" transform="rotate(0)" />
        <ellipse cx="0" cy="0" rx="58" ry="20" transform="rotate(60)" />
        <ellipse cx="0" cy="0" rx="58" ry="20" transform="rotate(120)" />
        <circle cx="0" cy="0" r="8" fill="var(--quiz-accent)" stroke="none" opacity="0.88" />
        <circle cx="0" cy="0" r="18" fill="var(--quiz-accent)" stroke="none" opacity="0.28" filter="url(#quiz-chem-glow-l)" />
        <circle cx="48" cy="11" r="3" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="-30" cy="-42" r="3" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* Rack of 3 test tubes */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25">
        <line x1="22" y1="402" x2="112" y2="402" strokeWidth="2.2" />
        <line x1="22" y1="472" x2="112" y2="472" strokeWidth="2.2" />
        <line x1="26" y1="402" x2="26" y2="472" />
        <line x1="108" y1="402" x2="108" y2="472" />
        {[42, 67, 92].map((cx, i) => (
          <g key={cx}>
            <rect x={cx - 7} y="378" width="14" height="84" rx="7" fill="rgba(52,211,153,0.06)" />
            <path d={`M${cx - 6} ${422 + i * 6} H${cx + 6} V455 A6 6 0 0 1 ${cx - 6} 455 Z`} fill="rgba(52,211,153,0.18)" stroke="none" />
          </g>
        ))}
      </g>

      {/* Bunsen burner with flame */}
      <g transform="translate(152 400)" stroke="var(--quiz-stroke)" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M26 -14 C 14 -30, 18 -46, 28 -60 C 38 -44, 42 -28, 26 -14 Z" fill="rgba(52,211,153,0.22)" stroke="var(--quiz-accent)" />
        <path d="M26 -18 C 21 -28, 23 -36, 28 -44 C 33 -35, 34 -26, 26 -18 Z" fill="var(--quiz-accent)" stroke="none" opacity="0.45" />
        <path d="M22 -14 L32 -14 L34 62 L20 62 Z" fill="rgba(52,211,153,0.06)" />
        <path d="M12 62 H42 L56 96 H-2 Z" fill="rgba(52,211,153,0.08)" />
        <ellipse cx="27" cy="96" rx="34" ry="8" fill="rgba(52,211,153,0.06)" />
      </g>

      {/* Structural organic formulas */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.15" opacity="0.82">
        <polygon points="36,536 62,520 88,536 88,566 62,582 36,566" />
        <polygon points="88,536 114,520 140,536 140,566 114,582 88,566" />
        <line x1="62" y1="582" x2="62" y2="606" />
        <line x1="140" y1="536" x2="164" y2="522" />
        {/* Sugar ring below */}
        <polygon points="38,672 72,652 106,672 106,712 72,732 38,712" />
        <line x1="38" y1="672" x2="18" y2="660" />
        <line x1="106" y1="712" x2="128" y2="724" />
        <line x1="72" y1="732" x2="72" y2="758" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="11">
        <text x="108" y="556">NH</text>
        <text x="166" y="526">OH</text>
        <text x="48" y="644">CH₂OH</text>
        <text x="132" y="730">OH</text>
        <text x="38" y="782">CH₃ →</text>
      </g>

      {/* Glowing ball-and-stick molecule bottom */}
      <g transform="translate(154 748)" stroke="var(--quiz-stroke)" strokeWidth="2.4">
        <line x1="0" y1="0" x2="-34" y2="28" />
        <line x1="0" y1="0" x2="40" y2="-16" />
        <line x1="0" y1="0" x2="26" y2="40" />
        <circle cx="0" cy="0" r="14" fill="rgba(52,211,153,0.22)" stroke="var(--quiz-accent)" />
        <circle cx="0" cy="0" r="22" fill="var(--quiz-accent)" stroke="none" opacity="0.22" filter="url(#quiz-chem-glow-l)" />
        <circle cx="-34" cy="28" r="9" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
        <circle cx="40" cy="-16" r="10" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
        <circle cx="26" cy="40" r="8" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
      </g>
    </svg>
  )
}

export function ChemistryRightBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMaxYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-chem-glow-r" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Glowing DNA double helix */}
      <g stroke="var(--quiz-accent)" strokeWidth="2" strokeLinecap="round">
        <path d="M98 18 C 166 56, 206 108, 128 156 C 58 198, 130 236, 208 264" opacity="0.88" />
        <path d="M188 18 C 122 56, 78 110, 158 158 C 228 200, 156 238, 78 264" stroke="var(--quiz-stroke)" opacity="0.82" />
        <path d="M98 18 C 166 56, 206 108, 128 156" strokeWidth="5" opacity="0.2" filter="url(#quiz-chem-glow-r)" />
      </g>
      <g stroke="var(--quiz-stroke)" strokeWidth="1.2" opacity="0.72">
        <line x1="120" y1="36" x2="166" y2="36" />
        <line x1="150" y1="68" x2="112" y2="68" />
        <line x1="170" y1="98" x2="112" y2="98" />
        <line x1="152" y1="130" x2="132" y2="130" />
        <line x1="108" y1="168" x2="174" y2="168" />
        <line x1="108" y1="196" x2="176" y2="196" />
        <line x1="146" y1="226" x2="128" y2="226" />
      </g>

      {/* Small top-left molecule */}
      <g transform="translate(56 80)" stroke="var(--quiz-stroke)" strokeWidth="1.4">
        <line x1="0" y1="0" x2="-22" y2="-22" />
        <line x1="0" y1="0" x2="24" y2="-16" />
        <line x1="0" y1="0" x2="10" y2="24" />
        <circle cx="0" cy="0" r="6" fill="var(--quiz-accent)" stroke="none" opacity="0.65" />
        <circle cx="-22" cy="-22" r="4" fill="var(--quiz-accent)" stroke="none" opacity="0.45" />
        <circle cx="24" cy="-16" r="4.5" fill="var(--quiz-accent)" stroke="none" opacity="0.45" />
        <circle cx="10" cy="24" r="4" fill="var(--quiz-accent)" stroke="none" opacity="0.45" />
      </g>

      {/* 3D ball-and-stick tetrahedral molecule */}
      <g transform="translate(114 396)" stroke="var(--quiz-stroke)" strokeWidth="3">
        <line x1="0" y1="0" x2="0" y2="-52" />
        <line x1="0" y1="0" x2="-46" y2="24" />
        <line x1="0" y1="0" x2="48" y2="20" />
        <line x1="0" y1="0" x2="8" y2="48" />
        <circle cx="0" cy="0" r="16" fill="rgba(52,211,153,0.22)" stroke="var(--quiz-accent)" />
        <circle cx="0" cy="0" r="24" fill="var(--quiz-accent)" stroke="none" opacity="0.22" filter="url(#quiz-chem-glow-r)" />
        <circle cx="0" cy="-52" r="10" fill="rgba(52,211,153,0.18)" stroke="var(--quiz-accent)" />
        <circle cx="-46" cy="24" r="10" fill="rgba(52,211,153,0.18)" stroke="var(--quiz-accent)" />
        <circle cx="48" cy="20" r="10" fill="rgba(52,211,153,0.18)" stroke="var(--quiz-accent)" />
        <circle cx="8" cy="48" r="8" fill="rgba(52,211,153,0.18)" stroke="var(--quiz-accent)" />
      </g>

      {/* Cubic crystal lattice */}
      <g transform="translate(46 530)" stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <rect x="0" y="20" width="60" height="60" />
        <rect x="24" y="0" width="60" height="60" />
        <line x1="0" y1="20" x2="24" y2="0" />
        <line x1="60" y1="20" x2="84" y2="0" />
        <line x1="0" y1="80" x2="24" y2="60" />
        <line x1="60" y1="80" x2="84" y2="60" />
        <circle cx="0" cy="20" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="60" cy="20" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="24" cy="0" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="84" cy="0" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="0" cy="80" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="60" cy="80" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="24" cy="60" r="4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="84" cy="60" r="4" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* Titration stand (burette + flask) */}
      <g transform="translate(162 496)" stroke="var(--quiz-stroke)" strokeWidth="1.3" strokeLinecap="round">
        <line x1="18" y1="0" x2="18" y2="112" strokeWidth="2.2" />
        <line x1="0" y1="112" x2="72" y2="112" strokeWidth="2.4" />
        <line x1="18" y1="24" x2="48" y2="24" strokeWidth="1.6" />
        <rect x="42" y="2" width="12" height="62" rx="3" fill="rgba(52,211,153,0.08)" />
        <line x1="48" y1="64" x2="48" y2="76" stroke="var(--quiz-accent)" strokeDasharray="2 3" />
        <path d="M40 80 L40 90 L28 112 H68 L56 90 V80" fill="rgba(52,211,153,0.12)" />
      </g>

      {/* Reaction equation */}
      <text x="26" y="652" fill="var(--quiz-text)" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="12.5" letterSpacing="0.01em">
        2H₂ + O₂ → 2H₂O
      </text>

      {/* Bottom 3D glowing organic molecule */}
      <g transform="translate(116 742)" stroke="var(--quiz-stroke)" strokeWidth="2.4">
        <line x1="0" y1="0" x2="-46" y2="-28" />
        <line x1="0" y1="0" x2="46" y2="-24" />
        <line x1="0" y1="0" x2="2" y2="48" />
        <line x1="46" y1="-24" x2="86" y2="4" />
        <line x1="2" y1="48" x2="46" y2="66" />
        <circle cx="0" cy="0" r="15" fill="rgba(52,211,153,0.22)" stroke="var(--quiz-accent)" />
        <circle cx="0" cy="0" r="24" fill="var(--quiz-accent)" stroke="none" opacity="0.22" filter="url(#quiz-chem-glow-r)" />
        <circle cx="-46" cy="-28" r="10" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
        <circle cx="46" cy="-24" r="10" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
        <circle cx="2" cy="48" r="9" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
        <circle cx="86" cy="4" r="8" fill="rgba(52,211,153,0.16)" stroke="var(--quiz-accent)" />
      </g>
    </svg>
  )
}
