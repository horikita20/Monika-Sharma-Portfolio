import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="home" className="hero section" aria-label="Hero">
      <div className="hero-bg">
        <div className="hero-glow" aria-hidden="true" />
      </div>
      <div className="container">
        <Reveal className="hero-content">
          <p className="system-initialized" aria-live="polite">
            SYSTEM INITIALIZED
          </p>
          <h1>
            Hey, I'm <span className="name">Monika.</span>
          </h1>
          <p className="tagline">Building my own universe through code.</p>
          <p className="subtitle">
            Computer Science Student | AI &amp; Software Developer
          </p>
          <div className="hero-buttons">
            <a href="#about" className="btn btn-primary">
              Explore My World
            </a>
            <a href="#projects" className="btn btn-secondary">
              View Projects
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-character" threshold={0.2}>
          <div className="character-wrap">
            <div className="floating-hud top" aria-hidden="true">
              <div className="hud-line"><span>USER</span><span className="hud-chip ok">MONIKA</span></div>
              <div className="hud-line"><span>SYSTEM</span><span className="hud-chip">ONLINE</span></div>
              <div className="hud-line"><span>CORE</span><span className="hud-chip ok">AI SYNCED</span></div>
            </div>
            <div className="floating-hud right" aria-hidden="true">
              <div className="hud-line"><span>STATUS</span><span className="hud-chip ok">ACTIVE</span></div>
              <div className="hud-line"><span>NODE</span><span className="hud-chip">MONIKA.EXE</span></div>
            </div>
            <div className="floating-hud bottom" aria-hidden="true">
              <div className="hud-line"><span>UNIVERSE</span><span className="hud-chip">RENDERING</span></div>
              <div className="hud-line"><span>FRAME</span><span className="hud-chip ok">#001</span></div>
            </div>
            <svg viewBox="0 0 420 560" aria-label="Original anime-inspired character artwork" role="img">
              <title>Monika.EXE character — original anime-style illustration</title>
              <defs>
                <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="45%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
                <linearGradient id="outfitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#17102a" />
                  <stop offset="100%" stopColor="#0b0714" />
                </linearGradient>
                <radialGradient id="orbGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path d="M210 56 C120 56 90 120 90 190 C90 255 210 300 210 300 S330 255 330 190 C330 120 300 56 210 56" fill="url(#hairGrad)" />
              <rect x="188" y="286" width="44" height="34" fill="#e2d7ff" />
              <ellipse cx="210" cy="228" rx="66" ry="78" fill="#f3eaff" />
              <ellipse cx="210" cy="228" rx="66" ry="78" fill="none" stroke="#c4b5fd" strokeWidth="1.5" />

              <g>
                <ellipse cx="178" cy="216" rx="22" ry="17" fill="#ffffff" />
                <circle cx="178" cy="216" r="9.5" fill="#22d3ee" />
                <circle cx="181" cy="213" r="3.2" fill="#050507" />
                <circle cx="182.5" cy="211.5" r="2.6" fill="#ffffff" />
                <circle cx="175" cy="219.5" r="1.4" fill="#ffffff" />
              </g>
              <g>
                <ellipse cx="242" cy="216" rx="22" ry="17" fill="#ffffff" />
                <circle cx="242" cy="216" r="9.5" fill="#22d3ee" />
                <circle cx="239" cy="213" r="3.2" fill="#050507" />
                <circle cx="240.5" cy="211.5" r="2.6" fill="#ffffff" />
                <circle cx="247" cy="219.5" r="1.4" fill="#ffffff" />
              </g>

              <path d="M156 196 Q178 190 196 198" fill="none" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M264 196 Q242 190 224 198" fill="none" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M206 232 Q210 240 214 232" fill="none" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M192 254 Q210 264 228 254" fill="none" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
              <ellipse cx="160" cy="242" rx="12" ry="7" fill="#f472b6" opacity="0.55" />
              <ellipse cx="260" cy="242" rx="12" ry="7" fill="#f472b6" opacity="0.55" />

              <path d="M144 158 Q170 130 210 144 Q250 130 276 158 L276 180 Q250 166 210 152 Q170 166 144 180 Z" fill="url(#hairGrad)" />
              <path d="M170 144 Q190 120 210 132 Q230 120 250 144" fill="none" stroke="#5b21b6" strokeWidth="4" strokeLinecap="round" />

              <path d="M150 224 Q210 180 270 224" fill="none" stroke="#5b21b6" strokeWidth="10" strokeLinecap="round" />
              <path d="M150 224 Q210 188 270 224" fill="none" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round" />
              <circle cx="148" cy="226" r="16" fill="#17102a" stroke="#c4b5fd" strokeWidth="2" />
              <circle cx="272" cy="226" r="16" fill="#17102a" stroke="#c4b5fd" strokeWidth="2" />
              <circle cx="148" cy="226" r="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" opacity="0.9" />
              <circle cx="272" cy="226" r="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" opacity="0.9" />
              <path d="M148 226 L110 250 Q100 264 100 280" fill="none" stroke="#5b21b6" strokeWidth="4" strokeLinecap="round" />
              <circle cx="100" cy="280" r="5" fill="#f472b6" />

              <path d="M130 300 L130 360 Q130 410 170 430 L210 440 L250 430 Q290 410 290 360 L290 300 Z" fill="url(#outfitGrad)" />
              <path d="M150 320 L210 340 L270 320" fill="none" stroke="#a78bfa" strokeWidth="2" opacity="0.6" />
              <path d="M170 370 Q210 380 250 370" fill="none" stroke="#22d3ee" strokeWidth="2" opacity="0.5" />

              <g transform="translate(115, 385)">
                <rect x="0" y="0" width="52" height="34" rx="6" fill="#050507" stroke="#22d3ee" strokeWidth="1.5" />
                <text x="10" y="14" fill="#22d3ee" fontFamily="monospace" fontSize="10" fontWeight="700">$&gt;</text>
                <text x="22" y="28" fill="#a78bfa" fontFamily="monospace" fontSize="9">run universe</text>
              </g>

              <circle cx="300" cy="340" r="40" fill="url(#orbGrad)" />
              <circle cx="120" cy="420" r="30" fill="url(#orbGrad)" />
              <circle cx="360" cy="160" r="28" fill="url(#orbGrad)" opacity="0.6" />
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
