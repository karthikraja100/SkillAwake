const RocketAnimation = () => {
  return (
    <>
      <style>{`
        @keyframes flyAcross {
          0%   { transform: translate(-5vw, 105vh) rotate(42deg); opacity: 0; }
          4%   { opacity: 1; }
          50%  { transform: translate(50vw, 45vh) rotate(42deg); opacity: 1; }
          96%  { opacity: 1; }
          100% { transform: translate(112vw, -12vh) rotate(42deg); opacity: 0; }
        }

        @keyframes flameFlicker {
          0%   { transform: scaleX(1)    scaleY(1);    opacity: 1;   }
          33%  { transform: scaleX(0.88) scaleY(1.18); opacity: 0.95; }
          66%  { transform: scaleX(1.1)  scaleY(0.9);  opacity: 1;   }
          100% { transform: scaleX(0.95) scaleY(1.12); opacity: 0.9; }
        }

        @keyframes enginePulse {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(139,92,246,0.7)) drop-shadow(0 0 22px rgba(99,102,241,0.5)); }
          50%      { filter: drop-shadow(0 0 18px rgba(167,139,250,1))   drop-shadow(0 0 38px rgba(139,92,246,0.8)); }
        }

        .tech-rocket-wrapper {
          position: absolute;
          top: 0; left: 0;
          width: 0; height: 0;
          pointer-events: none;
          z-index: 2;
          animation: flyAcross 9s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
        }

        .tech-rocket-svg {
          width: 110px;
          height: auto;
          transform: translate(-50%, -50%);
          animation: enginePulse 1.4s ease-in-out infinite;
        }

        .tech-flame-outer {
          transform-origin: 50px 108px;
          animation: flameFlicker 0.07s ease-in-out infinite alternate;
        }

        .tech-flame-mid {
          transform-origin: 50px 108px;
          animation: flameFlicker 0.05s ease-in-out infinite alternate-reverse;
        }

        .tech-flame-core {
          transform-origin: 50px 108px;
          animation: flameFlicker 0.09s ease-in-out infinite alternate;
        }
      `}</style>

      <div className="tech-rocket-wrapper">
        <svg
          className="tech-rocket-svg"
          viewBox="0 0 100 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Body gradient — white/silver to indigo */}
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#e0e7ff" />
              <stop offset="28%"  stopColor="#ffffff" />
              <stop offset="65%"  stopColor="#c7d2fe" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>

            {/* Nose cone gradient */}
            <linearGradient id="noseGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#c7d2fe" />
              <stop offset="40%"  stopColor="#ffffff" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>

            {/* Fin gradient */}
            <linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>

            {/* Accent stripe */}
            <linearGradient id="stripeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#7c3aed" />
              <stop offset="50%"  stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>

            {/* Window glass */}
            <radialGradient id="winGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%"   stopColor="#bfdbfe" />
              <stop offset="40%"  stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>

            {/* Nozzle */}
            <linearGradient id="nozzleGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#1e1b4b" />
              <stop offset="50%"  stopColor="#4338ca" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>

            {/* Flame outer — violet to transparent */}
            <linearGradient id="flameOuter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#a78bfa" stopOpacity="0.95" />
              <stop offset="35%"  stopColor="#818cf8" stopOpacity="0.7"  />
              <stop offset="75%"  stopColor="#fbbf24" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0"    />
            </linearGradient>

            {/* Flame mid */}
            <linearGradient id="flameMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#ddd6fe" stopOpacity="1"  />
              <stop offset="50%"  stopColor="#818cf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fde68a" stopOpacity="0"   />
            </linearGradient>

            {/* Flame core */}
            <linearGradient id="flameCore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#ffffff" stopOpacity="1"  />
              <stop offset="60%"  stopColor="#c7d2fe" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0"   />
            </linearGradient>

            {/* Body shadow (right side depth) */}
            <linearGradient id="shadowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="transparent" />
              <stop offset="100%" stopColor="rgba(30,27,75,0.22)" />
            </linearGradient>

            {/* Engine glow */}
            <radialGradient id="engineGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#a78bfa" stopOpacity="0.9" />
              <stop offset="60%"  stopColor="#6d28d9" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#6d28d9" stopOpacity="0"   />
            </radialGradient>
          </defs>

          {/* === FLAME OUTER === */}
          <path
            className="tech-flame-outer"
            d="M37 108 C28 118, 30 142, 50 152 C70 142, 72 118, 63 108 Z"
            fill="url(#flameOuter)"
          />
          {/* === FLAME MID === */}
          <path
            className="tech-flame-mid"
            d="M41 108 C36 118, 38 136, 50 145 C62 136, 64 118, 59 108 Z"
            fill="url(#flameMid)"
          />
          {/* === FLAME CORE === */}
          <path
            className="tech-flame-core"
            d="M45 108 C43 116, 44 128, 50 134 C56 128, 57 116, 55 108 Z"
            fill="url(#flameCore)"
          />

          {/* === ENGINE GLOW (soft halo behind nozzle) === */}
          <ellipse cx="50" cy="110" rx="22" ry="10" fill="url(#engineGlow)" />

          {/* === LEFT FIN === */}
          <path d="M24 75 L5 105 L8 112 L28 98 Z" fill="url(#finGrad)" />
          {/* Fin edge highlight */}
          <path d="M24 75 L28 98 L27 98 L23 75 Z" fill="rgba(167,139,250,0.4)" />

          {/* === RIGHT FIN === */}
          <path d="M76 75 L95 105 L92 112 L72 98 Z" fill="url(#finGrad)" />
          <path d="M76 75 L72 98 L73 98 L77 75 Z" fill="rgba(167,139,250,0.4)" />

          {/* === NOZZLE === */}
          <path d="M33 100 L67 100 L64 112 L36 112 Z" fill="url(#nozzleGrad)" />
          {/* Nozzle inner rim */}
          <ellipse cx="50" cy="100" rx="17" ry="4" fill="#312e81" />

          {/* === BODY (main fuselage) === */}
          <path
            d="M50 8 C34 22, 22 60, 22 88 C22 97, 33 102, 50 102 C67 102, 78 97, 78 88 C78 60, 66 22, 50 8 Z"
            fill="url(#bodyGrad)"
          />
          {/* Body depth shadow (right side) */}
          <path
            d="M50 8 C66 22, 78 60, 78 88 C78 97, 67 102, 50 102 L50 8 Z"
            fill="url(#shadowGrad)"
          />
          {/* Body left specular highlight */}
          <path
            d="M50 8 C36 24, 28 55, 27 78 C28 55, 35 24, 50 8 Z"
            fill="rgba(255,255,255,0.45)"
          />

          {/* === ACCENT STRIPE (indigo band) === */}
          <path d="M22 74 L78 74 L78 80 L22 80 Z"
            fill="url(#stripeGrad)" opacity="0.9" />
          {/* Small secondary stripe */}
          <path d="M24 85 L76 85 L76 88 L24 88 Z"
            fill="rgba(167,139,250,0.55)" />

          {/* === WINDOW RING === */}
          <circle cx="50" cy="50" r="14" fill="rgba(199,210,254,0.6)" />
          {/* Window frame */}
          <circle cx="50" cy="50" r="12" fill="#3730a3" opacity="0.5" />
          {/* Window glass */}
          <circle cx="50" cy="50" r="11" fill="url(#winGrad)" />
          {/* Window shine */}
          <circle cx="45" cy="45" r="4"  fill="rgba(255,255,255,0.55)" />
          <circle cx="44" cy="44" r="1.5" fill="rgba(255,255,255,0.9)" />

          {/* === NOSE CONE === */}
          <path
            d="M50 8 C44 14, 37 24, 35 36 L50 34 L65 36 C63 24, 56 14, 50 8 Z"
            fill="url(#noseGrad)"
          />
          {/* Nose tip highlight */}
          <ellipse cx="47" cy="14" rx="3" ry="5"
            fill="rgba(255,255,255,0.6)" transform="rotate(-10,47,14)" />

          {/* === PANEL LINES (tech detail) === */}
          <line x1="38" y1="40" x2="36" y2="70" stroke="rgba(99,102,241,0.3)" strokeWidth="0.7"/>
          <line x1="62" y1="40" x2="64" y2="70" stroke="rgba(99,102,241,0.3)" strokeWidth="0.7"/>

          {/* === RIVET DOTS === */}
          {[30, 40, 60].map((yr, i) => (
            <g key={i}>
              <circle cx="28" cy={yr} r="1.5" fill="rgba(255,255,255,0.4)" />
              <circle cx="72" cy={yr} r="1.5" fill="rgba(255,255,255,0.4)" />
            </g>
          ))}
        </svg>
      </div>
    </>
  );
};

export default RocketAnimation;
