export function MathLeftBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMinYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-math-glow-l" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Top wireframe pyramid + fraction formula */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25">
        <polygon points="88,42 22,152 134,132" fill="rgba(56,189,248,0.06)" />
        <line x1="88" y1="42" x2="94" y2="180" strokeDasharray="3 4" opacity="0.72" />
        <line x1="22" y1="152" x2="94" y2="180" />
        <line x1="134" y1="132" x2="94" y2="180" />
        <circle cx="88" cy="42" r="3.2" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="88" cy="42" r="9" fill="var(--quiz-accent)" stroke="none" opacity="0.28" filter="url(#quiz-math-glow-l)" />
      </g>
      <g fill="var(--quiz-text)" stroke="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic" fontSize="15">
        <text x="150" y="96" stroke="none">X =</text>
        <text x="186" y="84" stroke="none" fontSize="13">x²</text>
        <line x1="181" y1="90" x2="205" y2="90" strokeWidth="1" />
        <text x="186" y="106" stroke="none" fontSize="13">b²</text>
      </g>

      {/* Wireframe polyhedron */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.15" opacity="0.82">
        <polygon points="154,174 202,162 232,196 220,242 172,256 138,220" fill="rgba(96,165,250,0.05)" />
        <line x1="154" y1="174" x2="184" y2="208" />
        <line x1="202" y1="162" x2="184" y2="208" />
        <line x1="232" y1="196" x2="184" y2="208" />
        <line x1="220" y1="242" x2="184" y2="208" />
        <line x1="172" y1="256" x2="184" y2="208" />
        <line x1="138" y1="220" x2="184" y2="208" />
      </g>

      {/* Coordinate graph with smooth wave curve & pi */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <line x1="22" y1="342" x2="178" y2="342" />
        <line x1="68" y1="238" x2="68" y2="412" />
        <path d="M22 288 C 46 392, 68 386, 86 330 C 102 278, 128 278, 142 332 C 154 374, 166 362, 178 312" stroke="var(--quiz-accent)" strokeWidth="1.7" />
        <path d="M22 288 C 46 392, 68 386, 86 330 C 102 278, 128 278, 142 332 C 154 374, 166 362, 178 312" stroke="var(--quiz-accent)" strokeWidth="4" opacity="0.22" filter="url(#quiz-math-glow-l)" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic">
        <text x="54" y="246" fontSize="13">y</text>
        <text x="150" y="284" fontSize="24">π</text>
        <text x="116" y="420" fontSize="22">e</text>
        <text x="18" y="468" fontSize="26" fontStyle="normal">Σ</text>
      </g>

      {/* Golden Fibonacci spiral inside squares */}
      <g transform="translate(24 476)" stroke="var(--quiz-stroke)" strokeWidth="1.15">
        <rect x="0" y="0" width="160" height="98" fill="rgba(56,189,248,0.03)" />
        <line x1="98" y1="0" x2="98" y2="98" />
        <line x1="98" y1="60" x2="160" y2="60" />
        <line x1="122" y1="60" x2="122" y2="98" />
        <line x1="98" y1="76" x2="122" y2="76" />
        <path d="M0 98 A 98 98 0 0 1 98 0 A 62 62 0 0 1 160 60 A 38 38 0 0 1 122 98 A 24 24 0 0 1 98 76 A 14 14 0 0 1 112 60" stroke="var(--quiz-accent)" strokeWidth="1.75" />
        <path d="M0 98 A 98 98 0 0 1 98 0 A 62 62 0 0 1 160 60 A 38 38 0 0 1 122 98" stroke="var(--quiz-accent)" strokeWidth="4" opacity="0.22" filter="url(#quiz-math-glow-l)" />
      </g>

      {/* Geometric circle arc & symbols */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.1" opacity="0.82">
        <line x1="12" y1="674" x2="126" y2="674" />
        <line x1="56" y1="590" x2="56" y2="704" />
        <path d="M12 674 A 56 56 0 0 1 112 642" />
        <line x1="56" y1="674" x2="96" y2="618" strokeDasharray="3 3" />
        <circle cx="56" cy="618" r="2.2" fill="var(--quiz-accent)" stroke="none" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic">
        <text x="122" y="654" fontSize="22">e²</text>
        <text x="174" y="646" fontSize="28">∫</text>
        <text x="92" y="726" fontSize="18">√x</text>
      </g>

      {/* Drafting compass */}
      <g transform="translate(158 708) rotate(8)" stroke="var(--quiz-stroke)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="0" y1="-22" x2="0" y2="-8" strokeWidth="2.4" />
        <circle cx="0" cy="0" r="8.5" fill="rgba(56,189,248,0.08)" />
        <circle cx="0" cy="0" r="3" fill="var(--quiz-accent)" stroke="none" />
        <path d="M-5 8 L-28 96 L-22 97 L-1 9" fill="rgba(56,189,248,0.06)" />
        <path d="M5 8 L28 96 L22 97 L1 9" fill="rgba(56,189,248,0.06)" />
        <path d="M-19 52 Q 0 62 19 52" />
        <circle cx="0" cy="57" r="2.4" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* Graduated set square triangle */}
      <g transform="translate(26 734)" stroke="var(--quiz-stroke)" strokeWidth="1.3" strokeLinejoin="round">
        <polygon points="0,0 0,112 112,112" fill="rgba(56,189,248,0.06)" />
        <polygon points="18,44 18,94 68,94" fill="none" strokeWidth="1" opacity="0.7" />
        <line x1="18" y1="112" x2="18" y2="104" strokeWidth="0.9" />
        <line x1="36" y1="112" x2="36" y2="104" strokeWidth="0.9" />
        <line x1="54" y1="112" x2="54" y2="104" strokeWidth="0.9" />
        <line x1="72" y1="112" x2="72" y2="104" strokeWidth="0.9" />
        <line x1="90" y1="112" x2="90" y2="104" strokeWidth="0.9" />
      </g>
    </svg>
  )
}

