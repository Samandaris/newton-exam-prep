export function HeroScienceBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <div className="hero-backdrop-glow" />
      <svg
        className="hero-backdrop-svg h-full w-full"
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="hero-blur-lg" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="hero-blur-md" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          <filter id="hero-blur-sm" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2" />
          </filter>

          <linearGradient id="hero-beam-in" x1="825" y1="80" x2="1086" y2="174" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0" />
            <stop offset="28%" stopColor="#dbeafe" stopOpacity="0.45" />
            <stop offset="86%" stopColor="#f8fafc" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>

          <radialGradient id="hero-entry-flare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="26%" stopColor="#dbeafe" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#7dd3fc" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="hero-prism-left" x1="1046" y1="62" x2="1154" y2="268" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.30" />
            <stop offset="45%" stopColor="#93c5fd" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id="hero-prism-right" x1="1132" y1="62" x2="1216" y2="246" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.34" />
            <stop offset="38%" stopColor="#a5b4fc" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id="hero-prism-base" x1="1046" y1="236" x2="1216" y2="236" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.20" />
          </linearGradient>

          <linearGradient id="hero-prism-edge" x1="1046" y1="62" x2="1216" y2="268" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.36" />
          </linearGradient>

          <linearGradient id="hero-rainbow-red" x1="1162" y1="168" x2="1450" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff4d6d" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#fb7185" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#ff4d6d" stopOpacity="0.10" />
          </linearGradient>
          <linearGradient id="hero-rainbow-orange" x1="1164" y1="176" x2="1450" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.86" />
            <stop offset="60%" stopColor="#fdba74" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0.10" />
          </linearGradient>
          <linearGradient id="hero-rainbow-yellow" x1="1166" y1="182" x2="1450" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.84" />
            <stop offset="60%" stopColor="#fef08a" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="hero-rainbow-green" x1="1168" y1="188" x2="1450" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.78" />
            <stop offset="60%" stopColor="#86efac" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="hero-rainbow-cyan" x1="1170" y1="196" x2="1450" y2="138" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.82" />
            <stop offset="58%" stopColor="#7dd3fc" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="hero-rainbow-violet" x1="1172" y1="204" x2="1450" y2="176" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.80" />
            <stop offset="48%" stopColor="#a855f7" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="hero-inner-spectrum" x1="1084" y1="174" x2="1174" y2="188" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.58" />
            <stop offset="78%" stopColor="#fde047" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Large sweeping orbital arcs & dashed curve across hero */}
        <g stroke="var(--hero-stroke-soft)">
          <path d="M-40 310 C 260 120, 620 130, 1010 265 C 1200 330, 1345 360, 1480 330" strokeWidth="1" opacity="0.65" />
          <path d="M-60 445 C 220 260, 560 220, 940 340 C 1150 406, 1310 470, 1490 455" strokeWidth="1" strokeDasharray="5 8" opacity="0.5" />
          <path d="M35 20 C 145 140, 290 215, 510 215" strokeWidth="0.9" opacity="0.32" />
          <circle cx="88" cy="112" r="2.2" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
          <circle cx="525" cy="152" r="1.8" fill="var(--hero-node)" stroke="none" className="hero-twinkle hero-twinkle-delay" />
          <circle cx="1312" cy="252" r="2" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
          <circle cx="1010" cy="402" r="1.8" fill="var(--hero-node)" stroke="none" className="hero-twinkle hero-twinkle-delay" />
          <circle cx="290" cy="396" r="1.6" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
          <circle cx="718" cy="198" r="1.8" fill="var(--hero-node)" stroke="none" className="hero-twinkle hero-twinkle-delay" />
        </g>

        {/* Top-center-right concentric planetary orbits */}
        <g transform="translate(822 72) rotate(-22)" stroke="var(--hero-stroke)">
          <ellipse cx="0" cy="0" rx="126" ry="50" strokeWidth="0.95" opacity="0.48" />
          <ellipse cx="0" cy="0" rx="94" ry="36" strokeWidth="0.9" opacity="0.56" />
          <ellipse cx="0" cy="0" rx="64" ry="24" strokeWidth="0.9" opacity="0.65" />
          <ellipse cx="0" cy="0" rx="36" ry="13.5" strokeWidth="0.95" opacity="0.72" />
          <circle cx="0" cy="0" r="6" fill="var(--hero-node)" stroke="none" opacity="0.55" />
          <circle cx="0" cy="0" r="14" fill="var(--hero-node)" stroke="none" opacity="0.16" filter="url(#hero-blur-sm)" />
          <circle cx="-80" cy="-19" r="3" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
          <circle cx="62" cy="8" r="2.6" fill="var(--hero-node)" stroke="none" className="hero-twinkle hero-twinkle-delay" />
          <circle cx="114" cy="-21" r="2.2" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
        </g>

        {/* Newton glass prism + incoming beam + rainbow dispersion */}
        <g className="hero-prism-group" style={{ opacity: 'var(--hero-prism-opacity)' }}>
          {/* Volumetric rainbow dispersion exiting right face */}
          <g style={{ opacity: 'var(--hero-rainbow-opacity)' }}>
            <g filter="url(#hero-blur-lg)">
              <polygon points="1162,168 1455,-14 1455,34 1164,178" fill="url(#hero-rainbow-red)" />
              <polygon points="1164,176 1455,22 1455,66 1166,184" fill="url(#hero-rainbow-orange)" />
              <polygon points="1166,182 1455,54 1455,96 1168,190" fill="url(#hero-rainbow-yellow)" />
              <polygon points="1168,188 1455,84 1455,126 1170,196" fill="url(#hero-rainbow-green)" />
              <polygon points="1170,194 1455,114 1455,156 1172,202" fill="url(#hero-rainbow-cyan)" />
              <polygon points="1172,200 1455,146 1455,204 1175,210" fill="url(#hero-rainbow-violet)" />
            </g>
            <g filter="url(#hero-blur-md)" opacity="0.72">
              <polygon points="1162,170 1455,2 1455,30 1164,178" fill="url(#hero-rainbow-red)" />
              <polygon points="1164,176 1455,28 1455,58 1166,183" fill="url(#hero-rainbow-orange)" />
              <polygon points="1166,182 1455,58 1455,88 1168,189" fill="url(#hero-rainbow-yellow)" />
              <polygon points="1168,188 1455,88 1455,116 1170,195" fill="url(#hero-rainbow-green)" />
              <polygon points="1170,194 1455,116 1455,146 1172,201" fill="url(#hero-rainbow-cyan)" />
              <polygon points="1172,200 1455,146 1455,186 1174,208" fill="url(#hero-rainbow-violet)" />
            </g>
          </g>

          {/* Incoming white beam aura and core */}
          <line x1="825" y1="80" x2="1086" y2="174" stroke="url(#hero-beam-in)" strokeWidth="10" filter="url(#hero-blur-md)" opacity="0.58" />
          <line x1="825" y1="80" x2="1086" y2="174" stroke="url(#hero-beam-in)" strokeWidth="2.4" />

          {/* 3D Glass Prism Faces */}
          <polygon points="1132,62 1046,236 1154,268" fill="url(#hero-prism-left)" />
          <polygon points="1132,62 1154,268 1216,224" fill="url(#hero-prism-right)" />
          <polygon points="1046,236 1154,268 1216,224" fill="url(#hero-prism-base)" />

          {/* Internal refracted spectrum fan */}
          <polygon points="1084,174 1164,166 1176,208" fill="url(#hero-inner-spectrum)" filter="url(#hero-blur-sm)" opacity="0.88" />

          {/* Luminous Prism Edges */}
          <g stroke="url(#hero-prism-edge)" strokeLinejoin="round">
            <polygon points="1132,62 1046,236 1154,268 1216,224" strokeWidth="1.5" opacity="0.92" />
            <line x1="1132" y1="62" x2="1154" y2="268" strokeWidth="1.6" opacity="0.95" />
            <line x1="1046" y1="236" x2="1216" y2="224" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />
            <line x1="1132" y1="62" x2="1216" y2="224" strokeWidth="1.2" opacity="0.72" />
          </g>

          {/* Subtle specular glare along upper left edge */}
          <line x1="1132" y1="62" x2="1076" y2="175" stroke="#ffffff" strokeWidth="2" opacity="0.48" filter="url(#hero-blur-sm)" />

          {/* Entry point flare */}
          <circle cx="1084" cy="174" r="34" fill="url(#hero-entry-flare)" />
          <circle cx="1084" cy="174" r="5" fill="#ffffff" opacity="0.95" filter="url(#hero-blur-sm)" />
        </g>

        {/* Center-right Newton's apple with downward gravity arrow */}
        <g transform="translate(8 -34)">
          <g className="hero-float-slow" stroke="var(--hero-stroke)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
            {/* Motion ticks above apple */}
            <line x1="858" y1="176" x2="858" y2="188" strokeWidth="0.9" opacity="0.48" />
            <line x1="874" y1="168" x2="874" y2="184" strokeWidth="0.9" opacity="0.40" />
            <line x1="890" y1="178" x2="890" y2="189" strokeWidth="0.9" opacity="0.38" />
            {/* Apple body */}
            <path
              d="M874 202 C 865 196, 848 202, 848 220 C 848 238, 860 250, 869 249 C 872 249, 873 247, 874 247 C 875 247, 876 249, 879 249 C 888 250, 900 238, 900 220 C 900 202, 883 196, 874 202 Z"
              fill="rgba(125, 211, 252, 0.06)"
            />
            {/* Inner highlight arc */}
            <path d="M858 212 C 855 218, 855 227, 860 235" strokeWidth="0.95" opacity="0.50" />
            {/* Stem and leaf */}
            <path d="M874 202 C 874 195, 877 190, 882 187" />
            <path d="M876 196 C 884 192, 892 193, 894 188 C 887 187, 880 189, 876 196 Z" fill="rgba(125, 211, 252, 0.09)" />
            {/* Downward gravity arrow */}
            <line x1="874" y1="258" x2="874" y2="294" strokeWidth="1.25" opacity="0.88" />
            <path d="M867 286 L874 295 L881 286" strokeWidth="1.25" opacity="0.88" />
          </g>
        </g>

        {/* Far-right drafting compass (outer g keeps SVG position separate from CSS float transform) */}
        <g transform="translate(1318 332) rotate(12)">
          <g className="hero-float-slow hero-float-delay" stroke="var(--hero-stroke)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
            {/* Thin construction arc */}
            <path d="M-46 116 A 92 92 0 0 1 68 118" strokeWidth="0.95" strokeDasharray="3 5" opacity="0.56" />
            {/* Top handle */}
            <line x1="0" y1="-26" x2="0" y2="-10" strokeWidth="2.4" opacity="0.78" />
            {/* Hinge circle */}
            <circle cx="0" cy="0" r="10.5" fill="rgba(148, 197, 255, 0.09)" />
            <circle cx="0" cy="0" r="3.8" fill="var(--hero-node)" stroke="none" opacity="0.80" />
            {/* Left & right slender legs */}
            <path d="M-6 9 L-36 98 L-38 116 L-30 99 L-1 10" fill="rgba(148, 197, 255, 0.06)" />
            <path d="M6 9 L36 98 L39 115 L30 99 L1 10" fill="rgba(148, 197, 255, 0.06)" />
            {/* Caliper arc with thumbscrew */}
            <path d="M-24 62 Q 0 74 24 62" strokeWidth="1.15" />
            <circle cx="0" cy="68" r="2.8" fill="var(--hero-node)" stroke="none" opacity="0.72" />
          </g>
        </g>

        {/* Math formula above Chemistry / Geodesy cards */}
        <g transform="translate(22 -64)" fill="var(--hero-text)" stroke="var(--hero-text)" fontFamily="Georgia, Cambria, 'Times New Roman', serif" fontStyle="italic">
          <text x="904" y="330" fontSize="22" stroke="none">∫</text>
          <text x="916" y="328" fontSize="15" stroke="none">g(x) =</text>
          <text x="965" y="317" fontSize="14" stroke="none">a²</text>
          <line x1="961" y1="323" x2="984" y2="323" strokeWidth="0.95" />
          <text x="964" y="337" fontSize="13" stroke="none">dx</text>
          <circle cx="991" cy="323" r="1.4" stroke="none" />
          <path d="M1001 320 L1005 327 L1011 307 L1043 307" fill="none" strokeWidth="1" />
          <text x="1012" y="322" fontSize="14" stroke="none">2m</text>
          <line x1="1001" y1="329" x2="1044" y2="329" strokeWidth="0.95" />
          <text x="1018" y="342" fontSize="12" stroke="none">c</text>
        </g>

        {/* Center-left faint coordinate grid + sine wave */}
        <g transform="translate(362 282)" stroke="var(--hero-stroke-soft)">
          <g opacity="0.4">
            <line x1="0" y1="18" x2="148" y2="18" strokeWidth="0.7" />
            <line x1="0" y1="36" x2="148" y2="36" strokeWidth="0.7" />
            <line x1="0" y1="54" x2="148" y2="54" strokeWidth="0.9" />
            <line x1="0" y1="72" x2="148" y2="72" strokeWidth="0.7" />
            <line x1="0" y1="90" x2="148" y2="90" strokeWidth="0.7" />
            <line x1="28" y1="0" x2="28" y2="108" strokeWidth="0.7" />
            <line x1="56" y1="0" x2="56" y2="108" strokeWidth="0.7" />
            <line x1="84" y1="0" x2="84" y2="108" strokeWidth="0.9" />
            <line x1="112" y1="0" x2="112" y2="108" strokeWidth="0.7" />
            <line x1="140" y1="0" x2="140" y2="108" strokeWidth="0.7" />
          </g>
          <path d="M2 88 C 22 24, 44 12, 62 54 C 80 94, 102 96, 120 42 C 128 20, 138 14, 146 34" stroke="var(--hero-stroke)" strokeWidth="1.25" opacity="0.6" />
          <path d="M2 54 L148 54" strokeWidth="0.95" opacity="0.55" />
          <path d="M24 2 L24 108" strokeWidth="0.95" opacity="0.55" />
        </g>

        {/* Bottom-left delicate wireframe polyhedron / molecular network */}
        <g stroke="var(--hero-stroke)" opacity="0.58">
          <polygon points="118,528 192,482 238,546 186,620 112,602" fill="rgba(59, 130, 246, 0.04)" strokeWidth="0.95" />
          <line x1="118" y1="528" x2="178" y2="554" strokeWidth="0.85" />
          <line x1="192" y1="482" x2="178" y2="554" strokeWidth="0.85" />
          <line x1="238" y1="546" x2="178" y2="554" strokeWidth="0.85" />
          <line x1="186" y1="620" x2="178" y2="554" strokeWidth="0.85" />
          <line x1="112" y1="602" x2="178" y2="554" strokeWidth="0.85" />
          <line x1="192" y1="482" x2="112" y2="602" strokeWidth="0.6" opacity="0.5" />
          <line x1="192" y1="482" x2="278" y2="510" strokeWidth="0.65" opacity="0.45" />
          <line x1="238" y1="546" x2="278" y2="510" strokeWidth="0.65" opacity="0.45" />
          <line x1="118" y1="528" x2="78" y2="496" strokeWidth="0.65" opacity="0.45" />
          <circle cx="178" cy="554" r="3.4" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
          <circle cx="192" cy="482" r="2.2" fill="var(--hero-node)" stroke="none" />
          <circle cx="238" cy="546" r="2.4" fill="var(--hero-node)" stroke="none" />
          <circle cx="186" cy="620" r="2.2" fill="var(--hero-node)" stroke="none" />
          <circle cx="112" cy="602" r="2.2" fill="var(--hero-node)" stroke="none" />
          <circle cx="118" cy="528" r="2.4" fill="var(--hero-node)" stroke="none" />
        </g>

        {/* Bottom-center-left secondary faint wireframe */}
        <g stroke="var(--hero-stroke-soft)" opacity="0.55">
          <polygon points="562,626 622,582 676,634 628,690 568,676" strokeWidth="0.85" />
          <line x1="562" y1="626" x2="622" y2="636" strokeWidth="0.7" />
          <line x1="622" y1="582" x2="622" y2="636" strokeWidth="0.7" />
          <line x1="676" y1="634" x2="622" y2="636" strokeWidth="0.7" />
          <line x1="628" y1="690" x2="622" y2="636" strokeWidth="0.7" />
          <circle cx="622" cy="636" r="2" fill="var(--hero-node)" stroke="none" />
          <circle cx="622" cy="582" r="1.6" fill="var(--hero-node)" stroke="none" />
          <circle cx="676" cy="634" r="1.6" fill="var(--hero-node)" stroke="none" />
        </g>

        {/* Far-left subtle Erlenmeyer flask contour */}
        <g stroke="var(--hero-stroke-soft)" strokeWidth="1" opacity="0.52">
          <path d="M46 290 L46 318 L24 366 Q 21 372 28 372 L78 372 Q 85 372 82 366 L60 318 L60 290" />
          <line x1="42" y1="290" x2="64" y2="290" strokeWidth="1.2" />
          <line x1="34" y1="348" x2="72" y2="348" strokeWidth="0.8" strokeDasharray="3 3" />
          <circle cx="48" cy="360" r="1.6" fill="var(--hero-node)" stroke="none" />
          <circle cx="58" cy="356" r="1.2" fill="var(--hero-node)" stroke="none" />
        </g>

        {/* Bottom-center-right coordinate axes & triangular pyramid projection */}
        <g transform="translate(0 -72)" stroke="var(--hero-stroke)" opacity="0.72">
          {/* Axes */}
          <line x1="850" y1="664" x2="1040" y2="664" strokeWidth="0.9" />
          <line x1="896" y1="548" x2="896" y2="700" strokeWidth="0.9" />
          {/* Wireframe pyramid */}
          <polygon points="944,578 864,664 1004,648" fill="rgba(99, 102, 241, 0.06)" strokeWidth="1" />
          <line x1="944" y1="578" x2="948" y2="682" strokeWidth="0.85" strokeDasharray="3 4" />
          <line x1="864" y1="664" x2="948" y2="682" strokeWidth="0.85" />
          <line x1="1004" y1="648" x2="948" y2="682" strokeWidth="0.85" />
          <circle cx="944" cy="578" r="2.8" fill="var(--hero-node)" stroke="none" className="hero-twinkle" />
          <circle cx="864" cy="664" r="2" fill="var(--hero-node)" stroke="none" />
          <circle cx="1004" cy="648" r="2" fill="var(--hero-node)" stroke="none" />
          <circle cx="948" cy="682" r="2" fill="var(--hero-node)" stroke="none" />
          {/* Axis labels */}
          <g fill="var(--hero-text)" stroke="none" fontFamily="Georgia, Cambria, 'Times New Roman', serif" fontStyle="italic" fontSize="13">
            <text x="802" y="616">y·x = 0</text>
            <text x="908" y="688">x</text>
            <text x="958" y="688">t</text>
          </g>
        </g>

        {/* Bottom-right organic chemistry hexagonal rings + formula */}
        <g transform="translate(0 -72)" stroke="var(--hero-stroke)" strokeWidth="1.05" opacity="0.68">
          {/* Ring 1 */}
          <polygon points="1116,596 1140,582 1164,596 1164,624 1140,638 1116,624" />
          <line x1="1121" y1="599" x2="1121" y2="621" strokeWidth="0.7" />
          <line x1="1140" y1="588" x2="1158" y2="599" strokeWidth="0.7" />
          <line x1="1158" y1="621" x2="1140" y2="632" strokeWidth="0.7" />
          {/* Bond to Ring 2 */}
          <line x1="1164" y1="596" x2="1192" y2="582" />
          <line x1="1192" y1="582" x2="1220" y2="596" />
          {/* Ring 2 */}
          <polygon points="1220,596 1244,582 1268,596 1268,624 1244,638 1220,624" />
          {/* Branches */}
          <line x1="1116" y1="624" x2="1094" y2="637" />
          <line x1="1140" y1="638" x2="1140" y2="660" />
          <line x1="1268" y1="596" x2="1290" y2="583" />
          <line x1="1268" y1="624" x2="1290" y2="637" />
          <line x1="1244" y1="582" x2="1244" y2="558" />
          {/* Labels */}
          <g fill="var(--hero-text)" stroke="none" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="11" letterSpacing="0.02em">
            <text x="1074" y="644">HO</text>
            <text x="1132" y="672">OH</text>
            <text x="1294" y="586">OH</text>
            <text x="1294" y="644">O</text>
            <text x="1238" y="553">OH</text>
          </g>
          {/* Secondary faint polynomial expression */}
          <text x="1160" y="688" fill="var(--hero-text)" stroke="none" fontFamily="Georgia, Cambria, 'Times New Roman', serif" fontStyle="italic" fontSize="12.5">
            a₁² + 2x (1 − a₂)²
          </text>
        </g>
      </svg>
    </div>
  )
}
