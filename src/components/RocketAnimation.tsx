const RocketAnimation = () => {
  return (
    <>
      <style>{`
        /* Rocket Flight Animation */
        @keyframes flyAcross {
            0% {
                transform: translate(-10vw, 110vh) rotate(45deg);
            }
            100% {
                transform: translate(110vw, -20vh) rotate(45deg);
            }
        }

        /* Flame Flicker Animation */
        @keyframes flicker {
            0% { transform: scaleY(1) scaleX(1); opacity: 0.9; }
            50% { transform: scaleY(1.3) scaleX(0.9); opacity: 1; }
            100% { transform: scaleY(0.9) scaleX(1.1); opacity: 0.8; }
        }

        /* Engine Glow Pulsing */
        @keyframes pulseGlow {
            0%, 100% { filter: drop-shadow(0 0 15px rgba(255, 100, 0, 0.6)); }
            50% { filter: drop-shadow(0 0 25px rgba(255, 150, 0, 1)); }
        }

        .rocket-wrapper {
            position: absolute;
            top: 0;
            left: 0;
            /* Set to 0 to anchor purely based on the transform */
            width: 0;
            height: 0;
            pointer-events: none;
            z-index: 0;
            animation: flyAcross 8s linear infinite;
        }

        .rocket-svg {
            width: 120px;
            height: auto;
            animation: pulseGlow 1s infinite alternate;
            /* Offset to center the rotation */
            transform: translate(-50%, -50%);
        }

        .flame {
            transform-origin: top center;
            animation: flicker 0.08s infinite alternate;
        }
        
        .flame-inner {
            transform-origin: top center;
            animation: flicker 0.05s infinite alternate-reverse;
        }
      `}</style>

      <div className="rocket-wrapper">
        <svg
          className="rocket-svg"
          viewBox="0 0 100 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Flame (Outer) */}
          <path
            className="flame"
            d="M50 110 C35 125, 40 150, 50 160 C60 150, 65 125, 50 110"
            fill="#ff6a00"
          />
          {/* Flame (Inner) */}
          <path
            className="flame-inner"
            d="M50 112 C42 125, 45 138, 50 145 C55 138, 58 125, 50 112"
            fill="#ffd700"
          />

          {/* Left Fin */}
          <path d="M25 80 L5 110 L30 100 Z" fill="#b91c1c" />
          {/* Right Fin */}
          <path d="M75 80 L95 110 L70 100 Z" fill="#b91c1c" />

          {/* Rocket Body */}
          <path
            d="M50 10 C30 30, 20 80, 25 100 L75 100 C80 80, 70 30, 50 10"
            fill="#f97316"
          />

          {/* Window Base */}
          <circle cx="50" cy="55" r="12" fill="#bfdbfe" />
          {/* Window Glass */}
          <circle cx="50" cy="55" r="9" fill="#1e3a8a" />
          {/* Window Reflection */}
          <circle cx="47" cy="52" r="3" fill="white" opacity="0.8" />

          {/* Nozzle */}
          <path d="M35 100 L65 100 L60 112 L40 112 Z" fill="#374151" />
        </svg>
      </div>
    </>
  );
};

export default RocketAnimation;