export function MathRightBackdrop() {
  return (
    <svg className="h-full w-full" viewBox="0 0 260 860" preserveAspectRatio="xMaxYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="quiz-math-glow-r" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Unit circle with cos(θ) */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25">
        <circle cx="136" cy="144" r="78" fill="rgba(56,189,248,0.04)" />
        <line x1="34" y1="144" x2="236" y2="144" />
        <line x1="136" y1="42" x2="136" y2="242" />
        <line x1="136" y1="144" x2="196" y2="94" stroke="var(--quiz-accent)" strokeWidth="1.6" />
        <line x1="196" y1="94" x2="196" y2="144" strokeDasharray="3 3" opacity="0.78" />
        <path d="M162 144 A 26 26 0 0 0 156 127" stroke="var(--quiz-accent)" strokeWidth="1.2" />
        <circle cx="196" cy="94" r="3.4" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="196" cy="94" r="10" fill="var(--quiz-accent)" stroke="none" opacity="0.26" filter="url(#quiz-math-glow-r)" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic">
        <text x="166" y="80" fontSize="16">cos(θ)</text>
        <text x="122" y="54" fontSize="13">y</text>
        <text x="224" y="158" fontSize="13">x</text>
        <text x="164" y="138" fontSize="14">θ</text>
      </g>

      {/* 3x3 identity matrix + integral symbol */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.25">
        <path d="M52 294 H44 V358 H52" />
        <path d="M132 294 H140 V358 H132" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="14">
        <text x="60" y="314">1  0  0</text>
        <text x="60" y="332">0  1  1</text>
        <text x="60" y="350">0  0  1</text>
      </g>
      <g fill="var(--quiz-text)" stroke="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic" fontSize="16">
        <text x="184" y="328" stroke="none" fontSize="30">∫</text>
        <text x="200" y="326" stroke="none">f =</text>
      </g>

      {/* Definite integral with curve */}
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic">
        <text x="132" y="424" fontSize="28">∫</text>
        <text x="142" y="408" fontSize="11">a</text>
        <text x="138" y="436" fontSize="11">0</text>
        <text x="152" y="422" fontSize="13">f(x) dx</text>
      </g>
      <g stroke="var(--quiz-stroke)" strokeWidth="1.2">
        <line x1="68" y1="528" x2="232" y2="528" />
        <line x1="88" y1="432" x2="88" y2="554" />
        <path d="M90 526 C 110 462, 134 456, 152 496 C 168 532, 192 522, 224 446" fill="rgba(56,189,248,0.08)" stroke="var(--quiz-accent)" strokeWidth="1.6" />
        <line x1="176" y1="472" x2="176" y2="528" strokeDasharray="3 3" opacity="0.65" />
      </g>
      <g fill="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic" fontSize="13">
        <text x="72" y="446">y</text>
        <text x="172" y="544">a</text>
        <text x="220" y="544">x</text>
      </g>

      {/* Radical fraction expression */}
      <g fill="var(--quiz-text)" stroke="var(--quiz-text)" fontFamily="Georgia, Cambria, serif" fontStyle="italic" fontSize="14">
        <text x="42" y="616" stroke="none">y =</text>
        <path d="M74 602 L78 608 L84 590 L134 590" fill="none" strokeWidth="1" />
        <text x="86" y="605" stroke="none" fontSize="13">x² + 1</text>
        <line x1="72" y1="612" x2="138" y2="612" strokeWidth="1" />
        <text x="80" y="628" stroke="none" fontSize="13">2a + b</text>
      </g>

      {/* Coordinate triangle helper */}
      <g stroke="var(--quiz-stroke)" strokeWidth="1.15" opacity="0.82">
        <polygon points="168,618 228,574 228,642" fill="rgba(56,189,248,0.06)" />
        <circle cx="168" cy="618" r="2.2" fill="var(--quiz-accent)" stroke="none" />
        <circle cx="228" cy="574" r="2.2" fill="var(--quiz-accent)" stroke="none" />
      </g>

      {/* Bottom coordinate plane grid + vector ray */}
      <g transform="translate(52 674)" stroke="var(--quiz-stroke-soft)" strokeWidth="0.9">
        <line x1="0" y1="24" x2="168" y2="24" />
        <line x1="0" y1="54" x2="168" y2="54" />
        <line x1="0" y1="84" x2="168" y2="84" stroke="var(--quiz-stroke)" strokeWidth="1.2" />
        <line x1="0" y1="114" x2="168" y2="114" />
        <line x1="28" y1="0" x2="28" y2="144" />
        <line x1="56" y1="0" x2="56" y2="144" />
        <line x1="84" y1="0" x2="84" y2="144" stroke="var(--quiz-stroke)" strokeWidth="1.2" />
        <line x1="112" y1="0" x2="112" y2="144" />
        <line x1="140" y1="0" x2="140" y2="144" />
        <line x1="20" y1="138" x2="154" y2="28" stroke="var(--quiz-accent)" strokeWidth="1.8" />
        <path d="M144 27 L156 26 L151 37" stroke="var(--quiz-accent)" strokeWidth="1.5" />
      </g>
    </svg>
  )
}
